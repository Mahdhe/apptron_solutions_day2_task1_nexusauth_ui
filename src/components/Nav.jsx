import { useNavigate } from "react-router-dom";

/* ─── ICONS ─────────────────────────────────────────────────────── */
export const UserIcon = () => (
  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

export const MailIcon = () => (
  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

export const LockIcon = () => (
  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

export const ShieldIcon = () => (
  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
);

export const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

export const CartIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
  </svg>
);

export const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
  </svg>
);

export const PlusIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <path d="M12 5v14M5 12h14"/>
  </svg>
);

/* ─── NAV ────────────────────────────────────────────────────────── */
function Nav({ page, cartCount = 0 }) {
  const navigate = useNavigate();
  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => navigate("/shop")}>NexusAuth</div>
      <div className="nav-links">
        <button className="nav-link" onClick={() => navigate("/shop")}>Shop</button>
        <button className="nav-link">Solutions</button>
        <button className="nav-link">Pricing</button>
        <button
          className={`nav-link ${page === "login" ? "nav-link-active" : ""}`}
          onClick={() => navigate("/login")}
        >Sign In</button>
        {page === "shop" ? (
          <button className="nav-cart-btn" onClick={() => navigate("/shop")}>
            <CartIcon size={16} />
            Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        ) : (
          <button className="nav-btn" onClick={() => navigate("/register")}>Get Started</button>
        )}
      </div>
    </nav>
  );
}

/* ─── FOOTER ─────────────────────────────────────────────────────── */
export function Footer() {
  return (
    <footer className="footer">
      <span className="footer-logo">NexusAuth</span>
      <span className="footer-copy">© 2024 NexusAuth Inc. All rights reserved.</span>
      <div className="footer-links">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="#">Help Center</a>
      </div>
    </footer>
  );
}

/* ─── TOAST ──────────────────────────────────────────────────────── */
export function Toast({ message, show }) {
  return (
    <div className={`toast ${show ? "show" : ""}`}>
      <span>✓</span>
      {message}
    </div>
  );
}

export default Nav;