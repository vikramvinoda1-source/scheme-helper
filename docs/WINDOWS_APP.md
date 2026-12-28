# The Windows app

One file: `SchemeHelper-0.8.0-Windows.exe` (about 140 MB). It is **portable**: no installation and no admin rights. It is made for 64-bit Windows 10 and 11 (we tested Windows 10), and it never needs the internet.

## Use it

1. Copy the `.exe` to the laptop, for example with a USB stick.
2. Double-click it. A small green picture appears while the file unpacks itself. On our laptop the app was open after 5 to 23 seconds.
3. For a demonstration, open the app **before** your turn and leave it open.
4. For the projector: **F11** is full screen, **Ctrl** and **+** makes everything larger, **Ctrl** and **0** goes back.

To remove it, delete the `.exe` and the folder `%APPDATA%\Scheme Helper`.

## "Windows protected your PC"

On another laptop Windows may show this blue message. It appears because the file has no paid publisher signature and Windows does not know it yet. It does not mean that a virus was found.

- Only if you got the file directly from our team: **More info** > **Run anyway**.
- Never switch off Windows security for it. If a school laptop does not allow it, use the website.
- To check that nobody changed the file, compare its fingerprint with the one our team gives you:

```powershell
Get-FileHash .\SchemeHelper-0.8.0-Windows.exe
```

## Check it yourself

- [ ] It opens on the demonstration laptop, and you noted how the blue message looked there.
- [ ] With the Wi-Fi switched off, all five questions and the suggestions work in English, Tamil, Hindi and Malayalam.
- [ ] With the Wi-Fi on, an official link opens in the normal browser.
- [ ] On the projector, the text can be read from the last row.
- [ ] After "Delete my answers", closing and opening the app shows no old answers.

## How it works

Electron is a browser window without a browser around it. It shows the same files as the website, so the questions, the AI model and the rules are exactly the same.

| File | Job |
|---|---|
| `desktop/main.js` | Opens the window, blocks the internet, sends official links to the normal browser |
| `desktop/links.js` | The list of links that may open |
| `desktop/leftovers.js` | Tidies the temporary folder if the app was closed too quickly the last time |
| `desktop/electron-builder.yml` | Says how everything is packed into one `.exe` |
| `desktop/splash.bmp` | The green opening picture (`npm.cmd run icons` draws it) |

**Privacy in the app**

- The window cannot reach the internet at all. Official links open in the user's normal browser.
- Answers are saved only after "Remember on this device" is switched on.
- "Delete my answers" also cleans the storage file on the disk, not only what the app shows.

## Build it again

In the project folder, one at a time. The first two commands are needed only once.

```powershell
npm.cmd ci
```

```powershell
npm.cmd --prefix desktop ci
```

```powershell
npm.cmd run windows
```

This checks the code, runs all tests (also the parity test) and packs the app into `desktop\release`. It takes a few minutes. If a test fails, no `.exe` is made.

| Message | What to do |
|---|---|
| "This folder's address is ... letters too long" | Copy the project to a short folder such as `C:\scheme-helper` and run both commands there |
| "Sandboxed processes cannot read ..." | The folder has special permissions. Use a normal folder such as `C:\scheme-helper` |

Sources: [Electron security advice](https://www.electronjs.org/docs/latest/tutorial/security) · [electron-builder](https://www.electron.build/) · [Microsoft: warnings for new programs](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation)
