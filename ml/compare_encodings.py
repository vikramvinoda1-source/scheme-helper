"""Why age and income are ordered numbers: a fair comparison of the two ways.

Run it from the project folder, after generate_profiles.py:
    python ml/compare_encodings.py

It uses only the 80% training part. It splits that into 5 pieces, trains on 4, checks on
the 5th, and repeats (cross-validation). The 20% test part is never used to make a choice,
so the final test score stays honest.
"""

import sys

import pandas as pd
from sklearn.model_selection import StratifiedKFold, cross_val_predict, train_test_split
from sklearn.tree import DecisionTreeClassifier

from recommend import SCHEMES_FILE, load_json
from train_model import ORDERED, PROFILES, to_columns

REPEATS = 5


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    data = load_json(SCHEMES_FILE)
    training, _ = train_test_split(pd.read_csv(PROFILES), test_size=0.2, random_state=42)
    y = training["scheme_label"]
    jay = y == "pm_jay"
    print(f"{len(training)} training profiles, 5-fold cross-validation repeated {REPEATS} times\n")
    for name, ordered in (("Separate yes/no columns", ()), ("Age and income as ordered numbers", ORDERED)):
        X = to_columns(training, data, ordered)
        accuracy = found = 0
        for seed in range(REPEATS):
            folds = StratifiedKFold(5, shuffle=True, random_state=seed)
            answers = cross_val_predict(DecisionTreeClassifier(max_depth=5, random_state=42), X, y, cv=folds)
            accuracy += (answers == y).mean() / REPEATS
            found += (answers[jay] == "pm_jay").mean() / REPEATS
        print(f"{name:<35} accuracy {accuracy:.1%}, PM-JAY cases found {found:.0%}")


if __name__ == "__main__":
    main()
