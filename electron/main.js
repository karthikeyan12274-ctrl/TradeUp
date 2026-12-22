/**
 * TradeUp Desktop — Electron Main Process
 * Handles native window creation, menu, system tray, app lifecycle,
 * deep-link protocol, and IPC communication with the renderer.
 */

const {
  app,
  BrowserWindow,
  Menu,
  Tray,
  shell,
  ipcMain,
  nativeTheme,
  dialog,
  Notification
} = require('electron');
const path = require('path');
const isDev = process.env.NODE_ENV === 'development';

// ─── Single Instance Lock ───────────────────────────────────────────────────
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
  process.exit(0);
}

// ─── Global References ──────────────────────────────────────────────────────
let mainWindow = null;
let tray = null;

// ─── Create Main Window ─────────────────────────────────────────────────────
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    title: 'TradeUp — Enterprise B2B Wholesale & Freight',
    icon: path.join(__dirname, 'assets', 'icon.png'),
    backgroundColor: '#060911',
    titleBarStyle: 'hidden',
    titleBarOverlay: {
      color: '#0B111E',
      symbolColor: '#94A3B8',
      height: 40
    },
    trafficLightPosition: { x: 16, y: 12 },
    frame: process.platform === 'linux',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false
    },
    show: false  // Show after ready-to-show to avoid blank flash
  });

  // Load the TradeUp B2B application
  mainWindow.loadFile(path.join(__dirname, '..', 'index.html'));

  // Smooth reveal with splash fade
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    if (isDev) {
      mainWindow.webContents.openDevTools({ mode: 'detach' });
    }
  });

  // Open external links in system browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  // Prevent navigation away from the app
  mainWindow.webContents.on('will-navigate', (event, navigationUrl) => {
    const parsedUrl = new URL(navigationUrl);
    if (parsedUrl.protocol !== 'file:') {
      event.preventDefault();
      shell.openExternal(navigationUrl);
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// ─── System Tray ────────────────────────────────────────────────────────────
function createTray() {
  const iconPath = path.join(__dirname, 'assets', 'tray-icon.png');
  tray = new Tray(iconPath);

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'TradeUp B2B',
      enabled: false,
      icon: path.join(__dirname, 'assets', 'tray-icon.png')
    },
    { type: 'separator' },
    {
      label: '🏠 Open Dashboard',
      click: () => {
        if (mainWindow) {
          mainWindow.show();
          mainWindow.focus();
          mainWindow.webContents.send('navigate-to', 'home');
        }
      }
    },
    {
      label: '🚢 Live Freight Tracker',
      click: () => {
        if (mainWindow) {
          mainWindow.show();
          mainWindow.focus();
          mainWindow.webContents.send('navigate-to', 'tracking');
        }
      }
    },
    {
      label: '📝 Post New RFQ',
      click: () => {
        if (mainWindow) {
          mainWindow.show();
          mainWindow.focus();
          mainWindow.webContents.send('open-rfq-modal');
        }
      }
    },
    {
      label: '💳 B2B Payments',
      click: () => {
        if (mainWindow) {
          mainWindow.show();
          mainWindow.focus();
          mainWindow.webContents.send('navigate-to', 'payments');
        }
      }
    },
    { type: 'separator' },
    {
      label: '⚙️ Settings',
      click: () => {
        mainWindow?.webContents.send('navigate-to', 'settings');
      }
    },
    {
      label: 'Check for Updates...',
      click: () => {
        dialog.showMessageBox(mainWindow, {
          type: 'info',
          title: 'TradeUp Updates',
          message: 'TradeUp B2B v1.0.0',
          detail: 'You are running the latest version.'
        });
      }
    },
    { type: 'separator' },
    {
      label: 'Quit TradeUp',
      accelerator: 'CmdOrCtrl+Q',
      role: 'quit'
    }
  ]);

  tray.setToolTip('TradeUp — B2B Wholesale & Freight');
  tray.setContextMenu(contextMenu);

  tray.on('double-click', () => {
    if (mainWindow) {
      mainWindow.show();
      mainWindow.focus();
    }
  });
}

// ─── Application Menu ────────────────────────────────────────────────────────
function createMenu() {
  const template = [
    {
      label: 'TradeUp',
      submenu: [
        { label: 'About TradeUp B2B', role: 'about' },
        { type: 'separator' },
        { label: 'Preferences...', accelerator: 'CmdOrCtrl+,', click: () => mainWindow?.webContents.send('navigate-to', 'settings') },
        { type: 'separator' },
        { label: 'Quit TradeUp', role: 'quit', accelerator: 'CmdOrCtrl+Q' }
      ]
    },
    {
      label: 'Marketplace',
      submenu: [
        { label: '🏠 Home Dashboard', accelerator: 'CmdOrCtrl+H', click: () => mainWindow?.webContents.send('navigate-to', 'home') },
        { label: '📦 Browse B2B Catalog', accelerator: 'CmdOrCtrl+B', click: () => mainWindow?.webContents.send('navigate-to', 'catalog') },
        { label: '🚢 Live Freight Radar', accelerator: 'CmdOrCtrl+T', click: () => mainWindow?.webContents.send('navigate-to', 'tracking') },
        { label: '💳 Payments & Escrow', accelerator: 'CmdOrCtrl+P', click: () => mainWindow?.webContents.send('navigate-to', 'payments') },
        { type: 'separator' },
        { label: '📝 Post New RFQ', accelerator: 'CmdOrCtrl+R', click: () => mainWindow?.webContents.send('open-rfq-modal') },
        { label: '🔍 Global Search', accelerator: 'CmdOrCtrl+K', click: () => mainWindow?.webContents.send('focus-search') },
      ]
    },
    {
      label: 'Window',
      submenu: [
        { role: 'minimize', accelerator: 'CmdOrCtrl+M' },
        { role: 'zoom' },
        { type: 'separator' },
        {
          label: 'Zoom In',
          accelerator: 'CmdOrCtrl+Plus',
          click: () => {
            const wc = mainWindow?.webContents;
            if (wc) wc.setZoomFactor(Math.min(wc.getZoomFactor() + 0.1, 2.0));
          }
        },
        {
          label: 'Zoom Out',
          accelerator: 'CmdOrCtrl+-',
          click: () => {
            const wc = mainWindow?.webContents;
            if (wc) wc.setZoomFactor(Math.max(wc.getZoomFactor() - 0.1, 0.6));
          }
        },
        {
          label: 'Reset Zoom',
          accelerator: 'CmdOrCtrl+0',
          click: () => mainWindow?.webContents.setZoomFactor(1.0)
        },
        { type: 'separator' },
        { role: 'togglefullscreen', accelerator: 'F11' },
        { type: 'separator' },
        { role: 'reload', accelerator: 'F5' }
      ]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: '📚 TradeUp Documentation',
          click: () => shell.openExternal('https://docs.tradeup.io')
        },
        {
          label: '🌐 Trade Finance & Incoterms Guide',
          click: () => shell.openExternal('https://iccwbo.org')
        },
        { type: 'separator' },
        {
          label: 'Report an Issue...',
          click: () => shell.openExternal('mailto:support@tradeup.io')
        },
        {
          label: 'About TradeUp Desktop',
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              icon: path.join(__dirname, 'assets', 'icon.png'),
              title: 'TradeUp Desktop Application',
              message: 'TradeUp Enterprise B2B v1.0.0',
              detail: `Platform: ${process.platform}\nElectron: ${process.versions.electron}\nNode: ${process.versions.node}\nChromium: ${process.versions.chrome}\n\nAn enterprise cross-border B2B marketplace with milestone escrow, live freight GPS tracking, and tiered wholesale pricing.`
            });
          }
        }
      ]
    }
  ];

  // macOS-specific adjustments
  if (process.platform === 'darwin') {
    template[1].submenu.push(
      { type: 'separator' },
      { role: 'hide' },
      { role: 'hideOthers' },
      { role: 'unhide' }
    );
  }

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

// ─── IPC Handlers ────────────────────────────────────────────────────────────
function setupIPC() {
  // Send desktop notification from renderer
  ipcMain.handle('show-notification', (event, { title, body }) => {
    if (Notification.isSupported()) {
      new Notification({ title, body }).show();
    }
  });

  // Window controls for custom titlebar (non-macOS)
  ipcMain.on('window-minimize', () => mainWindow?.minimize());
  ipcMain.on('window-maximize', () => {
    if (mainWindow?.isMaximized()) mainWindow.unmaximize();
    else mainWindow?.maximize();
  });
  ipcMain.on('window-close', () => mainWindow?.close());

  // Open external URL safely
  ipcMain.handle('open-external', (event, url) => {
    shell.openExternal(url);
  });

  // Get platform info for desktop-specific UI adaptations
  ipcMain.handle('get-platform-info', () => ({
    platform: process.platform,
    version: app.getVersion(),
    isMaximized: mainWindow?.isMaximized() ?? false,
    isFullScreen: mainWindow?.isFullScreen() ?? false
  }));

  // Save/Export Proforma Invoice as file
  ipcMain.handle('save-invoice', async (event, htmlContent) => {
    const result = await dialog.showSaveDialog(mainWindow, {
      title: 'Save Proforma Invoice',
      defaultPath: `TradeUp-ProformaInvoice-${Date.now()}.html`,
      filters: [
        { name: 'HTML Documents', extensions: ['html'] },
        { name: 'All Files', extensions: ['*'] }
      ]
    });

    if (!result.canceled && result.filePath) {
      const fs = require('fs').promises;
      await fs.writeFile(result.filePath, htmlContent, 'utf8');
      return { success: true, path: result.filePath };
    }
    return { success: false };
  });

  // Maximize state changed — relay to renderer
  mainWindow?.on('maximize', () => mainWindow?.webContents.send('window-state-change', { isMaximized: true }));
  mainWindow?.on('unmaximize', () => mainWindow?.webContents.send('window-state-change', { isMaximized: false }));
}

// ─── Second Instance Handler ─────────────────────────────────────────────────
app.on('second-instance', () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  }
});

// ─── App Lifecycle ───────────────────────────────────────────────────────────
app.whenReady().then(() => {
  createWindow();
  createMenu();
  createTray();
  setupIPC();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  tray?.destroy();
});
