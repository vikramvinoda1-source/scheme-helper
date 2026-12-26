"""Checks the finished model together with the rule check, the way a user meets it.

Run it from the project folder, after train_model.py:
    python ml/check_model.py

It needs only Python itself. Part 1 uses the example families from our test list.
Part 2 tries every possible set of answers, so no surprising case can hide.
"""

import sys

from recommend import FEATURES, MODEL_FILE, ROOT, SCHEMES_FILE, all_answer_sets, load_json, passes_rules, recommend

LOW, HIGH = "up_to_1_2_lakh", "above_8_lakh"
# (title, answers in the order of FEATURES, scheme, where it must appear: "ai", "shown" or "never")
EXAMPLES = [
    ("Farmer, rural, low income, needs farming", ("36_59", "farming", LOW, "farming", "rural"), "pm_kisan", "ai"),
    ("Student, urban, low income, needs education", ("18_35", "student", LOW, "education", "urban"), "scholarships", "ai"),
    ("Unemployed, 18-35, needs employment", ("18_35", "unemployed", LOW, "employment", "unspecified"), "pmkvy", "ai"),
    ("Aged 70+, HIGH income, needs health", ("70_plus", "other", HIGH, "health", "urban"), "pm_jay", "shown"),
    ("Shop owner, low income, needs health", ("36_59", "small_business", LOW, "health", "urban"), "pm_kisan", "never"),
    ("Daily-wage worker, needs housing", ("36_59", "daily_wage", LOW, "housing", "urban"), "pm_kisan", "never"),
]


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    data, model = load_json(SCHEMES_FILE), load_json(MODEL_FILE)
    schemes = {s["id"]: s for s in data["schemes"]}
    failed = 0

    print("1. Example families")
    for title, values, scheme_id, expected in EXAMPLES:
        result = recommend(model, data, dict(zip(FEATURES, values)))
        ai = {s["id"]: s for s in result["ai"]}
        also = [s["id"] for s in result["alsoWorthChecking"]]
        ok = {"ai": scheme_id in ai, "shown": scheme_id in ai or scheme_id in also,
              "never": scheme_id not in ai and scheme_id not in also}[expected]
        failed += not ok
        shown = ", ".join(f"{i} {s['probability']:.0%} because of {'+'.join(s['because'])}" for i, s in ai.items())
        print(f"  {'ok  ' if ok else 'FAIL'} {title}\n         AI: {shown or 'no clear match'} | also worth checking: {', '.join(also) or 'none'}")

    print("\n2. Every possible answer set")
    results = [(a, recommend(model, data, a)) for a in all_answer_sets(data)]
    shown_ids = lambda r: {s["id"] for s in r["ai"] + r["alsoWorthChecking"]}
    checks = {
        "PM-KISAN never appears without farming":
            all("pm_kisan" not in shown_ids(r) for a, r in results if "farming" not in (a["occupation"], a["need"])),
        "PM-JAY always appears at 70 or above, at any income":
            all("pm_jay" in shown_ids(r) for a, r in results if a["age_group"] == "70_plus"),
        "Needing housing never gives an AI suggestion":
            all(not r["ai"] for a, r in results if a["need"] == "housing"),
        "Nothing shown breaks a scheme rule":
            all(passes_rules(schemes[i], a) for a, r in results for i in shown_ids(r)),
        "Everything that passes the rules is shown somewhere":
            all(i in shown_ids(r) for a, r in results for i in schemes if passes_rules(schemes[i], a)),
        "Every suggestion has at least one reason":
            all(s["because"] for a, r in results for s in r["ai"] + r["alsoWorthChecking"]),
        "Gender is not used by the model":
            {c["field"] for c in model["columns"]} == set(FEATURES),
    }
    saved = load_json(ROOT / "ml" / "parity_expected.json")["cases"]
    checks["The parity list is up to date with the model and the rules"] = len(saved) == len(results) and all(
        case["answers"] == [a[f] for f in FEATURES] and case["leaf"] == r["leaf"]
        and case["ai"] == [[s["id"], s["because"]] for s in r["ai"]]
        and case["removedByRules"] == r["removedByRules"]
        and case["alsoWorthChecking"] == [[s["id"], s["because"]] for s in r["alsoWorthChecking"]]
        for case, (a, r) in zip(saved, results))
    for title, ok in checks.items():
        failed += not ok
        print(f"  {'ok  ' if ok else 'FAIL'} {title}")

    total = len(results)
    print(f"\n  Out of {total} answer sets: the AI suggests something in {sum(bool(r['ai']) for _, r in results)}, "
          f"the rule check removed a wrong AI suggestion in {sum(bool(r['removedByRules']) for _, r in results)}, "
          f"and {sum(not shown_ids(r) for _, r in results)} show no scheme at all.")
    if failed:
        sys.exit(f"\n{failed} check(s) failed.")
    print("\nAll checks passed.")


if __name__ == "__main__":
    main()
