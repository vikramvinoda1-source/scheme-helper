# The iPhone and iPad app

There is no file to copy. On an iPhone or iPad, the app is our **website, installed from Safari**. It gets its own icon, opens without an address bar and works without internet. It needs no Mac, no App Store and no Apple password.

Address: https://vikramvinoda1-source.github.io/scheme-helper/

**Nobody has tested it on a real iPhone or iPad yet.** We have none, so this page is a test for you to follow.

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
- [ ] The letters in Tamil and Hindi look complete. No empty boxes.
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
- [ ] An official link opens the official website, and you can come back to your suggestions.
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
| Without internet, the app does not open | It had not stored its files yet. Switch the internet on, open the icon and wait for "Ready to use without internet." |
| The app still shows an old version | With the internet on, open it, close it completely and open it again |

## What is tested and what is not

Checked on 27 December 2026, without an iPhone:

- The live website sends everything an iPhone needs: the name, the start page, an icon of 180 × 180 pixels without transparent parts, and the list of files to store for use without internet.
- Our tests recognise an iPhone and an iPad and choose the right steps.
- We tried the three example families on the live website, in a window as large as an iPhone screen, and got the results in the checklist.
- The steps above agree with Apple's current guides for iOS 27 and iPadOS 27.
- Use without internet passed all checks on our laptop in Chrome and Edge, with a local copy of the website.

**Not tested:** Safari itself, a real iPhone or iPad, use without internet from the live address, and VoiceOver.

## How it works

| File | Job |
|---|---|
| `vite.config.ts` | The name, colours and icon of the installed app, and the list of files stored for use without internet |
| `index.html` | Tells the iPhone which icon and which name to use |
| `public/apple-touch-icon.png` | The icon (`npm.cmd run icons` draws it) |
| `src/platform.ts` | Recognises the device and knows when all files are stored |
| `src/screens/Home.tsx` | Shows the installation steps on the website |

**Why not a "real" iPhone app?** Building one needs a Mac. Installing the website gives the same questions, the same AI and the same rules, and one version serves everybody.

**Why install it and not only visit it?** Safari deletes what a website has stored if you do not use the website for seven days. Apple makes an exception for installed web apps.

Sources: [Apple: web app on iPhone](https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios) · [Apple: web app on iPad](https://support.apple.com/guide/ipad/open-as-web-app-ipad8f1f7a29/ipados) · [Apple: Page Zoom](https://support.apple.com/guide/iphone/customize-your-safari-settings-iphb3100d149/ios) · [Apple: VoiceOver](https://support.apple.com/guide/iphone/turn-on-and-practice-voiceover-iph3e2e415f/ios) · [WebKit: how long Safari keeps data](https://webkit.org/tracking-prevention/)
