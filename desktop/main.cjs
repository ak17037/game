// Horizon Run as a Windows program. It shows the same pages as the web site, from
// files inside the program, and makes Chromium draw on the fast graphics card: in a
// browser, laptops with two of them give a page the slow one.
const { app, BrowserWindow, Menu, net, protocol, shell } = require('electron');
const path = require('node:path');
const { existsSync } = require('node:fs');
const { pathToFileURL } = require('node:url');

app.commandLine.appendSwitch('force_high_performance_gpu');
app.commandLine.appendSwitch('ignore-gpu-blocklist');

// packed: the site lies beside this file; from the repository: in public/ (npm run build)
const packed = path.join(__dirname, 'site'), SITE = existsSync(packed) ? packed : path.join(__dirname, '..', 'public');
const HOME = 'app://game/index.html';

// an address of its own, treated like https: fetch, WebAssembly and saved games work
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);

function serve(request) {
  const url = new URL(request.url), file = path.normalize(path.join(SITE, decodeURIComponent(url.pathname)));
  if (url.host !== 'game' || !file.startsWith(SITE + path.sep)) return new Response('Not found', { status: 404 });
  return net.fetch(pathToFileURL(file).toString()).catch(() => new Response('Not found', { status: 404 }));
}

function open() {
  const win = new BrowserWindow({
    width: 1600, height: 900, minWidth: 960, minHeight: 540, fullscreen: !process.argv.includes('--windowed'), show: false, backgroundColor: '#08090c', title: 'Horizon Run', icon: path.join(__dirname, 'icon.ico'),
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false },
  });
  win.once('ready-to-show', () => win.show());
  win.on('page-title-updated', (e) => e.preventDefault()); // the pages' titles are written for the web
  win.webContents.on('before-input-event', (e, key) => {
    if (key.type !== 'keyDown' || key.isAutoRepeat) return;
    if (key.key === 'F11' || (key.alt && key.key === 'Enter')) { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
  // the game never leaves its own pages; a web link opens in the browser
  win.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('app://game/')) { e.preventDefault(); if (url.startsWith('https://')) shell.openExternal(url); } });
  win.loadURL(HOME);
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { const w = BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
  app.whenReady().then(() => { Menu.setApplicationMenu(null); protocol.handle('app', serve); open(); });
  app.on('window-all-closed', () => app.quit());
}
