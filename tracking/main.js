const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow () {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      // ⚠️  Enabled for dev convenience. Disable for prod + use a bundler
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  win.loadFile('index.html')
  // win.webContents.openDevTools() // ← uncomment to see logs
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})