const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('api', {
  // Expose IPC-safe methods here
});
