// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { useApp } from "../contexts/AppContext.jsx";

/* ── SVG Icons ── */
const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const LockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const EyeIcon = ({ off }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    {off ? (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    ) : (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    )}
  </svg>
);

const SpinnerIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ animation: "spin 1s linear infinite" }}>
    <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)"></circle>
    <path d="M12 2a10 10 0 0 1 10 10" stroke="#fff"></path>
  </svg>
);

const LogoIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" stroke="url(#logoGrad)" fill="url(#logoGradFill)" />
    <polyline points="12 22 12 15.5" stroke="#fff" strokeWidth="1.5"/>
    <polyline points="22 8.5 12 15.5 2 8.5" stroke="#fff" strokeWidth="1.5"/>
    <defs>
      <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#4F46E5" />
      </linearGradient>
      <linearGradient id="logoGradFill" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2"/>
        <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.2"/>
      </linearGradient>
    </defs>
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const BuildingIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/>
    <path d="M9 22v-4h6v4"/>
    <path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

/* ── DESIGN ENGINE HELPERS ── */
const INPUT_STYLE = {
  width: "100%", background: "transparent", border: "none",
  padding: "0.85rem 1rem 0.85rem 3rem", color: "#0F172A", fontSize: "0.925rem",
  outline: "none", fontFamily: "Inter, sans-serif",
};

const focus = (e) => { 
  e.currentTarget.parentElement.classList.add('input-focused');
};
const blur = (e) => { 
  e.currentTarget.parentElement.classList.remove('input-focused');
};

const InputWrap = ({ icon, children, hasError }) => (
  <div className="input-wrap" style={{ position: "relative", marginBottom: "0.25rem", border: `1px solid ${hasError ? "#ef4444" : "#E2E8F0"}`, borderRadius: "12px", background: "#fff", transition: "all 0.2s ease", display: "flex", alignItems: "center", boxShadow: hasError ? "0 0 0 2px rgba(239, 68, 68, 0.1)" : "0 1px 2px rgba(0, 0, 0, 0.05)" }}>
    <div style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center", justifyContent: "center", color: hasError ? "#ef4444" : "#94A3B8", zIndex: 1, transition: "color 0.2s ease" }}>
      {icon}
    </div>
    {children}
  </div>
);

const SubmitBtn = ({ children, onClick, disabled }) => (
  <button className="submit-btn" onClick={onClick} type="submit" disabled={disabled}
    style={{
      width: "100%", background: "linear-gradient(90deg, #2563EB 0%, #4F46E5 100%)", border: "none", borderRadius: "12px",
      padding: "0.85rem", color: "#fff", fontSize: "0.95rem", fontWeight: 600,
      cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.7 : 1,
      fontFamily: "inherit", transition: "all 0.3s ease", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem",
      boxShadow: "0 4px 12px rgba(37, 99, 235, 0.2)"
    }}
  >
    {children}
  </button>
);

const LinkBtn = ({ children, onClick, color = "#2563EB", weight = 600 }) => (
  <button type="button" onClick={onClick} className="link-btn"
    style={{ background: "none", border: "none", color: color, fontWeight: weight, fontSize: "0.875rem", cursor: "pointer", fontFamily: "inherit", padding: 0, transition: "opacity 0.2s ease" }}>
    {children}
  </button>
);

const FieldError = ({ message }) => {
  if (!message) return <div style={{ height: "1.1rem" }} />;
  return (
    <div style={{ color: "#ef4444", fontSize: "0.75rem", fontWeight: 500, padding: "0.15rem 0 0 0.25rem", minHeight: "1.1rem" }}>
      {message}
    </div>
  );
};

/* ── Password Strength Helpers ── */
const getPasswordStrength = (pw) => {
  if (!pw) return { score: 0, label: "", color: "#e2e8f0" };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw)) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[\W_]/.test(pw)) score++;

  if (score <= 2) return { score, label: "Weak", color: "#ef4444" };
  if (score <= 3) return { score, label: "Fair", color: "#f59e0b" };
  if (score <= 4) return { score, label: "Good", color: "#3b82f6" };
  return { score, label: "Strong", color: "#10b981" };
};

const PasswordStrengthBar = ({ password }) => {
  const { score, label, color } = getPasswordStrength(password);
  if (!password) return null;
  return (
    <div style={{ marginBottom: "0.25rem" }}>
      <div style={{ display: "flex", gap: "4px", marginBottom: "0.25rem" }}>
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} style={{ flex: 1, height: "3px", borderRadius: "2px", background: i <= score ? color : "#e2e8f0", transition: "all 0.3s ease" }} />
        ))}
      </div>
      <div style={{ fontSize: "0.7rem", color, fontWeight: 600, textAlign: "right" }}>{label}</div>
    </div>
  );
};

/* ── MAIN COMPONENT ── */
const LoginPage = () => {
  const { login, createOrganizationHandler } = useApp();
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Login field state
  const [email, setEmail] = useState(() => {
    return localStorage.getItem("rememberedEmail") || "";
  });
  const [pass, setPass] = useState("");
  const [rememberMe, setRememberMe] = useState(() => {
    return localStorage.getItem("rememberMe") === "true";
  });

  // Login inline errors
  const [loginEmailError, setLoginEmailError] = useState("");
  const [loginPassError, setLoginPassError] = useState("");

  // Registration field state
  const [orgName, setOrgName] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [cPass, setCPass] = useState("");
  const [cConfirm, setCConfirm] = useState("");

  // Registration inline errors
  const [regOrgError, setRegOrgError] = useState("");
  const [regEmailError, setRegEmailError] = useState("");
  const [regPassError, setRegPassError] = useState("");
  const [regConfirmError, setRegConfirmError] = useState("");

  // Forgot password state
  const [fEmail, setFEmail] = useState("");

  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  const isStrongPassword = (val) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(val);

  const go = (m) => {
    setMode(m);
    setError("");
    setSuccess("");
    // Clear login errors
    setLoginEmailError("");
    setLoginPassError("");
    // Clear registration errors
    setRegOrgError("");
    setRegEmailError("");
    setRegPassError("");
    setRegConfirmError("");
  };

  /* ── LOGIN HANDLER ── */
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoginEmailError("");
    setLoginPassError("");

    let hasError = false;
    if (!email.trim()) {
      setLoginEmailError("Email address is required.");
      hasError = true;
    } else if (!isValidEmail(email)) {
      setLoginEmailError("Please enter a valid email address.");
      hasError = true;
    }
    if (!pass) {
      setLoginPassError("Password is required.");
      hasError = true;
    }
    if (hasError) return;

    setIsLoading(true);
    try {
      await login({ email, password: pass });
      if (rememberMe) {
        localStorage.setItem("rememberedEmail", email);
        localStorage.setItem("rememberMe", "true");
      } else {
        localStorage.removeItem("rememberedEmail");
        localStorage.setItem("rememberMe", "false");
      }
    } catch (err) {
      const serverMessage = err.response?.data?.message || err.response?.data?.detail;
      setError(serverMessage || err.message || "Invalid credentials. Please check and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  /* ── REGISTRATION HANDLER ── */
  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setRegOrgError("");
    setRegEmailError("");
    setRegPassError("");
    setRegConfirmError("");

    let hasError = false;
    if (!orgName.trim()) {
      setRegOrgError("Organization name is required.");
      hasError = true;
    }
    if (!cEmail.trim()) {
      setRegEmailError("Email address is required.");
      hasError = true;
    } else if (!isValidEmail(cEmail)) {
      setRegEmailError("Please enter a valid email address.");
      hasError = true;
    }
    if (!cPass) {
      setRegPassError("Password is required.");
      hasError = true;
    } else if (!isStrongPassword(cPass)) {
      setRegPassError("Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special character.");
      hasError = true;
    }
    if (!cConfirm) {
      setRegConfirmError("Please confirm your password.");
      hasError = true;
    } else if (cPass !== cConfirm) {
      setRegConfirmError("Passwords do not match.");
      hasError = true;
    }
    if (hasError) return;

    setIsLoading(true);
    try {
      console.log("Calling createOrganizationHandler()...");
      await createOrganizationHandler({
        orgName,
        email: cEmail,
        password: cPass,
      });
      setIsLoading(false);
    } catch (err) {
      const errMsg = err.response?.data?.message || err.response?.data?.detail || err.message || "An error occurred during registration.";
      if (errMsg && errMsg.includes("Email")) {
        setRegEmailError(errMsg);
      } else {
        setError(errMsg);
      }
      setIsLoading(false);
    }
  };

  /* ── FORGOT PASSWORD HANDLER ── */
  const handleForgot = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!fEmail.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (!isValidEmail(fEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    setSuccess(`Password reset instructions sent to ${fEmail}`);
  };

  return (
    <div className="auth-layout">
      <div className="auth-card">
        {/* LEFT PANEL - BRANDING */}
        <div className="auth-left">
          {/* Geometric shapes */}
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
          
          <div className="auth-left-inner">
            <div className="auth-left-main">
              <h1 className="auth-heading">
                Welcome<br />Back!
              </h1>
              <p className="auth-subheading" style={{ marginBottom: 0 }}>
                Manage your expenses efficiently. Keep track of your spending, view detailed reports, and stay on top of your financial goals with our enterprise platform.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL - FORM */}
        <div className="auth-right">
          <div className="form-container">
            {/* Logo & Brand Header */}
            <div className="brand-header">
              <div className="logo-box">
                <LogoIcon />
              </div>
              <div className="brand-text">
                <div className="brand-title">Expense Tracker</div>
                <div className="brand-subtitle">COMPANY</div>
              </div>
            </div>

            <div className="form-content">
              {error && <div className="alert-error">{error}</div>}
              {success && <div className="alert-success">{success}</div>}

              {/* ── LOG IN VIEW ── */}
              {mode === "login" && (
                <div className="form-view">
                  <h2 className="view-title">Log in to your account</h2>
                  <p className="view-subtitle">Get started with Expense Tracker and streamline your finances.</p>

                  <form onSubmit={handleLogin}>
                    <InputWrap icon={<MailIcon />} hasError={!!loginEmailError}>
                      <input type="email" value={email} onChange={e => { setEmail(e.target.value); setLoginEmailError(""); }} placeholder="Email Address" style={INPUT_STYLE} onFocus={focus} onBlur={blur} />
                    </InputWrap>
                    <FieldError message={loginEmailError} />

                    <InputWrap icon={<LockIcon />} hasError={!!loginPassError}>
                      <input type={showPw ? "text" : "password"} value={pass} onChange={e => { setPass(e.target.value); setLoginPassError(""); }} placeholder="Password" style={INPUT_STYLE} onFocus={focus} onBlur={blur} />
                      <button type="button" className="eye-btn" onClick={() => setShowPw(p => !p)}>
                        <EyeIcon off={showPw} />
                      </button>
                    </InputWrap>
                    <FieldError message={loginPassError} />

                    <div className="form-actions-row">
                      <label className="remember-me">
                        <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="custom-checkbox" />
                        <div className="checkbox-box">{rememberMe && <CheckIcon />}</div>
                        <span>Remember me</span>
                      </label>
                      <LinkBtn onClick={() => go("forgot")}>Forgot password?</LinkBtn>
                    </div>

                    <SubmitBtn disabled={isLoading}>
                      {isLoading ? <><SpinnerIcon /> Logging in...</> : <>Log In <ArrowRightIcon /></>}
                    </SubmitBtn>
                  </form>

                  <div className="form-footer">
                    Don't have an account? <LinkBtn weight={700} onClick={() => go("create")}>Create New Organization</LinkBtn>
                  </div>
                </div>
              )}

              {/* ── SIGN UP VIEW ── */}
              {mode === "create" && (
                <div className="form-view">
                  <h2 className="view-title">Register your organization</h2>
                  <p className="view-subtitle">Set up a new workspace and start tracking expenses.</p>

                  <form onSubmit={handleCreate}>
                    <InputWrap icon={<BuildingIcon />} hasError={!!regOrgError}>
                      <input type="text" value={orgName} onChange={e => { setOrgName(e.target.value); setRegOrgError(""); }} placeholder="Organization Name" style={INPUT_STYLE} onFocus={focus} onBlur={blur} />
                    </InputWrap>
                    <FieldError message={regOrgError} />

                    <InputWrap icon={<MailIcon />} hasError={!!regEmailError}>
                      <input type="email" value={cEmail} onChange={e => { setCEmail(e.target.value); setRegEmailError(""); }} placeholder="Organization Email Address" style={INPUT_STYLE} onFocus={focus} onBlur={blur} />
                    </InputWrap>
                    <FieldError message={regEmailError} />
                    
                    <InputWrap icon={<LockIcon />} hasError={!!regPassError}>
                      <input type={showPw ? "text" : "password"} value={cPass} onChange={e => { setCPass(e.target.value); setRegPassError(""); }} placeholder="Password" style={INPUT_STYLE} onFocus={focus} onBlur={blur} />
                      <button type="button" className="eye-btn" onClick={() => setShowPw(p => !p)}>
                        <EyeIcon off={showPw} />
                      </button>
                    </InputWrap>
                    <FieldError message={regPassError} />
                    <PasswordStrengthBar password={cPass} />

                    <InputWrap icon={<LockIcon />} hasError={!!regConfirmError}>
                      <input type={showConfirmPw ? "text" : "password"} value={cConfirm} onChange={e => { setCConfirm(e.target.value); setRegConfirmError(""); }} placeholder="Confirm Password" style={INPUT_STYLE} onFocus={focus} onBlur={blur} />
                      <button type="button" className="eye-btn" onClick={() => setShowConfirmPw(p => !p)}>
                        <EyeIcon off={showConfirmPw} />
                      </button>
                    </InputWrap>
                    <FieldError message={regConfirmError} />

                    <div style={{ marginTop: "0.5rem" }}>
                      <SubmitBtn disabled={isLoading}>
                        {isLoading ? <><SpinnerIcon /> Creating Organization...</> : <>Create Organization <ArrowRightIcon /></>}
                      </SubmitBtn>
                    </div>
                  </form>

                  <div className="form-footer">
                    Already have an account? <LinkBtn weight={700} onClick={() => go("login")}>Log In</LinkBtn>
                  </div>
                </div>
              )}

              {/* ── FORGOT PASSWORD ── */}
              {mode === "forgot" && (
                <div className="form-view">
                  <h2 className="view-title">Reset your password</h2>
                  <p className="view-subtitle">Enter your email to receive password reset instructions.</p>

                  <form onSubmit={handleForgot}>
                    <InputWrap icon={<MailIcon />}>
                      <input type="email" value={fEmail} onChange={e => setFEmail(e.target.value)} placeholder="Email Address" style={INPUT_STYLE} onFocus={focus} onBlur={blur} />
                    </InputWrap>
                    <div style={{ height: "1.1rem" }} />

                    <div style={{ marginTop: "0.5rem" }}>
                      <SubmitBtn>Reset Password</SubmitBtn>
                    </div>
                  </form>

                  <div className="form-footer">
                    Remembered your password? <LinkBtn weight={700} onClick={() => go("login")}>Login</LinkBtn>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* GLOBAL AUTH STYLES */}
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes fadeIn { from{opacity:0; transform: translateY(10px);} to{opacity:1; transform: translateY(0);} }
        
        .auth-layout {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #3B82F6;
          padding: 2rem;
          font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          box-sizing: border-box;
        }

        .auth-card {
          width: 100%;
          max-width: 1000px;
          display: flex;
          background: #ffffff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        /* ── LEFT PANEL ── */
        .auth-left {
          flex: 0 0 45%;
          background: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%);
          position: relative;
          overflow: hidden;
          color: #ffffff;
          display: flex;
          flex-direction: column;
        }
        
        .shape {
          position: absolute;
          border-radius: 24px;
          background: linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 100%);
          transform: rotate(45deg);
          pointer-events: none;
        }
        .shape-1 {
          top: -120px;
          right: -120px;
          width: 320px;
          height: 320px;
        }
        .shape-2 {
          bottom: -100px;
          right: -50px;
          width: 260px;
          height: 260px;
        }
        .shape-3 {
          bottom: 25%;
          left: -120px;
          width: 200px;
          height: 200px;
          opacity: 0.5;
        }

        .auth-left-inner {
          padding: 3.5rem 3rem 2.5rem 3rem;
          height: 100%;
          min-height: 520px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          z-index: 2;
          box-sizing: border-box;
        }

        .auth-left-main {
          margin-top: auto;
          margin-bottom: auto;
        }

        .auth-heading {
          font-size: 3.25rem;
          font-weight: 800;
          line-height: 1.15;
          margin-bottom: 1.25rem;
          letter-spacing: -0.03em;
        }

        .auth-subheading {
          font-size: 0.925rem;
          line-height: 1.6;
          opacity: 0.85;
          margin-bottom: 2.25rem;
          font-weight: 400;
        }

        /* ── RIGHT PANEL ── */
        .auth-right {
          flex: 0 0 55%;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 3rem 4rem;
          box-sizing: border-box;
          overflow-y: auto;
          max-height: 100vh;
        }
        
        .form-container {
          width: 100%;
          max-width: 380px;
          margin: 0 auto;
        }
        
        .brand-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 2rem;
        }
        .brand-text {
          display: flex;
          flex-direction: column;
        }
        .brand-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: #0F172A;
          line-height: 1.2;
        }
        .brand-subtitle {
          font-size: 0.65rem;
          font-weight: 700;
          color: #94A3B8;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          line-height: 1;
          margin-top: 0.1rem;
        }

        .form-view {
          animation: fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .view-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: #0F172A;
          margin-bottom: 0.5rem;
          letter-spacing: -0.02em;
        }
        .view-subtitle {
          font-size: 0.875rem;
          color: #64748B;
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }

        /* Inputs & Focused states */
        input::placeholder {
          color: #94A3B8;
          font-weight: 400;
        }
        .input-wrap:hover {
          border-color: #CBD5E1 !important;
        }
        .input-focused {
          border-color: #2563EB !important;
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1) !important;
        }
        .input-focused > div {
          color: #2563EB !important;
        }
        
        .eye-btn {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #94A3B8;
          cursor: pointer;
          display: flex;
          transition: color 0.2s;
        }
        .eye-btn:hover {
          color: #64748B;
        }

        /* Form Actions Row (Remember Me & Forgot) */
        .form-actions-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
          margin-top: 0.25rem;
        }
        
        .remember-me {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          user-select: none;
          font-size: 0.875rem;
          color: #475569;
          font-weight: 500;
        }
        .custom-checkbox {
          display: none;
        }
        .checkbox-box {
          width: 18px;
          height: 18px;
          border: 1.5px solid #CBD5E1;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          background: #fff;
        }
        .custom-checkbox:checked + .checkbox-box {
          background: #2563EB;
          border-color: #2563EB;
        }

        /* Buttons & Footer */
        .submit-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(37, 99, 235, 0.3) !important;
        }
        .submit-btn:active:not(:disabled) {
          transform: translateY(0);
        }
        
        .link-btn:hover {
          opacity: 0.8;
          text-decoration: underline;
        }
        .form-footer {
          margin-top: 1.5rem;
          font-size: 0.875rem;
          color: #64748B;
          text-align: center;
        }

        /* Alerts */
        .alert-error {
          background: #FEF2F2;
          border: 1px solid #FECACA;
          border-radius: 10px;
          padding: 0.8rem 1.2rem;
          margin-bottom: 1.25rem;
          font-size: 0.875rem;
          color: #991B1B;
          font-weight: 500;
        }
        .alert-success {
          background: #F0FDF4;
          border: 1px solid #BBF7D0;
          border-radius: 10px;
          padding: 0.8rem 1.2rem;
          margin-bottom: 1.25rem;
          font-size: 0.875rem;
          color: #166534;
          font-weight: 500;
        }

        /* ── RESPONSIVE DESIGN ── */
        @media (max-width: 900px) {
          .auth-layout {
            padding: 1rem;
          }
          .auth-card {
            flex-direction: column;
            max-width: 480px;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          }
          .auth-left {
            display: none;
          }
          .auth-right {
            flex: 0 0 100%;
            padding: 2.5rem 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;