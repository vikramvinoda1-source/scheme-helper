"""The full suggestion logic: decision tree first, then the rule check.

Everything in Python uses this one file (the data check, the parity list and the
Streamlit prototype). The app has the same steps written again in TypeScript, and
the parity test proves that both give the same result for every possible answer.

It needs only Python itself. It reads the exported tree (src/data/model.json), not
scikit-learn, exactly like the app does.
"""

import json
from itertools import product
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCHEMES_FILE = ROOT / "src" / "data" / "schemes.json"
MODEL_FILE = ROOT / "src" / "data" / "model.json"

# The five answers the model may use, in this fixed order. Gender is NOT here on purpose.
FEATURES = ["age_group", "occupation", "income_range", "need", "setting"]
NO_MATCH = "no_clear_match"


def load_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def option_ids(data, field):
    """All allowed answers for one question, in the order shown to the user."""
    return [option["id"] for option in data["answers"][field]]


def all_answer_sets(data):
    """Every possible set of answers a user can give."""
    return [dict(zip(FEATURES, values)) for values in product(*(option_ids(data, f) for f in FEATURES))]


def passes_rules(scheme, answers):
    """True when EVERY rule passes. One rule passes when ANY of its options matches."""
    return all(
        any(answers[option["field"]] in option["in"] for option in rule["anyOf"])
        for rule in scheme["rules"]
    )


def walk_tree(model, answers):
    """Follow the questions from the top of the tree to a leaf.

    There are two kinds of question:
    - yes/no, such as "is the need health?". The value is 1 for yes and 0 for no.
    - ordered, for age and income. The value is the position in the list: 0, 1, 2, 3 or 4.
    In both kinds, value <= threshold goes left, anything bigger goes right.
    """
    node = model["nodes"][0]
    path = []
    while "probabilities" not in node:
        column = model["columns"][node["column"]]
        field = column["field"]
        if "order" in column:
            value = column["order"].index(answers[field])
            # Threshold 1.5 means "is it one of positions 0 or 1?", so we name position 1.
            step = {"field": field, "upTo": column["order"][int(node["threshold"])], "yes": value <= node["threshold"]}
        else:
            value = 1 if answers[field] == column["value"] else 0
            step = {"field": field, "is": column["value"], "yes": value == 1}
        path.append({**step, "decides": node["decides"]})
        node = model["nodes"][node["left"] if value <= node["threshold"] else node["right"]]
    return node, path


def fields_that_mattered(model, path):
    """The user's answers that really led the tree to its result."""
    fields = set()
    for step in path:
        # 'decides' is false when both sides of a question end in the same suggestion.
        # Such a question could not change the result, so it is not a reason.
        if step["decides"] and ("upTo" in step or step["yes"]):
            fields.add(step["field"])
    # "Not farming, not education, not housing, not employment" can only mean health.
    for field in {step["field"] for step in path if "is" in step}:
        choices = {c["value"] for c in model["columns"] if c["field"] == field}
        said_no = {s["is"] for s in path if s["field"] == field and not s["yes"]}
        if len(choices - said_no) == 1:
            fields.add(field)
    return fields


def reasons(scheme, answers, from_tree=()):
    """Which answers led to this scheme? Used to write "Suggested because you chose ...".

    An answer counts if it mattered in the tree, or if it made one of the scheme's rules pass.
    """
    from_rules = {option["field"] for rule in scheme["rules"] for option in rule["anyOf"]
                  if answers[option["field"]] in option["in"]}
    return [field for field in FEATURES if field in from_rules or field in from_tree]


def recommend(model, data, answers):
    """Return the AI suggestions, the extra rule matches and the path through the tree."""
    leaf, path = walk_tree(model, answers)
    probabilities = dict(zip(model["classes"], leaf["probabilities"]))
    schemes = {s["id"]: s for s in data["schemes"]}
    allowed = [i for i in schemes if passes_rules(schemes[i], answers)]

    # Highest probability first. If two are equal, keep the order used in schemes.json.
    order = list(schemes)
    ranked = sorted(order, key=lambda scheme_id: (-probabilities[scheme_id], order.index(scheme_id)))

    # If "no clear match" is the tree's best answer, the AI suggests nothing.
    best_scheme = probabilities[ranked[0]]
    picked = []
    if best_scheme > probabilities[NO_MATCH]:
        picked = [i for i in ranked if probabilities[i] >= model["minProbability"]]

    ai = [i for i in picked if i in allowed]
    from_tree = fields_that_mattered(model, path)
    return {
        "leaf": leaf["id"],
        "path": path,
        "ai": [{"id": i, "probability": probabilities[i], "because": reasons(schemes[i], answers, from_tree)} for i in ai],
        "removedByRules": [i for i in picked if i not in allowed],
        # Rule matches only, so the tree path is not part of their reason.
        "alsoWorthChecking": [{"id": i, "because": reasons(schemes[i], answers)} for i in allowed if i not in ai],
    }
