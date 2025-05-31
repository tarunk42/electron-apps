const { app, BrowserWindow, ipcMain, session } = require('electron');

let poseWin, avatarWin;

function createWindows () {
  // --- Pose / camera ---
  poseWin = new BrowserWindow({
    title: 'PoseCam',
    width: 800, height: 600,
    webPreferences: { nodeIntegration: true, contextIsolation: false, webSecurity: false }
  });
  poseWin.loadFile('pose.html');

  // --- 3-D avatar ---
  avatarWin = new BrowserWindow({
    title: 'Avatar3D',
    width: 800, height: 600,
    x: 660, // place besides the first window
    webPreferences: { nodeIntegration: true, contextIsolation: false }
  });
  avatarWin.loadFile('avatar.html');

  // relay landmarks
  ipcMain.on('pose-data', (_evt, data) => {
    if (avatarWin && !avatarWin.isDestroyed()) {
      avatarWin.webContents.send('pose-data', data);
    }
  });
}

app.whenReady().then(() => {
  // auto-grant webcam
  session.defaultSession.setPermissionRequestHandler((_wc, perm, cb) => cb(perm === 'media'));
  createWindows();
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
