import { useNavigate } from "react-router-dom";
import Nav, { Footer, ArrowRight, MailIcon, LockIcon } from "../components/Nav";
import sharedStyles from "../components/styles";
import illustrationImg from "../assets/Image.jpg";

const ILLUSTRATION_URL = illustrationImg;

function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <style>{sharedStyles}</style>
      <Nav page="login" />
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
            <p className="illus-text">
              Simplify your authentication journey with a platform built for modern developers and high-growth teams.
            </p>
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

          <button className="submit-btn" onClick={() => navigate("/shop")}>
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

export default LoginPage;