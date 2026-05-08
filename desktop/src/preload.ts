import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
  openTerminal: (cwd: string) => ipcRenderer.invoke('open-terminal', cwd),
  onMenuClone: (callback: (path: string) => void) => ipcRenderer.on('menu:clone', (_, path) => callback(path)),
  platform: process.platform,
});
