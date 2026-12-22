/**
 * TradeUp Desktop — Electron Preload Script
 * Secure context bridge: exposes safe desktop APIs to the renderer
 * without granting full Node.js access (contextIsolation: true).
 */

const { contextBridge, ipcRenderer } = require('electron');

// Whitelist of allowed IPC channels the renderer can listen to
const allowedReceiveChannels = [
  'navigate-to',
  'open-rfq-modal',
  'focus-search',
  'window-state-change'
];

// Expose the desktop API bridge to window.electronAPI
contextBridge.exposeInMainWorld('electronAPI', {
  // ─── Platform Detection ───────────────────────────────────────────────
  getPlatformInfo: () => ipcRenderer.invoke('get-platform-info'),

  // ─── Window Controls ─────────────────────────────────────────────────
  minimizeWindow: () => ipcRenderer.send('window-minimize'),
  maximizeWindow: () => ipcRenderer.send('window-maximize'),
  closeWindow: () => ipcRenderer.send('window-close'),

  // ─── Desktop Notifications ───────────────────────────────────────────
  showNotification: (title, body) =>
    ipcRenderer.invoke('show-notification', { title, body }),

  // ─── External URL Handler ─────────────────────────────────────────────
  openExternal: (url) => ipcRenderer.invoke('open-external', url),

  // ─── Proforma Invoice Native Save ────────────────────────────────────
  saveInvoice: (htmlContent) =>
    ipcRenderer.invoke('save-invoice', htmlContent),

  // ─── Safe IPC Event Listener ─────────────────────────────────────────
  onMessage: (channel, callback) => {
    if (allowedReceiveChannels.includes(channel)) {
      const subscription = (_event, ...args) => callback(...args);
      ipcRenderer.on(channel, subscription);
      // Return cleanup function
      return () => ipcRenderer.removeListener(channel, subscription);
    }
  }
});
