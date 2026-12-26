# The Android app

One file: `SchemeHelper-0.7.0-Android.apk`. It is made for phones and tablets with **Android 8 or newer**, and it never needs the internet. It is a test build ("debug"), not an app from the Play Store.

## Get the file

Android Studio is too heavy for our laptop, so GitHub's computers build the app (the recipe is `.github/workflows/android.yml`).

1. Sign in to GitHub and open the project's [Actions page](https://github.com/vikramvinoda1-source/scheme-helper/actions).
2. Click the newest **Android app** run with a green tick.
3. Under **Artifacts**, click `SchemeHelper-0.7.0-Android.apk`. GitHub keeps it for 30 days. After that, **Run workflow** makes a new one.

## Install it on a phone

The words differ a little from phone to phone.

1. Copy the `.apk` to the phone, for example with a USB cable.
2. On the phone, open the **Files** app and tap the `.apk`.
3. Android says that this app may not install unknown apps. Tap **Settings** and allow it for the Files app only.
4. Go back and tap **Install**. If Google Play Protect offers to scan the app, let it scan.
5. Switch the permission from step 3 off again. The app keeps working.

- Only install the file if you got it directly from our team, and never switch off Play Protect for it.
- "App not installed" when you install a newer build: remove the old app first. Each test build has a new signature, and Android does not mix them.
- An empty screen after opening: update **Android System WebView** and **Google Chrome** in the Play Store. The app needs version 87 or newer.
- Google plans new rules in 2027 for apps from outside the Play Store. In December 2026 they do not apply to files installed directly in India. If a phone refuses the app later, use the website: it installs from Chrome.

## Check it yourself on a real phone

- [ ] It installs, and the icon is clear on the home screen.
- [ ] It opens straight into the assistant, and the clock and battery at the top can be read.
- [ ] In aeroplane mode, all five questions and the suggestions work in English, Tamil and Hindi.
- [ ] With the internet on, an official link opens in the phone's browser, and a helpline number opens the phone app **without** calling.
- [ ] The Back button goes one screen back. On the first screen it closes the app.
- [ ] With the phone's largest letters (Settings > Display), nothing is cut off.
- [ ] "Remember on this device" off: close the app, open it again, and the answers are gone.
- [ ] "Remember on this device" on: the answers are still there. After "Delete my answers" they are gone.
- [ ] With TalkBack (Settings > Accessibility), the questions and buttons are read aloud.

## How it works

Capacitor puts our website files into an Android app. Android's **WebView**, a browser page without a browser around it, shows them. So the questions, the AI model and the rules are exactly the same as on the website.

| File | Job |
|---|---|
| `capacitor.config.json` | Name of the app and where the website files are |
| `android/app/src/main/AndroidManifest.xml` | What Android must know: no permissions, no backup |
| `android/app/src/main/java/school/schemehelper/MainActivity.java` | Opens the page, the Back button, clean delete |
| `android/app/src/main/java/school/schemehelper/Links.java` | Which links may open outside the app |
| `android/app/src/main/res/` | Icon (`npm.cmd run icons` draws it), colours, opening screen |
| `scripts/try_android.mjs` | Uses the finished app on simulated phones and checks our promises |
| `.github/workflows/android.yml` | The recipe that builds and tries the app on GitHub |

The other files in `android/` come from Capacitor's own template.

**Privacy in the app**

- The app does not ask for the internet permission, so Android itself stops it from sending anything. Official links open in the phone's own browser.
- Answers are saved only after "Remember on this device" is switched on.
- Saved answers are left out of Google backups and are not copied to a new phone.
- "Delete my answers" also cleans the storage file on the phone, not only what the app shows.
- Android's WebView is told not to send usage reports to Google.

## Build it again

GitHub builds a new `.apk` after every upload to `main` or to a branch whose name starts with `feature/`. On the laptop, this command does only the first half: it checks the code and puts the website files into the Android project.

```powershell
npm.cmd run android
```

On a computer with Android Studio, open the `android` folder and choose **Run**.

Sources: [Capacitor for Android](https://capacitorjs.com/docs/android) · [Capacitor 9](https://capacitorjs.com/docs/updating/9-0) · [Google: rules for apps from outside the Play Store](https://developer.android.com/developer-verification/guides/faq) · [Google Play Protect](https://support.google.com/android/answer/2812853)
