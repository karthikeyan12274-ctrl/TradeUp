/**
 * TradeUp Desktop — Electron Renderer Integration
 * Detects Electron environment, sets up native desktop sidebar,
 * custom title bar controls, IPC navigation, and native invoice saving.
 */

class TradeUpDesktop {
  constructor() {
    this.isElectron = typeof window.electronAPI !== 'undefined';
    this.platform = null;
    this.activeSidebarItem = 'home';
    this.sidebarItems = [
      { id: 'home',     label: 'Dashboard',          icon: 'layout-dashboard', href: null },
      { id: 'catalog',  label: 'Wholesale Catalog',  icon: 'package-2',        href: '#productCatalogSection' },
      { id: 'tracking', label: 'Freight Radar',      icon: 'ship',             href: '#trackingSection',  badge: 'LIVE' },
      { id: 'payments', label: 'Payments & Escrow',  icon: 'shield-check',     href: '#paymentsSection' },
      { id: 'rfq',      label: 'Post RFQ',           icon: 'file-plus',        href: null, special: 'rfq' },
      { id: 'settings', label: 'Settings',           icon: 'settings',         href: null }
    ];

    if (this.isElectron) {
      this.init();
    }
  }

  async init() {
    const info = await window.electronAPI.getPlatformInfo();
    this.platform = info.platform;

    // Add body class identifiers for CSS targeting
    document.body.classList.add('is-electron');
    document.body.classList.add(`platform-${this.platform}`);

    this.buildTitleBar();
    this.buildSidebar();
    this.setupIPCListeners();
    this.enhanceInvoiceButtons();
    this.setupKeyboardShortcuts();

    console.info(`[TradeUp Desktop] Running on ${this.platform} | Electron v${info.version}`);
  }

  // ─── Custom Title Bar (Windows / Linux) ─────────────────────────────────
  buildTitleBar() {
    if (this.platform === 'darwin') return; // macOS has native traffic lights

    const bar = document.createElement('div');
    bar.className = 'titlebar';
    bar.id = 'customTitleBar';

    bar.innerHTML = `
      <div class="titlebar-app-info">
        <div class="titlebar-icon">📦</div>
        <span>TradeUp B2B Desktop</span>
      </div>
      <div class="titlebar-controls">
        <button class="titlebar-btn minimize" id="tbMin" title="Minimize">
          <svg width="10" height="1" viewBox="0 0 10 1"><rect width="10" height="1" fill="currentColor"/></svg>
        </button>
        <button class="titlebar-btn maximize" id="tbMax" title="Maximize">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><rect x="0.5" y="0.5" width="9" height="9" stroke="currentColor"/></svg>
        </button>
        <button class="titlebar-btn close" id="tbClose" title="Close">
          <svg width="10" height="10" viewBox="0 0 10 10"><line x1="0" y1="0" x2="10" y2="10" stroke="currentColor" stroke-width="1.2"/><line x1="10" y1="0" x2="0" y2="10" stroke="currentColor" stroke-width="1.2"/></svg>
        </button>
      </div>
    `;

    document.body.prepend(bar);

    document.getElementById('tbMin')?.addEventListener('click', () => window.electronAPI.minimizeWindow());
    document.getElementById('tbMax')?.addEventListener('click', () => window.electronAPI.maximizeWindow());
    document.getElementById('tbClose')?.addEventListener('click', () => window.electronAPI.closeWindow());

    // Update maximize icon based on window state
    window.electronAPI.onMessage('window-state-change', ({ isMaximized }) => {
      const maxBtn = document.getElementById('tbMax');
      if (maxBtn) {
        maxBtn.innerHTML = isMaximized
          ? `<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><rect x="2" y="0" width="8" height="8" stroke="currentColor"/><rect x="0" y="2" width="8" height="8" stroke="currentColor" fill="#060911"/></svg>`
          : `<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><rect x="0.5" y="0.5" width="9" height="9" stroke="currentColor"/></svg>`;
      }
    });
  }

  // ─── Desktop Left Sidebar ────────────────────────────────────────────────
  buildSidebar() {
    const sidebar = document.createElement('nav');
    sidebar.className = 'desktop-sidebar';
    sidebar.id = 'desktopSidebar';
    sidebar.setAttribute('aria-label', 'Desktop navigation');

    sidebar.innerHTML = `
      <div class="sidebar-brand">
        <div class="sidebar-logo">📦</div>
        <div class="sidebar-brand-text">Trade<span>Up</span></div>
      </div>

      <div class="desktop-quick-bar">
        <div class="quick-search-box" id="sidebarSearchTrigger">
          <i data-lucide="search" style="width:14px; color:var(--text-muted);"></i>
          <span>Quick search...</span>
          <kbd>⌘K</kbd>
        </div>
      </div>

      <div class="sidebar-section-label">MARKETPLACE</div>

      <a class="sidebar-nav-item active" data-nav-id="home" href="#" id="sidebarHome">
        <i data-lucide="layout-dashboard"></i> Dashboard
      </a>
      <a class="sidebar-nav-item" data-nav-id="catalog" href="#productCatalogSection" id="sidebarCatalog">
        <i data-lucide="package-2"></i> Wholesale Catalog
      </a>
      <a class="sidebar-nav-item" data-nav-id="tracking" href="#trackingSection" id="sidebarTracking">
        <i data-lucide="ship"></i> Freight Radar
        <span class="sidebar-live-badge">LIVE</span>
      </a>
      <a class="sidebar-nav-item" data-nav-id="payments" href="#paymentsSection" id="sidebarPayments">
        <i data-lucide="shield-check"></i> Payments & Escrow
      </a>

      <div class="sidebar-divider"></div>

      <div class="sidebar-section-label">ACTIONS</div>

      <a class="sidebar-nav-item rfq-action" data-nav-id="rfq" href="#" id="sidebarRfq">
        <i data-lucide="file-plus"></i> Post New RFQ
      </a>

      <div class="sidebar-divider"></div>

      <div class="sidebar-section-label">ACCOUNT</div>

      <a class="sidebar-nav-item" data-nav-id="orders" href="#" id="sidebarOrders">
        <i data-lucide="clipboard-list"></i> Active Orders
        <span class="sidebar-badge">3</span>
      </a>
      <a class="sidebar-nav-item" data-nav-id="suppliers" href="#" id="sidebarSuppliers">
        <i data-lucide="building-2"></i> Saved Suppliers
      </a>

      <div class="sidebar-footer">
        <div class="sidebar-user-card">
          <div class="user-avatar">G</div>
          <div class="user-info">
            <div class="user-name">Global Procurement</div>
            <div class="user-role">Enterprise Account</div>
          </div>
          <i data-lucide="chevrons-up-down" style="width:16px; color:var(--text-muted);"></i>
        </div>
      </div>
    `;

    document.body.prepend(sidebar);

    // Wire up sidebar navigation clicks
    sidebar.querySelectorAll('.sidebar-nav-item[data-nav-id]').forEach(item => {
      item.addEventListener('click', (e) => {
        const navId = item.getAttribute('data-nav-id');

        if (navId === 'rfq') {
          e.preventDefault();
          if (window.app) window.app.openRfqModal();
          return;
        }
        if (navId === 'home') {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        if (navId === 'orders' || navId === 'suppliers') {
          e.preventDefault();
          if (window.app) window.app.showToast('Feature coming in next release — TradeUp Desktop v1.1', 'info');
          return;
        }

        this.setActiveSidebarItem(navId);
      });
    });

    // Quick search trigger
    document.getElementById('sidebarSearchTrigger')?.addEventListener('click', () => {
      const input = document.getElementById('globalSearchInput');
      if (input) {
        input.focus();
        input.select();
      }
    });

    lucide.createIcons();
  }

  setActiveSidebarItem(id) {
    this.activeSidebarItem = id;
    document.querySelectorAll('.sidebar-nav-item[data-nav-id]').forEach(item => {
      item.classList.toggle('active', item.getAttribute('data-nav-id') === id);
    });
  }

  // ─── IPC Navigation Messages from Main Process ──────────────────────────
  setupIPCListeners() {
    window.electronAPI.onMessage('navigate-to', (section) => {
      this.setActiveSidebarItem(section);
      const sectionMap = {
        home:     null,
        catalog:  '#productCatalogSection',
        tracking: '#trackingSection',
        payments: '#paymentsSection'
      };
      const target = sectionMap[section];
      if (target) {
        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
      } else if (section === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    window.electronAPI.onMessage('open-rfq-modal', () => {
      if (window.app) window.app.openRfqModal();
    });

    window.electronAPI.onMessage('focus-search', () => {
      const input = document.getElementById('globalSearchInput');
      input?.focus();
      input?.select();
    });
  }

  // ─── Enhance Proforma Invoice with Native File Save ──────────────────────
  enhanceInvoiceButtons() {
    // Observe for the invoice preview container rendering
    const observer = new MutationObserver(() => {
      const preview = document.getElementById('invoicePreviewContainer');
      if (preview && preview.classList.contains('active') && !preview.querySelector('.btn-native-save')) {
        const existingPrintBtn = preview.querySelector('button[onclick*="print"]');
        if (existingPrintBtn) {
          const saveBtn = document.createElement('button');
          saveBtn.className = 'btn-native-save';
          saveBtn.innerHTML = `
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Save as HTML File
          `;
          saveBtn.addEventListener('click', async () => {
            const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>TradeUp Proforma Invoice</title><style>body{font-family:sans-serif;padding:40px;color:#1e293b;background:#fff;}</style></head><body>${preview.innerHTML}</body></html>`;
            const result = await window.electronAPI.saveInvoice(html);
            if (result.success && window.app) {
              window.app.showToast(`Proforma Invoice saved to ${result.path}`, 'success');
            }
          });
          existingPrintBtn.parentElement.insertBefore(saveBtn, existingPrintBtn);
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }

  // ─── Global Keyboard Shortcuts ───────────────────────────────────────────
  setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Cmd/Ctrl + K → Focus search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const input = document.getElementById('globalSearchInput');
        input?.focus();
        input?.select();
      }
      // Cmd/Ctrl + R → Open RFQ (Electron intercepts F5 reload so use R)
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'R') {
        e.preventDefault();
        if (window.app) window.app.openRfqModal();
      }
    });
  }
}

// Bootstrap desktop integration after DOM and app are ready
window.addEventListener('DOMContentLoaded', () => {
  window.tradeupDesktop = new TradeUpDesktop();
});
