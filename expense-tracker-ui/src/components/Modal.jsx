// src/components/Modal.jsx
import React, { useEffect, useState } from "react";

const Modal = ({ isOpen, onClose, title, children, width = "480px" }) => {
  useEffect(() => {
    if (!isOpen) return;
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div style={{ position:"fixed", inset:0, zIndex:1000, background:"rgba(0,0,0,0.25)", backdropFilter: "none", display:"flex", alignItems:"center", justifyContent:"center", padding:"1rem", animation:"fadeIn 0.15s ease" }}
      onClick={onClose}>
      <div style={{ width:"100%", maxWidth:width, background:"#fff", borderRadius:18, boxShadow:"0 24px 60px rgba(0,0,0,0.05)", border:"1px solid var(--border)", overflow:"hidden", animation:"slideUp 0.2s ease" }}
        onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"1rem 1.2rem", background:"#fff", borderBottom:"1px solid #f1f5f9" }}>
          <h3 style={{ fontSize:"1.2rem", fontWeight:800, color:"#1e293b", margin: 0 }}>{title}</h3>
          <button onClick={onClose}
            style={{ background:"transparent", border:"none", borderRadius:8, width:30, height:30, cursor:"pointer", color:"#64748b", fontSize:"1.2rem", display:"flex", alignItems:"center", justifyContent:"center" }}>
            ✕
          </button>
        </div>
        <div style={{ padding:"1.2rem" }}>{children}</div>
      </div>
    </div>
  );
};

export const FormField = ({ label, type="text", value, onChange, placeholder, required, options, error, readOnly, autoComplete, children }) => {
  const [showPassword, setShowPassword] = useState(false);
  const borderColor = error ? "#ef4444" : "#c5ede8";
  
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div style={{ marginBottom:"1rem" }}>
      <label style={{ display:"block", fontSize:"0.75rem", fontWeight:600, color:"var(--text-secondary)", marginBottom:"0.4rem", textTransform:"uppercase", letterSpacing:"0.5px" }}>
        {label}{required && <span style={{ color:"#ef4444", marginLeft:3 }}>*</span>}
      </label>
      {children ? children : (
        type === "select" ? (
          <select value={value} onChange={onChange} disabled={readOnly}
            style={{ width:"100%", background: readOnly ? "#e2e8f0" : "#f7fffe", border:`1.5px solid ${borderColor}`, borderRadius: "10px" , padding:"0.75rem 1rem",  WebkitAppearance: "menulist", MozAppearance: "menulist",fontSize:"0.88rem", appearance:"auto", cursor: readOnly ? "not-allowed" : "pointer", outline: "none", color: readOnly ? "var(--text-secondary)" : "inherit" }}
            onFocus={e => { if(!readOnly) e.target.style.boxShadow= error ? "0 0 0 3px #fee2e2" : "0 0 0 3px var(--border)"; }}
            onBlur={e =>  { if(!readOnly) e.target.style.boxShadow="none"; }}>
            <option value="">Select {label}</option>
            {options?.map(o => {
              const val = o && typeof o === "object" ? o.value : o;
              const lbl = o && typeof o === "object" ? o.label : o;
              return <option key={val} value={val}>{lbl}</option>;
            })}
          </select>
        ) : type === "textarea" ? (
          <textarea value={value} onChange={onChange} placeholder={placeholder} required={required} readOnly={readOnly}
            style={{ width:"100%", background: readOnly ? "#e2e8f0" : "#f7fffe", border:`1.5px solid ${borderColor}`, borderRadius: 6, padding:"0.65rem 0.9rem", color: readOnly ? "var(--text-secondary)" : "var(--text-primary)", fontSize:"0.88rem", outline:"none", fontFamily:"inherit", cursor: readOnly ? "not-allowed" : "text", resize:"vertical", minHeight:"80px" }}
            onFocus={e => { if(!readOnly) { e.target.style.borderColor= error ? "#ef4444" : "var(--primary)"; e.target.style.boxShadow= error ? "0 0 0 3px #fee2e2" : "0 0 0 3px var(--border)"; } }}
            onBlur={e =>  { if(!readOnly) { e.target.style.borderColor=borderColor; e.target.style.boxShadow="none"; } }}
          />
        ) : (
          <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
            <input type={inputType} value={value} onChange={onChange} placeholder={placeholder} required={required} readOnly={readOnly} autoComplete={autoComplete}
              style={{ width:"100%", background: readOnly ? "#e2e8f0" : "#f7fffe", border:`1.5px solid ${borderColor}`, borderRadius: 6, padding: isPassword ? "0.65rem 2.5rem 0.65rem 0.9rem" : "0.65rem 0.9rem", color: readOnly ? "var(--text-secondary)" : "var(--text-primary)", fontSize:"0.88rem", outline:"none", fontFamily:"inherit", cursor: readOnly ? "not-allowed" : "text" }}
              onFocus={e => { if(!readOnly) { e.target.style.borderColor= error ? "#ef4444" : "var(--primary)"; e.target.style.boxShadow= error ? "0 0 0 3px #fee2e2" : "0 0 0 3px var(--border)"; } }}
              onBlur={e =>  { if(!readOnly) { e.target.style.borderColor=borderColor; e.target.style.boxShadow="none"; } }}
            />
            {isPassword && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "10px",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "#64748b",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 0,
                  outline: "none"
                }}
              >
                {showPassword ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            )}
          </div>
        )
      )}

      {error && <div style={{ color: "#ef4444", fontSize: "0.75rem", marginTop: "0.4rem", fontWeight: 500 }}>{error}</div>}
    </div>
  );
};

export const ModalActions = ({ onCancel, onSubmit, submitLabel="Save", disabled=false }) => (
  <div style={{ display:"flex", gap:"0.8rem", justifyContent:"flex-end", marginTop:"1.2rem", paddingTop:"1rem", borderTop:"1px solid var(--border)" }}>
    <button onClick={onCancel} disabled={disabled}
      style={{ background:"#f5f7fa", border:"1px solid #e0e6ea", borderRadius: 6, padding:"0.55rem 1.2rem", color:"var(--text-secondary)", fontSize:"0.88rem", cursor: disabled ? "not-allowed" : "pointer", fontWeight:600 }}>
      Cancel
    </button>
    <button onClick={onSubmit} disabled={disabled}
      style={{ background:"var(--primary)", border:"none", borderRadius: 6, padding:"0.55rem 1.4rem", color:"#fff", fontSize:"0.88rem", fontWeight:700, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.7 : 1, boxShadow:"0 4px 14px var(--border)" }}>
      {submitLabel}
    </button>
  </div>
);

export const EmptyState = ({ icon, title, subtitle, action }) => (
  <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"4rem 2rem", textAlign:"center", gap:"0.8rem" }}>
    {icon && <div style={{ marginBottom:"0.5rem", opacity:0.5 }}>{icon}</div>}
    <h3 style={{ fontSize:"1.05rem", fontWeight:700, color:"var(--text-primary)" }}>{title}</h3>
    <p style={{ fontSize:"0.84rem", color:"var(--text-secondary)", maxWidth:320 }}>{subtitle}</p>
    {action}
  </div>
);

export default Modal;
