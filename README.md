# Scheme Helper

Scheme Helper asks a family five short questions and suggests government welfare schemes to check. For each scheme it says why it was suggested, which papers to carry and where the official website is. It works in English, Tamil, Hindi and Malayalam, and without internet once it is on the device.

**This is a student project. It gives suggestions, not decisions. The official portal or a local officer confirms eligibility.** It is not a government website.

It belongs to "An AI Approach to Poverty Reduction", the Class XII Artificial Intelligence project of Aryan, V.M. Shashank, Raveendhiraa and Vikram Vinod (Maharishi Vidya Mandir, Avadi, Class XII-A2), guided by Mrs. Bhuvanalakshmi. The code was written with the help of Claude, an AI.

## Use it

| Device | How to get it | Guide |
|---|---|---|
| Any browser | Open https://vikramvinoda1-source.github.io/scheme-helper/ | |
| Windows 10 or 11 | Double-click `SchemeHelper-0.8.0-Windows.exe`. No installation. Or install the website from Edge or Chrome | [Windows app](docs/WINDOWS_APP.md) |
| Android 8 or newer | Copy `SchemeHelper-0.8.0-Android.apk` to the phone and tap it. Or install the website from Chrome | [Android app](docs/ANDROID_APP.md) |
| iPhone or iPad, iOS 15 or newer | Safari > Share > Add to Home Screen | [iPhone and iPad app](docs/IPHONE_APP.md) |

The `.exe` and the `.apk` are not in this repository, because they are too large or quickly out of date. The team has them, and the guides say how to make them again.

## What it does

1. **Consent.** No question appears before "I agree".
2. **Five questions:** age group, work, family income (a range), main need, and village or town (can be skipped).
3. **The AI,** a decision tree, picks the schemes that fit best. It runs on the device.
4. **The rule check** removes a scheme that clearly does not fit, and adds schemes that the AI missed under "Also worth checking".
5. **The result** shows the reason, the papers, the official link and the date on which we checked the facts.

It covers four schemes: PM-KISAN, Ayushman Bharat PM-JAY, scholarships (National Scholarship Portal) and PMKVY.

**Privacy:** no name, phone number, address or ID number, no login, no tracking. Answers stay in the device's memory and are gone when the app closes, unless the user switches on "Remember on this device". "Delete my answers" removes everything.

## Run it on a Windows laptop

You need [Node.js](https://nodejs.org) 24 or newer and [Git](https://git-scm.com). Type `npm.cmd` instead of `npm`, because PowerShell often blocks `npm`.

Get the code. A short folder name matters for the Windows app:

```powershell
git clone https://github.com/vikramvinoda1-source/scheme-helper.git C:\scheme-helper
```

```powershell
cd C:\scheme-helper
```

Install the tools the project uses (only once):

```powershell
npm.cmd ci
```

Start the website on your own laptop, then open http://localhost:5173. Press Ctrl+C to stop it:

```powershell
npm.cmd run dev
```

## Build it

| What | Command | Result |
|---|---|---|
| Website | `npm.cmd run build` | The folder `dist` |
| Look at the finished website | `npm.cmd run preview` | http://localhost:4173, also works offline |
| Windows app | `npm.cmd --prefix desktop ci` (only once), then `npm.cmd run windows` | An `.exe` in `desktop\release` |
| Android app | GitHub builds it, see the [guide](docs/ANDROID_APP.md) | An `.apk` on the Actions page |
| iPhone and iPad | Nothing to build: it is the website | |

Each build first checks the code and runs all tests. If one fails, nothing is built.

**Putting the website online:** every change on the branch `main` goes online by itself after the tests pass. Other branches do not change the website. See [Publishing](docs/PUBLISHING.md).

## Train the AI again

Only needed after a change in the scheme rules or in `ml/`. You need [Python](https://www.python.org) 3.12.

```powershell
python -m venv .venv
```

```powershell
.\.venv\Scripts\python.exe -m pip install -r ml\requirements.txt
```

Then run these four in this order:

| Command | What it does |
|---|---|
| `.\.venv\Scripts\python.exe ml\check_schemes.py` | Checks the scheme facts and rules |
| `.\.venv\Scripts\python.exe ml\generate_profiles.py` | Makes the synthetic (made-up) families |
| `.\.venv\Scripts\python.exe ml\train_model.py` | Trains and measures the tree, and writes it to `src/data/model.json` |
| `.\.venv\Scripts\python.exe ml\check_model.py` | Tries all 2,250 possible sets of answers |

The same input always gives the same files. The scores are in [metrics.json](ml/metrics.json), and the app reads them from there.

The small Streamlit prototype from our logbook uses the same tree. Start it, then open http://localhost:8501:

```powershell
.\.venv\Scripts\python.exe -m streamlit run ml\streamlit_app.py
```

## What is where

| Place | What is inside |
|---|---|
| `src/data/schemes.json` | The facts and rules of the four schemes, with sources and dates |
| `src/data/model.json` | The trained tree, written by Python |
| `src/ai/recommend.ts` | The AI and the rule check in the app |
| `ml/recommend.py` | The same steps in Python |
| `src/screens/` | One file for each screen |
| `src/store.tsx` | The user's answers, and the only code that saves or deletes them |
| `src/i18n/` | All texts in English, Tamil, Hindi and Malayalam |
| `ml/` | Making the profiles, training, scores and Streamlit |
| `desktop/`, `android/` | What turns the website into a Windows app and an Android app |
| `tests/`, `iphone-test/`, `scripts/` | Tests and helper programs |
| `vite.config.ts` | How the site is built, installing, use without internet, and the block on outside requests |
| `.github/workflows/` | What GitHub does after an upload |

## Tests

```powershell
npm.cmd run test
```

The most important one is the **parity test**: Python and the app must give exactly the same result for all 2,250 possible sets of answers. Other tests check consent, saving and deleting, the example families, and that no text is missing in a language.

| Tested | Not tested yet |
|---|---|
| Chrome, Edge and the Windows app on one Windows 10 laptop | Windows 11, Firefox |
| The Android app on simulated phones with Android 12 and 17 | A real Android phone |
| Safari and the installed app on simulated iPhones and a simulated iPad (version 0.7.0; version 0.8.0 only on one iPhone so far) | A real iPhone or iPad |
| Every screen in all four languages, from 320 pixels wide | A screen reader, and the meaning of the Tamil, Hindi and Malayalam texts |

## Limits

- The AI learned from made-up families. Its score shows that it learned our rules, not that the advice is right for every real family.
- It knows four schemes and asks five questions, so it cannot check every condition.
- Scheme rules change. We checked the facts on 26 December 2026. Many scholarships close on 31 December 2026, and PMKVY 4.0 may end soon.
- An AI wrote the Tamil, Hindi and Malayalam texts, and no person has checked them yet.

## More documents

- [Scheme sources](docs/SCHEME_SOURCES.md): every fact with its official page, to check by hand
- [Translation review](docs/TRANSLATION_REVIEW.md): the Tamil, Hindi and Malayalam texts beside the English ones
- [Publishing](docs/PUBLISHING.md): how the website goes online, and how to take it offline again

The letters are [Noto Sans](https://github.com/notofonts), under the [SIL Open Font License 1.1](https://openfontlicense.org).
