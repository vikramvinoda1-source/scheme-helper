# The iPhone and iPad app

There is no file to copy. On an iPhone or iPad, the app is our **website, installed from Safari**. It gets its own icon, opens without an address bar and works without internet. It needs no Mac, no App Store and no Apple password.

Address: https://vikramvinoda1-source.github.io/scheme-helper/

**Nobody has tested it on a real iPhone or iPad yet.** We have none. Simulated ones on GitHub's Macs passed our test (see "What is tested and what is not"), and this page is the test for you to follow on a real one.

## Before you start

- Borrow an iPhone or iPad only if its owner agrees and stays with you. You never need the passcode or the Apple password.
- The website is built for iOS 15 or newer. The steps below use the words of iOS 27. Older versions use slightly different words.
- You need the internet for the installation **and for the first opening**. After that, you do not.
- Plan about 20 minutes. Write down:

| Phone or tablet | iOS version (Settings > General > About) | Date | Tested by |
|---|---|---|---|
| | | | |

## Install it

1. Open **Safari** and type the address. If you got the link in WhatsApp or another app, copy it into Safari first. Use a normal tab, not a private one.
2. Scroll to the very bottom. Wait until it says **"Ready to use without internet."**
3. Tap the **Share** button (a square with an arrow pointing up). If you do not see it, first tap the **Page Menu** button (iOS 26: **More**, three dots) beside the address, then **Share**.
4. Scroll down and tap **Add to Home Screen**. If you do not see it, tap **View More** first.
5. Keep **Open as Web App** switched on and tap **Add**.
6. **Do not skip this:** with the internet still on, tap the new icon, scroll to the bottom and wait again for **"Ready to use without internet."**

Why step 6? An iPhone keeps the installed app and Safari completely apart. The app cannot use the files that Safari has stored, so it must store its own once.

## Test it

Tick what works. If something fails, take a screenshot and write down the iOS version.

**1. In Safari**

- [ ] The front page fits the screen. Under "Install it like an app", **iPhone or iPad** is already chosen.
- [ ] The letters in Tamil, Hindi and Malayalam look complete. No empty boxes.
- [ ] Page Menu > **Page Zoom**: with larger letters, nothing is cut off. Set it back to 100% afterwards.

**2. The installed app**

- [ ] The icon on the Home Screen is clear, and the name below it is "Scheme Helper".
- [ ] It opens straight into the assistant, without an address bar.
- [ ] The clock and the battery at the top can be read, and they do not cover the green bar.
- [ ] "No, thanks" shows a kind message and no question.

**3. Without internet**

Close the app completely: swipe up from the bottom, hold, then swipe the app away. (iPhone with a Home button: press it twice.) Switch on aeroplane mode, and check that Wi-Fi is off too. Open the icon.

- [ ] The app opens.
- [ ] Farmer: `36 to 59`, `Farming`, `Up to ₹1.2 lakh a year`, `Farming`, `Rural (village)`. It suggests **PM-KISAN** and shows Ayushman Bharat PM-JAY under "Also worth checking".
- [ ] Student: `18 to 35`, `Student`, `Up to ₹1.2 lakh a year`, `Education`, `Urban (town or city)`. It suggests **Scholarships**.
- [ ] Housing: `36 to 59`, `Daily-wage work`, `Up to ₹1.2 lakh a year`, `Housing`, `Rural (village)`. It says honestly that none of our four schemes helps with housing.
- [ ] The same questions work in Tamil and in Hindi.

Switch aeroplane mode off again.

**4. Privacy**

- [ ] "Remember on this device" off: answer two questions, close the app completely and open it again. The answers are gone.
- [ ] "Remember on this device" on: do the same. The answers are still there.
- [ ] Tap **Delete my answers**, close the app completely and open it again. The answers are gone.
- [ ] The app never asks to use your location, contacts or notifications.

**5. Moving around**

- [ ] The app's own **Back** goes one screen back.
- [ ] An official link opens the official website in a window on top of the app. **Close** (top left) brings you back to the same screen.
- [ ] A helpline number: the iPhone asks before it calls. Tap **Cancel**.
- [ ] Turn the phone on its side and back. The answers stay, the letters keep their size and nothing is cut off.

**6. VoiceOver, the screen reader (only if the owner agrees)**

VoiceOver changes how the phone is used: one tap reads, a double tap presses. Before you begin, find out how to switch it off: Settings > Accessibility > VoiceOver, or ask Siri "Turn off VoiceOver".

- [ ] The question and every answer are read aloud, and a double tap chooses an answer.
- [ ] After choosing, the next question is read.

**When you are finished:** tap **Delete my answers**. Then hold the icon and remove it from the borrowed phone.

## If something goes wrong

| What you see | What to do |
|---|---|
| No "Add to Home Screen" in the list | Check that you are in Safari. Then scroll to the end of the list, tap **Edit Actions** and add it |
| No "Open as Web App" switch | Older iOS versions do not show it. Just tap **Add** |
| The icon opens a normal Safari page with an address bar | "Open as Web App" was off. Remove the icon and install it again |
| "Scheme Helper is opening …" stays on the screen | The files did not arrive. Check the internet and tap **Try again** |
| "Try again" does nothing | Safari may be showing a tip on top of the page. Tap beside the tip to close it, then tap **Try again** once more |
| The installed app stays completely empty, without any words | Wait a minute. Then close the app completely, switch the internet on and open it again |
| Without internet, the app does not open | It had not stored its files yet. Switch the internet on, open the icon and wait for "Ready to use without internet." |
| The app still shows an old version | With the internet on, open it, close it completely and open it again |

## What is tested and what is not

**On simulated devices (29 December 2026).** GitHub's Macs can imitate an iPhone and an iPad with Apple's own software. Our test uses the website there like a person: it taps, scrolls, installs and closes the app. It used the website from this project, not the live address, and "without internet" means that the website's server was switched off. This was version 0.8.0.

| What passed | iPhone 17e, iOS 27.2 | iPhone 17e, iOS 26.5 | iPad (A16), iPadOS 27.2 |
|---|---|---|---|
| Safari: if files hang or break off, a message in four languages explains it, and "Try again" works | yes | yes | yes |
| Safari: the front page fits, the device is recognised, all files are stored | yes | yes | yes |
| Safari: the farmer example without internet | yes | yes | yes |
| Installing with the steps above; the icon on the Home Screen shows our picture | yes | yes | yes |
| The app opens without an address bar, and the clock covers nothing | yes | yes | yes |
| Without internet: farmer in English, Tamil, Hindi and Malayalam, student and housing in English | yes | yes | yes |
| "Remember" off and on, "Delete my answers", each after closing the app | yes | yes | yes |
| Turned sideways: the answers stay, normal letters keep their size, everything fits | yes | yes | yes |
| An official link opens, and "Close" leads back to the same screen | yes | yes | yes |

- **All checks passed with the same version** in [run 18](https://github.com/vikramvinoda1-source/scheme-helper/actions/runs/52363354616): 70 checks on each iPhone, 69 on the iPad. It took three attempts, without any change in between, because GitHub had no free Mac for two of the devices. Version 0.7.0 had passed in run 15, also at the third attempt.
- **A failure that looked like a privacy mistake.** In run 16, the iPad reported that "the answers are gone" was not true after closing the app. The app had only needed more than 30 seconds to open. Right afterwards the test tapped "I agree, start", and the app shows this button only when nothing was kept. Now the test waits longer and says which of the two went wrong. In run 18, the first screen came after 9 seconds, without "Continue".
- **Many runs failed.** Some failures were flaws in our website (see the next points), others were mistakes in our test or slow Macs at GitHub. In run 10, the simulated iPhone with iOS 27 stayed empty for over six minutes and never asked for our website, so our code had not even started. In run 11, it needed about 80 seconds before it asked, and our app appeared a few seconds later. In run 12, it connected but asked for nothing for almost two minutes. We do not know if a real iPhone ever does this.
- **What the test found in our website.** Version 0.5.0 of the live website did not have these two repairs. Version 0.7.0 has them:
  - On an iPhone held sideways, iOS made some letters a third bigger (25 to 33 points) and left others alone. One rule in `src/styles.css` stops that.
  - If the internet broke off or became very slow during the very first loading, the page stayed empty. Now the start page itself carries a message and a "Try again" button (`vite.config.ts`). A tiny first file (`src/main.tsx`) fetches the app.
- **That second repair needed four tries.** The tests showed each time what was still wrong:
  1. Without the style file, "Try again" was only a tiny link. We saw it in the pictures of run 11. Now the start page carries the style of the message itself.
  2. That style gave the whole app the letters of the phone instead of ours, and Safari still waited for the big style file. Now it can only change the message, and the start page asks for no other style file.
  3. Safari on iOS 26 still showed an empty page while everything hung. We thought that it waited for our scripts. Now the page waits for none, but that was not the reason.
  4. Our message was hidden for its first second. Since it is visible from the first moment, Safari on iOS 26 shows it too. We think that Safari draws nothing before something can be seen, but we have no proof of that.
- **What the pictures showed.** The test takes pictures, and Claude, the AI that helped us, looked at the 37 of run 11. Tamil and Hindi were complete on all three devices: no empty boxes, nothing cut off. On iOS 27, the icon on the Home Screen was still an empty square, because the picture was taken too early. The test now also measures the colours of the icon: our green is there on all three devices.
- **The pictures of version 0.8.0.** Claude also looked at the 16 pictures of the iPhone with iOS 27.2 from run 18. The Malayalam suggestions and the message for a broken connection are complete: no empty boxes, nothing cut off. The icon was an empty square right after installing, and correct ten minutes later at the end of the test. We do not know how long a real iPhone needs. Nobody has looked at the newer pictures of the iPad and of iOS 26.5.

**On our laptop:**

- The live website sends everything an iPhone needs: the name, the start page, an icon of 180 × 180 pixels without transparent parts, and the list of files to store for use without internet.
- Our tests recognise an iPhone and an iPad and choose the right steps.
- We tried the three example families on the live website, in a window as large as an iPhone screen, and got the results in the checklist.
- The steps above agree with Apple's current guides for iOS 27 and iPadOS 27.
- Use without internet passed all checks on our laptop in Chrome and Edge, with a local copy of the website.

**Not tested:** a real iPhone or iPad, aeroplane mode, use without internet from the live address in Safari, VoiceOver, Page Zoom, helpline numbers, and iOS versions before 26. No person has checked the meaning of the Tamil, Hindi and Malayalam words yet (`docs/TRANSLATION_REVIEW.md`).

## How it works

| File | Job |
|---|---|
| `vite.config.ts` | The name, colours and icon of the installed app, the list of files stored for use without internet, and the message for a broken connection |
| `index.html` | Tells the iPhone which icon and which name to use |
| `src/main.tsx` | The tiny first file. It fetches the app (`src/start.tsx`) and starts it when everything is here |
| `public/apple-touch-icon.png` | The icon (`npm.cmd run icons` draws it) |
| `src/platform.ts` | Recognises the device and knows when all files are stored |
| `src/screens/Home.tsx` | Shows the installation steps on the website |
| `iphone-test/IPhoneTest.swift` | The test on the simulated devices. Its words are in the order in which a person would do things |
| `iphone-test/site.mjs` | Shows the website to the simulated device, can switch it off or break the connection, and writes down what the device asks for |
| `.github/workflows/iphone.yml` | Tells GitHub's Macs how to run the test |

To run the test again, open the project's [Actions page](https://github.com/vikramvinoda1-source/scheme-helper/actions), choose **iPhone test** and click **Run workflow**. (GitHub shows this button only after the recipe is on the main branch.)

**Why not a "real" iPhone app?** Building one needs a Mac. Installing the website gives the same questions, the same AI and the same rules, and one version serves everybody.

**Why install it and not only visit it?** Safari deletes what a website has stored if you do not use the website for seven days. Apple makes an exception for installed web apps.

Sources: [Apple: web app on iPhone](https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios) · [Apple: web app on iPad](https://support.apple.com/guide/ipad/open-as-web-app-ipad8f1f7a29/ipados) · [Apple: Page Zoom](https://support.apple.com/guide/iphone/customize-your-safari-settings-iphb3100d149/ios) · [Apple: VoiceOver](https://support.apple.com/guide/iphone/turn-on-and-practice-voiceover-iph3e2e415f/ios) · [WebKit: how long Safari keeps data](https://webkit.org/tracking-prevention/)
