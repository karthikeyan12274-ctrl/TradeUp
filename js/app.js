/**
 * TradeUp B2B Application Controller
 * Handles interactive product catalog, tiered volume calculations, Leaflet.js live freight tracking,
 * B2B payments & escrow workflows, Proforma Invoice generation, and RFQs.
 */

class TradeUpApp {
  constructor() {
    this.currency = 'USD';
    this.activeCategory = 'all';
    this.searchQuery = '';
    this.cart = [];
    this.activeShipment = B2B_DATA.shipments[0];
    this.map = null;
    this.vesselMarker = null;
    this.routePolyline = null;
    this.selectedProductForOrder = null;
    this.orderQuantity = 1;
    this.selectedPaymentMethod = 'trade_assurance_escrow';

    this.init();
  }

  init() {
    this.renderCategories();
    this.renderProducts();
    this.renderPaymentCards();
    this.initMap();
    this.bindEvents();
    this.updateCartBadge();
  }

  // Currency Converter Formatter
  formatPrice(amountInUSD) {
    const curr = B2B_DATA.currencies[this.currency];
    const converted = amountInUSD * curr.rate;
    if (converted >= 1000) {
      return `${curr.symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
    } else if (converted < 1) {
      return `${curr.symbol}${converted.toFixed(2)}`;
    }
    return `${curr.symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  // Render Category Cards & Subnav
  renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    const subnav = document.getElementById('categorySubnav');
    const categorySelect = document.getElementById('searchCategorySelect');
    if (!grid) return;

    // Render Subnav Pills
    let subnavHtml = `<li class="subnav-item ${this.activeCategory === 'all' ? 'active' : ''}" data-category="all">
      <i data-lucide="layout-grid"></i> All Categories
    </li>`;

    // Render Search Dropdown Options
    let selectHtml = `<option value="all">All B2B Categories</option>`;

    let gridHtml = '';
    B2B_DATA.categories.forEach(cat => {
      subnavHtml += `<li class="subnav-item ${this.activeCategory === cat.id ? 'active' : ''}" data-category="${cat.id}">
        <i data-lucide="${cat.icon}"></i> ${cat.name}
      </li>`;

      selectHtml += `<option value="${cat.id}">${cat.name}</option>`;

      gridHtml += `
        <div class="category-card" data-category="${cat.id}">
          <div class="category-image-wrap">
            <img src="${cat.heroImage}" alt="${cat.name}" loading="lazy" />
            <div class="category-overlay"></div>
            <span class="category-tag">${cat.count}</span>
          </div>
          <div class="category-body">
            <h3 class="category-title">${cat.name}</h3>
            <p class="category-desc">${cat.description}</p>
            <div class="category-meta">
              <span>Avg Lead: <strong>${cat.avgLeadTime}</strong></span>
              <span>MOQ from: <strong>${cat.minMoq}</strong></span>
            </div>
          </div>
        </div>
      `;
    });

    grid.innerHTML = gridHtml;
    if (subnav) subnav.innerHTML = subnavHtml;
    if (categorySelect) categorySelect.innerHTML = selectHtml;
    lucide.createIcons();
  }

  // Render Product Catalog
  renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    let filtered = B2B_DATA.products;

    if (this.activeCategory !== 'all') {
      filtered = filtered.filter(p => p.categoryId === this.activeCategory);
    }

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.supplier.name.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: rgba(255,255,255,0.02); border-radius: 16px; border: 1px dashed rgba(255,255,255,0.1);">
          <i data-lucide="package-search" style="width: 48px; height: 48px; color: var(--text-muted); margin-bottom: 12px;"></i>
          <h3 style="font-size: 1.25rem; color: #fff;">No matching B2B wholesale listings found</h3>
          <p style="color: var(--text-secondary); margin-top: 6px;">Try adjusting your category filter or search keywords, or submit a custom RFQ.</p>
          <button class="btn btn-primary" onclick="app.openRfqModal()" style="margin-top: 18px;">
            <i data-lucide="file-text"></i> Post Custom RFQ
          </button>
        </div>
      `;
      lucide.createIcons();
      return;
    }

    grid.innerHTML = filtered.map(product => {
      const lowestPrice = product.pricingTiers[product.pricingTiers.length - 1].price;
      const basePrice = product.pricingTiers[0].price;

      return `
        <div class="product-card" data-product-id="${product.id}">
          <div class="product-thumb">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            <div class="product-tags">
              <span class="tag-badge verified"><i data-lucide="shield-check" style="width:12px;display:inline-block;vertical-align:middle;"></i> Verified Supplier</span>
              <span class="tag-badge">${product.supplier.country.split('/')[0]}</span>
            </div>
          </div>
          <div class="product-content">
            <div class="supplier-row">
              <span class="supplier-name" title="${product.supplier.name}">
                <i data-lucide="building-2" style="width:13px;"></i> ${product.supplier.name}
              </span>
              <span class="supplier-rating">
                <i data-lucide="star" style="width:13px; fill:var(--accent-amber);"></i> ${product.supplier.rating}
              </span>
            </div>

            <h3 class="product-name" title="${product.name}">${product.name}</h3>

            <div class="tiers-container">
              ${product.pricingTiers.map(t => `
                <div class="tier-row">
                  <span class="tier-qty">${t.label}</span>
                  <span class="tier-price">${this.formatPrice(t.price)}/pc</span>
                </div>
              `).join('')}
            </div>

            <div class="product-card-footer">
              <div class="moq-info">
                <span>MOQ</span>
                <strong>${product.moq.toLocaleString()} pcs</strong>
              </div>
              <div style="display: flex; gap: 6px;">
                <button class="btn btn-glass btn-sm" onclick="app.openQuickView('${product.id}')" title="Technical Specs & Samples">
                  Specs
                </button>
                <button class="btn btn-emerald btn-sm" onclick="app.openOrderModal('${product.id}')">
                  Order / Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    lucide.createIcons();
  }

  // Render Payment Suite Cards
  renderPaymentCards() {
    const container = document.getElementById('paymentMethodsContainer');
    if (!container) return;

    container.innerHTML = B2B_DATA.paymentMethods.map(pm => `
      <div class="payment-card">
        <span class="payment-badge">${pm.badge}</span>
        <div class="payment-icon">
          <i data-lucide="${this.getPaymentIcon(pm.id)}"></i>
        </div>
        <h3>${pm.name}</h3>
        <p>${pm.description}</p>
        <ul style="list-style: none; margin-bottom: 16px; font-size: 0.8rem; color: var(--text-secondary); display:flex; flex-direction:column; gap:6px;">
          ${pm.features.map(f => `
            <li style="display: flex; align-items: center; gap: 8px;">
              <i data-lucide="check-circle-2" style="width:14px; color: var(--accent-emerald);"></i> ${f}
            </li>
          `).join('')}
        </ul>
        <div class="payment-specs">
          <div class="spec-row">
            <span>Security:</span>
            <strong>${pm.riskLevel}</strong>
          </div>
          <div class="spec-row">
            <span>Fee Structure:</span>
            <strong>${pm.fee}</strong>
          </div>
          <div class="spec-row">
            <span>Settlement:</span>
            <strong>${pm.settlementTime}</strong>
          </div>
        </div>
      </div>
    `).join('');

    lucide.createIcons();
  }

  getPaymentIcon(id) {
    switch (id) {
      case 'trade_assurance_escrow': return 'shield-check';
      case 'letter_of_credit': return 'file-check';
      case 'net_terms': return 'calendar-clock';
      case 'swift_wire': return 'landmark';
      case 'corporate_card': return 'credit-card';
      default: return 'wallet';
    }
  }

  // Initialize Leaflet Map with Maritime Dark Tiles & Animated Vessel
  initMap() {
    const mapElement = document.getElementById('freightMap');
    if (!mapElement) return;

    // Center on initial shipment current position
    const curPos = this.activeShipment.currentPosition;
    this.map = L.map('freightMap', {
      center: [curPos.lat, curPos.lng],
      zoom: 3,
      minZoom: 2,
      maxZoom: 10,
      zoomControl: true
    });

    // Dark-themed tiles from CartoDB Dark Matter
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap contributors',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(this.map);

    this.renderShipmentRoute();
    this.renderShipmentSidebar();
  }

  // Render active shipment on the map
  renderShipmentRoute() {
    if (!this.map) return;

    // Clear previous layers
    if (this.routePolyline) this.map.removeLayer(this.routePolyline);
    if (this.vesselMarker) this.map.removeLayer(this.vesselMarker);
    if (this.originMarker) this.map.removeLayer(this.originMarker);
    if (this.destMarker) this.map.removeLayer(this.destMarker);

    const s = this.activeShipment;

    // Draw maritime route line with glowing dash array
    this.routePolyline = L.polyline(s.routeCoordinates, {
      color: '#3b82f6',
      weight: 3,
      dashArray: '6, 8',
      opacity: 0.85
    }).addTo(this.map);

    // Custom Icon for Port Origin
    const portIconOrigin = L.divIcon({
      className: 'custom-port-marker',
      html: `<div style="background:#10b981; width:16px; height:16px; border-radius:50%; border:3px solid #fff; box-shadow:0 0 10px #10b981;"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    this.originMarker = L.marker([s.origin.lat, s.origin.lng], { icon: portIconOrigin })
      .addTo(this.map)
      .bindPopup(`<b>Port of Origin</b><br>${s.origin.name}`);

    // Custom Icon for Port Destination
    const portIconDest = L.divIcon({
      className: 'custom-port-marker-dest',
      html: `<div style="background:#f59e0b; width:16px; height:16px; border-radius:50%; border:3px solid #fff; box-shadow:0 0 10px #f59e0b;"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    this.destMarker = L.marker([s.destination.lat, s.destination.lng], { icon: portIconDest })
      .addTo(this.map)
      .bindPopup(`<b>Port of Destination</b><br>${s.destination.name}<br>ETA: ${s.eta}`);

    // Vessel Marker with Pulsating Radar
    const vesselIcon = L.divIcon({
      className: 'vessel-marker-icon',
      html: `
        <div style="position:relative; width:44px; height:44px; display:flex; align-items:center; justify-content:center;">
          <div style="position:absolute; width:100%; height:100%; border-radius:50%; background:rgba(59,130,246,0.3); animation:pulse 2s infinite;"></div>
          <div style="width:28px; height:28px; background:linear-gradient(135deg,#2563eb,#10b981); border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid #fff; box-shadow:0 0 14px rgba(59,130,246,0.8); color:#fff; font-size:14px;">
            🚢
          </div>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [22, 22]
    });

    this.vesselMarker = L.marker([s.currentPosition.lat, s.currentPosition.lng], { icon: vesselIcon })
      .addTo(this.map)
      .bindPopup(`
        <div style="font-family: 'Plus Jakarta Sans', sans-serif; color: #1e293b; padding: 4px;">
          <b style="font-size: 13px; color: #0f172a;">${s.vesselName}</b><br>
          <span style="color:#2563eb; font-weight:600;">Status: ${s.status}</span><br>
          <span style="font-size: 11px; color:#64748b;">Speed: ${s.speedKnots} kts | Heading: ${s.heading}</span><br>
          <span style="font-size: 11px; color:#10b981; font-weight:600;">Reefer Temp: ${s.temperature}</span>
        </div>
      `);

    // Pan map smoothly to route bounds
    this.map.fitBounds(this.routePolyline.getBounds(), { padding: [50, 50] });
  }

  // Render Telemetry and Milestones in Tracking Sidebar
  renderShipmentSidebar() {
    const s = this.activeShipment;
    const sidebar = document.getElementById('shipmentSidebar');
    if (!sidebar) return;

    sidebar.innerHTML = `
      <div class="vessel-info-card">
        <h4>
          <span>${s.vesselName}</span>
          <span class="pulse-dot"></span>
        </h4>
        <div style="font-size: 0.775rem; color: var(--text-muted); margin-top: 4px;">
          Carrier: <strong style="color:var(--text-secondary);">${s.carrier}</strong>
        </div>
        <div style="font-size: 0.775rem; color: var(--text-muted); margin-top: 2px;">
          B/L & Container: <strong style="color:var(--accent-blue-light); font-family:var(--font-mono);">${s.containerId}</strong>
        </div>

        <div class="telemetry-grid">
          <div class="telemetry-item">
            <label>Current Speed</label>
            <span>${s.speedKnots} Knots</span>
          </div>
          <div class="telemetry-item">
            <label>Heading</label>
            <span>${s.heading}</span>
          </div>
          <div class="telemetry-item">
            <label>Cargo Reefer Temp</label>
            <span style="color:var(--accent-emerald-light);">${s.temperature}</span>
          </div>
          <div class="telemetry-item">
            <label>Estimated Arrival</label>
            <span style="color:var(--accent-amber);">${s.eta.split('(')[0]}</span>
          </div>
        </div>

        <div style="margin-top: 14px;">
          <div style="display:flex; justify-content:space-between; font-size: 0.75rem; color:var(--text-muted); margin-bottom: 4px;">
            <span>Voyage Progress</span>
            <strong style="color:#fff;">${s.progressPercent}%</strong>
          </div>
          <div style="height:6px; background:rgba(255,255,255,0.08); border-radius:4px; overflow:hidden;">
            <div style="width:${s.progressPercent}%; height:100%; background:linear-gradient(90deg, #3b82f6, #10b981); border-radius:4px;"></div>
          </div>
        </div>
      </div>

      <div class="timeline-header">
        <i data-lucide="navigation" style="width:14px; display:inline-block; vertical-align:middle;"></i> Milestone Traceability
      </div>

      <div class="milestone-stepper">
        ${s.waypoints.map(wp => `
          <div class="milestone-step ${wp.status.toLowerCase()}">
            <div class="milestone-pin"></div>
            <div class="milestone-name">${wp.name}</div>
            <div class="milestone-date">
              <span style="color:var(--text-secondary);">${wp.port}</span> • ${wp.date} ${wp.time}
            </div>
          </div>
        `).join('')}
      </div>

      <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--border-subtle); display:flex; gap: 8px;">
        <button class="btn btn-secondary btn-sm" style="flex:1;" onclick="app.downloadBillOfLading('${s.trackingNumber}')">
          <i data-lucide="download"></i> B/L Docs
        </button>
        <button class="btn btn-primary btn-sm" style="flex:1;" onclick="app.centerMapOnVessel()">
          <i data-lucide="crosshair"></i> Focus Vessel
        </button>
      </div>
    `;

    lucide.createIcons();
  }

  switchShipment(trackingNum) {
    const found = B2B_DATA.shipments.find(s => s.trackingNumber === trackingNum);
    if (!found) return;
    this.activeShipment = found;

    // Update active tab styling
    document.querySelectorAll('.shipment-tab').forEach(tab => {
      tab.classList.toggle('active', tab.getAttribute('data-shipment') === trackingNum);
    });

    this.renderShipmentRoute();
    this.renderShipmentSidebar();
    this.showToast(`Switched to Shipment ${trackingNum} (${found.vesselName})`, 'success');
  }

  centerMapOnVessel() {
    if (!this.map) return;
    const cur = this.activeShipment.currentPosition;
    this.map.flyTo([cur.lat, cur.lng], 6, { duration: 1.5 });
    if (this.vesselMarker) {
      this.vesselMarker.openPopup();
    }
  }

  // Quick View Modal for Technical Specs
  openQuickView(productId) {
    const product = B2B_DATA.products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('quickViewModal');
    const content = document.getElementById('quickViewContent');
    if (!modal || !content) return;

    content.innerHTML = `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 28px;">
        <div>
          <div style="border-radius: 12px; overflow: hidden; height: 320px; margin-bottom: 16px; border: 1px solid var(--border-subtle);">
            <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;" />
          </div>
          <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 14px;">
            <h5 style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 8px;">Compliance & Factory Certifications</h5>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              ${product.supplier.certifications.map(c => `
                <span style="background: rgba(16,185,129,0.12); color: var(--accent-emerald-light); font-size: 0.75rem; font-weight: 600; padding: 3px 10px; border-radius: 4px; border: 1px solid rgba(16,185,129,0.3);">
                  <i data-lucide="award" style="width:12px; display:inline-block; vertical-align:middle;"></i> ${c}
                </span>
              `).join('')}
            </div>
          </div>
        </div>

        <div>
          <span class="section-badge emerald">Verified Supplier Direct</span>
          <h2 style="font-family: var(--font-heading); font-size: 1.4rem; font-weight: 700; color: #fff; margin-bottom: 12px; line-height: 1.3;">
            ${product.name}
          </h2>

          <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 18px; font-size: 0.825rem; color: var(--text-secondary);">
            <span>Origin: <strong style="color: #fff;">${product.origin}</strong></span>
            <span>Incoterms: <strong style="color: var(--accent-blue-light);">${product.incoTerms}</strong></span>
            <span>Lead: <strong style="color: #fff;">${product.leadTime}</strong></span>
          </div>

          <div style="background: rgba(0,0,0,0.3); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 14px; margin-bottom: 20px;">
            <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 10px; letter-spacing: 0.05em;">Technical Specifications</h4>
            <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.825rem;">
              ${Object.entries(product.specifications).map(([key, val]) => `
                <div style="display: flex; justify-content: space-between; border-bottom: 1px dashed rgba(255,255,255,0.06); padding-bottom: 4px;">
                  <span style="color: var(--text-secondary);">${key}:</span>
                  <strong style="color: #fff; text-align: right; max-width: 60%;">${val}</strong>
                </div>
              `).join('')}
            </div>
          </div>

          <div style="display: flex; gap: 10px;">
            <button class="btn btn-secondary" onclick="app.orderSample('${product.id}')" style="flex: 1;">
              <i data-lucide="package"></i> Order Sample (${this.formatPrice(product.samplePrice)})
            </button>
            <button class="btn btn-emerald" onclick="app.openOrderModal('${product.id}'); app.closeQuickView();" style="flex: 1;">
              <i data-lucide="calculator"></i> Bulk Order & Tiers
            </button>
          </div>
        </div>
      </div>
    `;

    lucide.createIcons();
    modal.classList.add('active');
  }

  closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    if (modal) modal.classList.remove('active');
  }

  // Bulk Order & Tier Calculation Modal
  openOrderModal(productId) {
    const product = B2B_DATA.products.find(p => p.id === productId);
    if (!product) return;

    this.selectedProductForOrder = product;
    this.orderQuantity = product.moq;

    const modal = document.getElementById('orderModal');
    if (!modal) return;

    document.getElementById('orderModalTitle').textContent = `B2B Order Requisition: ${product.name}`;
    this.updateOrderCalculation();
    modal.classList.add('active');
  }

  closeOrderModal() {
    const modal = document.getElementById('orderModal');
    if (modal) modal.classList.remove('active');
  }

  // Calculate current tiered unit price and grand total
  calculateCurrentTier(product, qty) {
    let unitPrice = product.pricingTiers[0].price;
    for (const tier of product.pricingTiers) {
      if (qty >= tier.min) {
        unitPrice = tier.price;
      }
    }
    return unitPrice;
  }

  updateOrderCalculation() {
    const p = this.selectedProductForOrder;
    if (!p) return;

    const qty = Math.max(p.moq, parseInt(this.orderQuantity) || p.moq);
    this.orderQuantity = qty;

    const unitPrice = this.calculateCurrentTier(p, qty);
    const subtotal = unitPrice * qty;
    const freightEstimate = Math.round(subtotal * 0.045); // estimated 4.5% ocean freight
    const escrowProtectionFee = Math.round(subtotal * 0.012); // 1.2% Trade Assurance Escrow
    const grandTotal = subtotal + freightEstimate + escrowProtectionFee;

    const container = document.getElementById('orderModalBody');
    if (!container) return;

    container.innerHTML = `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
        <div>
          <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-subtle); border-radius: 12px; padding: 18px; margin-bottom: 18px;">
            <h4 style="font-size: 0.9rem; font-weight: 700; color: #fff; margin-bottom: 10px;">Select Volume Quantity</h4>
            <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 14px;">Minimum Order Quantity (MOQ) for this SKU is ${p.moq.toLocaleString()} pcs.</p>
            
            <div class="qty-stepper">
              <button class="stepper-btn" onclick="app.adjustQty(-${p.moq})">-</button>
              <input type="number" class="qty-input" id="bulkQtyInput" value="${qty}" min="${p.moq}" onchange="app.setQty(this.value)" />
              <button class="stepper-btn" onclick="app.adjustQty(${p.moq})">+</button>
            </div>

            <div style="margin-top: 16px;">
              <label style="font-size: 0.75rem; color: var(--text-muted);">Tiered Discount Schedule:</label>
              <div style="display: flex; flex-direction: column; gap: 6px; margin-top: 6px;">
                ${p.pricingTiers.map(t => {
                  const isCurrent = (qty >= t.min && (!t.max || qty <= t.max));
                  return `
                    <div style="display:flex; justify-content:space-between; padding: 6px 10px; border-radius:6px; font-size:0.8rem; background:${isCurrent ? 'rgba(59,130,246,0.15)' : 'rgba(255,255,255,0.02)'}; border:1px solid ${isCurrent ? 'var(--accent-blue)' : 'transparent'};">
                      <span style="color:${isCurrent ? '#fff' : 'var(--text-secondary)'}; font-weight:${isCurrent ? '700' : '400'};">${t.label}</span>
                      <strong style="color:${isCurrent ? 'var(--accent-emerald-light)' : 'var(--text-muted)'}; font-family:var(--font-mono);">${this.formatPrice(t.price)}/pc</strong>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Destination Discharge Port / Country</label>
            <select class="form-control" id="orderDestinationPort">
              <option value="Port of Los Angeles, USA">Port of Los Angeles, USA (USLAX)</option>
              <option value="Port of Rotterdam, Netherlands">Port of Rotterdam, Netherlands (NLRTM)</option>
              <option value="Port of Hamburg, Germany">Port of Hamburg, Germany (DEHAM)</option>
              <option value="Jawaharlal Nehru Port (JNPT), Mumbai">Jawaharlal Nehru Port (JNPT), Mumbai (INNSA)</option>
              <option value="Port of Singapore">Port of Singapore (SGSIN)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Preferred Incoterm</label>
            <select class="form-control" id="orderIncoterm">
              <option value="FOB">FOB - Free on Board (Buyer Arranges Vessel)</option>
              <option value="CIF" selected>CIF - Cost, Insurance & Freight (Seller Arranges Shipping)</option>
              <option value="DDP">DDP - Delivered Duty Paid (Door-to-Door Cleared)</option>
              <option value="EXW">EXW - Ex Works (Factory Pick-up)</option>
            </select>
          </div>
        </div>

        <div>
          <div class="form-group">
            <label class="form-label">Select B2B Settlement Mechanism</label>
            <div style="display:flex; flex-direction:column; gap:8px;">
              ${B2B_DATA.paymentMethods.map(pm => `
                <label style="display:flex; align-items:flex-start; gap:10px; padding:10px 14px; background:rgba(255,255,255,0.03); border:1px solid ${this.selectedPaymentMethod === pm.id ? 'var(--accent-emerald)' : 'var(--border-subtle)'}; border-radius:8px; cursor:pointer;">
                  <input type="radio" name="orderPaymentMethod" value="${pm.id}" ${this.selectedPaymentMethod === pm.id ? 'checked' : ''} onchange="app.setPaymentMethod('${pm.id}')" style="margin-top:4px;" />
                  <div>
                    <strong style="font-size:0.85rem; color:#fff; display:block;">${pm.name}</strong>
                    <span style="font-size:0.75rem; color:var(--text-muted);">${pm.settlementTime} • ${pm.fee}</span>
                  </div>
                </label>
              `).join('')}
            </div>
          </div>

          <div style="background: rgba(0,0,0,0.3); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 16px; margin-top: 16px;">
            <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:6px;">
              <span style="color:var(--text-secondary);">Base Cargo Subtotal (${qty.toLocaleString()} units @ ${this.formatPrice(unitPrice)}):</span>
              <strong style="color:#fff; font-family:var(--font-mono);">${this.formatPrice(subtotal)}</strong>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:6px;">
              <span style="color:var(--text-secondary);">Ocean Freight & Maritime Insurance (Est. CIF):</span>
              <strong style="color:#fff; font-family:var(--font-mono);">${this.formatPrice(freightEstimate)}</strong>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:12px;">
              <span style="color:var(--text-secondary);">Trade Assurance Escrow Coverage:</span>
              <strong style="color:var(--accent-emerald-light); font-family:var(--font-mono);">${this.formatPrice(escrowProtectionFee)}</strong>
            </div>
            <div style="border-top:1px solid var(--border-subtle); padding-top:10px; display:flex; justify-content:space-between; align-items:center;">
              <span style="font-weight:700; color:#fff;">Total Commercial Commitment:</span>
              <span style="font-family:var(--font-heading); font-size:1.5rem; font-weight:800; color:var(--accent-emerald-light);">${this.formatPrice(grandTotal)}</span>
            </div>
          </div>

          <div style="margin-top: 18px; display:flex; gap:10px;">
            <button class="btn btn-secondary" style="flex:1;" onclick="app.generateProformaInvoice()">
              <i data-lucide="file-spreadsheet"></i> Preview Proforma (P/I)
            </button>
            <button class="btn btn-emerald" style="flex:1;" onclick="app.confirmB2bOrder()">
              <i data-lucide="shield-check"></i> Authorize Escrow Order
            </button>
          </div>
        </div>
      </div>

      <div id="invoicePreviewContainer" class="invoice-preview-container">
        <!-- Rendered dynamically when requested -->
      </div>
    `;

    lucide.createIcons();
  }

  adjustQty(delta) {
    const p = this.selectedProductForOrder;
    if (!p) return;
    const newQty = Math.max(p.moq, (parseInt(this.orderQuantity) || p.moq) + delta);
    this.orderQuantity = newQty;
    this.updateOrderCalculation();
  }

  setQty(val) {
    const p = this.selectedProductForOrder;
    if (!p) return;
    const newQty = Math.max(p.moq, parseInt(val) || p.moq);
    this.orderQuantity = newQty;
    this.updateOrderCalculation();
  }

  setPaymentMethod(id) {
    this.selectedPaymentMethod = id;
    this.updateOrderCalculation();
  }

  // Generate Proforma Invoice layout with printable B2B details
  generateProformaInvoice() {
    const p = this.selectedProductForOrder;
    if (!p) return;

    const preview = document.getElementById('invoicePreviewContainer');
    if (!preview) return;

    const qty = this.orderQuantity;
    const unitPrice = this.calculateCurrentTier(p, qty);
    const subtotal = unitPrice * qty;
    const freight = Math.round(subtotal * 0.045);
    const fee = Math.round(subtotal * 0.012);
    const grandTotal = subtotal + freight + fee;
    const piNumber = `PI-${Math.floor(100000 + Math.random() * 900000)}`;
    const port = document.getElementById('orderDestinationPort')?.value || 'Port of Los Angeles, USA';
    const incoterm = document.getElementById('orderIncoterm')?.value || 'CIF';

    preview.innerHTML = `
      <div class="invoice-header-row">
        <div>
          <h2 style="font-family:'Outfit',sans-serif; color:#0f172a; margin-bottom:4px;">PROFORMA INVOICE</h2>
          <div style="font-family:'JetBrains Mono',monospace; font-size:0.85rem; color:#2563eb; font-weight:700;"># ${piNumber}</div>
          <div style="font-size:0.8rem; color:#64748b; margin-top:4px;">Date of Issue: Sep 08, 2026 • Valid for 14 Days</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:1.1rem; font-weight:800; color:#0f172a;">TradeUp Global Escrow Custody</div>
          <div style="font-size:0.8rem; color:#475569;">Beneficiary: ${p.supplier.name}</div>
          <div style="font-size:0.8rem; color:#475569;">Verified Supplier ID: TRD-VEND-${p.supplier.verifiedYears}Y</div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; font-size:0.8rem; margin-bottom:16px;">
        <div>
          <strong style="color:#0f172a; display:block; margin-bottom:4px;">BUYER / IMPORTER OF RECORD:</strong>
          <div>Global Enterprise Procurement Corp.</div>
          <div>Incoterms: <strong>${incoterm} (${port})</strong></div>
          <div>Settlement: <strong>${this.selectedPaymentMethod.toUpperCase().replace(/_/g, ' ')}</strong></div>
        </div>
        <div>
          <strong style="color:#0f172a; display:block; margin-bottom:4px;">ESCROW BANKING / SWIFT DETAILS:</strong>
          <div>Bank: Standard Chartered Bank (Trade Clearing Branch)</div>
          <div>SWIFT / BIC: SCBLUS33XXX</div>
          <div>Dual-Custody IBAN: US64SCBL100002938472910</div>
        </div>
      </div>

      <table class="invoice-table">
        <thead>
          <tr>
            <th>Item Description & Specs</th>
            <th>Harmonized HS Code</th>
            <th>Qty</th>
            <th>Unit Price</th>
            <th style="text-align:right;">Total Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>${p.name}</strong><br>
              <span style="font-size:0.75rem; color:#64748b;">Origin: ${p.origin} • Standard Export Sea Packing</span>
            </td>
            <td>8457.10.00</td>
            <td>${qty.toLocaleString()} pcs</td>
            <td>${this.formatPrice(unitPrice)}</td>
            <td style="text-align:right; font-weight:700;">${this.formatPrice(subtotal)}</td>
          </tr>
          <tr>
            <td colspan="4" style="text-align:right; font-weight:600;">Ocean Freight & Marine Cargo Insurance (${incoterm}):</td>
            <td style="text-align:right; font-weight:700;">${this.formatPrice(freight)}</td>
          </tr>
          <tr>
            <td colspan="4" style="text-align:right; font-weight:600;">TradeUp Milestone Escrow Protection Fee (1.2%):</td>
            <td style="text-align:right; font-weight:700;">${this.formatPrice(fee)}</td>
          </tr>
          <tr style="background:#f8fafc;">
            <td colspan="4" style="text-align:right; font-weight:800; font-size:0.95rem; color:#0f172a;">GRAND TOTAL (COMMERCIAL SETTLEMENT):</td>
            <td style="text-align:right; font-weight:800; font-size:1.05rem; color:#059669;">${this.formatPrice(grandTotal)}</td>
          </tr>
        </tbody>
      </table>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px; padding-top:14px; border-top:1px solid #e2e8f0;">
        <div style="font-size:0.75rem; color:#64748b;">
          * This proforma invoice is electronically validated under TradeUp Uniform Maritime Commercial Rules.
        </div>
        <button class="btn btn-secondary btn-sm" onclick="window.print()" style="color:#0f172a; border-color:#cbd5e1;">
          <i data-lucide="printer"></i> Print / Save PDF
        </button>
      </div>
    `;

    preview.classList.add('active');
    lucide.createIcons();
    preview.scrollIntoView({ behavior: 'smooth' });
  }

  confirmB2bOrder() {
    const p = this.selectedProductForOrder;
    if (!p) return;

    this.showToast(`Order Placed with Trade Assurance Escrow! PO #${Math.floor(100000 + Math.random()*900000)} generated.`, 'success');
    this.closeOrderModal();
  }

  orderSample(productId) {
    const p = B2B_DATA.products.find(item => item.id === productId);
    if (!p) return;

    this.showToast(`Sample Order requested for "${p.name}". Express Air dispatch scheduled.`, 'success');
  }

  // RFQ (Request for Quotation) Modal
  openRfqModal() {
    const modal = document.getElementById('rfqModal');
    if (modal) modal.classList.add('active');
  }

  closeRfqModal() {
    const modal = document.getElementById('rfqModal');
    if (modal) modal.classList.remove('active');
  }

  submitRfq(event) {
    event.preventDefault();
    const product = document.getElementById('rfqProductTitle').value;
    const qty = document.getElementById('rfqQuantity').value;
    const incoterm = document.getElementById('rfqIncoterm').value;

    this.showToast(`RFQ for ${qty} units of "${product}" broadcasted to 14 verified manufacturers!`, 'success');
    this.closeRfqModal();
    event.target.reset();
  }

  downloadBillOfLading(trackingNumber) {
    this.showToast(`Downloading certified Bill of Lading (B/L) for ${trackingNumber}...`, 'success');
  }

  showToast(message, type = 'info') {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <i data-lucide="${type === 'success' ? 'check-circle' : 'info'}" style="width:20px; flex-shrink:0;"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    lucide.createIcons();

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  updateCartBadge() {
    const badge = document.getElementById('cartBadgeCount');
    if (badge) {
      badge.textContent = this.cart.length;
    }
  }

  // Event Listeners
  bindEvents() {
    // Currency Selector
    const currencySelect = document.getElementById('currencySelect');
    if (currencySelect) {
      currencySelect.addEventListener('change', (e) => {
        this.currency = e.target.value;
        this.renderProducts();
        if (this.selectedProductForOrder) {
          this.updateOrderCalculation();
        }
        this.showToast(`Display currency changed to ${this.currency}`, 'info');
      });
    }

    // Category Subnav clicks
    document.addEventListener('click', (e) => {
      const subnavItem = e.target.closest('.subnav-item');
      if (subnavItem) {
        const catId = subnavItem.getAttribute('data-category');
        this.activeCategory = catId;
        document.querySelectorAll('.subnav-item').forEach(el => el.classList.remove('active'));
        subnavItem.classList.add('active');
        this.renderProducts();
      }

      const catCard = e.target.closest('.category-card');
      if (catCard) {
        const catId = catCard.getAttribute('data-category');
        this.activeCategory = catId;
        document.querySelectorAll('.subnav-item').forEach(el => {
          el.classList.toggle('active', el.getAttribute('data-category') === catId);
        });
        this.renderProducts();
        document.getElementById('productCatalogSection').scrollIntoView({ behavior: 'smooth' });
      }

      const shipmentTab = e.target.closest('.shipment-tab');
      if (shipmentTab) {
        const trk = shipmentTab.getAttribute('data-shipment');
        this.switchShipment(trk);
      }
    });

    // Search Input and Submit
    const searchForm = document.getElementById('globalSearchForm');
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('globalSearchInput');
        this.searchQuery = input ? input.value : '';
        this.renderProducts();
        document.getElementById('productCatalogSection').scrollIntoView({ behavior: 'smooth' });
      });
    }

    const categoryDropdown = document.getElementById('searchCategorySelect');
    if (categoryDropdown) {
      categoryDropdown.addEventListener('change', (e) => {
        this.activeCategory = e.target.value;
        document.querySelectorAll('.subnav-item').forEach(el => {
          el.classList.toggle('active', el.getAttribute('data-category') === this.activeCategory);
        });
        this.renderProducts();
      });
    }

    // Filter Pills
    const filterPills = document.querySelectorAll('.filter-pill');
    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        filterPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.activeCategory = pill.getAttribute('data-category');
        this.renderProducts();
      });
    });
  }
}

// Global Application Instance
let app;
window.addEventListener('DOMContentLoaded', () => {
  app = new TradeUpApp();
});
