import react from '@vitejs/plugin-react'
import { createHash } from 'node:crypto'
import type { Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vitest/config'
import en from './src/i18n/en.json'
import hi from './src/i18n/hi.json'
import ml from './src/i18n/ml.json'
import ta from './src/i18n/ta.json'

// The look of the message below. It is written into the start page, because the style file of the app may never arrive.
// It may change nothing but the message: the first line only fills the background until the app sets its own.
// It is small enough that all four languages fit on one phone screen.
// The message is visible from the first moment. Only its question "Nothing happens?" waits for 8 seconds.
const WAITING_STYLE = `
:where(html) { background: #eaf4f1; }
.waiting { max-width: 34rem; margin: auto; padding: 0.5rem 1rem; font: 17px/1.45 system-ui, sans-serif; text-align: center; color: #1f2933; }
.waiting div { padding: 0.35rem 0; }
.waiting p { margin: 0 0 0.35rem; }
.waiting a { display: inline-block; padding: 0.65rem 1.4rem; font-weight: 700; text-decoration: none; color: #fff; background: #0f4c4a; border-radius: 14px; }
.waiting .stuck { animation: appear 1ms 8s backwards; }
@keyframes appear { from { opacity: 0; } }
`

// Our promise is "no outside requests". This rule makes the browser itself enforce it:
// scripts, styles, fonts, images and connections may only come from our own files.
// The "sha256" is the fingerprint of the style above: the browser accepts this one text inside the page and no other.
const CONTENT_RULE = [
  "default-src 'none'", "script-src 'self'", `style-src 'self' 'sha256-${createHash('sha256').update(WAITING_STYLE).digest('base64')}'`, "img-src 'self' data:",
  "font-src 'self'", "connect-src 'self'", "manifest-src 'self'", "worker-src 'self'",
  "base-uri 'none'", "form-action 'none'",
].join('; ')

const addContentRule: Plugin = {
  name: 'add-content-rule',
  apply: 'build', // the development server needs inline scripts, so only the built site gets it
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CONTENT_RULE }, injectTo: 'head-prepend' },
  ],
}

/**
 * What people see until the app itself has arrived. With slow internet that takes a while, and if the connection
 * breaks off, it never arrives. Then this message explains it, instead of an empty page. It is part of the start page
 * and needs no JavaScript. We do not know the language yet, so it uses all four. React replaces it when the app starts.
 */
const waitingMessage: Plugin = {
  name: 'waiting-message',
  transformIndexHtml(page) {
    const message = Object.entries({ en, ta, hi, ml }).map(([lang, { app }]) =>
      `<div lang="${lang}"><p>${app.opening}</p><p class="stuck">${app.stuck}</p><a href="./">${app.tryAgain}</a></div>`).join('')
    // "async" means: the page is ready without this file, even if the file never comes.
    // Such a script may run at once, so it stands after the message, where the place for the app already exists.
    const script = page.match(/<script type="module"[^>]*src="\.\/assets\/[^>]*><\/script>/)?.[0] ?? '' // only in the built site
    return {
      html: page.replace(script, '').replace('<div id="root"></div>',
        `<div id="root"><div class="waiting">${message}</div></div>${script.replace('<script', '<script async')}`),
      tags: [{ tag: 'style', children: WAITING_STYLE, injectTo: 'head' }], // after the content rule, so that the rule checks it
    }
  },
}

/**
 * Installing and offline mode. The build writes two extra files:
 *  - manifest.webmanifest: the app's name, icon and colours, so a phone or laptop can install it
 *  - sw.js, the "service worker": it stores all files of the app on the first visit and serves them
 *    from the device afterwards. It stores only the app's own files, never the user's answers.
 */
const installAndOffline = (mode: string) => VitePWA({
  disable: mode === 'app', // the Windows and Android apps already contain all files
  // A new version waits until the app is closed. Loading it at once would wipe the user's answers.
  registerType: 'prompt',
  injectRegister: false, // src/start.tsx starts the service worker, after the app has appeared
  manifest: {
    name: 'Scheme Helper',
    short_name: 'Scheme Helper',
    description: 'A student project that suggests government welfare schemes a family can check.',
    lang: 'en',
    start_url: './#/start', // the installed app opens straight into the assistant
    scope: './',
    display: 'standalone',
    theme_color: '#0F4C4A',
    background_color: '#EAF4F1',
    icons: [
      { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  },
  includeManifestIcons: false, // the pattern below already includes them
  workbox: {
    globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
    clientsClaim: true, // works from the very first visit, not only from the second
  },
})

export default defineConfig(({ mode }) => ({
  base: './', // relative links, so the site works in any folder and inside the Windows and Android apps
  plugins: [react(), addContentRule, waitingMessage, installAndOffline(mode)],
  // Do not watch the thousands of Python files in .venv: that froze the development server.
  server: { watch: { ignored: ['**/.venv/**', '**/docs/**', '**/desktop/**', '**/android/**'] } },
  build: {
    target: ['chrome87', 'edge88', 'firefox90', 'safari15'], // older phones too
    assetsInlineLimit: 0,
  },
  test: {
    environment: 'jsdom',
    setupFiles: 'tests/setup.ts',
    include: ['tests/**/*.test.{ts,tsx}'],
    maxWorkers: 2, // keeps memory use low on a small laptop
  },
}))
