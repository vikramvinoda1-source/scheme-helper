/*
 * The Windows app. Electron is a browser window without a browser around it: this file opens one
 * window and shows the same website files (in the "app" folder) that are also online.
 * The questions, the AI and the languages are all inside those files. Nothing here knows the answers.
 */
import { app, BrowserWindow, Menu, protocol, session, shell } from 'electron'
import { readFile } from 'node:fs/promises'
import { basename, extname, join, normalize, sep } from 'node:path'
import { removeLeftovers } from './leftovers.js'
import { mayOpenOutside } from './links.js'

const FILES = join(import.meta.dirname, 'app')
const HOME = 'app://scheme-helper/index.html'
const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2',
}

// Our files get their own address, app://scheme-helper/. Electron advises this instead of file://,
// because a file:// page could read every file on the computer. This one can read only our folder.
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true } }])

async function sendFile(request) {
  const file = normalize(join(FILES, decodeURIComponent(new URL(request.url).pathname)))
  const type = TYPES[extname(file)]
  if (!file.startsWith(FILES + sep) || !type) return new Response('Not found', { status: 404 })
  try {
    return new Response(await readFile(file), { headers: { 'content-type': type } })
  } catch {
    return new Response('Not found', { status: 404 })
  }
}

function openOutside(address) {
  if (mayOpenOutside(address)) void shell.openExternal(address)
}

/**
 * "Delete my answers" empties the page's storage. But the storage file on the disk would keep the old
 * words for some time, like a pencil mark that was only crossed out. So whenever the storage has become
 * empty, we let Electron write a new, clean file. If the user chose "Remember", nothing is touched.
 */
let mayHoldOldAnswers = true // also true after a start, in case the computer was switched off suddenly
async function cleanStorageFile(page) {
  const saved = await page.executeJavaScript('localStorage.length')
  if (saved > 0) mayHoldOldAnswers = true
  else if (mayHoldOldAnswers) {
    await session.defaultSession.clearStorageData({ storages: ['localstorage'] })
    mayHoldOldAnswers = false
  }
}

function createWindow() {
  const window = new BrowserWindow({
    width: 1100,
    height: 800,
    minWidth: 340,
    minHeight: 480,
    title: 'Scheme Helper',
    backgroundColor: '#EAF4F1',
    show: false, // wait until the first screen is drawn, so nobody sees an empty window
    webPreferences: {
      sandbox: true, // the page cannot touch the computer
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false, // the spell checker would download word lists from Google
      devTools: false,
    },
  })
  window.once('ready-to-show', () => window.show())
  // Official links open in the user's normal browser. The app window itself never leaves our files.
  window.webContents.setWindowOpenHandler(({ url }) => { openOutside(url); return { action: 'deny' } })
  window.webContents.on('will-navigate', (event) => {
    if (event.url.startsWith(HOME)) return
    event.preventDefault()
    openOutside(event.url)
  })
  // Check after every change of screen, and once more before the window closes.
  window.webContents.on('did-finish-load', () => void cleanStorageFile(window.webContents))
  window.webContents.on('did-navigate-in-page', () => void cleanStorageFile(window.webContents))
  window.on('close', (event) => {
    if (!mayHoldOldAnswers) return
    event.preventDefault()
    void cleanStorageFile(window.webContents).finally(() => window.destroy())
  })
  void window.loadURL(HOME)
}

/** A small menu, shown only after pressing Alt. It gives the usual keys for zoom and full screen (projector). */
const menu = Menu.buildFromTemplate([{
  label: 'View',
  submenu: [
    { role: 'zoomIn', accelerator: 'CommandOrControl+=' },
    { role: 'zoomIn', accelerator: 'CommandOrControl+Plus', visible: false, acceleratorWorksWhenHidden: true },
    { role: 'zoomOut' }, { role: 'resetZoom' }, { role: 'togglefullscreen' },
    { type: 'separator' }, { role: 'quit' },
  ],
}])

function start() {
  protocol.handle('app', sendFile)
  // Our promise is "no outside requests", so the whole internet is blocked for this window.
  session.defaultSession.webRequest.onBeforeRequest(
    { urls: ['http://*/*', 'https://*/*', 'ws://*/*', 'wss://*/*'] },
    (_request, answer) => answer({ cancel: true }),
  )
  // The app never needs the camera, microphone, location or notifications.
  session.defaultSession.setPermissionRequestHandler((_page, _permission, answer) => answer(false))
  session.defaultSession.setPermissionCheckHandler(() => false)
  Menu.setApplicationMenu(menu)
  createWindow()
  // Only the portable .exe sets this name. In all other cases there is nothing to tidy up.
  if (process.env.PORTABLE_EXECUTABLE_DIR) void removeLeftovers(app.getPath('temp'), basename(process.execPath)).catch(() => {})
}

if (app.requestSingleInstanceLock()) {
  app.on('second-instance', () => { // somebody started the app again: show the open window
    const [window] = BrowserWindow.getAllWindows()
    if (window?.isMinimized()) window.restore()
    window?.focus()
  })
  app.on('window-all-closed', () => app.quit())
  void app.whenReady().then(start)
} else {
  app.quit()
}
