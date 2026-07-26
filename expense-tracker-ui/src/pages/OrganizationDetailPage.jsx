import React, { useState, useEffect } from "react";
import { useApp } from "../contexts/AppContext.jsx";

/* ── SVG Icons ── */
const AlertIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const SpinnerIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ animation: "spin 1s linear infinite" }}>
    <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)"></circle>
    <path d="M12 2a10 10 0 0 1 10 10" stroke="#fff"></path>
  </svg>
);

/* ── Reusable form field components ── */
const SectionHeader = ({ title, subtitle }) => (
  <div style={{ marginBottom: "1.5rem", paddingBottom: "0.75rem", borderBottom: "1px solid #e2e8f0" }}>
    <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#1e293b", margin: 0 }}>{title}</h3>
    {subtitle && <p style={{ fontSize: "0.85rem", color: "#64748b", margin: "0.25rem 0 0 0" }}>{subtitle}</p>}
  </div>
);

const FormField = ({ label, required, error, children, readOnly }) => (
  <div style={{ marginBottom: "1.25rem" }}>
    <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#475569", marginBottom: "0.4rem" }}>
      {label} {required && <span style={{ color: "#ef4444" }}>*</span>}
      {readOnly && <span style={{ fontSize: "0.7rem", color: "#94a3b8", fontWeight: 500, marginLeft: "0.5rem" }}>(Read Only)</span>}
    </label>
    {children}
    {error && <div style={{ color: "#ef4444", fontSize: "0.75rem", marginTop: "0.3rem", fontWeight: 500 }}>{error}</div>}
  </div>
);

const inputStyle = (hasError, readOnly) => ({
  width: "100%",
  padding: "0.7rem 1rem",
  borderRadius: "10px",
  border: `1px solid ${hasError ? "#ef4444" : "#e2e8f0"}`,
  outline: "none",
  background: readOnly ? "#f1f5f9" : "#f8fafc",
  fontFamily: "Inter, sans-serif",
  fontSize: "0.9rem",
  color: readOnly ? "#64748b" : "#1e293b",
  transition: "border-color 0.2s, box-shadow 0.2s",
  cursor: readOnly ? "not-allowed" : "text",
  boxShadow: hasError ? "0 0 0 1px #ef4444" : "none",
});

const selectStyle = (hasError) => ({
  ...inputStyle(hasError, false),
  cursor: "pointer",
  appearance: "auto",
});

/* ── Data ── */
const INDUSTRIES = [
  { value: "", label: "Select industry..." },
  { value: "Technology", label: "Technology / SaaS" },
  { value: "Finance and Banking", label: "Finance & Banking" },
  { value: "Healthcare", label: "Healthcare" },
  { value: "Other Service", label: "Other Services" },
];

const CURRENCIES = [
  { value: "", label: "Select currency..." },
  { value: "USD", label: "USD ($) - US Dollar" },
  { value: "EUR", label: "EUR (€) - Euro" },
  { value: "GBP", label: "GBP (£) - British Pound" },
  { value: "INR", label: "INR (₹) - Indian Rupee" },
  // { value: "AUD", label: "AUD (A$) - Australian Dollar" },
  // { value: "CAD", label: "CAD (C$) - Canadian Dollar" },
  // { value: "JPY", label: "JPY (¥) - Japanese Yen" },
];

const EMPLOYEE_RANGES = [
  { value: "", label: "Select range..." },
  { value: "1-10", label: "1 – 10 employees" },
  { value: "11-50", label: "11 – 50 employees" },
  { value: "51-200", label: "51 – 200 employees" },
  { value: "200+", label: "200+ employees" },
  //{ value: "501+", label: "501+ employees" },
];

const FISCAL_YEARS = [
  { value: "", label: "Select fiscal year start..." },
  { value: "January", label: "January – December" },
  { value: "April", label: "April – March" },
  //{ value: "July", label: "July – June" },
  { value: "October", label: "October – September" },
];

/* ── Main Component ── */
const OrganizationDetailsPage = ({ isDashboardMode = false }) => {
  const { completeOrganizationSetup, currentUser, organization, setPage, pendingOrganization } = useApp();
  const pendingOrg = pendingOrganization || {};

  const isStandalone = !isDashboardMode;
  const [orgNameInput, setOrgNameInput] = useState(pendingOrg?.orgName || pendingOrg?.organizationName || pendingOrg?.organization_name || pendingOrg?.name || "");

  useEffect(() => {
    if (isStandalone) {
      // Redirect to login if they bypassed the registration page
      if (!currentUser && !pendingOrg?.email) {
        setPage("login");
      }
    }
  }, [isStandalone, currentUser, pendingOrg, setPage]);

  // Organization Information
  const [industry, setIndustry] = useState(organization?.industry_type || "");
  const [currency, setCurrency] = useState(organization?.primary_reporting_currency || "");
  const [numberOfEmployees, setNumberOfEmployees] = useState(organization?.company_size || "");
  const [fiscalYear, setFiscalYear] = useState(organization?.fiscal_year_starts || "");

  // Organization Address
  const [addressLine1, setAddressLine1] = useState(organization?.address || "");
  const [addressLine2, setAddressLine2] = useState(organization?.addressLine2 || "");
  const [country, setCountry] = useState(organization?.country || "");
  const [state, setState] = useState(organization?.state || "");
  const [city, setCity] = useState(organization?.city || "");
  const [pincode, setPincode] = useState(organization?.pincode || "");

  // Owner Information
  const [ownerName, setOwnerName] = useState(organization?.owner_name || currentUser?.name || "");
  const [ownerEmail, setOwnerEmail] = useState(pendingOrg?.email || currentUser?.email || "");
  const [password, setPassword] = useState(pendingOrg?.password || "");
  const [confirmPassword, setConfirmPassword] = useState(pendingOrg?.password || "");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [contactNumber, setContactNumber] = useState(organization?.mobile || currentUser?.phone || "");

  // UI State
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (organization) {
      setIndustry(organization.industry_type || "");
      setCurrency(organization.primary_reporting_currency || "");
      setNumberOfEmployees(organization.company_size || "");
      setFiscalYear(organization.fiscal_year_starts || "");

      setAddressLine1(organization.address || "");
      setCountry(organization.country || "");
      setState(organization.state || "");
      setCity(organization.city || "");
      setPincode(organization.pincode || "");

      setOwnerName(organization.owner_name || "");
      setOwnerEmail(organization.email || "");
      setContactNumber(organization.mobile || "");
    }
  }, [organization]);

// const handleTouch = (field) => {
//   setTouched(p => ({ ...p, [field]: true }));
// };

  const handleTouch = (field) => {
    setTouched(p => ({ ...p, [field]: true }));
  };

  const [submitAction, setSubmitAction] = useState("save");

  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  const isValidPhone = (val) => /^\d{10,15}$/.test(val);

  const validate = () => {
    const errs = {};
    if (!industry) errs.industry = "Industry type is required.";
    if (!currency) errs.currency = "Currency is required.";
    if (!numberOfEmployees) errs.numberOfEmployees = "Number of employees is required.";
    if (!fiscalYear) errs.fiscalYear = "Fiscal year is required.";
    if (!addressLine1.trim()) errs.addressLine1 = "Address Line 1 is required.";
    if (!country.trim()) errs.country = "Country is required.";
    if (!state.trim()) errs.state = "State is required.";
    if (!city.trim()) errs.city = "City is required.";
    if (!pincode.trim()) errs.pincode = "Pincode is required.";
    if (!ownerName.trim()) errs.ownerName = "Owner name is required.";
    if (!ownerEmail.trim()) errs.ownerEmail = "Owner email is required.";
    else if (!isValidEmail(ownerEmail)) errs.ownerEmail = "Enter a valid email address.";
    
    if (isStandalone) {
      if (!password) errs.password = "Password is required.";
      if (!confirmPassword) errs.confirmPassword = "Confirm password is required.";
      else if (password !== confirmPassword) errs.confirmPassword = "Passwords do not match.";
    } else {
      if (password || confirmPassword) {
        if (password !== confirmPassword) errs.confirmPassword = "Passwords do not match.";
      }
    }

    if (!contactNumber.trim()) errs.contactNumber = "Contact number is required.";
    else if (!isValidPhone(contactNumber)) errs.contactNumber = "Enter a valid phone number (10-15 digits).";
    return errs;
  };

  const isFormValid = () => Object.keys(validate()).length === 0;

  const getError = (field) => {
    if (!touched[field]) return null;
    const errs = validate();
    return errs[field] || null;
  };

  const handleSubmit = async (e, actionType = "explore") => {
    if (e) e.preventDefault();
    setSubmitAction(actionType);

    // Touch all fields to reveal errors
    const allFields = ["industry", "currency", "numberOfEmployees", "fiscalYear", "addressLine1", "country", "state", "city", "pincode", "ownerName", "ownerEmail", "password", "confirmPassword", "contactNumber"];
    const allTouched = {};
    allFields.forEach(f => allTouched[f] = true);
    setTouched(allTouched);

    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setIsLoading(true);
    try {
      await completeOrganizationSetup({
        organizationName: organization?.organization_name || orgNameInput,
        industry,
        currency,
        numberOfEmployees,
        fiscalYear,
        addressLine1,
        addressLine2,
        country,
        state,
        city,
        pincode,
        ownerName,
        ownerEmail,
        password,
        confirmPassword,
        contactNumber
      });

      setShowSuccess(true);
      setIsLoading(false);

      if (actionType === "explore") {
        setTimeout(() => {
          if (isStandalone) {
            alert("Organization created successfully! Please log in to continue to your dashboard.");
            setPage("login");
          } else {
            setPage("dashboard");
          }
        }, 1500);
      } else if (actionType === "save") {
        setIsEditing(false);
        setTimeout(() => {
          setShowSuccess(false);
        }, 3000);
      }
    } catch (err) {
      let errorMsg = err.message || "An error occurred. Please try again.";
      if (err.response && err.response.data && err.response.data.errors) {
        const errors = err.response.data.errors;
        const messages = Object.entries(errors)
          .map(([key, msgs]) => `${key}: ${msgs.join(" ")}`)
          .join(" | ");
        errorMsg = messages || JSON.stringify(errors);
      }
      setErrors({ submit: errorMsg });
      setIsLoading(false);
    }
  };

  const buttonStyle = {
    background: isFormValid() ? "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)" : "#cbd5e1",
    border: "none",
    borderRadius: "12px",
    padding: "0.85rem 2.5rem",
    color: isFormValid() ? "#fff" : "#94a3b8",
    fontSize: "0.95rem",
    fontWeight: 600,
    cursor: isFormValid() && !isLoading ? "pointer" : "not-allowed",
    boxShadow: isFormValid() ? "0 4px 14px rgba(37, 99, 235, 0.25)" : "none",
    transition: "all 0.3s ease",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontFamily: "Inter, sans-serif",
  };

  const wrapperStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(15, 23, 42, 0.6)",
    backdropFilter: "blur(4px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
    padding: "1rem",
    boxSizing: "border-box",
  };

  const cardStyle = {
    background: "#fff",
    maxWidth: "780px",
    width: "100%",
    maxHeight: "90vh",
    overflowY: "auto",
    borderRadius: "16px",
    padding: "2.5rem 3rem",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    animation: "fadeInUp 0.4s ease-out",
  };

  const handleReset = () => {
    if (organization) {
      setOrgNameInput(organization.organization_name || "");
      setIndustry(organization.industry_type || "");
      setCurrency(organization.primary_reporting_currency || "");
      setNumberOfEmployees(organization.company_size || "");
      setFiscalYear(organization.fiscal_year_starts || "");
      setAddressLine1(organization.address || "");
      setAddressLine2(organization.addressLine2 || "");
      setCountry(organization.country || "");
      setState(organization.state || "");
      setCity(organization.city || "");
      setPincode(organization.pincode || "");
      setPassword("");
      setConfirmPassword("");
      setErrors({});
      setTouched({});
    }
  };

  if (!isStandalone) {
    return (
      <div style={{ padding: "1.5rem 2rem", display: "flex", flexDirection: "column", gap: "1.5rem", width: "100%", boxSizing: "border-box", overflowY: "auto", height: "100%" }}>
        <style>{`
          .password-input-wrapper { position: relative; width: 100%; }
          .password-toggle-icon {
            position: absolute; right: 12px; top: 50%; transform: translateY(-50%); cursor: pointer; color: #64748b; display: flex; align-items: center; justify-content: center; padding: 4px;
          }
          .password-toggle-icon:hover { color: #334155; }
        `}</style>
        
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
          {!isEditing ? (
            <button 
              onClick={() => setIsEditing(true)} 
              style={{ 
                background: "#fff", 
                color: "#1e293b", 
                border: "1px solid #cbd5e1", 
                borderRadius: "8px", 
                padding: "0.6rem 1.2rem", 
                fontWeight: 600, 
                cursor: "pointer", 
                fontSize: "0.9rem",
                display: "flex",
                alignItems: "center",
                gap: "0.55rem"
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
              Edit
            </button>
          ) : (
            <>
              <button onClick={handleReset} style={{ background: "#fff", color: "#475569", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "0.6rem 1.2rem", fontWeight: 600, cursor: "pointer", fontSize: "0.9rem" }}>Reset</button>
              <button onClick={() => setIsEditing(false)} style={{ background: "#fff", color: "#475569", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "0.6rem 1.2rem", fontWeight: 600, cursor: "pointer", fontSize: "0.9rem" }}>Cancel</button>
              <button onClick={(e) => handleSubmit(e, "save")} disabled={isLoading} style={{ background: "var(--primary)", color: "#fff", border: "none", borderRadius: "8px", padding: "0.6rem 1.2rem", fontWeight: 600, cursor: isLoading ? "not-allowed" : "pointer", fontSize: "0.9rem" }}>
                {isLoading ? "Saving..." : "Save Changes"}
              </button>
            </>
          )}
        </div>

        {errors.submit && (
          <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: "8px", padding: "0.85rem 1.2rem", color: "#991B1B", fontWeight: 500, fontSize: "0.875rem" }}>
            {errors.submit}
          </div>
        )}
        {showSuccess && submitAction === "save" && (
          <div style={{ background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "8px", padding: "0.85rem 1.2rem", color: "#166534", fontWeight: 500, fontSize: "0.875rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Organization details updated successfully.
          </div>
        )}

        <div className="dash-card" style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e2e8f0", padding: "1.5rem" }}>
          <SectionHeader title="Organization Information" subtitle="Basic details about your organization" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem", marginBottom: "1rem" }}>
            <FormField label="Organization Name" required={!organization?.organization_name}>
              {!isEditing ? (
                <div style={{ padding: "0.3rem 0", fontSize: "0.95rem", fontWeight: 600, color: "#1e293b", fontFamily: "Inter, sans-serif" }}>
                  {organization?.organization_name || orgNameInput || "—"}
                </div>
              ) : organization?.organization_name ? (
                <input type="text" value={organization.organization_name} disabled style={{ ...inputStyle(false, true), background: "#f1f5f9", color: "#64748b", cursor: "not-allowed" }} />
              ) : (
                <input type="text" value={orgNameInput} onChange={e => setOrgNameInput(e.target.value)} placeholder="Enter Organization Name" required style={inputStyle(false, false)} />
              )}
            </FormField>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <FormField label="Industry Type" required error={getError("industry")}>
              {isEditing ? (
                <select value={industry} onChange={e => { setIndustry(e.target.value); handleTouch("industry"); }} style={selectStyle(!!getError("industry"))}>
                  {INDUSTRIES.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : (
                <div style={{ padding: "0.3rem 0", fontSize: "0.95rem", fontWeight: 600, color: "#1e293b", fontFamily: "Inter, sans-serif" }}>
                  {industry ? INDUSTRIES.find(o => o.value === industry)?.label || industry : "—"}
                </div>
              )}
            </FormField>
            <FormField label="Currency" required error={getError("currency")}>
              {isEditing ? (
                <select value={currency} onChange={e => { setCurrency(e.target.value); handleTouch("currency"); }} style={selectStyle(!!getError("currency"))}>
                  {CURRENCIES.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : (
                <div style={{ padding: "0.3rem 0", fontSize: "0.95rem", fontWeight: 600, color: "#1e293b", fontFamily: "Inter, sans-serif" }}>
                  {currency ? CURRENCIES.find(o => o.value === currency)?.label || currency : "—"}
                </div>
              )}
            </FormField>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <FormField label="Number of Employees" required error={getError("numberOfEmployees")}>
              {isEditing ? (
                <select value={numberOfEmployees} onChange={e => { setNumberOfEmployees(e.target.value); handleTouch("numberOfEmployees"); }} style={selectStyle(!!getError("numberOfEmployees"))}>
                  {EMPLOYEE_RANGES.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : (
                <div style={{ padding: "0.3rem 0", fontSize: "0.95rem", fontWeight: 600, color: "#1e293b", fontFamily: "Inter, sans-serif" }}>
                  {numberOfEmployees ? EMPLOYEE_RANGES.find(o => o.value === numberOfEmployees)?.label || numberOfEmployees : "—"}
                </div>
              )}
            </FormField>
            <FormField label="Fiscal Year" required error={getError("fiscalYear")}>
              {isEditing ? (
                <select value={fiscalYear} onChange={e => { setFiscalYear(e.target.value); handleTouch("fiscalYear"); }} style={selectStyle(!!getError("fiscalYear"))}>
                  {FISCAL_YEARS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : (
                <div style={{ padding: "0.3rem 0", fontSize: "0.95rem", fontWeight: 600, color: "#1e293b", fontFamily: "Inter, sans-serif" }}>
                  {fiscalYear ? FISCAL_YEARS.find(o => o.value === fiscalYear)?.label || fiscalYear : "—"}
                </div>
              )}
            </FormField>
          </div>
        </div>

        <div className="dash-card" style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e2e8f0", padding: "1.5rem" }}>
          <SectionHeader title="Organization Address" subtitle="Where your organization is headquartered" />
          <FormField label="Address Line 1" required error={getError("addressLine1")}>
            {isEditing ? (
              <input type="text" value={addressLine1} onChange={e => { setAddressLine1(e.target.value); handleTouch("addressLine1"); }} placeholder="Street address, building name" style={inputStyle(!!getError("addressLine1"), false)} />
            ) : (
              <div style={{ padding: "0.3rem 0", fontSize: "0.95rem", fontWeight: 600, color: "#1e293b", fontFamily: "Inter, sans-serif" }}>
                {addressLine1 || "—"}
              </div>
            )}
          </FormField>
          <FormField label="Address Line 2">
            {isEditing ? (
              <input type="text" value={addressLine2} onChange={e => setAddressLine2(e.target.value)} placeholder="Suite, floor, area (optional)" style={inputStyle(false, false)} />
            ) : (
              <div style={{ padding: "0.3rem 0", fontSize: "0.95rem", fontWeight: 600, color: "#1e293b", fontFamily: "Inter, sans-serif" }}>
                {addressLine2 || "—"}
              </div>
            )}
          </FormField>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <FormField label="City" required error={getError("city")}>
              {isEditing ? (
                <input type="text" value={city} onChange={e => { setCity(e.target.value); handleTouch("city"); }} placeholder="e.g. Bangalore" style={inputStyle(!!getError("city"), false)} />
              ) : (
                <div style={{ padding: "0.3rem 0", fontSize: "0.95rem", fontWeight: 600, color: "#1e293b", fontFamily: "Inter, sans-serif" }}>
                  {city || "—"}
                </div>
              )}
            </FormField>
            <FormField label="State / Province" required error={getError("state")}>
              {isEditing ? (
                <input type="text" value={state} onChange={e => { setState(e.target.value); handleTouch("state"); }} placeholder="e.g. Karnataka" style={inputStyle(!!getError("state"), false)} />
              ) : (
                <div style={{ padding: "0.3rem 0", fontSize: "0.95rem", fontWeight: 600, color: "#1e293b", fontFamily: "Inter, sans-serif" }}>
                  {state || "—"}
                </div>
              )}
            </FormField>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <FormField label="Country" required error={getError("country")}>
              {isEditing ? (
                <input type="text" value={country} onChange={e => { setCountry(e.target.value); handleTouch("country"); }} placeholder="e.g. India" style={inputStyle(!!getError("country"), false)} />
              ) : (
                <div style={{ padding: "0.3rem 0", fontSize: "0.95rem", fontWeight: 600, color: "#1e293b", fontFamily: "Inter, sans-serif" }}>
                  {country || "—"}
                </div>
              )}
            </FormField>
            <FormField label="Postal Code" required error={getError("pincode")}>
              {isEditing ? (
                <input type="text" value={pincode} onChange={e => { setPincode(e.target.value); handleTouch("pincode"); }} placeholder="e.g. 560001" style={inputStyle(!!getError("pincode"), false)} />
              ) : (
                <div style={{ padding: "0.3rem 0", fontSize: "0.95rem", fontWeight: 600, color: "#1e293b", fontFamily: "Inter, sans-serif" }}>
                  {pincode || "—"}
                </div>
              )}
            </FormField>
          </div>
        </div>

        {isEditing && (
          <div className="dash-card" style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e2e8f0", padding: "1.5rem" }}>
            <SectionHeader title="Account Security" subtitle="Update your password (leave blank to keep current)" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <FormField label="Password" error={getError("password")}>
                <div className="password-input-wrapper">
                  <input type={showPassword ? "text" : "password"} value={password} onChange={e => { setPassword(e.target.value); handleTouch("password"); }} placeholder="New password" style={inputStyle(!!getError("password"), false)} />
                  <div className="password-toggle-icon" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    )}
                  </div>
                </div>
              </FormField>

              <FormField label="Confirm Password" error={getError("confirmPassword")}>
                <div className="password-input-wrapper">
                  <input type={showConfirmPassword ? "text" : "password"} value={confirmPassword} onChange={e => { setConfirmPassword(e.target.value); handleTouch("confirmPassword"); }} placeholder="Confirm new password" style={inputStyle(!!getError("confirmPassword"), false)} />
                  <div className="password-toggle-icon" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    )}
                  </div>
                </div>
              </FormField>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={wrapperStyle}>
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes successPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        
        .password-input-wrapper { position: relative; width: 100%; }
        .password-toggle-icon {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
          color: #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
        }
        .password-toggle-icon:hover { color: #334155; }
      `}</style>

      <div style={cardStyle}>
        {/* Page Header */}
        {isStandalone && (
          <div style={{ marginBottom: "1.75rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#2563eb", textTransform: "uppercase", letterSpacing: "1.5px", background: "#eff2fe", padding: "0.3rem 0.75rem", borderRadius: "6px" }}>Organization Setup</span>
            </div>
            <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "#1e293b", margin: "0.5rem 0 0.25rem 0", letterSpacing: "-0.02em" }}>Complete Your Organization Details</h2>
            <p style={{ color: "#64748b", fontSize: "0.9rem", margin: 0 }}>Fill in the details below to set up your workspace and start managing expenses.</p>
          </div>
        )}

        {/* Incomplete Setup Warning Banner */}
        {isStandalone && (
          <div style={{
            background: "#FEF3C7",
            border: "1px solid #FCD34D",
            borderRadius: "12px",
            padding: "1rem 1.25rem",
            marginBottom: "1.75rem",
            display: "flex",
            alignItems: "flex-start",
            gap: "0.75rem",
            color: "#92400E",
          }}>
            <div style={{ flexShrink: 0, marginTop: "1px" }}><AlertIcon /></div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>Organization setup is incomplete. Please complete the organization details.</div>
            </div>
          </div>
        )}

        {/* Success Banner */}
        {showSuccess && (
          <div style={{
            background: "#F0FDF4",
            border: "1px solid #BBF7D0",
            borderRadius: "12px",
            padding: "1rem 1.25rem",
            marginBottom: "1.75rem",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            color: "#166534",
            animation: "successPulse 0.5s ease",
          }}>
            <CheckCircleIcon />
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>Organization details saved successfully.</div>
              <div style={{ fontSize: "0.82rem", fontWeight: 500 }}>Redirecting to login page...</div>
            </div>
          </div>
        )}

        {/* Submit-level error */}
        {errors.submit && (
          <div style={{
            background: "#FEF2F2",
            border: "1px solid #FECACA",
            borderRadius: "12px",
            padding: "0.85rem 1.2rem",
            marginBottom: "1.5rem",
            fontSize: "0.875rem",
            color: "#991B1B",
            fontWeight: 500,
          }}>
            {errors.submit}
          </div>
        )}

        <form onSubmit={(e) => handleSubmit(e, "explore")}>
          {/* ═══ Section 1: Organization Information ═══ */}
          <SectionHeader title="Organization Information" subtitle="Basic details about your organization" />

          <FormField label="Organization Name" required={!organization?.organization_name}>
            {organization?.organization_name ? (
              <input type="text" value={organization.organization_name} disabled style={{ ...inputStyle(false, true), background: "#e2e8f0", color: "#64748b", cursor: "not-allowed", opacity: 0.8 }} />
            ) : (
              <input type="text" value={orgNameInput} onChange={e => setOrgNameInput(e.target.value)} placeholder="Enter Organization Name" required style={inputStyle(false, false)} />
            )}
          </FormField>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <FormField label="Industry Type" required error={getError("industry")}>
              <select value={industry} onChange={e => { setIndustry(e.target.value); handleTouch("industry"); }} style={selectStyle(!!getError("industry"))}>
                {INDUSTRIES.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </FormField>

            <FormField label="Currency" required error={getError("currency")}>
              <select value={currency} onChange={e => { setCurrency(e.target.value); handleTouch("currency"); }} style={selectStyle(!!getError("currency"))}>
                {CURRENCIES.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </FormField>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <FormField label="Number of Employees" required error={getError("numberOfEmployees")}>
              <select value={numberOfEmployees} onChange={e => { setNumberOfEmployees(e.target.value); handleTouch("numberOfEmployees"); }} style={selectStyle(!!getError("numberOfEmployees"))}>
                {EMPLOYEE_RANGES.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </FormField>

            <FormField label="Fiscal Year" required error={getError("fiscalYear")}>
              <select value={fiscalYear} onChange={e => { setFiscalYear(e.target.value); handleTouch("fiscalYear"); }} style={selectStyle(!!getError("fiscalYear"))}>
                {FISCAL_YEARS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </FormField>
          </div>

          {/* ═══ Section 2: Organization Address ═══ */}
          <div style={{ marginTop: "2rem" }}>
            <SectionHeader title="Organization Address" subtitle="Where your organization is headquartered" />
          </div>

          <FormField label="Address Line 1" required error={getError("addressLine1")}>
            <input type="text" value={addressLine1} onChange={e => { setAddressLine1(e.target.value); handleTouch("addressLine1"); }} placeholder="Street address, building name" style={inputStyle(!!getError("addressLine1"), false)} />
          </FormField>

          <FormField label="Address Line 2">
            <input type="text" value={addressLine2} onChange={e => setAddressLine2(e.target.value)} placeholder="Suite, floor, area (optional)" style={inputStyle(false, false)} />
          </FormField>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <FormField label="Country" required error={getError("country")}>
              <input type="text" value={country} onChange={e => { setCountry(e.target.value); handleTouch("country"); }} placeholder="e.g. India" style={inputStyle(!!getError("country"), false)} />
            </FormField>

            <FormField label="State" required error={getError("state")}>
              <input type="text" value={state} onChange={e => { setState(e.target.value); handleTouch("state"); }} placeholder="e.g. Karnataka" style={inputStyle(!!getError("state"), false)} />
            </FormField>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <FormField label="City" required error={getError("city")}>
              <input type="text" value={city} onChange={e => { setCity(e.target.value); handleTouch("city"); }} placeholder="e.g. Bangalore" style={inputStyle(!!getError("city"), false)} />
            </FormField>

            <FormField label="Pincode" required error={getError("pincode")}>
              <input type="text" value={pincode} onChange={e => { setPincode(e.target.value); handleTouch("pincode"); }} placeholder="e.g. 560001" style={inputStyle(!!getError("pincode"), false)} />
            </FormField>
          </div>

          {/* ═══ Section 3: Organization Owner Information ═══ */}
          <div style={{ marginTop: "2rem" }}>
            <SectionHeader title="Organization Owner Information" subtitle="Details of the Super Admin managing this organization" />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <FormField label="Owner Name" required error={getError("ownerName")}>
              <input type="text" value={ownerName} onChange={e => { setOwnerName(e.target.value); handleTouch("ownerName"); }} placeholder="Full name" style={inputStyle(!!getError("ownerName"), false)} />
            </FormField>

            <FormField label="Email" required error={getError("ownerEmail")}>
              <input type="email" value={ownerEmail} onChange={e => { setOwnerEmail(e.target.value); handleTouch("ownerEmail"); }} placeholder="Email address" style={inputStyle(!!getError("ownerEmail"), false)} />
            </FormField>
          </div>

          {isStandalone && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <FormField label="Password" required error={getError("password")}>
                <div className="password-input-wrapper">
                  <input type={showPassword ? "text" : "password"} value={password} onChange={e => { setPassword(e.target.value); handleTouch("password"); }} placeholder="Create a password" style={inputStyle(!!getError("password"), false)} />
                  <div className="password-toggle-icon" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    )}
                  </div>
                </div>
              </FormField>

              <FormField label="Confirm Password" required error={getError("confirmPassword")}>
                <div className="password-input-wrapper">
                  <input type={showConfirmPassword ? "text" : "password"} value={confirmPassword} onChange={e => { setConfirmPassword(e.target.value); handleTouch("confirmPassword"); }} placeholder="Confirm your password" style={inputStyle(!!getError("confirmPassword"), false)} />
                  <div className="password-toggle-icon" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    )}
                  </div>
                </div>
              </FormField>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <FormField label="Contact Number" required error={getError("contactNumber")}>
              <input type="tel" value={contactNumber} onChange={e => { setContactNumber(e.target.value); handleTouch("contactNumber"); }} placeholder="e.g. 9876543210" style={inputStyle(!!getError("contactNumber"), false)} />
            </FormField>
          </div>

          {/* ═══ Submit ═══ */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem", marginTop: "2.5rem", paddingTop: "1.5rem", borderTop: "1px solid #e2e8f0" }}>
            <button 
              type="button" 
              onClick={(e) => handleSubmit(e, "save")} 
              disabled={isLoading || (showSuccess && submitAction === "explore")} 
              style={{
                ...buttonStyle, 
                background: isFormValid() ? "#f1f5f9" : "#cbd5e1", 
                color: isFormValid() ? "#1e293b" : "#94a3b8", 
                boxShadow: "none",
                border: "1px solid #cbd5e1"
              }}
            >
              {isLoading && submitAction === "save" ? <><SpinnerIcon /> Saving...</> : "Save"}
            </button>
            <button 
              type="button" 
              onClick={(e) => handleSubmit(e, "explore")} 
              disabled={isLoading || showSuccess} 
              style={buttonStyle}
            >
              {isLoading && submitAction === "explore" ? (
                <><SpinnerIcon /> Saving...</>
              ) : showSuccess && submitAction === "explore" ? (
                <><CheckCircleIcon /> Saved!</>
              ) : (
                "Save & Explore Dashboard"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrganizationDetailsPage;