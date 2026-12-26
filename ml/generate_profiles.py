"""Makes synthetic (made-up) household profiles for training. No real people.

Run it from the project folder:
    python ml/generate_profiles.py

It follows the steps in logbook section 7.3:
create -> clean -> label -> check balance. (The split is done in train_model.py.)
"""

import random
import sys

import pandas as pd

from recommend import FEATURES, NO_MATCH, ROOT, SCHEMES_FILE, load_json, option_ids, passes_rules

SEED = 42             # the same seed always gives the same profiles
DRAWS = 6000          # random profiles made before cleaning
LABEL_NOISE = 0.05    # 5% of labels are changed to a wrong one, on purpose
GENDERS = ["woman", "man", "other"]
OUTPUT = ROOT / "ml" / "synthetic_profiles.csv"

# Which scheme answers which need. Housing is missing because none of our schemes covers it.
SCHEME_FOR_NEED = {"farming": "pm_kisan", "health": "pm_jay", "education": "scholarships", "employment": "pmkvy"}
# If the need gives no scheme, the occupation may still point to one.
SCHEME_FOR_OCCUPATION = {"farming": "pm_kisan", "student": "scholarships", "unemployed": "pmkvy"}


def is_impossible(profile):
    """Combinations we leave out of training because they are not realistic."""
    senior_student = profile["occupation"] == "student" and profile["age_group"] in ("60_69", "70_plus")
    child_owner = profile["occupation"] == "small_business" and profile["age_group"] == "under_18"
    return senior_student or child_owner


def rule_label(profile, schemes):
    """The best scheme for this household according to the verified scheme rules."""
    if profile["need"] == "housing":
        return NO_MATCH  # be honest: we have no housing scheme
    for scheme_id in (SCHEME_FOR_NEED[profile["need"]], SCHEME_FOR_OCCUPATION.get(profile["occupation"])):
        if scheme_id and passes_rules(schemes[scheme_id], profile):
            return scheme_id
    return NO_MATCH


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    data = load_json(SCHEMES_FILE)
    schemes = {s["id"]: s for s in data["schemes"]}
    labels = list(schemes) + [NO_MATCH]
    rng = random.Random(SEED)

    # 1. Create: every answer is equally likely, so no group is favoured.
    profiles = pd.DataFrame([
        {"gender": rng.choice(GENDERS), **{f: rng.choice(option_ids(data, f)) for f in FEATURES}}
        for _ in range(DRAWS)
    ])

    # 2. Clean. We compare the five model answers only. If the same answers appeared twice, one
    #    copy could land in training and one in testing, and the test score would be unfairly high.
    possible = profiles[~profiles.apply(is_impossible, axis=1)]
    clean = possible.drop_duplicates(subset=FEATURES).reset_index(drop=True)

    # 3. Label from the rules, then add a little noise. Real data has mistakes too, and noise
    #    stops the task from being trivial. 'rule_label' keeps the correct answer for checking.
    clean["rule_label"] = [rule_label(row, schemes) for row in clean.to_dict("records")]
    noisy_rows = set(rng.sample(range(len(clean)), round(len(clean) * LABEL_NOISE)))
    clean["scheme_label"] = [
        rng.choice([other for other in labels if other != label]) if i in noisy_rows else label
        for i, label in enumerate(clean["rule_label"])
    ]
    clean.to_csv(OUTPUT, index=False, encoding="utf-8", lineterminator="\n")

    # 4. Report what happened, so the numbers can be quoted honestly.
    print(f"Created {DRAWS} random profiles (seed {SEED})")
    print(f"  removed {DRAWS - len(possible)} unrealistic ones (student aged 60+, business owner under 18)")
    print(f"  removed {len(possible) - len(clean)} duplicates")
    print(f"  kept {len(clean)} different profiles, saved to {OUTPUT.relative_to(ROOT)}")
    print(f"  changed {len(noisy_rows)} labels on purpose ({LABEL_NOISE:.0%} noise)")
    print("\nBalance: how many profiles are in each group")
    for column in ["gender", *FEATURES, "scheme_label"]:
        counts = clean[column].value_counts()
        print(f"  {column:<13}" + ", ".join(f"{name} {n} ({n / len(clean):.0%})" for name, n in counts.items()))


if __name__ == "__main__":
    main()
