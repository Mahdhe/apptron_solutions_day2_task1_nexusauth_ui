import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Nav, { Footer, ArrowRight, UserIcon, MailIcon, LockIcon, ShieldIcon } from "../components/Nav";
import sharedStyles from "../components/styles";
import illustrationImg from "../assets/Image.jpg";

const ILLUSTRATION_URL = illustrationImg;

function RegisterPage() {
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="page">
      <style>{sharedStyles}</style>
      <Nav page="register" />
      <main className="main">
        <div className="illus-panel register-illus">
          <img src={ILLUSTRATION_URL} alt="Security illustration" className="illus-img register-img" />
        </div>
        <div className="form-card">
          <div className="tabs">
            <button className="tab active">Create Account</button>
            <button className="tab" onClick={() => navigate("/login")}>Sign In</button>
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

          <button className="submit-btn" onClick={() => navigate("/shop")}>
            Register <ArrowRight />
          </button>

          <div className="divider" />
          <div className="bottom-link">
            Already have an account?
            <button onClick={() => navigate("/login")}>Login</button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default RegisterPage;