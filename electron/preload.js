const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('columbarioApi', {
  onChanged: (callback) => {
    const listener = (_event, payload) => callback(payload);
    ipcRenderer.on('db:changed', listener);
    return () => ipcRenderer.removeListener('db:changed', listener);
  },
  query: (sql, params) => ipcRenderer.invoke('db:query', sql, params),
  execute: (sql, params) => ipcRenderer.invoke('db:execute', sql, params),
  exportBackup: () => ipcRenderer.invoke('backup:export'),
  restoreBackup: () => ipcRenderer.invoke('backup:restore'),
  setTitleBarTheme: (isDark) => ipcRenderer.send('window:set-theme', isDark),
});
