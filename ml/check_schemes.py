"""Checks src/data/schemes.json before anything else uses it.

Run it from the project folder:
    python ml/check_schemes.py

It needs only Python itself (no pandas), and it does three jobs:
1. Every scheme has every field we promised, and every fact names a real source.
2. "Verified" and the date always agree, so the app can never show an invented date.
3. The rules give the right answer for the example families in our test list.
"""

import re
import sys

from recommend import SCHEMES_FILE, all_answer_sets, load_json, passes_rules

REQUIRED = [
    "id", "name", "benefit", "benefitSources", "whoFor", "whoForSources",
    "conditions", "exclusions", "documents",
    "officialLink", "sourceUrl", "status", "rules", "verified", "lastVerified",
]
EXPECTED_IDS = ["pm_kisan", "pm_jay", "scholarships", "pmkvy"]
# Official links must be on Indian government sites.
OFFICIAL_HOST = re.compile(r"^https://([a-z0-9-]+\.)*gov\.in(/|$)")


def check_structure(data):
    problems = []
    options = {field: [o["id"] for o in opts] for field, opts in data["answers"].items()}
    used_sources = set()

    if [s["id"] for s in data["schemes"]] != EXPECTED_IDS:
        problems.append("The file must contain exactly the four logbook schemes, in order.")

    for scheme in data["schemes"]:
        name = scheme.get("id", "?")
        for field in REQUIRED:
            if field not in scheme or scheme[field] in ("", []):
                # An unverified scheme is allowed (in fact required) to have an empty date.
                if not (field == "lastVerified" and scheme.get("verified") is False):
                    problems.append(f"{name}: '{field}' is missing or empty")

        has_date = bool(re.fullmatch(r"\d{4}-\d{2}-\d{2}", scheme.get("lastVerified") or ""))
        if scheme["verified"] != has_date:
            problems.append(f"{name}: 'verified' and 'lastVerified' do not agree")

        for link in ("officialLink", "sourceUrl"):
            if not OFFICIAL_HOST.match(scheme[link]):
                problems.append(f"{name}: {link} is not a gov.in address")

        facts = scheme["conditions"] + scheme["exclusions"] + scheme["documents"] + scheme["helplines"]
        facts += [{"text": scheme[f], "sources": scheme[f + "Sources"]} for f in ("benefit", "whoFor")]
        facts += [scheme["status"]] + ([scheme["stateNote"]] if "stateNote" in scheme else [])
        for fact in facts:
            if not fact["sources"] and fact.get("basis") != "project-choice":
                problems.append(f"{name}: no source for: {fact.get('text') or fact.get('label')}")
            for source in fact["sources"]:
                used_sources.add(source)
                if source not in data["sources"]:
                    problems.append(f"{name}: unknown source '{source}'")

        for rule in scheme["rules"]:
            if rule["basis"] not in ("official", "project-choice"):
                problems.append(f"{name}: rule '{rule['id']}' must say what it is based on")
            for option in rule["anyOf"]:
                for value in option["in"]:
                    if value not in options.get(option["field"], []):
                        problems.append(f"{name}: rule uses unknown answer {option['field']}={value}")

    # Income ranges must join up with no gap and no overlap.
    bands = data["answers"]["income_range"]
    for lower, upper in zip(bands, bands[1:]):
        if lower["upToRupees"] != upper["aboveRupees"]:
            problems.append(f"Income ranges do not join up: {lower['id']} and {upper['id']}")

    unused = set(data["sources"]) - used_sources
    return problems, unused


def check_examples(data):
    """The example families from section 9 of the brief that depend on the rules."""
    schemes = {s["id"]: s for s in data["schemes"]}
    low, high = "up_to_1_2_lakh", "above_8_lakh"
    person = lambda age, job, income, need, setting="unspecified": {
        "age_group": age, "occupation": job, "income_range": income, "need": need, "setting": setting}

    examples = [
        ("Farmer, low income, needs farming help", person("36_59", "farming", low, "farming", "rural"), "pm_kisan", True),
        ("Student, low income, needs education", person("18_35", "student", low, "education", "urban"), "scholarships", True),
        ("Unemployed, 18-35, needs employment", person("18_35", "unemployed", low, "employment"), "pmkvy", True),
        ("Aged 70+, HIGH income, needs health", person("70_plus", "other", high, "health"), "pm_jay", True),
        ("Aged 36-59, HIGH income, needs health", person("36_59", "other", high, "health"), "pm_jay", False),
        ("Aged 70+, needs employment", person("70_plus", "unemployed", low, "employment"), "pmkvy", False),
        ("Student, income above 8 lakh", person("18_35", "student", high, "education"), "scholarships", False),
        ("Parent choosing education for a child", person("36_59", "daily_wage", low, "education"), "scholarships", True),
    ]
    failed = 0
    for title, answers, scheme_id, expected in examples:
        ok = passes_rules(schemes[scheme_id], answers) == expected
        failed += not ok
        print(f"  {'ok  ' if ok else 'FAIL'} {title}: {scheme_id} {'allowed' if expected else 'blocked'}")

    # Not only one example: try EVERY possible set of answers for the two strictest promises.
    combos = all_answer_sets(data)
    kisan_wrong = sum(passes_rules(schemes["pm_kisan"], a) for a in combos
                      if a["occupation"] != "farming" and a["need"] != "farming")
    seventy_blocked = sum(not passes_rules(schemes["pm_jay"], a) for a in combos if a["age_group"] == "70_plus")
    for title, wrong in (("PM-KISAN never allowed without farming", kisan_wrong),
                         ("PM-JAY never blocked at 70 or above", seventy_blocked)):
        failed += wrong > 0
        print(f"  {'ok  ' if not wrong else 'FAIL'} {title} (all {len(combos)} answer sets tried)")

    print("\n  How many answer sets each scheme's rules allow:")
    for scheme_id, scheme in schemes.items():
        print(f"    {scheme_id:<13}{sum(passes_rules(scheme, a) for a in combos):>5} of {len(combos)}")
    print(f"    {'none at all':<13}{sum(not any(passes_rules(s, a) for s in schemes.values()) for a in combos):>5} of {len(combos)}")
    return failed


def main():
    sys.stdout.reconfigure(encoding="utf-8")  # so the rupee sign prints on Windows
    data = load_json(SCHEMES_FILE)
    problems, unused = check_structure(data)

    print("1. Structure, sources and dates")
    for problem in problems:
        print("  FAIL", problem)
    if not problems:
        print("  ok   every field is filled and every fact names a source")
    if unused:
        print("  note: sources listed but not used:", ", ".join(sorted(unused)))

    print("\n2. Example families")
    failed = check_examples(data)

    if problems or failed:
        sys.exit(f"\n{len(problems) + failed} problem(s) found.")
    print("\nAll checks passed.")


if __name__ == "__main__":
    main()
