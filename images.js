<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Özsüt - QR Menü</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root { --primary: #6d2c5a; --accent: #c81e53; --bg: #f8f9fa; --text: #1a1a1a; --gray: #707070; }
        * { box-sizing: border-box; font-family: 'Open Sans', sans-serif; -webkit-tap-highlight-color: transparent; }
        body { margin: 0; background: var(--bg); color: var(--text); padding-bottom: 120px; }

        .hero-header {
            position: relative; background: #ffffff; text-align: center;
            padding-bottom: 18px; border-bottom: 1px solid #f0f0f0;
            box-shadow: 0 4px 15px rgba(0,0,0,0.05);
        }
        .hero-cover {
            width: 100%; height: 170px; background-color: #d8d8d8;
            background-image: url('Cover.PNG'); background-size: cover; background-position: center;
        }
        .hero-logo-card {
            width: 112px; height: 112px; margin: -56px auto 10px;
            background: #ffffff; border-radius: 22px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); border: 1px solid #f2f2f2;
            display: flex; flex-direction: column; align-items: center; justify-content: center;
            padding: 2px; cursor: pointer; user-select: none; position: relative; z-index: 2;
            overflow: hidden;
        }
        .hero-logo-card img {
            width: 100%; height: 100%; object-fit: cover; display: none;
            transform: scale(1.18);
            background: #ffffff;
        }
        .hero-logo-card img.visible { display: block; }
        .hero-logo-fallback { font-family: Georgia, serif; color: #111; line-height: 1; text-align: center; }
        .hero-logo-fallback .logo-main { font-size: 19px; font-weight: 700; letter-spacing: 0.5px; display: block; }
        .hero-logo-fallback .logo-year {
            font-size: 10px; color: #555; margin-top: 5px;
            display: flex; align-items: center; justify-content: center; gap: 4px;
        }
        .hero-logo-fallback .logo-year::before, .hero-logo-fallback .logo-year::after {
            content: ""; width: 14px; height: 1px; background: #999;
        }
        .header-sub { font-size: 12px; color: var(--gray); margin-top: 4px; font-weight: 600; }
        .status-badge {
            display: inline-block; margin-top: 10px; background: #e8f5e9; color: #2e7d32;
            padding: 5px 12px; border-radius: 20px; font-size: 12px; font-weight: 700; border: 1px solid #c8e6c9;
        }
        .location-pill {
            display: inline-block; margin-top: 8px; margin-left: 6px; background: #f8eaf3; color: var(--primary);
            padding: 5px 12px; border-radius: 20px; font-size: 12px; font-weight: 700; border: 1px solid #e6c6dc;
        }

        .cat-nav { position: sticky; top: 0; background: white; display: flex; overflow-x: auto; padding: 12px 15px; gap: 15px; border-bottom: 1px solid #eee; z-index: 1000; scrollbar-width: none; }
        .cat-nav::-webkit-scrollbar { display: none; }
        .cat-item { white-space: nowrap; font-size: 14px; font-weight: 700; color: var(--gray); cursor: pointer; border-bottom: 3px solid transparent; padding-bottom: 5px; transition: 0.25s; }
        .cat-item.active { color: var(--primary); border-bottom-color: var(--primary); }

        .search-wrap { background: white; padding: 10px 15px; border-bottom: 1px solid #eee; }
        .search-box { position: relative; max-width: 700px; margin: auto; }
        .search-input {
            width: 100%; margin: 0; padding: 10px 36px 10px 12px; border: 1px solid #ddd;
            border-radius: 10px; font-size: 14px; background: #f8f9fa; outline: none;
        }
        .search-input:focus { border-color: var(--primary); background: #fff; }
        .search-clear {
            position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
            border: none; background: none; color: #888; font-size: 16px; cursor: pointer; display: none;
        }

        .container { max-width: 700px; margin: auto; }
        .section-box { background: white; margin-top: 12px; padding: 15px; }
        .section-title { font-size: 18px; font-weight: 800; color: #333; margin-bottom: 15px; border-left: 4px solid var(--primary); padding-left: 10px; }

        .product-card { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #f0f0f0; cursor: pointer; }
        .product-card:last-child { border: none; }
        .p-info { flex: 1; padding-right: 12px; }
        .p-name { font-size: 15px; font-weight: 700; margin: 0; color: #111; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
        .p-badge { font-size: 10px; background: #fff0f5; color: var(--accent); border: 1px solid #f5bfd0; padding: 2px 6px; border-radius: 6px; font-weight: 800; }
        .p-desc { font-size: 12px; color: var(--gray); margin: 4px 0; line-height: 1.4; }
        .p-price-row { display: flex; align-items: baseline; gap: 8px; margin-top: 4px; }
        .p-price { font-size: 15px; font-weight: 700; color: #000; }
        .p-old-price { font-size: 12px; color: #999; text-decoration: line-through; }
        .p-discount-tag { font-size: 11px; color: var(--accent); font-weight: 800; }

        .p-img-box { position: relative; width: 100px; height: 100px; flex-shrink: 0; }
        .p-img { width: 100px; height: 100px; border-radius: 12px; object-fit: cover; background: #eee; }
        .add-btn { position: absolute; bottom: -5px; right: -5px; background: white; color: var(--accent); border: 1px solid #ddd; width: 28px; height: 28px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: bold; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }

        .cart-bar { position: fixed; bottom: 20px; left: 15px; right: 15px; background: var(--accent); color: white; padding: 16px 20px; border-radius: 15px; display: none; justify-content: space-between; align-items: center; box-shadow: 0 10px 25px rgba(200,30,83,0.3); z-index: 1500; cursor: pointer; }

        .modal { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); display: none; z-index: 2000; align-items: flex-end; justify-content: center; }
        .modal-box { background: white; width: 100%; max-width: 550px; border-radius: 25px 25px 0 0; padding: 20px; animation: slideUp 0.25s ease-out; max-height: 92vh; overflow-y: auto; }
        .modal-box.sheet-flush { padding: 0 0 18px; }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }

        #modal-note .modal-box.sheet-flush,
        #modal-cart .modal-box {
            transition: transform 0.22s ease-out;
            will-change: transform;
            overscroll-behavior-y: contain;
        }
        #modal-note .modal-box.sheet-flush.dragging,
        #modal-cart .modal-box.dragging {
            transition: none;
        }
        .detail-handle,
        .sheet-handle {
            touch-action: none;
            cursor: grab;
        }
        .sheet-handle {
            width: 44px;
            height: 5px;
            border-radius: 99px;
            background: #d8d8de;
            margin: 0 auto 12px;
        }

        .detail-hero-wrap { position: relative; background: #f4f1f4; }
        .detail-handle { width: 44px; height: 5px; border-radius: 99px; background: rgba(255,255,255,0.85); position: absolute; top: 10px; left: 50%; transform: translateX(-50%); z-index: 2; box-shadow: 0 1px 4px rgba(0,0,0,0.2); }
        .detail-close { position: absolute; top: 12px; right: 12px; z-index: 3; width: 34px; height: 34px; border-radius: 50%; border: none; background: rgba(255,255,255,0.92); color: #222; font-size: 18px; font-weight: 700; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.16); }
        .detail-hero-img { width: 100%; height: 250px; object-fit: cover; display: block; background: #eee; }
        .detail-body { padding: 16px 18px 0; }
        .detail-title { margin: 0; font-size: 22px; font-weight: 800; color: #111; }
        .detail-price-line { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 6px; }
        .detail-price { font-size: 18px; font-weight: 800; color: var(--accent); }
        .detail-old-price { font-size: 14px; color: #999; text-decoration: line-through; }
        .detail-discount { font-size: 13px; font-weight: 800; color: var(--accent); }
        .detail-desc { font-size: 13px; color: #555; margin: 10px 0 14px; line-height: 1.45; }

        .addon-box { border-top: 8px solid #f4f4f6; padding: 14px 18px; }
        .addon-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px; }
        .addon-title { font-size: 16px; font-weight: 800; color: #111; }
        .addon-optional { font-size: 11px; font-weight: 700; color: #666; background: #f2f2f4; padding: 4px 8px; border-radius: 6px; }
        .addon-sub { font-size: 12px; color: #777; margin-bottom: 10px; }
        .addon-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 9px 0; border-bottom: 1px solid #f2f2f2; cursor: pointer; }
        .addon-row:last-child { border-bottom: none; }
        .addon-left { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; }
        .addon-img { width: 44px; height: 44px; border-radius: 8px; object-fit: cover; background: #eee; flex-shrink: 0; }
        .addon-name { font-size: 14px; font-weight: 700; color: #1a1a1a; }
        .addon-right { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
        .addon-price { font-size: 13px; font-weight: 800; color: var(--accent); }
        .addon-check { width: 20px; height: 20px; accent-color: var(--accent); cursor: pointer; }

        .detail-footer { position: sticky; bottom: 0; background: white; border-top: 1px solid #eee; padding: 12px 18px 4px; display: flex; align-items: center; gap: 12px; }
        .detail-qty-box { display: flex; align-items: center; gap: 10px; border: 1px solid #e0e0e4; border-radius: 12px; padding: 6px 10px; background: #fafafa; }
        .detail-qty-btn { width: 28px; height: 28px; border: none; border-radius: 8px; background: white; color: #111; font-size: 18px; font-weight: 800; cursor: pointer; box-shadow: 0 1px 3px rgba(0,0,0,0.08); }
        .detail-qty-val { min-width: 20px; text-align: center; font-weight: 800; font-size: 15px; }
        .btn-detail-add { flex: 1; background: var(--accent); color: white; border: none; padding: 14px 16px; border-radius: 12px; font-weight: 800; font-size: 15px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; }

        textarea, input[type="text"], input[type="number"], select { width: 100%; border: 1px solid #ddd; border-radius: 10px; padding: 10px; margin: 6px 0; font-size: 14px; outline: none; }
        textarea { height: 68px; }

        .mode-tabs { display: flex; gap: 8px; margin-bottom: 10px; }
        .mode-tab { flex: 1; padding: 10px; border-radius: 10px; border: 1px solid #ddd; background: #f8f9fa; font-weight: 700; font-size: 13px; cursor: pointer; }
        .mode-tab.active { background: var(--primary); color: white; border-color: var(--primary); }
        .section-label { font-size: 12px; font-weight: 800; color: var(--primary); margin: 8px 0 4px; }

        .qr-locked-banner {
            background: #f8eaf3; border: 1px solid #e6c6dc; color: var(--primary);
            padding: 12px 14px; border-radius: 12px; font-weight: 800; font-size: 14px;
            display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;
        }
        .gps-btn { width: 100%; background: #eef6ff; color: #1d5fa7; border: 1px solid #bdd9fa; padding: 10px; border-radius: 10px; font-weight: 700; font-size: 13px; cursor: pointer; margin: 6px 0; }
        .gps-status { font-size: 12px; color: #2e7d32; font-weight: 700; margin-bottom: 6px; }

        .btn-final { width: 100%; background: #27ae60; color: white; border: none; padding: 16px; border-radius: 12px; font-weight: 700; font-size: 16px; margin-top: 10px; cursor: pointer; }
        .btn-admin { background: var(--primary); color: white; border: none; padding: 10px; border-radius: 8px; font-weight: 700; cursor: pointer; width: 100%; margin-top: 10px; }
        .btn-io { background: #34495e; color: white; border: none; padding: 9px; border-radius: 8px; font-weight: 700; cursor: pointer; flex: 1; font-size: 12px; }
        .btn-sync-save { background: #27ae60; color: white; border: none; padding: 9px; border-radius: 8px; font-weight: 700; cursor: pointer; flex: 1.3; font-size: 12px; }

        .cart-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 12px 0; border-bottom: 1px solid #f2f2f2; }
        .cart-addons { font-size: 12px; color: var(--primary); font-weight: 600; margin-top: 3px; }
        .qty-box { display: flex; align-items: center; gap: 8px; background: #f4f4f6; padding: 4px; border-radius: 8px; }
        .qty-btn { width: 26px; height: 26px; border: none; border-radius: 6px; background: white; color: var(--text); font-weight: 800; font-size: 15px; cursor: pointer; box-shadow: 0 1px 3px rgba(0,0,0,0.08); }
        .qty-btn.plus { background: var(--accent); color: white; }
        .qty-val { min-width: 18px; text-align: center; font-weight: 800; font-size: 14px; }

        .admin-item-row { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; padding: 8px 0; font-size: 13px; gap: 8px; }
        .admin-actions { display: flex; gap: 4px; align-items: center; flex-shrink: 0; }
        .admin-btn-sm { padding: 4px 7px; border-radius: 5px; border: none; font-size: 11px; font-weight: 700; cursor: pointer; }
        .btn-edit { background: #f39c12; color: white; }
        .btn-del { background: #e74c3c; color: white; }
        .btn-move { background: #3498db; color: white; }
        .btn-copy { background: #16a085; color: white; }
        .btn-lock { background: #7f8c8d; color: white; padding: 6px 10px; border-radius: 7px; border: none; font-size: 11px; font-weight: 700; cursor: pointer; }

        .stock-toggle { display: flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 700; background: #f0f0f0; padding: 4px 8px; border-radius: 6px; cursor: pointer; }
        .stock-toggle input { cursor: pointer; margin: 0; }

        .qr-preview-box { text-align: center; background: #f8f9fa; border: 1px solid #eee; border-radius: 12px; padding: 12px; margin-top: 8px; }
        .qr-preview-box img { width: 170px; height: 170px; border-radius: 8px; background: white; padding: 6px; }

        .callout { margin: 10px 15px 0; padding: 10px; background:#fff; border-radius:10px; font-size:12px; color:#555; text-align:center; box-shadow:0 2px 6px rgba(0,0,0,.04); }
        .empty-state { text-align: center; color: #888; font-size: 13px; padding: 28px 15px; background: white; margin-top: 12px; }
        .meta-bar { display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #777; padding: 8px 15px 0; max-width: 700px; margin: auto; }
    </style>
</head>
<body>

<div class="hero-header">
    <div class="hero-cover" id="hero-cover"></div>
    <div class="hero-logo-card" onclick="handleLogoClick()" title="Yönetici paneli için 5 kez dokunun">
        <img id="brand-logo-img" src="logo.png" alt="Özsüt Logo" onload="onBrandLogoLoad()" onerror="onBrandLogoError()">
        <div id="brand-logo-text" class="hero-logo-fallback">
            <span class="logo-main">ÖZSÜT</span>
            <span class="logo-year">1938</span>
        </div>
    </div>
    <div class="header-sub" id="brand-subtitle">Mutluluk Tadında</div>
    <div>
        <div class="location-pill" id="header-location-pill">Genel Menü</div>
        <div>
            <div class="status-badge" id="status-badge">Min. Sepet Tutarı 600 tl - 14:00-23:00</div>
        </div>
    </div>
</div>
<div class="callout" id="callout-text">🍰 Masanızdan tatlı ve pastalarınızı seçin, sepetinizi kontrol edin ve WhatsApp üzerinden gönderin.</div>
<div class="meta-bar">
    <span id="tenant-meta">Tenant: ozsut-tire · V1 Pro</span>
    <span id="cloud-sync-indicator">Bulut: Hazır</span>
</div>

<div class="cat-nav" id="main-nav"></div>
<div class="search-wrap">
    <div class="search-box">
        <input type="search" id="menu-search" class="search-input" placeholder="Tatlı, pasta veya cheesecake ara... (Örn: Kazandibi)" oninput="onSearchInput()">
        <button type="button" id="search-clear" class="search-clear" onclick="clearSearch()" aria-label="Aramayı temizle">✕</button>
    </div>
</div>

<div class="container" id="main-container"></div>

<div class="modal" id="modal-note" onclick="if(event.target===this) closeModal('modal-note')">
    <div class="modal-box sheet-flush">
        <div class="detail-hero-wrap">
            <div class="detail-handle" title="Aşağı kaydırarak kapat"></div>
            <button type="button" class="detail-close" onclick="closeModal('modal-note')" aria-label="Kapat">✕</button>
            <img id="m-img" class="detail-hero-img" alt="Ürün görseli" onerror="handleImgError(this)">
        </div>
        <div class="detail-body">
            <h3 id="m-title" class="detail-title">Ürün Adı</h3>
            <div class="detail-price-line">
                <span id="m-price" class="detail-price">0,00 ₺</span>
                <span id="m-old-price" class="detail-old-price" style="display:none;"></span>
                <span id="m-discount" class="detail-discount" style="display:none;"></span>
            </div>
            <p id="m-desc" class="detail-desc"></p>
        </div>

        <div class="addon-box">
            <div class="addon-head">
                <span class="addon-title" id="m-addon-title">Yanında iyi gider</span>
                <span class="addon-optional">İsteğe bağlı</span>
            </div>
            <div class="addon-sub" id="m-addon-sub">Menüdeki güncel fiyatından eklenir</div>
            <div id="m-addons-list"></div>
        </div>

        <div style="padding:0 18px 10px;">
            <div class="section-label">Sipariş Notu (Opsiyonel)</div>
            <textarea id="m-note" placeholder="Örn: Çatal/kaşık eklensin..."></textarea>
        </div>

        <div class="detail-footer">
            <div class="detail-qty-box">
                <button type="button" class="detail-qty-btn" onclick="changeDetailQty(-1)">−</button>
                <span id="m-qty" class="detail-qty-val">1</span>
                <button type="button" class="detail-qty-btn" onclick="changeDetailQty(1)">+</button>
            </div>
            <button type="button" class="btn-detail-add" onclick="addToCartFinal()">
                <span>Sepete Ekle</span>
                <span id="m-total-btn">0,00 ₺</span>
            </button>
        </div>
    </div>
</div>

<div class="modal" id="modal-cart" onclick="if(event.target===this) closeModal('modal-cart')">
    <div class="modal-box">
        <div class="sheet-handle" title="Aşağı kaydırarak kapat"></div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <h2 style="margin:0; font-size:20px;">Sipariş Kontrolü 🛒</h2>
            <button onclick="closeModal('modal-cart')" style="border:none; background:none; font-size:22px; cursor:pointer;">✕</button>
        </div>

        <div id="order-masa-fields">
            <div class="qr-locked-banner" id="qr-locked-banner" style="display:none;">
                <span id="qr-locked-label">📍 İç Masa 1</span>
                <span style="font-size:11px; opacity:0.8;">QR Otomatik</span>
            </div>
            <div id="manual-masa-wrap">
                <select id="table-select" onchange="onManualTableChange()">
                    <option value="">Masa Seçin (Opsiyonel)</option>
                </select>
            </div>
        </div>

        <div id="order-paket-fields" style="display:none;">
            <div class="qr-locked-banner">
                <span>🛵 Kurye / Ev Teslimat</span>
                <span style="font-size:11px; opacity:0.8;">Paket QR</span>
            </div>
            <input type="text" id="customer-name" placeholder="Kısa İsim (Opsiyonel - Örn: Ahmet)">
            <button type="button" class="gps-btn" onclick="captureGpsLocation()">📍 Tek Dokunuşla Konumumu Ekle</button>
            <div class="gps-status" id="gps-status" style="display:none;"></div>
            <div style="display:flex; gap:8px;">
                <input type="text" id="customer-building-no" placeholder="Bina No *">
                <input type="text" id="customer-apartment-no" placeholder="Daire No *">
            </div>
            <input type="text" id="customer-short-note" placeholder="Kısa Tarif (Opsiyonel - Kat/Apartman Adı)">
        </div>

        <div id="payment-method-wrap" style="display:none;">
            <div class="section-label">Ödeme Yöntemi</div>
            <div class="mode-tabs" style="margin-bottom:8px; flex-wrap:wrap;">
                <button type="button" class="mode-tab active" id="pay-kart" onclick="setPaymentMethod('Kredi Kartı')">💳 Kredi Kartı</button>
                <button type="button" class="mode-tab" id="pay-nakit" onclick="setPaymentMethod('Nakit')">💵 Nakit</button>
            </div>
            <div class="mode-tabs" style="margin-bottom:10px; flex-wrap:wrap;">
                <button type="button" class="mode-tab" id="pay-sodexo" onclick="setPaymentMethod('Sodexo')">🎟️ Sodexo</button>
                <button type="button" class="mode-tab" id="pay-ticket" onclick="setPaymentMethod('Ticket')">🎫 Ticket</button>
                <button type="button" class="mode-tab" id="pay-setcard" onclick="setPaymentMethod('Setcard')">💳 Setcard</button>
            </div>
        </div>

        <div id="cart-check-list"></div>
        <div style="margin-top:15px; border-top:2px solid #f8f8f8; padding-top:10px;">
            <div style="display:flex; justify-content:space-between; font-weight:800; font-size:20px;">
                <span>Toplam:</span>
                <span id="final-price">0,00 ₺</span>
            </div>
            <button class="btn-final" id="btn-final-send" onclick="sendToWhatsApp()">Siparişi Onayla ve Gönder</button>
        </div>
    </div>
</div>

<div class="modal" id="modal-admin" onclick="if(event.target===this) closeModal('modal-admin')">
    <div class="modal-box">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <h3 style="margin:0; color:var(--primary);">⚙️ Özsüt Yönetici Paneli</h3>
            <div style="display:flex; align-items:center; gap:6px;">
                <button class="admin-btn-sm btn-edit" onclick="changeAdminPin()">PIN Değiştir</button>
                <button class="btn-lock" onclick="lockAdminPanel()">Kilitle</button>
                <button onclick="closeModal('modal-admin')" style="border:none; background:none; font-size:22px; cursor:pointer;">✕</button>
            </div>
        </div>
        <hr style="border:0; border-top:1px solid #eee; margin:10px 0;">

        <div style="display:flex; gap:8px; margin-bottom:12px; flex-wrap:wrap;">
            <button class="btn-sync-save" onclick="syncCloudConfig()">Menü, Stok ve Sırayı Herkese Kaydet</button>
            <button class="btn-io" onclick="exportMenuJSON()">JSON İndir</button>
            <button class="btn-io" onclick="document.getElementById('json-file-input').click()">JSON Yükle</button>
            <input type="file" id="json-file-input" accept="application/json,.json" style="display:none" onchange="importMenuJSON(event)">
        </div>
        <div id="sync-status-msg" style="font-size:12px; color:#555; margin-bottom:10px;"></div>

        <h4>🖼️ Üst Logo Görseli (Opsiyonel)</h4>
        <div style="display:flex; gap:6px; margin-bottom:12px;">
            <input type="text" id="admin-logo-url" placeholder="Logo görsel linki (boş bırakılırsa logo.png / 1938 kartı görünür)" style="margin:0;">
            <button type="button" class="admin-btn-sm btn-copy" style="white-space:nowrap; padding:0 12px;" onclick="saveLogoUrl()">Kaydet</button>
        </div>

        <h4>🔗 Masa / Paket QR Link Üretici</h4>
        <div style="display:flex; gap:8px;">
            <select id="qr-group-select" onchange="renderQrList()" style="margin:0;">
                <option value="ic">İç Masa (1 - 10)</option>
                <option value="balkon">Balkon (11 - 24)</option>
                <option value="paket">Ev / Paket QR</option>
            </select>
        </div>
        <div id="admin-qr-list" style="max-height:170px; overflow-y:auto; background:#fdfdfd; border:1px solid #eee; padding:6px; border-radius:8px; margin-top:8px;"></div>
        <div class="qr-preview-box" id="qr-preview-box" style="display:none;">
            <div id="qr-preview-label" style="font-weight:700; font-size:13px; margin-bottom:6px;"></div>
            <img id="qr-preview-img" src="" alt="QR Kod">
            <div id="qr-preview-url" style="font-size:11px; color:#666; word-break:break-all; margin-top:6px;"></div>
        </div>

        <h4 style="margin-top:15px;">📂 Kategori Yönetimi (Ekle / Düzenle / Sil / Sırala)</h4>
        <div style="display:flex; gap:6px; margin-bottom:8px;">
            <input type="text" id="admin-new-cat-name" placeholder="Yeni kategori adı..." style="margin:0;">
            <button type="button" class="admin-btn-sm btn-copy" style="white-space:nowrap; padding:0 12px;" onclick="addCategory()">+ Ekle</button>
        </div>
        <div id="admin-cat-list" style="max-height: 180px; overflow-y: auto; background: #fdfdfd; border: 1px solid #eee; padding: 5px; border-radius: 8px;"></div>

        <h4 style="margin-top:15px;">➕ Yeni Ürün Ekle / Düzenle</h4>
        <input type="hidden" id="admin-edit-cat">
        <input type="hidden" id="admin-edit-index">
        <select id="admin-cat-select"></select>
        <input type="text" id="admin-p-name" placeholder="Ürün Adı">
        <div style="display:flex; gap:6px;">
            <input type="text" inputmode="decimal" id="admin-p-price" placeholder="Fiyat (TL - Örn: 1350 veya 280,50)" style="margin:6px 0;">
            <input type="text" inputmode="decimal" id="admin-p-old-price" placeholder="Eski Fiyat (Opsiyonel)" style="margin:6px 0;">
        </div>
        <input type="text" id="admin-p-badge" placeholder="Etiket (Opsiyonel - Örn: Çok Satan, Yeni)">
        <input type="text" id="admin-p-desc" placeholder="Açıklama / İçerik">
        <input type="text" id="admin-p-img" placeholder="Görsel Linki veya Dosya Adı (Örn: Dubai Twist.png)">
        <div style="display:flex; gap:6px;">
            <button class="btn-admin" onclick="saveProduct()">Ürünü Kaydet</button>
            <button type="button" class="btn-lock" style="margin-top:10px; padding:10px 14px;" onclick="clearProductForm()">Temizle</button>
        </div>

        <h4 style="margin-top:20px;">📝 Stok Durumu, Sıralama &amp; Ürün Yönetimi</h4>
        <select id="admin-filter-cat" onchange="renderAdminProductList()" style="margin-bottom:8px;"></select>
        <div id="admin-product-list" style="max-height: 240px; overflow-y: auto;"></div>

        <h4 style="margin-top:20px;">🍦 Dondurma Çeşitleri (Ekle / Sil / Var-Yok)</h4>
        <div style="display:flex; gap:6px; margin-bottom:8px;">
            <input type="text" id="admin-new-flavor-name" placeholder="Yeni dondurma çeşidi... (Örn: Kavunlu, Bitter)" style="margin:0;">
            <button type="button" class="admin-btn-sm btn-copy" style="white-space:nowrap; padding:0 12px;" onclick="addIceCreamFlavor()">+ Ekle</button>
        </div>
        <div id="admin-icecream-list" style="max-height: 200px; overflow-y: auto; background:#fdfdfd; border:1px solid #eee; padding:6px 8px; border-radius:8px;"></div>

        <button onclick="resetMenuToDefault()" style="background:#e74c3c; color:white; border:none; padding:8px; border-radius:8px; width:100%; margin-top:15px; font-size:12px; cursor:pointer;">Varsayılan Özsüt Menüsüne Sıfırla (Yerel)</button>
    </div>
</div>

<div class="cart-bar" id="cart-bar" onclick="openCartModal()">
    <div style="font-weight:700;">Siparişi Gözden Geçir (<span id="cart-qty">0</span>)</div>
    <div id="cart-total" style="font-weight:800; font-size:16px;">0,00 ₺</div>
</div>

<script>
(function () {
    const LOCAL_SRC = 'images.js';
    const RAW_FALLBACK = 'https://raw.githubusercontent.com/ermanisik-dotcom/ozsuttire/main/images.js';

    function loadScript(src, onFail) {
        const s = document.createElement('script');
        s.src = src + (src.includes('?') ? '&' : '?') + 'v=' + Date.now();
        s.async = false;
        s.onload = function () {
            if (typeof applyExternalImages === 'function' && typeof initUI === 'function') {
                applyExternalImages();
                initUI();
            }
        };
        s.onerror = function () {
            if (typeof onFail === 'function') onFail();
        };
        document.head.appendChild(s);
    }

    window.MENU_IMAGES = window.MENU_IMAGES || {};
    loadScript(LOCAL_SRC, function () {
        loadScript(RAW_FALLBACK, function () {
            window.MENU_IMAGES = window.MENU_IMAGES || {};
        });
    });
})();
</script>

<script>
    const TENANT_CONFIG = {
        slug: 'ozsut-tire',
        brandName: 'ÖZSÜT',
        subtitle: "Mutluluk Tadında",
        whatsappPhone: '+905079819220',
        plan: 'pro-annual'
    };

    const STORAGE_KEY = `menu_v6_${TENANT_CONFIG.slug}`;
    const META_KEY = `menu_meta_v1_${TENANT_CONFIG.slug}`;
    const DELETED_DEFAULTS_KEY = `deleted_defaults_v1_${TENANT_CONFIG.slug}`;
    const PROFILE_KEY = `profile_v1_${TENANT_CONFIG.slug}`;
    const LOGO_STORAGE_KEY = `logo_v1_${TENANT_CONFIG.slug}`;
    const ADMIN_PIN_HASH_KEY = `pin_hash_v1_${TENANT_CONFIG.slug}`;
    const ADMIN_PIN_RESET_KEY = `pin_reset_tag_v1_${TENANT_CONFIG.slug}`;
    const ADMIN_SESSION_KEY = `admin_unlocked_v1_${TENANT_CONFIG.slug}`;
    const ICE_CREAM_STOCK_KEY = `icecream_stock_v1_${TENANT_CONFIG.slug}`;
    const ICE_CREAM_FLAVORS_KEY = `icecream_flavors_v1_${TENANT_CONFIG.slug}`;

    const PIN_RESET_TAG = 'reset-2026-12-25';
    const DEFAULT_LOGO_URL = 'logo.png';
    const HARDCODED_PIN_HASH = '';

    const JSONBIN_ID = '6b2aad7820bef432c73f7b29';
    const JSONBIN_API_KEY = '$2a$10$JtYi9rAiksYZcx6gaym2eeSae2VkPJ12bqqa.jgajAcEYa8wXa1Ki';

    const PAYMENT_METHODS = ['Kredi Kartı', 'Nakit', 'Sodexo', 'Ticket', 'Setcard'];

    const ADDON_KEYS = [
        'ozsut_sutlu:Kaymak',
        'ozsut_dondurma:Dondurma (Top)',
        'ozsut_sutlu:Supangle',
        'ozsut_sutlu:Kazandibi',
        'ozsut_sutlu:Fırın Sütlaç'
    ];

    const DEFAULT_ICE_CREAM_FLAVORS = [
        'Kaymaklı', 'Çikolatalı', 'Çilekli', 'Frambuazlı',
        'Antep Fıstıklı', 'Limonlu', 'Karadutlu', 'Karamelli'
    ];

    const FALLBACK_IMG = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="#f0eef2"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="#6d2c5a" font-size="11" font-family="sans-serif">Ozsut</text></svg>'
    );

    function handleImgError(img) {
        if (!img || img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = '1';
        img.src = FALLBACK_IMG;
    }

    function resolveImgSrc(val) {
        const s = String(val || '').trim();
        if (!s) return FALLBACK_IMG;
        if (s.startsWith('data:')) return s;
        return encodeURI(s);
    }

    function parseTimestamp(iso) {
        const ms = Date.parse(iso || '');
        return Number.isFinite(ms) ? ms : 0;
    }

    function parseDecimal(val) {
        if (typeof val === 'number') return Number.isFinite(val) ? val : NaN;
        const cleaned = String(val ?? '').trim().replace(/\s+/g, '').replace(',', '.');
        if (!cleaned) return NaN;
        const num = Number(cleaned);
        return Number.isFinite(num) ? num : NaN;
    }

    function getDeletedDefaultKeys() {
        try {
            return new Set(JSON.parse(localStorage.getItem(DELETED_DEFAULTS_KEY) || '[]'));
        } catch {
            return new Set();
        }
    }

    function addDeletedDefaultKey(catId, name) {
        const set = getDeletedDefaultKeys();
        set.add(`${catId}:${normalizeTR(name)}`);
        try {
            localStorage.setItem(DELETED_DEFAULTS_KEY, JSON.stringify([...set]));
        } catch {}
    }

    function normalizeIceCreamFlavors(raw) {
        const list = Array.isArray(raw) && raw.length > 0 ? raw : DEFAULT_ICE_CREAM_FLAVORS;
        const seen = new Set();
        const out = [];
        list.forEach(item => {
            const name = String(item || '').trim();
            if (!name) return;
            const key = normalizeTR(name);
            if (!seen.has(key)) { seen.add(key); out.push(name); }
        });
        return out.length > 0 ? out : [...DEFAULT_ICE_CREAM_FLAVORS];
    }

    function loadIceCreamFlavors() {
        try {
            const saved = JSON.parse(localStorage.getItem(ICE_CREAM_FLAVORS_KEY) || 'null');
            return normalizeIceCreamFlavors(saved);
        } catch {
            return [...DEFAULT_ICE_CREAM_FLAVORS];
        }
    }

    function saveIceCreamFlavors(syncCloud = true) {
        iceCreamFlavors = normalizeIceCreamFlavors(iceCreamFlavors);
        try {
            localStorage.setItem(ICE_CREAM_FLAVORS_KEY, JSON.stringify(iceCreamFlavors));
            if (syncCloud) setLocalUpdatedAt(new Date().toISOString());
        } catch (err) {
            alert('Dondurma çeşitleri kaydedilemedi: ' + (err?.message || 'Depolama hatası'));
            return;
        }
        if (syncCloud) scheduleCloudSave();
    }

    function normalizeIceCreamStock(raw) {
        const out = {};
        iceCreamFlavors.forEach(flavor => {
            out[flavor] = raw && typeof raw[flavor] === 'boolean' ? raw[flavor] : true;
        });
        return out;
    }

    function loadIceCreamStock() {
        try {
            return normalizeIceCreamStock(JSON.parse(localStorage.getItem(ICE_CREAM_STOCK_KEY) || '{}'));
        } catch {
            return normalizeIceCreamStock({});
        }
    }

    function saveIceCreamStock(syncCloud = true) {
        iceCreamStock = normalizeIceCreamStock(iceCreamStock);
        try {
            localStorage.setItem(ICE_CREAM_STOCK_KEY, JSON.stringify(iceCreamStock));
            if (syncCloud) setLocalUpdatedAt(new Date().toISOString());
        } catch (err) {
            alert('Dondurma stok ayarı kaydedilemedi: ' + (err?.message || 'Depolama hatası'));
            return;
        }
        if (syncCloud) scheduleCloudSave();
    }

    function addIceCreamFlavor() {
        const inp = document.getElementById('admin-new-flavor-name');
        const name = (inp?.value || '').trim();
        if (!name) return;
        if (iceCreamFlavors.some(f => normalizeTR(f) === normalizeTR(name))) {
            alert('Bu dondurma çeşidi zaten listede var.');
            return;
        }
        iceCreamFlavors.push(name);
        iceCreamStock[name] = true;
        inp.value = '';
        saveIceCreamFlavors(false);
        saveIceCreamStock(true);
        renderAdminIceCreamList();
    }

    function deleteIceCreamFlavor(flavor) {
        if (!confirm(`"${flavor}" çeşidini silmek istiyor musunuz?`)) return;
        iceCreamFlavors = iceCreamFlavors.filter(f => f !== flavor);
        delete iceCreamStock[flavor];
        saveIceCreamFlavors(false);
        saveIceCreamStock(true);
        renderAdminIceCreamList();
    }

    function toggleIceCreamFlavorStock(flavor, checked) {
        iceCreamStock[flavor] = !!checked;
        saveIceCreamStock(true);
        renderAdminIceCreamList();
    }

    function renderAdminIceCreamList() {
        const wrap = document.getElementById('admin-icecream-list');
        if (!wrap) return;
        wrap.innerHTML = '';
        iceCreamFlavors.forEach(flavor => {
            const isAvailable = iceCreamStock[flavor] !== false;
            const row = document.createElement('div');
            row.className = 'admin-item-row';
            row.innerHTML = `
                <div><b>${escapeHtml(flavor)}</b> <small style="color:${isAvailable ? '#2e7d32' : '#c81e53'}">${isAvailable ? 'Var' : 'Yok'}</small></div>
                <div class="admin-actions">
                    <label class="stock-toggle">
                        <input type="checkbox" ${isAvailable ? 'checked' : ''} onchange="toggleIceCreamFlavorStock('${escapeHtml(flavor)}', this.checked)">
                        Var
                    </label>
                    <button class="admin-btn-sm btn-del" onclick="deleteIceCreamFlavor('${escapeHtml(flavor)}')">Sil</button>
                </div>
            `;
            wrap.appendChild(row);
        });
    }

    function getLocalUpdatedAt() {
        try {
            const raw = localStorage.getItem(META_KEY);
            if (!raw) return '';
            const meta = JSON.parse(raw);
            return typeof meta?.updatedAt === 'string' ? meta.updatedAt : '';
        } catch { return ''; }
    }

    function setLocalUpdatedAt(iso) {
        try {
            localStorage.setItem(META_KEY, JSON.stringify({ updatedAt: iso || new Date().toISOString() }));
        } catch {}
    }

    function getLogoUrl() { return (localStorage.getItem(LOGO_STORAGE_KEY) || DEFAULT_LOGO_URL || '').trim(); }
    function applyBrandLogo() {
        const url = getLogoUrl();
        const img = document.getElementById('brand-logo-img');
        const txt = document.getElementById('brand-logo-text');
        if (!img || !txt) return;
        img.classList.remove('visible');
        txt.style.display = 'block';
        if (url) img.src = url;
        else img.removeAttribute('src');
    }
    function onBrandLogoLoad() {
        const img = document.getElementById('brand-logo-img');
        const txt = document.getElementById('brand-logo-text');
        if (img && txt && img.getAttribute('src')) { img.classList.add('visible'); txt.style.display = 'none'; }
    }
    function onBrandLogoError() {
        const img = document.getElementById('brand-logo-img');
        const txt = document.getElementById('brand-logo-text');
        if (img && txt) { img.classList.remove('visible'); txt.style.display = 'block'; }
    }
    function saveLogoUrl() {
        const val = (document.getElementById('admin-logo-url')?.value || '').trim();
        try {
            if (val) localStorage.setItem(LOGO_STORAGE_KEY, val);
            else localStorage.removeItem(LOGO_STORAGE_KEY);
            applyBrandLogo();
            alert(val ? 'Üst logo görseli güncellendi.' : 'Varsayılan logo kartına dönüldü.');
        } catch (err) {
            alert('Logo kaydedilemedi (depolama hatası): ' + err.message);
        }
    }

    function applyPinResetTagOnce() {
        try {
            if (localStorage.getItem(ADMIN_PIN_RESET_KEY) !== PIN_RESET_TAG) {
                localStorage.removeItem(ADMIN_PIN_HASH_KEY);
                sessionStorage.removeItem(ADMIN_SESSION_KEY);
                localStorage.setItem(ADMIN_PIN_RESET_KEY, PIN_RESET_TAG);
            }
        } catch {}
    }

    async function sha256Hex(text) {
        if (window.crypto && crypto.subtle && typeof TextEncoder !== 'undefined') {
            const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
            return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
        }
        return 'plain:' + text;
    }
    function getActivePinHash() { return (localStorage.getItem(ADMIN_PIN_HASH_KEY) || HARDCODED_PIN_HASH || '').trim(); }
    async function requestAdminUnlock() {
        if (sessionStorage.getItem(ADMIN_SESSION_KEY) === '1') { openAdminModal(); return; }
        const savedHash = getActivePinHash();
        if (!savedHash) {
            const newPin = prompt('Yeni yönetici PIN kodunu belirleyin (en az 4 karakter):');
            if (!newPin || newPin.trim().length < 4) { alert('En az 4 karakterlik PIN girin.'); return; }
            localStorage.setItem(ADMIN_PIN_HASH_KEY, await sha256Hex(newPin.trim()));
            sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
            alert('PIN kaydedildi.');
            openAdminModal();
            return;
        }
        const pin = prompt('Yönetici PIN kodunu girin:');
        if (pin === null) return;
        if (await sha256Hex(pin.trim()) === savedHash) { sessionStorage.setItem(ADMIN_SESSION_KEY, '1'); openAdminModal(); }
        else alert('PIN hatalı.');
    }
    async function changeAdminPin() {
        const nextPin = prompt('Yeni yönetici PIN kodunu girin (en az 4 karakter):');
        if (!nextPin || nextPin.trim().length < 4) { alert('En az 4 karakterlik PIN girin.'); return; }
        localStorage.setItem(ADMIN_PIN_HASH_KEY, await sha256Hex(nextPin.trim()));
        alert('Yeni PIN bu cihazda kaydedildi.');
    }
    function lockAdminPanel() { sessionStorage.removeItem(ADMIN_SESSION_KEY); closeModal('modal-admin'); }

    const DEFAULT_MENU = {
        categories: [
            { id: "ozsut_butun", name: "Bütün Pastalar" },
            { id: "ozsut_sutlu", name: "Sütlü & Şerbetli Tatlılar" },
            { id: "ozsut_kutu", name: "Kutu Pastalar" },
            { id: "ozsut_mini", name: "Mini Miss Tin" },
            { id: "ozsut_dilim", name: "Dilim Pastalar" },
            { id: "ozsut_adet", name: "Adet Pastalar" },
            { id: "ozsut_cheesecake", name: "Cheesecakeler" },
            { id: "ozsut_unlu", name: "Unlu Mamuller" },
            { id: "ozsut_dondurma", name: "Dondurmalar" }
        ],
        products: {
            ozsut_butun: [
                {n: "Karaorman Frambuaz (6-8 Kişilik)", p: 1750, oldP: 0, badge: "", d: "Yaprak beyaz çikolata ile süslenmiş, sade genoise kek katları arasında frambuaz ve krema (6-8 Kişilik)", i: "", iManual: false, available: true},
                {n: "Karaorman Frambuaz (4-6 Kişilik)", p: 1265, oldP: 0, badge: "", d: "Yaprak beyaz çikolata ile süslenmiş, sade genoise kek katları arasında frambuaz ve krema (4-6 Kişilik)", i: "", iManual: false, available: true},
                {n: "Karaorman Krokan (6-8 Kişilik)", p: 1750, oldP: 0, badge: "", d: "Fındıklı çikolata ile kaplı, kakaolu genoise kek katları arasında çikolatalı mus (6-8 Kişilik)", i: "", iManual: false, available: true},
                {n: "Karaorman Krokan (4-6 Kişilik)", p: 1265, oldP: 0, badge: "", d: "Fındıklı çikolata ile kaplı, kakaolu genoise kek katları arasında çikolatalı mus", i: "", iManual: false, available: true},
                {n: "Karaorman Fıstık (6-8 Kişilik)", p: 1750, oldP: 0, badge: "", d: "Bitter çikolata ve Antep fıstığı ile süslenmiş kakaolu genoise kek katları arasında krema", i: "", iManual: false, available: true},
                {n: "Karaorman Fıstık (4-6 Kişilik)", p: 1350, oldP: 0, badge: "", d: "Bitter çikolata ve Antep fıstığı ile süslenmiş kakaolu genoise kek katları arasında krema", i: "", iManual: false, available: true},
                {n: "Çikolata Trio (6-8 Kişilik)", p: 1750, oldP: 0, badge: "", d: "Kakaolu kek katları arasında bitter, sütlü ve fildişi çikolatalı 3 kat krema", i: "", iManual: false, available: true},
                {n: "Çikolata Trio (4-6 Kişilik)", p: 1265, oldP: 0, badge: "", d: "Kakaolu kek katları arasında bitter, sütlü ve fildişi çikolatalı 3 kat krema", i: "", iManual: false, available: true},
                {n: "Özsüt'ün Aynası (6-8 Kişilik)", p: 1750, oldP: 0, badge: "", d: "Kakaolu kek katları arasında yaban mersini ile hazırlanmış özel mus, meyve katmanları (6-8 Kişilik)", i: "", iManual: false, available: true},
                {n: "Özsüt'ün Aynası (4-6 Kişilik)", p: 1265, oldP: 0, badge: "", d: "Kakaolu kek katları arasında yaban mersini ile hazırlanmış özel mus, meyve katmanları (4-6 Kişilik)", i: "", iManual: false, available: true},
                {n: "Dubai Twist (6-8 Kişilik)", p: 1350, oldP: 0, badge: "", d: "Kakaolu kek katmanları arasında çikolatalı krema ve Antep fıstıklı çıtır kadayıf; üzerinde bitter ganaj, kek kırıntısı, Antep fıstıklı ganaj ve Antep fıstığı parçaları", i: "", iManual: false, available: true},
                {n: "Tropik Twist (6-8 Kişilik)", p: 1350, oldP: 0, badge: "", d: "Hindistan cevizli kek katmanları arasında bademli hindistan cevizi kreması ve ananas sosu; üzerinde beyaz çikolatalı crumble, şanti ve hindistan cevizi", i: "", iManual: false, available: true},
                {n: "Karaorman Muz (6-8 Kişilik)", p: 1750, oldP: 0, badge: "", d: "Muzlu şurupla ıslatılmış kakaolu kek katları, çikolatalı mus, parça çikolata ve özel krema ile", i: "", iManual: false, available: true},
                {n: "Karaorman Vişne (6-8 Kişilik)", p: 1750, oldP: 0, badge: "", d: "Bitter çikolata ve vişne taneleri ile süslenmiş, vişne suyu ile lezzetlendirilmiş, çikolata kaplı kakaolu genoise kek katları arasında çikolatalı mus, vişne taneleri", i: "", iManual: false, available: true},
                {n: "Kanaş (6-8 Kişilik)", p: 1750, oldP: 0, badge: "", d: "Kakaolu kek katları arasında bitter çikolatalı özel krema ve çikolata parçacıkları", i: "", iManual: false, available: true}
            ],
            ozsut_sutlu: [
                {n: "Kazandibi", p: 280, oldP: 0, badge: "Klasik", d: "Süt, şeker, sübye, süt kreması", i: "", iManual: false, available: true},
                {n: "Fıstıklı Kazandibi", p: 315, oldP: 0, badge: "", d: "Özsüt Tatlı Menüsü", i: "", iManual: false, available: true},
                {n: "Tavukgöğsü", p: 290, oldP: 0, badge: "", d: "Özsüt Tatlı Menüsü", i: "", iManual: false, available: true},
                {n: "Tavukgöğsü Kazandibi", p: 290, oldP: 0, badge: "", d: "Tavukgöğsünün dibinin özel ocaklarda karamelize edilmesiyle hazırlanmaktadır", i: "", iManual: false, available: true},
                {n: "Profiterol", p: 305, oldP: 0, badge: "", d: "Özel çikolata sosu, şu hamuru, süt kreması, süt", i: "", iManual: false, available: true},
                {n: "Supangle", p: 305, oldP: 0, badge: "", d: "Kakaolu kek, damla çikolata, özel çikolatalı supangle kreması", i: "", iManual: false, available: true},
                {n: "Fırın Sütlaç", p: 290, oldP: 0, badge: "", d: "Süt, şeker, sübye, yumurta, pirinç", i: "", iManual: false, available: true},
                {n: "Aşure", p: 280, oldP: 0, badge: "", d: "Buğday, fasulye, nohut, şeker, incir, kuş üzümü, susam, ceviz, pirinç unu", i: "", iManual: false, available: true},
                {n: "Keşkül", p: 280, oldP: 0, badge: "", d: "Süt, şeker, sübye, badem, vanilya, yumurta", i: "", iManual: false, available: true},
                {n: "Sakızlı Muhallebi", p: 280, oldP: 0, badge: "", d: "Özsüt Tatlı Menüsü", i: "", iManual: false, available: true},
                {n: "Antep Fıstıklı Muhallebi", p: 475, oldP: 0, badge: "", d: "Özsüt Tatlı Menüsü", i: "", iManual: false, available: true},
                {n: "Vişneli Muhallebi", p: 335, oldP: 0, badge: "", d: "Özsüt Tatlı Menüsü", i: "", iManual: false, available: true},
                {n: "İncirli Muhallebi", p: 335, oldP: 0, badge: "", d: "Özsüt Tatlı Menüsü", i: "", iManual: false, available: true},
                {n: "Çilekli Çikolatalı Muhallebi", p: 335, oldP: 0, badge: "", d: "Özsüt Tatlı Menüsü", i: "", iManual: false, available: true},
                {n: "Karamelli Trileçe", p: 280, oldP: 0, badge: "", d: "Krema ve süt karışımı ile ıslatılmış, fındıklı özel kek, karamel sos ile", i: "", iManual: false, available: true},
                {n: "Zerdeli Sütlaç", p: 335, oldP: 0, badge: "", d: "Özsüt Tatlı Menüsü", i: "", iManual: false, available: true},
                {n: "Ekmek Kadayıfı", p: 280, oldP: 0, badge: "", d: "En kaliteli malzemelerle ve geleneksel yöntemlerle hazırlanan Osmanlı saray tatlısı (Kaymaklı Opsiyonu: 425 ₺)", i: "", iManual: false, available: true},
                {n: "Peynir Tatlısı", p: 280, oldP: 0, badge: "", d: "Kaymaklı Opsiyonu: 425 ₺", i: "", iManual: false, available: true},
                {n: "Asansör", p: 525, oldP: 0, badge: "", d: "Ekmek kadayıfı üzerine yarım porsiyon kazandibi, 2 top kaymaklı dondurma", i: "", iManual: false, available: true},
                {n: "Nostalji", p: 525, oldP: 0, badge: "", d: "Özsüt Tatlı Menüsü", i: "", iManual: false, available: true},
                {n: "Kaymak", p: 145, oldP: 0, badge: "", d: "Günlük çiftlik sütünden (40 gr.)", i: "", iManual: false, available: true}
            ],
            ozsut_kutu: [
                {n: "Frambuazlı", p: 375, oldP: 0, badge: "", d: "Frambuazlı şurup ile ıslatılmış kakaolu genoise kek, çikolatalı pastacı kreması", i: "", iManual: false, available: true},
                {n: "Krokanlı", p: 340, oldP: 0, badge: "", d: "Porsiyon Kutu Pasta", i: "", iManual: false, available: true},
                {n: "Çikolatalı", p: 340, oldP: 0, badge: "", d: "Porsiyon Kutu Pasta", i: "", iManual: false, available: true},
                {n: "Özsüt Muzlu Mag", p: 375, oldP: 0, badge: "", d: "Vanilyalı özel mag kreması, bisküvi parçaları, taze muz dilimleri", i: "", iManual: false, available: true},
                {n: "Özsüt Çilekli Mag", p: 375, oldP: 0, badge: "", d: "Porsiyon Kutu Pasta", i: "", iManual: false, available: true},
                {n: "Yer Fıstıklı & Çikolatalı", p: 340, oldP: 0, badge: "", d: "Porsiyon Kutu Pasta", i: "", iManual: false, available: true}
            ],
            ozsut_mini: [
                {n: "Mini Miss Tin Tiramisu", p: 750, oldP: 0, badge: "", d: "Porsiyon Özel Sunum", i: "", iManual: false, available: true},
                {n: "Mini Miss Tin Ananas & Badem", p: 750, oldP: 0, badge: "", d: "Porsiyon Özel Sunum", i: "", iManual: false, available: true}
            ],
            ozsut_dilim: [
                {n: "Karaorman Frambuaz", p: 345, oldP: 0, badge: "", d: "Yaprak beyaz çikolata ile süslenmiş, sade genoise kek katları arasında frambuaz ve krema", i: "", iManual: false, available: true},
                {n: "Karaorman Krokan", p: 345, oldP: 0, badge: "", d: "Fındıklı çikolata ile kaplı, kakaolu genoise kek katları arasında çikolatalı mus (Dilim Pasta)", i: "", iManual: false, available: true},
                {n: "Karaorman Fıstık", p: 395, oldP: 0, badge: "", d: "Bitter çikolata ve Antep fıstığı ile süslenmiş kakaolu genoise kek katları arasında krema (Dilim Pasta)", i: "", iManual: false, available: true},
                {n: "Karaorman Muz", p: 345, oldP: 0, badge: "", d: "Muzlu şurupla ıslatılmış kakaolu kek katları, çikolatalı mus, parça çikolata ve özel krema ile (Dilim Pasta)", i: "", iManual: false, available: true},
                {n: "Karaorman Vişne", p: 345, oldP: 0, badge: "", d: "Bitter çikolata ve vişne taneleri ile süslenmiş, vişne suyu ile lezzetlendirilmiş, çikolata kaplı kakaolu genoise kek katları arasında çikolatalı mus, vişne taneleri (Dilim Pasta)", i: "", iManual: false, available: true},
                {n: "Kanaş", p: 350, oldP: 0, badge: "", d: "Kakaolu kek katları arasında bitter çikolatalı özel krema ve çikolata parçacıkları (Dilim Pasta)", i: "", iManual: false, available: true},
                {n: "Meyve Bahçesi", p: 350, oldP: 0, badge: "", d: "Porsiyon Dilim Pasta", i: "", iManual: false, available: true},
                {n: "Tiramisu", p: 345, oldP: 0, badge: "", d: "Kahveli şurup ile ıslatılmış sade tiramisu keki, orijinal mascarpone peyniri ile", i: "", iManual: false, available: true},
                {n: "Özsüt'ün Aynası", p: 345, oldP: 0, badge: "", d: "Kakaolu kek katları arasında yaban mersini ile hazırlanmış özel mus, meyve katmanları", i: "", iManual: false, available: true},
                {n: "Çikolata Trio", p: 345, oldP: 0, badge: "", d: "Kakaolu kek katları arasında bitter, sütlü ve fildişi çikolatalı 3 kat krema (Dilim Pasta)", i: "", iManual: false, available: true},
                {n: "Çilek & Badem", p: 345, oldP: 0, badge: "", d: "Porsiyon Dilim Pasta", i: "", iManual: false, available: true},
                {n: "Yaban Mersini & Limon", p: 345, oldP: 0, badge: "", d: "Porsiyon Dilim Pasta", i: "", iManual: false, available: true}
            ],
            ozsut_adet: [
                {n: "Mozaik Pasta", p: 310, oldP: 0, badge: "", d: "Çifte kavrulmuş bisküvi, bitter çikolatalı özel sos, portakal parçaları", i: "", iManual: false, available: true},
                {n: "Frambuaz Küpü", p: 375, oldP: 0, badge: "", d: "Porsiyon Adet Pasta", i: "", iManual: false, available: true},
                {n: "Meyve Küpü", p: 375, oldP: 0, badge: "", d: "Sade kek katları arasında özel Özsüt kreması, şeftali, ananas, armut parçaları", i: "", iManual: false, available: true},
                {n: "Özsüt'ün Aynası", p: 375, oldP: 0, badge: "", d: "Porsiyon Adet Pasta", i: "", iManual: false, available: true},
                {n: "Gülücük", p: 375, oldP: 0, badge: "", d: "Çocuklar için; alt kısmında kakaolu kek, üzerine muzlu mus, üst kısımda özel süsleme", i: "", iManual: false, available: true},
                {n: "Balım", p: 500, oldP: 0, badge: "", d: "Sade kek katları arasında karamel sos, karamel çikolatalı mus, bal ile karamelize sunum", i: "", iManual: false, available: true},
                {n: "Sufle", p: 500, oldP: 0, badge: "", d: "Porsiyon Adet Pasta", i: "", iManual: false, available: true},
                {n: "Rituelle", p: 460, oldP: 0, badge: "", d: "Porsiyon Adet Pasta", i: "", iManual: false, available: true},
                {n: "Limmu", p: 375, oldP: 0, badge: "", d: "Porsiyon Adet Pasta", i: "", iManual: false, available: true},
                {n: "Tiramisu", p: 375, oldP: 0, badge: "", d: "Porsiyon Adet Pasta", i: "", iManual: false, available: true},
                {n: "Vanilyalı Cheesecake", p: 375, oldP: 0, badge: "", d: "Porsiyon Adet Pasta", i: "", iManual: false, available: true},
                {n: "Mini Ahtapot", p: 635, oldP: 0, badge: "", d: "Porsiyon Adet Pasta", i: "", iManual: false, available: true},
                {n: "Bay Kurbağa", p: 635, oldP: 0, badge: "", d: "Porsiyon Adet Pasta", i: "", iManual: false, available: true},
                {n: "Bayan Kuzu", p: 635, oldP: 0, badge: "", d: "Porsiyon Adet Pasta", i: "", iManual: false, available: true},
                {n: "Miss Unicorn", p: 635, oldP: 0, badge: "", d: "Porsiyon Adet Pasta", i: "", iManual: false, available: true}
            ],
            ozsut_cheesecake: [
                {n: "Frambuazlı Cheesecake", p: 345, oldP: 0, badge: "", d: "Bademli kıtır sable üstüne özel krema, frambuaz sosu", i: "", iManual: false, available: true},
                {n: "Vişneli Cheesecake", p: 345, oldP: 0, badge: "", d: "Bademli kıtır sable üstüne özel krema, vişne sosu", i: "", iManual: false, available: true},
                {n: "Limonlu Cheesecake", p: 345, oldP: 0, badge: "", d: "Bademli kıtır sable üstüne özel krema, limon sosu", i: "", iManual: false, available: true},
                {n: "Çikolatalı Cheesecake", p: 345, oldP: 0, badge: "", d: "Porsiyon Cheesecake", i: "", iManual: false, available: true},
                {n: "Çilekli Cheesecake", p: 345, oldP: 0, badge: "", d: "Porsiyon Cheesecake", i: "", iManual: false, available: true},
                {n: "Özsüt San Sebastian Cheesecake", p: 395, oldP: 0, badge: "Popüler", d: "Tek kişilik", i: "", iManual: false, available: true}
            ],
            ozsut_unlu: [
                {n: "Çikolatalı Kruvasan", p: 215, oldP: 0, badge: "", d: "Dünyaca ünlü pasta şefi Karım Bourgi tarifleriyle…", i: "", iManual: false, available: true},
                {n: "Tereyağlı Su Böreği", p: 280, oldP: 0, badge: "", d: "Özenle açılmış yufka katları arasında özel peynir karışımı ve maydanozlu, tereyağlı yumuşak su böreği.", i: "Tereyağlı Su Böreği.jpg", iManual: true, available: true}
            ],
            ozsut_dondurma: [
                {n: "Dondurma (Top)", p: 92, oldP: 0, badge: "", d: "Seçeceğiniz çeşit ile", i: "", iManual: false, available: true},
                {n: "Dondurma (1 kg.)", p: 1400, oldP: 0, badge: "", d: "Tek kişilik", i: "", iManual: false, available: true}
            ]
        }
    };

    function cloneDefault() { return JSON.parse(JSON.stringify(DEFAULT_MENU)); }

    function mergeMissingDefaultProducts(targetMenu) {
        const baseProducts = DEFAULT_MENU.products || {};
        const baseCategories = DEFAULT_MENU.categories || [];
        const deletedKeys = getDeletedDefaultKeys();
        if (!targetMenu || typeof targetMenu !== 'object') return cloneDefault();

        if (!Array.isArray(targetMenu.categories)) targetMenu.categories = [...baseCategories];
        const existingCatIds = new Set(targetMenu.categories.map(c => c.id));
        baseCategories.forEach(cat => {
            if (!existingCatIds.has(cat.id)) targetMenu.categories.push({ ...cat });
        });

        if (!targetMenu.products || typeof targetMenu.products !== 'object') {
            targetMenu.products = cloneDefault().products;
            return targetMenu;
        }

        Object.keys(baseProducts).forEach(catId => {
            if (!Array.isArray(targetMenu.products[catId])) {
                targetMenu.products[catId] = baseProducts[catId]
                    .filter(item => !deletedKeys.has(`${catId}:${normalizeTR(item.n)}`))
                    .map(item => ({ ...item }));
                return;
            }
            const existingNames = new Set(
                targetMenu.products[catId].map(item => normalizeTR(item?.n || ''))
            );
            baseProducts[catId].forEach(defaultItem => {
                const normName = normalizeTR(defaultItem.n);
                if (deletedKeys.has(`${catId}:${normName}`)) return;
                if (!existingNames.has(normName)) {
                    targetMenu.products[catId].push({ ...defaultItem });
                }
            });
        });

        return targetMenu;
    }

    function loadMenu() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return cloneDefault();
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed.categories) || !parsed.products) return cloneDefault();
            return mergeMissingDefaultProducts(parsed);
        } catch { return cloneDefault(); }
    }

    function applyExternalImages() {
        const map = window.MENU_IMAGES || {};
        const normalizedMap = {};
        Object.keys(map).forEach(k => {
            const val = map[k];
            if (typeof val === 'string' && val.trim() !== '') {
                normalizedMap[normalizeTR(k)] = val.trim();
            }
        });

        Object.keys(menuData.products || {}).forEach(catId => {
            (menuData.products[catId] || []).forEach(item => {
                if (!item) return;

                if (item.iManual === true && typeof item.i === 'string' && item.i.trim() !== '') return;
                if (typeof item.i === 'string' && item.i.trim() !== '' && item.iManual !== false) return;

                const exactKey = `${catId}:${item.n}`;
                const rawVal = map[exactKey] || map[item.n];
                const matched =
                    (typeof rawVal === 'string' && rawVal.trim() !== '' ? rawVal.trim() : '') ||
                    normalizedMap[normalizeTR(exactKey)] ||
                    normalizedMap[normalizeTR(item.n)];
                if (matched) item.i = matched;
            });
        });
    }

    function isCloudConfigured() {
        return JSONBIN_ID && !JSONBIN_ID.startsWith('BURAYA_') && JSONBIN_API_KEY && !JSONBIN_API_KEY.startsWith('BURAYA_');
    }
    function applyStockMap(stockMap) {
        if (!stockMap || typeof stockMap !== 'object') return;
        Object.keys(menuData.products || {}).forEach(catId => {
            (menuData.products[catId] || []).forEach(item => {
                const key = `${catId}:${item.n}`;
                if (typeof stockMap[key] === 'boolean') item.available = stockMap[key];
            });
        });
    }
    function applyCategoryOrder(order) {
        if (!Array.isArray(order) || order.length === 0) return;
        const rank = new Map(order.map((id, i) => [id, i]));
        menuData.categories.sort((a, b) => (rank.has(a.id) ? rank.get(a.id) : Number.MAX_SAFE_INTEGER) - (rank.has(b.id) ? rank.get(b.id) : Number.MAX_SAFE_INTEGER));
    }
    function applyCategoryNames(names) {
        if (!names || typeof names !== 'object') return;
        menuData.categories.forEach(cat => {
            if (typeof names[cat.id] === 'string' && names[cat.id].trim()) cat.name = names[cat.id].trim();
        });
    }
    function buildCloudPayload() {
        const stock = {}, categoryNames = {};
        const updatedAt = getLocalUpdatedAt() || new Date().toISOString();
        menuData.categories.forEach(cat => {
            categoryNames[cat.id] = cat.name;
            (menuData.products[cat.id] || []).forEach(item => { stock[`${cat.id}:${item.n}`] = item.available !== false; });
        });
        return {
            tenant: TENANT_CONFIG.slug,
            updatedAt,
            categories: menuData.categories,
            products: menuData.products,
            stock,
            iceCreamFlavors: normalizeIceCreamFlavors(iceCreamFlavors),
            iceCreamStock: normalizeIceCreamStock(iceCreamStock),
            categoryOrder: menuData.categories.map(cat => cat.id),
            categoryNames
        };
    }
    function applyCloudRecord(record, options = {}) {
        if (!record || typeof record !== 'object') return false;
        const force = !!options.force;
        const cloudTs = parseTimestamp(record.updatedAt);
        const localTs = parseTimestamp(getLocalUpdatedAt());

        if (!force && localTs > 0 && cloudTs > 0 && localTs > cloudTs) {
            menuData = mergeMissingDefaultProducts(menuData);
            try { localStorage.setItem(STORAGE_KEY, JSON.stringify(menuData)); } catch {}
            return false;
        }

        if (Array.isArray(record.categories) && record.products && typeof record.products === 'object') {
            menuData = mergeMissingDefaultProducts({
                categories: record.categories,
                products: record.products
            });
        } else {
            applyStockMap(record.stock && typeof record.stock === 'object' ? record.stock : record);
            if (Array.isArray(record.categoryOrder)) applyCategoryOrder(record.categoryOrder);
            if (record.categoryNames && typeof record.categoryNames === 'object') applyCategoryNames(record.categoryNames);
            menuData = mergeMissingDefaultProducts(menuData);
        }

        if (Array.isArray(record.iceCreamFlavors) && record.iceCreamFlavors.length > 0) {
            iceCreamFlavors = normalizeIceCreamFlavors(record.iceCreamFlavors);
            try { localStorage.setItem(ICE_CREAM_FLAVORS_KEY, JSON.stringify(iceCreamFlavors)); } catch {}
        }

        if (record.iceCreamStock && typeof record.iceCreamStock === 'object') {
            iceCreamStock = normalizeIceCreamStock(record.iceCreamStock);
            try { localStorage.setItem(ICE_CREAM_STOCK_KEY, JSON.stringify(iceCreamStock)); } catch {}
        }

        if (record.updatedAt) setLocalUpdatedAt(record.updatedAt);
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(menuData)); } catch {}
        return true;
    }
    async function fetchCloudConfig() {
        const ind = document.getElementById('cloud-sync-indicator');
        if (!isCloudConfigured()) { if (ind) ind.textContent = 'Bulut: Yerel'; return; }
        try {
            const res = await fetch(`https://api.jsonbin.io/v3/b/${JSONBIN_ID}/latest`, { headers: { 'X-Master-Key': JSONBIN_API_KEY } });
            if (!res.ok) { if (ind) ind.textContent = 'Bulut: Uyarı'; return; }
            const data = await res.json();
            if (data && data.record && typeof data.record === 'object') {
                const applied = applyCloudRecord(data.record);
                applyExternalImages();
                initUI();
                if (ind) ind.textContent = applied ? 'Bulut: Güncel' : 'Bulut: Yerel Yeni';
            }
        } catch { if (ind) ind.textContent = 'Bulut: Çevrimdışı'; }
    }
    async function syncCloudConfig() {
        const msg = document.getElementById('sync-status-msg');
        const ind = document.getElementById('cloud-sync-indicator');
        if (!isCloudConfigured()) { if (msg) msg.textContent = 'JSONBin ayarı eksik.'; return; }
        if (msg) msg.textContent = 'Menü, stok ve kategori sırası buluta kaydediliyor...';
        try {
            menuData = mergeMissingDefaultProducts(menuData);
            iceCreamFlavors = normalizeIceCreamFlavors(iceCreamFlavors);
            iceCreamStock = normalizeIceCreamStock(iceCreamStock);
            const nowIso = new Date().toISOString();
            setLocalUpdatedAt(nowIso);
            const payload = buildCloudPayload();
            payload.updatedAt = nowIso;
            const res = await fetch(`https://api.jsonbin.io/v3/b/${JSONBIN_ID}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'X-Master-Key': JSONBIN_API_KEY },
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            if (msg) msg.textContent = '✓ Menü, stok durumu ve kategori sırası tüm cihazlar için kaydedildi.';
            if (ind) ind.textContent = 'Bulut: Güncel';
        } catch (err) {
            if (msg) msg.textContent = 'Kayıt hatası: ' + err.message;
            if (ind) ind.textContent = 'Bulut: Hata';
            alert('Buluta kaydetme hatası: ' + err.message);
        }
    }

    let cloudSaveTimer = null;
    function scheduleCloudSave() {
        if (!isCloudConfigured()) return;
        clearTimeout(cloudSaveTimer);
        const ind = document.getElementById('cloud-sync-indicator');
        if (ind) ind.textContent = 'Bulut: Kaydediliyor...';
        cloudSaveTimer = setTimeout(() => { syncCloudConfig(); }, 1200);
    }

    applyPinResetTagOnce();

    let menuData = loadMenu();
    let iceCreamFlavors = loadIceCreamFlavors();
    let iceCreamStock = loadIceCreamStock();
    applyExternalImages();
    let cart = [], tempItem = null, searchQuery = '', orderMode = 'masa', paymentMethod = 'Kredi Kartı', qrLockedLocation = '', gpsLink = '', logoClickCount = 0, logoClickTimer = null;

    function escapeHtml(str = '') { return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    function formatTL(val) { return Number(val || 0).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₺'; }
    function normalizeTR(str = '') { return String(str).toLocaleLowerCase('tr-TR').trim(); }
    function formatMasaLabel(rawMasa) {
        const cleaned = String(rawMasa || '').trim();
        const num = parseInt(cleaned.replace(/\D/g, ''), 10);
        if (!isNaN(num)) { if (num >= 1 && num <= 10) return `İç Masa ${num}`; if (num >= 11 && num <= 24) return `Balkon ${num}`; }
        return cleaned;
    }
    function populateTableSelect() {
        const select = document.getElementById('table-select');
        if (!select) return;
        [...Array.from({ length: 10 }, (_, i) => `İç Masa ${i + 1}`), ...Array.from({ length: 14 }, (_, i) => `Balkon ${i + 11}`)].forEach(label => {
            const opt = document.createElement('option'); opt.value = label; opt.textContent = label; select.appendChild(opt);
        });
    }
    function loadSavedProfile() {
        try {
            const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}');
            if (p.name) document.getElementById('customer-name').value = p.name;
            if (p.buildingNo) document.getElementById('customer-building-no').value = p.buildingNo;
            if (p.apartmentNo) document.getElementById('customer-apartment-no').value = p.apartmentNo;
            if (p.note) document.getElementById('customer-short-note').value = p.note;
            if (p.paymentMethod) setPaymentMethod(p.paymentMethod);
        } catch {}
    }
    function saveProfile() {
        try {
            localStorage.setItem(PROFILE_KEY, JSON.stringify({
                name: document.getElementById('customer-name').value.trim(),
                buildingNo: document.getElementById('customer-building-no').value.trim(),
                apartmentNo: document.getElementById('customer-apartment-no').value.trim(),
                note: document.getElementById('customer-short-note').value.trim(),
                paymentMethod
            }));
        } catch {}
    }
    function setPaymentMethod(method) {
        paymentMethod = PAYMENT_METHODS.includes(method) ? method : 'Kredi Kartı';
        const map = {
            'Kredi Kartı': 'pay-kart',
            'Nakit': 'pay-nakit',
            'Sodexo': 'pay-sodexo',
            'Ticket': 'pay-ticket',
            'Setcard': 'pay-setcard'
        };
        Object.entries(map).forEach(([label, id]) => {
            const el = document.getElementById(id);
            if (el) el.classList.toggle('active', paymentMethod === label);
        });
    }
    function initQrContext() {
        document.getElementById('brand-subtitle').textContent = TENANT_CONFIG.subtitle;
        document.getElementById('tenant-meta').textContent = `Tenant: ${TENANT_CONFIG.slug} · V1 Pro`;
        populateTableSelect(); loadSavedProfile();
        const params = new URLSearchParams(window.location.search);
        const tip = (params.get('tip') || '').toLowerCase(), masa = params.get('masa');
        const pill = document.getElementById('header-location-pill'), callout = document.getElementById('callout-text');
        const banner = document.getElementById('qr-locked-banner'), bannerLabel = document.getElementById('qr-locked-label');
        const payWrap = document.getElementById('payment-method-wrap');
        if (tip === 'paket' || tip === 'ev') {
            orderMode = 'paket';
            pill.textContent = 'Kurye / Paket';
            callout.textContent = '🛵 Paket sipariş: Konum + Bina/Daire No ve ödeme tipini seçip WhatsApp üzerinden gönderin.';
            document.getElementById('order-masa-fields').style.display = 'none';
            document.getElementById('order-paket-fields').style.display = 'block';
            if (payWrap) payWrap.style.display = 'block';
        } else {
            if (payWrap) payWrap.style.display = 'none';
            if (masa) {
                const label = formatMasaLabel(masa);
                orderMode = 'masa';
                qrLockedLocation = label;
                pill.textContent = label;
                callout.textContent = `🍰 ${label} aktif — masa numarası girmeye gerek yok.`;
                banner.style.display = 'flex';
                bannerLabel.textContent = `📍 ${label}`;
                document.getElementById('manual-masa-wrap').style.display = 'none';
                document.getElementById('order-masa-fields').style.display = 'block';
                document.getElementById('order-paket-fields').style.display = 'none';
            } else {
                document.getElementById('order-masa-fields').style.display = 'block';
                document.getElementById('order-paket-fields').style.display = 'none';
            }
        }
        updateSendButtonLabel();
    }
    function updateSendButtonLabel() {
        const btn = document.getElementById('btn-final-send');
        btn.textContent = orderMode === 'paket' ? 'Kurye Siparişi Gönder' : (qrLockedLocation ? `${qrLockedLocation} İçin Gönder` : 'Masaya Gönder');
    }
    function captureGpsLocation() {
        const status = document.getElementById('gps-status');
        if (!navigator.geolocation) { alert('Bu cihazda konum paylaşımı desteklenmiyor.'); return; }
        status.style.display = 'block'; status.textContent = 'Konum alınıyor...';
        navigator.geolocation.getCurrentPosition(
            (pos) => { gpsLink = `https://maps.google.com/?q=${pos.coords.latitude.toFixed(6)},${pos.coords.longitude.toFixed(6)}`; status.textContent = '✓ Konum eklendi (Bina No ve Daire No yeterli)'; },
            () => { status.textContent = 'Konum alınamadı; Bina No ve Daire No ile devam edebilirsiniz.'; },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    }
    function onManualTableChange() { const val = document.getElementById('table-select').value; if (val) document.getElementById('header-location-pill').textContent = val; }

    function saveMenuToStorage(syncCloud = true) {
        menuData = mergeMissingDefaultProducts(menuData);
        const serialized = JSON.stringify(menuData);
        try {
            localStorage.setItem(STORAGE_KEY, serialized);
            if (syncCloud) setLocalUpdatedAt(new Date().toISOString());
        } catch (err) {
            const isQuota = err && (err.name === 'QuotaExceededError' || err.code === 22);
            alert(
                isQuota
                    ? 'Tarayıcı depolama alanı (localStorage) dolu! Büyük resim/base64 yerine kısa dosya adı veya URL kullanın veya JSON İndir ile yedek alın.'
                    : 'Menü yerel olarak kaydedilemedi: ' + (err?.message || 'Bilinmeyen hata')
            );
            const msg = document.getElementById('sync-status-msg');
            if (msg) msg.textContent = '⚠ Yerel kayıt başarısız (kota/izin hatası).';
            return;
        }
        initUI();
        if (syncCloud) scheduleCloudSave();
    }

    function onSearchInput() { searchQuery = normalizeTR(document.getElementById('menu-search').value); document.getElementById('search-clear').style.display = searchQuery ? 'block' : 'none'; initUI(); }
    function clearSearch() { document.getElementById('menu-search').value = ''; searchQuery = ''; document.getElementById('search-clear').style.display = 'none'; initUI(); }

    function isIceCreamProduct(catId, itemName) {
        return catId === 'ozsut_dondurma' || normalizeTR(itemName).includes('dondurma');
    }
    function isOneKgIceCream(itemName) {
        const n = normalizeTR(itemName);
        return n.includes('1 kg') || n.includes('1kg') || n.includes('kg.');
    }

    function getAddonConfig(catId, item) {
        if (isIceCreamProduct(catId, item.n)) {
            const heroImg = resolveImgSrc(item.i);
            const isKg = isOneKgIceCream(item.n);
            const scoopItem = (menuData.products['ozsut_dondurma'] || []).find(p => normalizeTR(p.n).includes('top'));
            const scoopPrice = Number(scoopItem?.p) || 92;
            const availableFlavors = iceCreamFlavors.filter(flavor => iceCreamStock[flavor] !== false);

            return {
                mode: isKg ? 'flavor_only' : 'flavor_paid',
                title: 'Dondurma Çeşitleri',
                subtitle: availableFlavors.length === 0
                    ? 'Şu an seçilebilir dondurma çeşidi bulunmuyor'
                    : (isKg ? 'Dilediğiniz çeşitleri seçin' : `Her eklenen çeşit +${formatTL(scoopPrice)} olarak hesaplanır`),
                items: availableFlavors.map(flavor => ({ name: flavor, price: isKg ? 0 : scoopPrice, hidePrice: isKg, img: heroImg }))
            };
        }
        const list = [];
        ADDON_KEYS.forEach(key => {
            const [cId, name] = key.split(':');
            const found = (menuData.products[cId] || []).find(p => p.n === name && p.available !== false);
            if (found && found.n !== item.n) {
                list.push({ name: found.n, price: Number(found.p) || 0, hidePrice: false, img: resolveImgSrc(found.i) });
            }
        });
        return { mode: 'addon', title: 'Yanında iyi gider', subtitle: 'Menüdeki güncel fiyatından eklenir', items: list };
    }

    function initUI() {
        applyExternalImages();
        const nav = document.getElementById('main-nav'), container = document.getElementById('main-container');
        const adminSelect = document.getElementById('admin-cat-select'), filterSelect = document.getElementById('admin-filter-cat');
        const prevFilter = filterSelect?.value || 'all';
        nav.innerHTML = ''; container.innerHTML = ''; adminSelect.innerHTML = ''; filterSelect.innerHTML = '<option value="all">Tüm Kategoriler</option>';
        let renderedSections = 0;

        menuData.categories.forEach((cat, idx) => {
            const items = (menuData.products[cat.id] || []).filter(item => item.available !== false && (!searchQuery || normalizeTR(`${item.n} ${item.d || ''} ${item.badge || ''} ${cat.name}`).includes(searchQuery)));
            const opt1 = document.createElement('option'); opt1.value = cat.id; opt1.textContent = cat.name; adminSelect.appendChild(opt1);
            const opt2 = document.createElement('option'); opt2.value = cat.id; opt2.textContent = cat.name; filterSelect.appendChild(opt2);
            if (items.length === 0) return;
            renderedSections++;

            const navItem = document.createElement('div');
            navItem.className = `cat-item ${idx === 0 ? 'active' : ''}`;
            navItem.textContent = cat.name;
            navItem.onclick = () => {
                document.querySelectorAll('.cat-item').forEach(el => el.classList.remove('active'));
                navItem.classList.add('active');
                document.getElementById(`sec-${cat.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };
            nav.appendChild(navItem);

            const section = document.createElement('div');
            section.className = 'section-box'; section.id = `sec-${cat.id}`;
            section.innerHTML = `<div class="section-title">${escapeHtml(cat.name)}</div>`;
            items.forEach(item => {
                const realIdx = (menuData.products[cat.id] || []).indexOf(item);
                const card = document.createElement('div');
                card.className = 'product-card'; card.onclick = () => openNoteModal(cat.id, realIdx);
                const hasDisc = Number(item.oldP) > Number(item.p) && Number(item.p) > 0;
                const pct = hasDisc ? Math.round((1 - Number(item.p) / Number(item.oldP)) * 100) : 0;
                const oldPriceHtml = hasDisc ? `<span class="p-old-price">${formatTL(item.oldP)}</span><span class="p-discount-tag">%${pct} indirim</span>` : '';
                const badgeHtml = item.badge ? `<span class="p-badge">${escapeHtml(item.badge)}</span>` : '';
                card.innerHTML = `
                    <div class="p-info">
                        <div class="p-name">${escapeHtml(item.n)} ${badgeHtml}</div>
                        ${item.d ? `<div class="p-desc">${escapeHtml(item.d)}</div>` : ''}
                        <div class="p-price-row"><span class="p-price">${formatTL(item.p)}</span>${oldPriceHtml}</div>
                    </div>
                    <div class="p-img-box"><img class="p-img" src="${escapeHtml(resolveImgSrc(item.i))}" alt="${escapeHtml(item.n)}" onerror="handleImgError(this)"><div class="add-btn">+</div></div>
                `;
                section.appendChild(card);
            });
            container.appendChild(section);
        });
        filterSelect.value = prevFilter;
        if (renderedSections === 0) container.innerHTML = '<div class="empty-state">Aramanıza uygun ürün bulunamadı.</div>';
    }

    function openNoteModal(catId, idx) {
        const item = menuData.products[catId]?.[idx]; if (!item) return;
        const addonCfg = getAddonConfig(catId, item);
        tempItem = { catId, idx, name: item.n, price: Number(item.p) || 0, qty: 1, addonMode: addonCfg.mode, addons: addonCfg.items };

        const img = document.getElementById('m-img');
        img.dataset.fallbackApplied = '';
        img.src = resolveImgSrc(item.i);

        document.getElementById('m-title').textContent = item.n;
        document.getElementById('m-price').textContent = formatTL(item.p);
        document.getElementById('m-desc').textContent = item.d || '';
        document.getElementById('m-note').value = '';
        document.getElementById('m-qty').textContent = '1';
        document.getElementById('m-addon-title').textContent = addonCfg.title;
        document.getElementById('m-addon-sub').textContent = addonCfg.subtitle;

        const hasDisc = Number(item.oldP) > Number(item.p) && Number(item.p) > 0;
        const oldEl = document.getElementById('m-old-price');
        const discEl = document.getElementById('m-discount');
        if (hasDisc) {
            const pct = Math.round((1 - Number(item.p) / Number(item.oldP)) * 100);
            oldEl.textContent = formatTL(item.oldP); oldEl.style.display = 'inline';
            discEl.textContent = `%${pct} indirim`; discEl.style.display = 'inline';
        } else {
            oldEl.style.display = 'none'; discEl.style.display = 'none';
        }

        const wrap = document.getElementById('m-addons-list');
        wrap.innerHTML = '';
        if (addonCfg.items.length === 0) {
            wrap.innerHTML = '<div style="font-size:12px; color:#888; padding:6px 0;">Seçilebilir çeşit bulunmuyor.</div>';
        } else {
            addonCfg.items.forEach((ad, i) => {
                const row = document.createElement('label');
                row.className = 'addon-row';
                const priceText = ad.hidePrice ? '' : `<span class="addon-price">+${formatTL(ad.price)}</span>`;
                row.innerHTML = `
                    <div class="addon-left">
                        <img class="addon-img" src="${escapeHtml(ad.img)}" alt="${escapeHtml(ad.name)}" onerror="handleImgError(this)">
                        <span class="addon-name">${escapeHtml(ad.name)}</span>
                    </div>
                    <div class="addon-right">
                        ${priceText}
                        <input type="checkbox" class="addon-check" data-addon-idx="${i}" onchange="recalcDetailTotal()">
                    </div>
                `;
                wrap.appendChild(row);
            });
        }

        recalcDetailTotal();
        const modal = document.getElementById('modal-note');
        const box = modal.querySelector('.modal-box');
        if (box) { box.classList.remove('dragging'); box.style.transform = ''; box.scrollTop = 0; }
        modal.style.background = '';
        modal.style.display = 'flex';
    }

    function changeDetailQty(delta) {
        if (!tempItem) return;
        tempItem.qty = Math.max(1, (tempItem.qty || 1) + delta);
        document.getElementById('m-qty').textContent = String(tempItem.qty);
        recalcDetailTotal();
    }

    function getSelectedAddons() {
        if (!tempItem) return [];
        const checks = document.querySelectorAll('#m-addons-list .addon-check:checked');
        const selected = [];
        checks.forEach(ch => {
            const ad = tempItem.addons[Number(ch.dataset.addonIdx)];
            if (ad) selected.push({ name: ad.name, price: ad.hidePrice ? 0 : ad.price, hidePrice: !!ad.hidePrice });
        });
        return selected;
    }

    function recalcDetailTotal() {
        if (!tempItem) return;
        const addonsSum = getSelectedAddons().reduce((s, a) => s + (a.hidePrice ? 0 : a.price), 0);
        const unitTotal = tempItem.price + addonsSum;
        document.getElementById('m-total-btn').textContent = formatTL(unitTotal * (tempItem.qty || 1));
    }

    function addToCartFinal() {
        if (!tempItem) return;
        const note = document.getElementById('m-note').value.trim();
        const addons = getSelectedAddons();
        const addonsSum = addons.reduce((s, a) => s + (a.hidePrice ? 0 : a.price), 0);
        const unitPrice = tempItem.price + addonsSum;
        const qty = tempItem.qty || 1;
        const addonSig = `${tempItem.addonMode}:${addons.map(a => a.name).join('|')}`;
        const existing = cart.find(c => c.name === tempItem.name && c.note === note && `${c.addonMode || 'addon'}:${(c.addons || []).map(a => a.name).join('|')}` === addonSig);
        if (existing) existing.qty += qty;
        else cart.push({ name: tempItem.name, basePrice: tempItem.price, price: unitPrice, addonMode: tempItem.addonMode, addons, note, qty });
        tempItem = null; closeModal('modal-note'); updateCartBar();
    }

    function updateCartBar() {
        const bar = document.getElementById('cart-bar'), qty = cart.reduce((s, i) => s + i.qty, 0), total = cart.reduce((s, i) => s + i.price * i.qty, 0);
        document.getElementById('cart-qty').textContent = qty; document.getElementById('cart-total').textContent = formatTL(total);
        bar.style.display = qty > 0 ? 'flex' : 'none';
    }
    function openCartModal() {
        renderCartList();
        const modal = document.getElementById('modal-cart');
        const box = modal.querySelector('.modal-box');
        if (box) { box.classList.remove('dragging'); box.style.transform = ''; box.scrollTop = 0; }
        modal.style.background = '';
        modal.style.display = 'flex';
    }
    function renderCartList() {
        const list = document.getElementById('cart-check-list'); list.innerHTML = ''; let total = 0;
        cart.forEach((item, i) => {
            total += item.price * item.qty;
            const addonsHtml = (item.addons && item.addons.length)
                ? `<div class="cart-addons">${item.addons.map(a => a.hidePrice ? `↳ Çeşit: ${escapeHtml(a.name)}` : `↳ + ${escapeHtml(a.name)} (${formatTL(a.price)})`).join('<br>')}</div>`
                : '';
            const row = document.createElement('div'); row.className = 'cart-row';
            row.innerHTML = `<div><div style="font-weight:700; font-size:14px;">${escapeHtml(item.name)}</div>${addonsHtml}${item.note ? `<div style="font-size:12px; color:#666;">Not: ${escapeHtml(item.note)}</div>` : ''}<div style="font-size:12px; color:var(--primary); font-weight:700; margin-top:3px;">${formatTL(item.price * item.qty)}</div></div><div class="qty-box"><button class="qty-btn" onclick="changeQty(${i}, -1)">-</button><span class="qty-val">${item.qty}</span><button class="qty-btn plus" onclick="changeQty(${i}, 1)">+</button></div>`;
            list.appendChild(row);
        });
        document.getElementById('final-price').textContent = formatTL(total);
    }
    function changeQty(idx, delta) {
        if (!cart[idx]) return; cart[idx].qty += delta;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        renderCartList(); updateCartBar(); if (cart.length === 0) closeModal('modal-cart');
    }
    function sendToWhatsApp() {
        if (cart.length === 0) return; saveProfile();
        const lines = ['🍰 *Özsüt QR Sipariş*'];
        if (orderMode === 'paket') {
            const name = document.getElementById('customer-name').value.trim();
            const bNo = document.getElementById('customer-building-no').value.trim();
            const dNo = document.getElementById('customer-apartment-no').value.trim();
            const note = document.getElementById('customer-short-note').value.trim();
            if (!bNo || !dNo) { alert('Kurye siparişi için Bina No ve Daire No zorunludur.'); return; }
            lines.push(`🛵 *Tip:* Kurye${name ? ` (${name})` : ''}`);
            lines.push(`🏠 *Bina/Daire:* Bina ${bNo}, Daire ${dNo}`);
            if (note) lines.push(`📝 *Tarif:* ${note}`);
            if (gpsLink) lines.push(`📌 *Konum:* ${gpsLink}`);
            const payIcon = paymentMethod === 'Nakit' ? '💵' : (paymentMethod === 'Kredi Kartı' ? '💳' : '🎟️');
            lines.push(`${payIcon} *Ödeme:* ${paymentMethod}`);
        } else {
            lines.push(`📍 *Tip:* Masa (${qrLockedLocation || document.getElementById('table-select').value || 'Masa Belirtilmedi'})`);
        }
        lines.push(''); let total = 0;
        cart.forEach(item => {
            const lt = item.price * item.qty; total += lt;
            lines.push(`• ${item.qty}x ${item.name} — ${formatTL(lt)}${item.note ? ` _(Not: ${item.note})_` : ''}`);
            if (item.addons && item.addons.length) {
                item.addons.forEach(a => lines.push(a.hidePrice ? `   ↳ Çeşit: ${a.name}` : `   ↳ + ${a.name} (${formatTL(a.price)})`));
            }
        });
        lines.push(`\n*Toplam: ${formatTL(total)}*`);
        window.open(`https://wa.me/${TENANT_CONFIG.whatsappPhone}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
    }
    function handleLogoClick() { logoClickCount++; clearTimeout(logoClickTimer); logoClickTimer = setTimeout(() => { logoClickCount = 0; }, 1200); if (logoClickCount >= 5) { logoClickCount = 0; requestAdminUnlock(); } }
    function openAdminModal() {
        document.getElementById('admin-logo-url').value = getLogoUrl();
        renderQrList();
        renderAdminCatList();
        renderAdminProductList();
        renderAdminIceCreamList();
        const modal = document.getElementById('modal-admin');
        const box = modal.querySelector('.modal-box');
        if (box) box.scrollTop = 0;
        modal.style.display = 'flex';
    }
    function closeModal(id) {
        const modal = document.getElementById(id);
        if (!modal) return;
        const box = modal.querySelector('.modal-box');
        if (box) { box.classList.remove('dragging'); box.style.transform = ''; }
        modal.style.background = '';
        modal.style.display = 'none';
    }
    function addCategory() { const inp = document.getElementById('admin-new-cat-name'), name = inp.value.trim(); if (!name) return; const id = 'cat_' + Date.now(); menuData.categories.push({ id, name }); menuData.products[id] = []; inp.value = ''; saveMenuToStorage(); renderAdminCatList(); renderAdminProductList(); }
    function renderAdminCatList() {
        const wrap = document.getElementById('admin-cat-list'); wrap.innerHTML = '';
        menuData.categories.forEach((cat, idx) => {
            const row = document.createElement('div'); row.className = 'admin-item-row';
            row.innerHTML = `<span><b>${escapeHtml(cat.name)}</b> <small style="color:#888">(${cat.id})</small></span><div class="admin-actions"><button class="admin-btn-sm btn-move" onclick="moveCat(${idx}, -1)">↑</button><button class="admin-btn-sm btn-move" onclick="moveCat(${idx}, 1)">↓</button><button class="admin-btn-sm btn-edit" onclick="renameCat(${idx})">Ad</button><button class="admin-btn-sm btn-del" onclick="deleteCat(${idx})">Sil</button></div>`;
            wrap.appendChild(row);
        });
    }
    function moveCat(idx, dir) { const t = idx + dir; if (t < 0 || t >= menuData.categories.length) return; [menuData.categories[idx], menuData.categories[t]] = [menuData.categories[t], menuData.categories[idx]]; saveMenuToStorage(); renderAdminCatList(); }
    function renameCat(idx) { const cat = menuData.categories[idx], next = prompt('Yeni kategori adı:', cat.name); if (!next || !next.trim()) return; cat.name = next.trim(); saveMenuToStorage(); renderAdminCatList(); }
    function deleteCat(idx) { const cat = menuData.categories[idx]; if (!confirm(`"${cat.name}" kategorisini silmek istiyor musunuz?`)) return; delete menuData.products[cat.id]; menuData.categories.splice(idx, 1); saveMenuToStorage(); renderAdminCatList(); renderAdminProductList(); }

    function clearProductForm() {
        ['admin-edit-cat','admin-edit-index','admin-p-name','admin-p-price','admin-p-old-price','admin-p-badge','admin-p-desc','admin-p-img'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
    }

    function saveProduct() {
        const editCat = document.getElementById('admin-edit-cat').value;
        const editIdxRaw = document.getElementById('admin-edit-index').value;
        const catId = document.getElementById('admin-cat-select').value;
        const n = document.getElementById('admin-p-name').value.trim();
        const p = parseDecimal(document.getElementById('admin-p-price').value);
        const oldPVal = parseDecimal(document.getElementById('admin-p-old-price').value);
        const oldP = Number.isFinite(oldPVal) && oldPVal > 0 ? oldPVal : 0;
        const badge = document.getElementById('admin-p-badge').value.trim();
        const d = document.getElementById('admin-p-desc').value.trim();
        const i = document.getElementById('admin-p-img').value.trim();

        if (!n || !Number.isFinite(p) || p < 0) {
            alert('Ürün adı ve geçerli bir fiyat girin (Örn: 1350 veya 280,50).');
            return;
        }
        if (!menuData.products[catId]) menuData.products[catId] = [];

        const isEditing = Boolean(editCat && editIdxRaw !== '' && Number.isInteger(Number(editIdxRaw)) && Number(editIdxRaw) >= 0);
        const prevItem = isEditing ? menuData.products[editCat]?.[Number(editIdxRaw)] : null;
        const obj = {
            n,
            p,
            oldP,
            badge,
            d,
            i,
            iManual: Boolean(i),
            available: prevItem ? prevItem.available !== false : true
        };

        if (isEditing && prevItem) {
            const oldArr = menuData.products[editCat] || [];
            if (editCat === catId) {
                oldArr[Number(editIdxRaw)] = obj;
            } else {
                oldArr.splice(Number(editIdxRaw), 1);
                menuData.products[catId].push(obj);
            }
        } else {
            menuData.products[catId].push(obj);
        }

        clearProductForm();
        saveMenuToStorage();
        renderAdminProductList();
        const msg = document.getElementById('sync-status-msg');
        if (msg) msg.textContent = isEditing ? `✓ "${n}" güncellendi.` : `✓ "${n}" eklendi.`;
    }

    function renderAdminProductList() {
        const filter = document.getElementById('admin-filter-cat').value || 'all', wrap = document.getElementById('admin-product-list'); wrap.innerHTML = '';
        menuData.categories.forEach(cat => {
            if (filter !== 'all' && filter !== cat.id) return;
            (menuData.products[cat.id] || []).forEach((item, idx) => {
                const row = document.createElement('div'); row.className = 'admin-item-row';
                row.innerHTML = `<div><b>${escapeHtml(item.n)}</b> <small style="color:#666">(${cat.name} · ${formatTL(item.p)})</small></div><div class="admin-actions"><label class="stock-toggle"><input type="checkbox" ${item.available !== false ? 'checked' : ''} onchange="toggleStock('${cat.id}', ${idx}, this.checked)">Stok</label><button class="admin-btn-sm btn-edit" onclick="editProduct('${cat.id}', ${idx})">Düzenle</button><button class="admin-btn-sm btn-del" onclick="deleteProduct('${cat.id}', ${idx})">Sil</button></div>`;
                wrap.appendChild(row);
            });
        });
    }
    function toggleStock(catId, idx, checked) { if (!menuData.products[catId]?.[idx]) return; menuData.products[catId][idx].available = checked; saveMenuToStorage(); }
    function editProduct(catId, idx) {
        const item = menuData.products[catId]?.[idx]; if (!item) return;
        document.getElementById('admin-edit-cat').value = catId; document.getElementById('admin-edit-index').value = idx; document.getElementById('admin-cat-select').value = catId;
        document.getElementById('admin-p-name').value = item.n; document.getElementById('admin-p-price').value = item.p;
        document.getElementById('admin-p-old-price').value = item.oldP || ''; document.getElementById('admin-p-badge').value = item.badge || '';
        document.getElementById('admin-p-desc').value = item.d || ''; document.getElementById('admin-p-img').value = item.i || '';
    }
    function deleteProduct(catId, idx) {
        const item = menuData.products[catId]?.[idx];
        if (!item) return;
        if (!confirm(`"${item.n}" ürününü silmek istiyor musunuz?`)) return;
        addDeletedDefaultKey(catId, item.n);
        menuData.products[catId].splice(idx, 1);
        saveMenuToStorage(true);
        renderAdminProductList();
    }
    function exportMenuJSON() {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify({
            tenant: TENANT_CONFIG,
            updatedAt: getLocalUpdatedAt(),
            menu: menuData,
            iceCreamFlavors: normalizeIceCreamFlavors(iceCreamFlavors),
            iceCreamStock: normalizeIceCreamStock(iceCreamStock)
        }, null, 2)], { type: 'application/json' }));
        a.download = `${TENANT_CONFIG.slug}-menu.json`;
        a.click();
    }
    function importMenuJSON(event) {
        const file = event.target.files?.[0]; if (!file) return;
        const r = new FileReader(); r.onload = () => {
            try {
                const raw = JSON.parse(r.result);
                const p = raw.menu && raw.menu.categories ? raw.menu : raw;
                if (!Array.isArray(p.categories) || !p.products) throw new Error();
                if (Array.isArray(raw.iceCreamFlavors) && raw.iceCreamFlavors.length > 0) {
                    iceCreamFlavors = normalizeIceCreamFlavors(raw.iceCreamFlavors);
                    try { localStorage.setItem(ICE_CREAM_FLAVORS_KEY, JSON.stringify(iceCreamFlavors)); } catch {}
                }
                if (raw.iceCreamStock && typeof raw.iceCreamStock === 'object') {
                    iceCreamStock = normalizeIceCreamStock(raw.iceCreamStock);
                    try { localStorage.setItem(ICE_CREAM_STOCK_KEY, JSON.stringify(iceCreamStock)); } catch {}
                }
                menuData = mergeMissingDefaultProducts(p);
                saveMenuToStorage();
                renderAdminCatList();
                renderAdminProductList();
                renderAdminIceCreamList();
                alert('Menü JSON içe aktarıldı.');
            } catch { alert('Geçersiz JSON dosyası.'); }
        }; r.readAsText(file);
    }
    function renderQrList() {
        const group = document.getElementById('qr-group-select').value, wrap = document.getElementById('admin-qr-list'), base = window.location.origin + window.location.pathname; wrap.innerHTML = '';
        const items = group === 'ic' ? Array.from({ length: 10 }, (_, i) => ({ label: `İç Masa ${i + 1}`, url: `${base}?masa=${i + 1}` })) : group === 'balkon' ? Array.from({ length: 14 }, (_, i) => ({ label: `Balkon ${i + 11}`, url: `${base}?masa=${i + 11}` })) : [{ label: 'Ev / Paket QR', url: `${base}?tip=paket` }];
        items.forEach(item => {
            const row = document.createElement('div'); row.className = 'admin-item-row';
            row.innerHTML = `<span>${escapeHtml(item.label)}</span><div class="admin-actions"><button class="admin-btn-sm btn-move" onclick="showQrPreview('${escapeHtml(item.label)}', '${encodeURIComponent(item.url)}')">QR</button><button class="admin-btn-sm btn-copy" onclick="copyText('${encodeURIComponent(item.url)}')">Kopyala</button></div>`;
            wrap.appendChild(row);
        });
    }
    function showQrPreview(label, encodedUrl) { const url = decodeURIComponent(encodedUrl); document.getElementById('qr-preview-box').style.display = 'block'; document.getElementById('qr-preview-label').textContent = label; document.getElementById('qr-preview-url').textContent = url; document.getElementById('qr-preview-img').src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(url)}`; }
    function copyText(encodedUrl) { const text = decodeURIComponent(encodedUrl); if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(() => alert('Link kopyalandı.'), () => prompt('Linki kopyala:', text)); else prompt('Linki kopyala:', text); }
    function resetMenuToDefault() {
        if (!confirm('Menüyü yerel olarak varsayılan Özsüt listesine sıfırlamak istiyor musunuz? (Bulut kaydı silinmez)')) return;
        clearTimeout(cloudSaveTimer);
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(META_KEY);
        localStorage.removeItem(DELETED_DEFAULTS_KEY);
        localStorage.removeItem(ICE_CREAM_FLAVORS_KEY);
        localStorage.removeItem(ICE_CREAM_STOCK_KEY);
        menuData = cloneDefault();
        iceCreamFlavors = [...DEFAULT_ICE_CREAM_FLAVORS];
        iceCreamStock = normalizeIceCreamStock({});
        applyExternalImages();
        saveMenuToStorage(false);
        renderAdminCatList();
        renderAdminProductList();
        renderAdminIceCreamList();
    }

    function attachSheetSwipeToClose(modalId, handleSelector = '.sheet-handle') {
        const modal = document.getElementById(modalId);
        const sheet = modal?.querySelector('.modal-box');
        const handle = sheet?.querySelector(handleSelector);
        if (!modal || !sheet) return;

        let startY = 0;
        let currentDy = 0;
        let tracking = false;
        let fromHandle = false;

        function resetSheet() {
            tracking = false;
            fromHandle = false;
            currentDy = 0;
            sheet.classList.remove('dragging');
            sheet.style.transform = '';
            modal.style.background = '';
        }

        modal.addEventListener('touchstart', (e) => {
            if (modal.style.display !== 'flex' || e.touches.length !== 1) return;
            const target = e.target;
            fromHandle = Boolean(handle && (target === handle || handle.contains(target)));
            if (!fromHandle && sheet.scrollTop > 0) return;

            tracking = true;
            startY = e.touches[0].clientY;
            currentDy = 0;
            sheet.classList.add('dragging');
        }, { passive: true });

        modal.addEventListener('touchmove', (e) => {
            if (!tracking || e.touches.length !== 1) return;
            const dy = e.touches[0].clientY - startY;

            if (!fromHandle && sheet.scrollTop > 0) {
                resetSheet();
                return;
            }

            if (dy > 0) {
                currentDy = dy;
                sheet.style.transform = `translateY(${dy}px)`;
                const alpha = Math.max(0.15, 0.6 * (1 - Math.min(dy, 320) / 360));
                modal.style.background = `rgba(0,0,0,${alpha.toFixed(2)})`;
                if (e.cancelable) e.preventDefault();
            } else if (currentDy > 0) {
                currentDy = 0;
                sheet.style.transform = '';
            }
        }, { passive: false });

        function finishGesture() {
            if (!tracking) return;
            const shouldClose = currentDy > 110;
            resetSheet();
            if (shouldClose) closeModal(modalId);
        }

        modal.addEventListener('touchend', finishGesture, { passive: true });
        modal.addEventListener('touchcancel', resetSheet, { passive: true });
    }

    attachSheetSwipeToClose('modal-note', '.detail-handle');
    attachSheetSwipeToClose('modal-cart', '.sheet-handle');

    try {
        applyBrandLogo();
        initQrContext();
        initUI();
        fetchCloudConfig();
    } catch (err) {
        document.getElementById('main
