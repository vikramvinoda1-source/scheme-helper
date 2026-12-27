"""Trains the decision tree, measures it, and exports it for the app.

Run it from the project folder, after generate_profiles.py:
    python ml/train_model.py

It writes four files:
    ml/metrics.json            the real scores (the app shows these, nothing is typed by hand)
    ml/tree.txt                the tree as plain text, easy to read before the viva
    src/data/model.json        the tree in a form the app can follow without Python
    ml/parity_expected.json    the right result for every possible answer set, for the parity test
"""

import json
import platform
import sys

import pandas as pd
import sklearn
from sklearn.metrics import classification_report, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, export_text

from recommend import (FEATURES, MODEL_FILE, NO_MATCH, ROOT, SCHEMES_FILE, all_answer_sets, load_json,
                       option_ids, recommend, walk_tree)

PROFILES = ROOT / "ml" / "synthetic_profiles.csv"
METRICS_FILE = ROOT / "ml" / "metrics.json"
TREE_TEXT_FILE = ROOT / "ml" / "tree.txt"
PARITY_FILE = ROOT / "ml" / "parity_expected.json"

# A scheme counts as an AI suggestion only if its leaf probability is at least this much.
# It is twice the 5% label noise, so a scheme is not suggested because of noise alone.
MIN_PROBABILITY = 0.10


# These two questions have a natural order, so each becomes ONE number: 0, 1, 2, 3 or 4.
# "Family income up to 2.5 lakh" is then a single question for the tree. As separate yes/no
# columns it needs two, and the tree has only 5 levels. compare_encodings.py shows the effect.
ORDERED = ("age_group", "income_range")


def to_columns(rows, data, ordered=ORDERED):
    """Turn words into numbers with get_dummies, as in logbook section 8.2.

    get_dummies makes one 0/1 column for each word, and leaves columns that are already numbers.
    Listing the categories first keeps the columns in the same order every time.
    """
    table = pd.DataFrame(rows)[FEATURES].copy()
    for field in FEATURES:
        ids = option_ids(data, field)
        table[field] = table[field].map(ids.index) if field in ordered else pd.Categorical(table[field], categories=ids)
    return pd.get_dummies(table, prefix_sep="=").astype(int)


def group_scores(test, column):
    """Accuracy inside each group, to see if the model treats groups equally.

    Kept with 6 decimals, because the app rounds it again to show one. With only 4, 85.2459% became
    85.25% here and then 85.3% in the app.
    """
    return {
        group: {"accuracy": round(float(part["correct"].mean()), 6), "profiles": len(part)}
        for group, part in test.groupby(column)
    }


def best_answer(classes, probabilities):
    """The label with the highest probability. A draw with "no clear match" means no match."""
    best = max(range(len(classes)), key=lambda i: (probabilities[i], classes[i] == NO_MATCH))
    return classes[best]


def export_tree(model, columns, data):
    """Copy scikit-learn's tree into plain lists that any language can read."""
    tree = model.tree_
    classes = [str(c) for c in model.classes_]
    nodes = []
    for i in range(tree.node_count):
        node = {"id": i, "samples": int(tree.n_node_samples[i])}
        if tree.children_left[i] == -1:  # -1 means "no children", so this is a leaf
            # Copied exactly as they are. Even re-dividing by their total changes the last decimal.
            node["probabilities"] = [float(p) for p in tree.value[i][0]]
        else:
            node.update(column=int(tree.feature[i]), threshold=float(tree.threshold[i]),
                        left=int(tree.children_left[i]), right=int(tree.children_right[i]))
        nodes.append(node)

    # Mark the questions that can change the result (see fields_that_mattered in recommend.py).
    def answers_below(node):
        if "probabilities" in node:
            return {best_answer(classes, node["probabilities"])}
        below = answers_below(nodes[node["left"]]) | answers_below(nodes[node["right"]])
        node["decides"] = len(below) > 1
        return below
    answers_below(nodes[0])

    return {
        "about": "Decision tree exported by ml/train_model.py. Do not edit by hand.",
        "howToRead": "Start at node 0. Yes/no column: 1 if the answer matches, else 0. Ordered column: position in 'order', from 0. Go left when value <= threshold, else right.",
        "features": FEATURES,
        "columns": [dict(zip(("field", "value"), name.split("=", 1))) if "=" in name
                    else {"field": name, "order": option_ids(data, name)} for name in columns],
        "classes": classes,
        "minProbability": MIN_PROBABILITY,
        "nodes": nodes,
    }


def save_json(path, content, compact=False):
    text = json.dumps(content, ensure_ascii=False, **({"separators": (",", ":")} if compact else {"indent": 2}))
    path.write_text(text + "\n", encoding="utf-8", newline="\n")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    data = load_json(SCHEMES_FILE)
    profiles = pd.read_csv(PROFILES)

    # --- Train -----------------------------------------------------------------------------
    X = to_columns(profiles, data)
    y = profiles["scheme_label"]
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    model = DecisionTreeClassifier(max_depth=5, random_state=42)
    model.fit(X_train, y_train)

    # --- Measure, only on the 20% the model has never seen -----------------------------------
    test = profiles.loc[X_test.index].copy()
    test["prediction"] = model.predict(X_test)
    test["correct"] = test["prediction"] == test["scheme_label"]
    labels = [str(c) for c in model.classes_]
    report = classification_report(y_test, test["prediction"], labels=labels, output_dict=True, zero_division=0)
    metrics = {
        "about": "Written by ml/train_model.py. Never edit by hand.",
        "model": "DecisionTreeClassifier(max_depth=5, random_state=42)",
        "data": {
            "kind": "synthetic profiles, no real people",
            "profiles": len(profiles), "trainedOn": len(X_train), "testedOn": len(X_test),
            "wrongLabelsAddedOnPurpose": int((profiles["scheme_label"] != profiles["rule_label"]).sum()),
        },
        "testAccuracy": round(float(model.score(X_test, y_test)), 4),
        "trainAccuracy": round(float(model.score(X_train, y_train)), 4),
        "accuracyIfAlwaysGuessingTheCommonestLabel": round(float((y_test == y_train.mode()[0]).mean()), 4),
        "testAgreementWithRulesBeforeNoise": round(float((test["prediction"] == test["rule_label"]).mean()), 4),
        "labels": labels,
        "confusionMatrix": {
            "howToRead": "Rows are the true label, columns are the model's answer, both in the order of 'labels'.",
            "rows": confusion_matrix(y_test, test["prediction"], labels=labels).tolist(),
        },
        "perClass": {
            label: {"precision": round(report[label]["precision"], 4), "recall": round(report[label]["recall"], 4),
                    "f1": round(report[label]["f1-score"], 4), "profiles": int(report[label]["support"])}
            for label in labels
        },
        "accuracyByGender": group_scores(test, "gender"),
        "accuracyBySetting": group_scores(test, "setting"),
        "tree": {"depth": int(model.get_depth()), "leaves": int(model.get_n_leaves())},
        "versions": {"python": platform.python_version(), "scikit-learn": sklearn.__version__, "pandas": pd.__version__},
    }
    save_json(METRICS_FILE, metrics)
    TREE_TEXT_FILE.write_text(export_text(model, feature_names=list(X.columns), show_weights=False),
                              encoding="utf-8", newline="\n")

    # --- Export, then prove the exported tree is the same tree ---------------------------------
    exported = export_tree(model, X.columns, data)
    save_json(MODEL_FILE, exported)
    exported = load_json(MODEL_FILE)  # read it back, so we test the file and not the memory copy

    answer_sets = all_answer_sets(data)
    from_sklearn = model.predict_proba(to_columns(answer_sets, data))
    different = sum(
        walk_tree(exported, answers)[0]["probabilities"] != [float(p) for p in expected]
        for answers, expected in zip(answer_sets, from_sklearn)
    )
    if different:
        sys.exit(f"STOP: the exported tree differs from scikit-learn for {different} answer sets.")

    save_json(PARITY_FILE, {
        "about": "Every possible answer set with the result from Python. The app must give exactly the same.",
        "features": FEATURES,
        "cases": [
            {"answers": [a[f] for f in FEATURES], "leaf": r["leaf"],
             "probabilities": [float(p) for p in expected],
             "ai": [[s["id"], s["because"]] for s in r["ai"]], "removedByRules": r["removedByRules"],
             "alsoWorthChecking": [[s["id"], s["because"]] for s in r["alsoWorthChecking"]]}
            for a, expected in zip(answer_sets, from_sklearn) for r in [recommend(exported, data, a)]
        ],
    }, compact=True)

    # --- Print ---------------------------------------------------------------------------------
    print(f"Profiles: {len(profiles)} ({len(X_train)} for training, {len(X_test)} for testing)")
    print(f"Test accuracy:  {metrics['testAccuracy']:.2%}   (training accuracy {metrics['trainAccuracy']:.2%})")
    print(f"Always guessing the commonest label would get {metrics['accuracyIfAlwaysGuessingTheCommonestLabel']:.2%}")
    print(f"Agreement with the rules before noise was added: {metrics['testAgreementWithRulesBeforeNoise']:.2%}")
    print("\nConfusion matrix (rows = true label, columns = model's answer)")
    print(pd.DataFrame(metrics["confusionMatrix"]["rows"], index=labels, columns=labels).to_string())
    print("\nScores for each label")
    print(pd.DataFrame(metrics["perClass"]).T.to_string())
    for title, key in (("gender", "accuracyByGender"), ("setting", "accuracyBySetting")):
        print(f"\nAccuracy by {title}: " + ", ".join(f"{g} {v['accuracy']:.1%} of {v['profiles']}" for g, v in metrics[key].items()))
    print(f"\nTree: depth {metrics['tree']['depth']}, {metrics['tree']['leaves']} leaves")
    print(f"Exported tree matches scikit-learn on all {len(answer_sets)} possible answer sets.")


if __name__ == "__main__":
    main()
