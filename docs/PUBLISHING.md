# Putting Scheme Helper online with GitHub Pages

GitHub Pages is free for **public** repositories. A repository is an online project folder. The address will be:

`https://YOUR-USERNAME.github.io/scheme-helper/`

## 1. What everyone will be able to see

| Public | Stays on the laptop |
|---|---|
| The website and all of its code | The logbook PDF and the slides |
| The made-up family profiles and the trained tree | Python and Node folders, and the finished `dist` folder |
| `README.md` with the names of the team, `SCHEME_SOURCES.md`, `TRANSLATION_REVIEW.md`, the guides for the apps and this guide | Your real email address, if you do step 2.2 |
| On the About page: the school, the class, Mrs. Bhuvanalakshmi and the four team members | |

- **Ask first.** Ask the three teammates and Mrs. Bhuvanalakshmi if their names may be on a public website.
- The website asks search engines not to list it. Anyone with the link can still open it, and the code page on github.com can still be found.
- Users' answers never go online. They stay in the browser.

## 2. Prepare GitHub once (about 10 minutes, in the browser)

1. **Account.** Sign up at https://github.com/signup and confirm your email address. Choose a username you are happy to show in the website address. Turn on two-factor sign-in if you can.
2. **Hide your email.** Profile picture > **Settings** > **Emails**. Turn on **Keep my email addresses private** and **Block command line pushes that expose my email**. Copy the address GitHub shows there. It ends in `@users.noreply.github.com`.
3. **Empty repository.** Select **+** > **New repository**. Name: `scheme-helper`. Visibility: **Public**. Do not add a README, a .gitignore or a licence. Select **Create repository**.
4. **Switch Pages on.** In the repository: **Settings** > **Pages** > **Build and deployment** > **Source** > **GitHub Actions**.

## 3. Publish

**This is the step that makes everything public.** Run the commands in the project folder, one at a time. Replace `YOUR-USERNAME` and `YOUR-NOREPLY-ADDRESS`.

```powershell
git init -b main
```

```powershell
git config user.name "YOUR-USERNAME"
```

```powershell
git config user.email "YOUR-NOREPLY-ADDRESS"
```

```powershell
git add .
```

See the exact list of files before you go on. No PDF or PPTX may be in it:

```powershell
git status --short
```

```powershell
git commit -m "Scheme Helper website"
```

```powershell
git remote add origin https://github.com/YOUR-USERNAME/scheme-helper.git
```

```powershell
git push -u origin main
```

At the last command a GitHub sign-in window opens. Sign in there yourself. Never give your password to anyone, and never type it into a chat.

GitHub now runs all tests, builds the website and puts it online. You can watch this in the **Actions** tab. A green tick means it is online. If a test fails, nothing is published.

## 4. Check it

- [ ] Open the address on the laptop. Answer the five questions.
- [ ] Open it on an Android phone. Wait for "Ready to use without internet". Install it with the steps on the home page.
- [ ] Turn on aeroplane mode, open the app and answer the questions again.
- [ ] Do the test in `docs/IPHONE_APP.md` on an iPhone or iPad, if you can borrow one.

## 5. Change something later

```powershell
npm.cmd run build
```

```powershell
git add .
```

```powershell
git commit -m "Say here what you changed"
```

```powershell
git push
```

People who have the app open keep the old version until they close it completely. This protects their answers.

## 6. Take it offline again

- **Website only:** Settings > Pages > the menu next to "Your site is live at" > **Unpublish site**.
- **Everything:** Settings > General > at the very bottom **Delete this repository**. This cannot be undone on GitHub. The files on the laptop stay.

Someone may already have made a copy, so check section 1 before you publish.

## 7. If something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| The **publish** job is red and mentions "Pages" | Pages is not switched on yet | Do step 2.4, then Actions > the red run > **Re-run all jobs** |
| The **build** job is red | A test or the build failed, so nothing was published | Open the job and read the first red line |
| `push declined due to email privacy restrictions` | The commit contains your real email address | Repeat the `user.email` command with the noreply address, then `git commit --amend --reset-author --no-edit`, then push again |
| `remote origin already exists` | The address was already saved | `git remote set-url origin` and the address |
| "404" at the website address | It is not online yet, or the address has a typing mistake | Wait for the green tick, and check the username and the `/` at the end |

Sources: [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Hide your email](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address) · [Unpublish](https://docs.github.com/en/pages/getting-started-with-github-pages/unpublishing-a-github-pages-site) · [Vite](https://vite.dev/guide/static-deploy#github-pages)
