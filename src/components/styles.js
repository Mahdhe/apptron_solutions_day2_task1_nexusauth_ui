const sharedStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #f0f2f8;
    min-height: 100vh;
  }

  .page {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: #f0f2f8;
  }

  /* NAV */
  .nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 48px;
    height: 64px;
    background: #fff;
    border-bottom: 1px solid #e8eaf0;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .nav-logo {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 20px;
    color: #1a1a2e;
    letter-spacing: -0.3px;
    cursor: pointer;
  }
  .nav-links {
    display: flex;
    align-items: center;
    gap: 32px;
  }
  .nav-link {
    font-size: 14px;
    font-weight: 400;
    color: #4a4a6a;
    cursor: pointer;
    background: none;
    border: none;
    font-family: inherit;
    transition: color 0.15s;
  }
  .nav-link:hover { color: #1a1a2e; }
  .nav-link-active { color: #1a1a2e; font-weight: 500; }
  .nav-btn {
    padding: 9px 20px;
    background: #3b3fd8;
    color: #fff;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    font-family: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  .nav-btn:hover { background: #2d31b8; }
  .nav-cart-btn {
    position: relative;
    padding: 9px 16px;
    background: #f0f2f8;
    color: #1a1a2e;
    border: 1.5px solid #e0e2ee;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    font-family: inherit;
    cursor: pointer;
    transition: all 0.15s;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .nav-cart-btn:hover { background: #e8eaf0; border-color: #3b3fd8; }
  .cart-badge {
    position: absolute;
    top: -6px;
    right: -6px;
    background: #e53e3e;
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    min-width: 18px;
    height: 18px;
    border-radius: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 4px;
  }

  /* MAIN CONTENT */
  .main {
    flex: 1;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    padding: 40px 48px;
    gap: 60px;
    min-height: calc(100vh - 128px);
  }

  /* ILLUSTRATION PANEL */
  .illus-panel {
    flex: 1;
    min-width: 300px;
    max-width: 400px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
  }
  .register-illus { display: flex; align-items: stretch; }
  .illus-img {
    width: 100%;
    object-fit: contain;
    border-radius: 16px;
  }
  .register-img { width: 100%; height: 100%; object-fit: cover; border-radius: 20px; }
  .illus-caption { margin-top: 28px; }
  .illus-caption h2 {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 26px;
    color: #1a1a2e;
    line-height: 1.25;
    margin-bottom: 12px;
  }
  .illus-caption p {
    font-size: 15px;
    color: #5a5a7a;
    line-height: 1.65;
    max-width: 280px;
    text-align: center;
  }

  /* FORM CARD */
  .form-card {
    background: #fff;
    border-radius: 20px;
    border: 1px solid #e0e2ee;
    padding: 40px 44px;
    width: 100%;
    max-width: 420px;
    box-shadow: 0 4px 32px rgba(60,63,200,0.06);
  }
  .form-card h1 {
    font-family: 'Syne', sans-serif;
    font-size: 26px;
    font-weight: 700;
    color: #1a1a2e;
    margin-bottom: 6px;
  }
  .form-card .subtitle {
    font-size: 14px;
    color: #5a5a7a;
    margin-bottom: 28px;
    line-height: 1.5;
  }
  .form-card .subtitle span { color: #3b3fd8; font-weight: 500; }

  /* TABS */
  .tabs {
    display: flex;
    border-bottom: 1.5px solid #e0e2ee;
    margin-bottom: 28px;
    gap: 4px;
  }
  .tab {
    padding: 10px 0;
    font-size: 14px;
    font-weight: 500;
    color: #9898b8;
    border: none;
    background: none;
    font-family: inherit;
    cursor: pointer;
    border-bottom: 2.5px solid transparent;
    margin-bottom: -1.5px;
    transition: color 0.15s, border-color 0.15s;
    margin-right: 24px;
  }
  .tab.active { color: #3b3fd8; border-bottom-color: #3b3fd8; }

  /* FORM */
  .field { margin-bottom: 8px; }
  .field label {
    display: block;
    font-size: 11px;
    text-align: left;
    font-weight: 600;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    color: #7878a0;
    margin-bottom: 7px;
  }
  .input-wrap {
    display: flex;
    align-items: center;
    border: 1.5px solid #d8daea;
    border-radius: 10px;
    padding: 0 14px;
    height: 46px;
    background: #fafbff;
    transition: border-color 0.15s, box-shadow 0.15s;
    gap: 10px;
  }
  .input-wrap:focus-within {
    border-color: #3b3fd8;
    box-shadow: 0 0 0 3px rgba(59,63,216,0.08);
    background: #fff;
  }
  .input-icon { width: 16px; height: 16px; color: #9898b8; flex-shrink: 0; }
  .input-wrap input {
    flex: 1;
    border: none;
    background: none;
    outline: none;
    font-size: 14px;
    font-family: inherit;
    color: #1a1a2e;
  }
  .input-wrap input::placeholder { color: #a8a8c8; }

  /* Password row */
  .pw-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 18px;
  }
  .pw-row input {
    width: 100%;
    box-sizing: border-box;
  }
  .pw-row .field { margin-bottom: 0; }

  /* Forgot password */
  .forgot-row { display: flex; justify-content: flex-end; margin-bottom: 0; margin-top: -4px; }
  .forgot-link {
    font-size: 13px;
    color: #3b3fd8;
    font-weight: 500;
    cursor: pointer;
    background: none;
    border: none;
    font-family: inherit;
    padding: 0;
  }

  /* Checkbox */
  .checkbox-row { display: flex; align-items: center; gap: 10px; margin-bottom: 24px; }
  .checkbox-row input[type="checkbox"] { width: 16px; height: 16px; accent-color: #3b3fd8; cursor: pointer; flex-shrink: 0; }
  .checkbox-row label { font-size: 13px; color: #5a5a7a; cursor: pointer; line-height: 1.4; }
  .checkbox-row label a { color: #3b3fd8; text-decoration: none; font-weight: 500; }

  /* Submit button */
  .submit-btn {
    width: 100%;
    height: 50px;
    background: #3b3fd8;
    color: #fff;
    border: none;
    border-radius: 10px;
    font-size: 15px;
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: background 0.15s, transform 0.1s;
    margin-bottom: 20px;
  }
  .submit-btn:hover { background: #2d31b8; }
  .submit-btn:active { transform: scale(0.99); }

  /* Divider */
  .divider { height: 1px; background: #e8eaee; margin-bottom: 18px; }

  /* Bottom link */
  .bottom-link { text-align: center; font-size: 14px; color: #5a5a7a; }
  .bottom-link button {
    background: none;
    border: none;
    color: #3b3fd8;
    font-weight: 600;
    font-family: inherit;
    font-size: 14px;
    cursor: pointer;
    padding: 0;
    margin-left: 4px;
  }

  /* FOOTER */
  .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 48px;
    background: #fff;
    border-top: 1px solid #e8eaf0;
  }
  .footer-logo { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 15px; color: #1a1a2e; }
  .footer-copy { font-size: 13px; color: #9898b8; }
  .footer-links { display: flex; gap: 24px; }
  .footer-links a { font-size: 13px; color: #7878a0; text-decoration: none; transition: color 0.15s; }
  .footer-links a:hover { color: #3b3fd8; }

  /* SHOP PAGE */
  .shop-page {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: #f0f2f8;
  }
  .shop-main {
    flex: 1;
    padding: 40px 48px;
    max-width: 1400px;
    margin: 0 auto;
    width: 100%;
  }
  .shop-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 32px;
  }
  .shop-header h1 {
    font-family: 'Syne', sans-serif;
    font-size: 30px;
    font-weight: 800;
    color: #1a1a2e;
  }
  .shop-header p { font-size: 15px; color: #5a5a7a; margin-top: 4px; }
  .shop-layout {
    display: grid;
    grid-template-columns: 1fr 380px;
    gap: 32px;
    align-items: start;
  }

  /* PRODUCT GRID */
  .product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 20px;
  }
  .product-card {
    background: #fff;
    border-radius: 16px;
    border: 1px solid #e0e2ee;
    overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s;
    box-shadow: 0 2px 12px rgba(60,63,200,0.04);
  }
  .product-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 32px rgba(60,63,200,0.12);
  }
  .product-img-wrap {
    position: relative;
    background: #eef0ff;
    height: 200px;
    overflow: hidden;
  }
  .product-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.4s ease;
  }
  .product-card:hover .product-img {
    transform: scale(1.06);
  }
  .product-badge {
    position: absolute;
    top: 10px;
    right: 10px;
    background: #3b3fd8;
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 20px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  .product-info { padding: 16px; }
  .product-category {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    color: #9898b8;
    margin-bottom: 6px;
  }
  .product-name {
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    font-weight: 700;
    color: #1a1a2e;
    margin-bottom: 4px;
    line-height: 1.3;
  }
  .product-desc {
    font-size: 12px;
    color: #7878a0;
    margin-bottom: 12px;
    line-height: 1.5;
  }
  .product-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 8px;
  }
  .product-price {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 700;
    color: #3b3fd8;
  }
  .product-price .currency {
    font-size: 12px;
    font-weight: 600;
    vertical-align: super;
    margin-right: 1px;
  }
  .add-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    background: #3b3fd8;
    color: #fff;
    border: none;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
    transition: background 0.15s, transform 0.1s;
  }
  .add-btn:hover { background: #2d31b8; }
  .add-btn:active { transform: scale(0.96); }
  .add-btn.added { background: #38a169; }
  .add-btn.added:hover { background: #2f8a5c; }

  /* CART PANEL */
  .cart-panel {
    background: #fff;
    border-radius: 20px;
    border: 1px solid #e0e2ee;
    box-shadow: 0 4px 32px rgba(60,63,200,0.06);
    position: sticky;
    top: 84px;
    overflow: hidden;
  }
  .cart-header {
    padding: 20px 24px 16px;
    border-bottom: 1px solid #f0f2f8;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .cart-title {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 700;
    color: #1a1a2e;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .cart-count-chip {
    background: #3b3fd8;
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 20px;
  }
  .cart-clear-btn {
    font-size: 12px;
    color: #e53e3e;
    background: none;
    border: none;
    cursor: pointer;
    font-family: inherit;
    font-weight: 500;
    padding: 0;
  }
  .cart-clear-btn:hover { text-decoration: underline; }
  .cart-empty { padding: 48px 24px; text-align: center; }
  .cart-empty-icon { font-size: 48px; margin-bottom: 12px; }
  .cart-empty h3 {
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 700;
    color: #1a1a2e;
    margin-bottom: 6px;
  }
  .cart-empty p { font-size: 13px; color: #9898b8; }
  .cart-items {
    padding: 12px 0;
    max-height: 380px;
    overflow-y: auto;
  }
  .cart-items::-webkit-scrollbar { width: 4px; }
  .cart-items::-webkit-scrollbar-track { background: transparent; }
  .cart-items::-webkit-scrollbar-thumb { background: #e0e2ee; border-radius: 2px; }
  .cart-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 24px;
    transition: background 0.1s;
    border-bottom: 1px solid #f8f9fc;
  }
  .cart-item:last-child { border-bottom: none; }
  .cart-item:hover { background: #fafbff; }
 .cart-item-emoji {
  width: 52px;
  height: 52px;
  min-width: 52px;
  min-height: 52px;
  border-radius: 12px;
  overflow: hidden;
  background: #f5f6ff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
  .cart-item-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
  .cart-item-info { flex: 1; min-width: 0; }
  .cart-item-name {
    font-size: 13px;
    font-weight: 600;
    color: #1a1a2e;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-bottom: 3px;
  }
  .cart-item-price { font-size: 12px; color: #3b3fd8; font-weight: 600; }
  .qty-controls {
    display: flex;
    align-items: center;
    gap: 4px;
    background: #f5f6ff;
    border-radius: 8px;
    padding: 2px 4px;
  }
  .qty-btn {
    width: 26px;
    height: 26px;
    border: none;
    background: none;
    color: #3b3fd8;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.1s;
    font-family: inherit;
  }
  .qty-btn:hover { background: #e8eaff; }
  .qty-value {
    min-width: 24px;
    text-align: center;
    font-size: 13px;
    font-weight: 700;
    color: #1a1a2e;
  }
  .cart-item-remove {
    width: 28px;
    height: 28px;
    border: none;
    background: none;
    color: #c0c0d8;
    cursor: pointer;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.1s, color 0.1s;
    flex-shrink: 0;
  }
  .cart-item-remove:hover { background: #fff1f1; color: #e53e3e; }

  /* CART SUMMARY */
  .cart-summary {
    padding: 20px 24px;
    border-top: 1px solid #f0f2f8;
    background: #fafbff;
  }
  .summary-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    color: #5a5a7a;
    margin-bottom: 8px;
  }
  .summary-row.total {
    font-size: 16px;
    font-weight: 700;
    color: #1a1a2e;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid #e0e2ee;
    margin-bottom: 0;
  }
  .summary-total-price {
    font-family: 'Syne', sans-serif;
    font-size: 20px;
    color: #3b3fd8;
  }
  .checkout-btn {
    width: 100%;
    height: 50px;
    background: #3b3fd8;
    color: #fff;
    border: none;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 700;
    font-family: inherit;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-top: 16px;
    transition: background 0.15s, transform 0.1s;
  }
  .checkout-btn:hover { background: #2d31b8; }
  .checkout-btn:active { transform: scale(0.99); }

  /* TOAST */
  .toast {
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%) translateY(80px);
    background: #1a1a2e;
    color: #fff;
    padding: 12px 24px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 8px 32px rgba(0,0,0,0.2);
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    z-index: 9999;
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
  }
  .toast.show { transform: translateX(-50%) translateY(0); }

  /* WELCOME BANNER */
  .welcome-banner {
    background: linear-gradient(135deg, #3b3fd8 0%, #5b5fef 50%, #7b7fff 100%);
    border-radius: 20px;
    padding: 32px 36px;
    color: #fff;
    margin-bottom: 32px;
    position: relative;
    overflow: hidden;
  }
  .welcome-banner::before {
    content: '';
    position: absolute;
    top: -40px;
    right: -40px;
    width: 200px;
    height: 200px;
    background: rgba(255,255,255,0.06);
    border-radius: 50%;
  }
  .welcome-banner::after {
    content: '';
    position: absolute;
    bottom: -60px;
    right: 60px;
    width: 160px;
    height: 160px;
    background: rgba(255,255,255,0.04);
    border-radius: 50%;
  }
  .welcome-banner h2 {
    font-family: 'Syne', sans-serif;
    font-size: 28px;
    font-weight: 800;
    margin-bottom: 8px;
    position: relative;
  }
  .welcome-banner p {
    font-size: 15px;
    opacity: 0.85;
    max-width: 480px;
    line-height: 1.6;
    position: relative;
  }

  /* CATEGORY FILTER */
  .category-filter {
    display: flex;
    gap: 10px;
    margin-bottom: 24px;
    flex-wrap: wrap;
  }
  .cat-btn {
    padding: 7px 16px;
    border: 1.5px solid #e0e2ee;
    border-radius: 20px;
    background: #fff;
    font-size: 13px;
    font-weight: 500;
    color: #5a5a7a;
    cursor: pointer;
    font-family: inherit;
    transition: all 0.15s;
  }
  .cat-btn:hover { border-color: #3b3fd8; color: #3b3fd8; }
  .cat-btn.active {
    background: #3b3fd8;
    border-color: #3b3fd8;
    color: #fff;
  }

  /* RESPONSIVE */
  @media (max-width: 1200px) {
    .shop-layout { grid-template-columns: 1fr; }
    .cart-panel { position: static; width: 100%; }
  }

  @media (max-width: 900px) {
    .nav {
      padding: 0 20px;
      flex-wrap: wrap;
      height: auto;
      padding-top: 14px;
      padding-bottom: 14px;
      gap: 12px;
    }
    .nav-links { gap: 12px; flex-wrap: wrap; justify-content: center; }
    .main { flex-direction: column; gap: 32px; padding: 24px 20px; }
    .illus-panel { max-width: 100%; align-items: center; }
    .illus-caption p { max-width: 100%; }
    .form-card { max-width: 100%; padding: 32px 24px; }
    .shop-main { padding: 24px 20px; }
    .welcome-banner { padding: 24px; }
    .welcome-banner h2 { font-size: 24px; }
    .product-grid { grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); }
    .footer { flex-direction: column; gap: 10px; text-align: center; padding: 20px; }
  }

  @media (max-width: 600px) {
    .nav { padding: 14px 16px; }
    .nav-logo { font-size: 18px; }
    .nav-links { width: 100%; justify-content: space-between; }
    .nav-link, .nav-btn, .nav-cart-btn { font-size: 12px; padding: 8px 12px; }
    .main { padding: 20px 14px; }
    .illus-panel { display: none; }
    .form-card { padding: 24px 18px; border-radius: 16px; }
    .form-card h1 { font-size: 22px; }
    .pw-row { grid-template-columns: 1fr; }
    .shop-main { padding: 18px 14px; }
    .shop-header { flex-direction: column; align-items: flex-start; gap: 10px; }
    .shop-header h1 { font-size: 24px; }
    .category-filter { overflow-x: auto; flex-wrap: nowrap; padding-bottom: 6px; }
    .cat-btn { white-space: nowrap; }
    .product-grid { grid-template-columns: 1fr; }
    .product-img-wrap { height: 160px; }
    .cart-item { padding: 10px 14px; gap: 8px; }
    .cart-summary { padding: 18px 16px; }
    .summary-total-price { font-size: 18px; }
    .checkout-btn { height: 46px; font-size: 14px; }
    .toast { width: calc(100% - 28px); left: 14px; right: 14px; transform: translateY(80px); }
    .toast.show { transform: translateY(0); }
  }
`;

export default sharedStyles;