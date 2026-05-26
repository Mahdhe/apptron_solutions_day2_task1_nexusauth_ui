import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom"; 
import illustrationImg from "./assets/image.jpg";

const ILLUSTRATION_URL =illustrationImg;

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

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
  }
  .nav-logo {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 20px;
    color: #1a1a2e;
    letter-spacing: -0.3px;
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
  .register-illus {
  display: flex;
  align-items: stretch;
}

.register-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 20px;
}




  .illus-panel {
    flex: 1;
    min-width: 300px;
    max-width: 400px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
  }
  .illus-img {
    width: 100%;
    
    object-fit: contain;
    border-radius: 16px;
  }
  .illus-caption {
    margin-top: 28px;
  }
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
  .form-card .subtitle span {
    color: #3b3fd8;
    font-weight: 500;
  }

  /* TABS (Register page) */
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
  .tab.active {
    color: #3b3fd8;
    border-bottom-color: #3b3fd8;
  }

  /* FORM */
  .field { margin-bottom: 08px; }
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
  .input-icon {
    width: 16px;
    height: 16px;
    color: #9898b8;
    flex-shrink: 0;
  }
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
  .forgot-row {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 0;
    margin-top: -4px;
  }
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
  .checkbox-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 24px;
  }
  .checkbox-row input[type="checkbox"] {
    width: 16px;
    height: 16px;
    accent-color: #3b3fd8;
    cursor: pointer;
    flex-shrink: 0;
  }
  .checkbox-row label {
    font-size: 13px;
    color: #5a5a7a;
    cursor: pointer;
    line-height: 1.4;
  }
  .checkbox-row label a {
    color: #3b3fd8;
    text-decoration: none;
    font-weight: 500;
  }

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
  .divider {
    height: 1px;
    background: #e8eaee;
    margin-bottom: 18px;
  }

  /* Bottom link */
  .bottom-link {
    text-align: center;
    font-size: 14px;
    color: #5a5a7a;
  }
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
  .footer-logo {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 15px;
    color: #1a1a2e;
  }
  .footer-copy {
    font-size: 13px;
    color: #9898b8;
  }
  .footer-links {
    display: flex;
    gap: 24px;
  }
  .footer-links a {
    font-size: 13px;
    color: #7878a0;
    text-decoration: none;
    transition: color 0.15s;
  }
  .footer-links a:hover { color: #3b3fd8; }
`;

const UserIcon = () => (
  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const MailIcon = () => (
  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const LockIcon = () => (
  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const ShieldIcon = () => (
  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
);

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

function Nav({ page}) {
  const navigate = useNavigate();
  return (
    <nav className="nav">
      <div className="nav-logo">NexusAuth</div>
      <div className="nav-links">
        <button className="nav-link">Product</button>
        <button className="nav-link">Solutions</button>
        <button className="nav-link">Pricing</button>
        <button
          className={`nav-link ${page === "login" ? "nav-link-active" : ""}`}
          onClick={() => navigate("/login")}
        >Sign In</button>
        <button className="nav-btn" onClick={() => navigate("/register")}>
          Get Started
        </button>
      </div>
    </nav>
  );
}

function Footer() {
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

function DotPassword({ id }) {
  return (
    <div className="input-wrap">
      <LockIcon />
      <input type="password" id={id} defaultValue="•••••••" />
    </div>
  );
}

function RegisterPage() {
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();
  return (
    <div className="page">
      <Nav page="register"/>
      <main className="main">
        <div className="illus-panel register-illus">
            <img
              src={ILLUSTRATION_URL}
              alt="Security illustration"
              className="illus-img register-img"
            />
        </div>
        <div className="form-card">
          <div className="tabs">
            <button className="tab active">Create Account</button>
            <button className="tab" onClick={() => navigate("login")}>Sign In</button>
          </div>
          <h1>Create an account</h1>
          <p className="subtitle">
            Join <span>NexusAuth</span> and secure your digital assets effortlessly.
          </p>

          <div className="field">
            <label>Full Name</label>
            <div className="input-wrap">
              <UserIcon />
              <input type="text" placeholder="Enter your full name" />
            </div>
          </div>

          <div className="field">
            <label>Email Address</label>
            <div className="input-wrap">
              <MailIcon />
              <input type="email" placeholder="name@company.com" />
            </div>
          </div>

          <div className="pw-row">
            <div className="field">
              <label>Password</label>
              <div className="input-wrap">
                <LockIcon />
                <input type="password" defaultValue="•••••••" />
              </div>
            </div>
            <div className="field">
              <label>Confirm</label>
              <div className="input-wrap">
                <ShieldIcon />
                <input type="password" defaultValue="•••••••" />
              </div>
            </div>
          </div>

          <div className="checkbox-row">
            <input
              type="checkbox"
              id="agree"
              checked={agreed}
              onChange={e => setAgreed(e.target.checked)}
            />
            <label htmlFor="agree">
              I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
            </label>
          </div>

          <button className="submit-btn">
            Register <ArrowRight />
          </button>

          <div className="divider" />
          <div className="bottom-link">
            Already have an account?
            <button onClick={() => navigate("login")}>Login</button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function LoginPage() {
  const navigate = useNavigate();
  return (
    <div className="page">
      <Nav page="login"/>
      <main className="main">
        <div className="illus-panel">
          <img
            src={ILLUSTRATION_URL}
            alt="Security illustration"
            className="illus-img"
            onError={e => { e.target.style.display = "none"; }}
          />
          <div className="illus-caption">
            <h2>Enterprise-Grade Security</h2>
            <p className="illus-text">Simplify your authentication journey with a platform built for modern developers and high-growth teams.</p>
          </div>
        </div>
        <div className="form-card">
          <h1>Welcome back</h1>
          <p className="subtitle">Please enter your details to sign in.</p>

          <div className="field" style={{ marginBottom: 18 }}>
            <label>Email Address</label>
            <div className="input-wrap">
              <MailIcon />
              <input type="email" placeholder="name@company.com" />
            </div>
          </div>

          <div className="field" style={{ marginBottom: 8 }}>
            <label>Password</label>
            <div className="input-wrap">
              <LockIcon />
              <input type="password" defaultValue="•••••••••" />
            </div>
          </div>

          <div className="forgot-row" style={{ marginBottom: 24 }}>
            <button className="forgot-link">Forgot Password?</button>
          </div>

          <button className="submit-btn">
            Login <ArrowRight />
          </button>

          <div className="divider" />
          <div className="bottom-link">
            Don't have an account?
            <button onClick={() => navigate("/register")}>Register</button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <>
      <style>{styles}</style>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RegisterPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}