// src/pages/Dashboard.jsx
import React, { useState, useEffect, useRef } from "react";
import { useApp }         from "../contexts/AppContext.jsx";
import Sidebar            from "../components/Sidebar.jsx";
import KPIWidget          from "../components/KPIWidget.jsx";
import RecentExpenses     from "../components/RecentExpenses.jsx";
import Analytics          from "../components/Analytics.jsx";
import Modal              from "../components/Modal.jsx";
import UsersPage          from "./UsersPage.jsx";
import RolesPage          from "./RolesPage.jsx";
import DepartmentsPage    from "./DepartmentsPage.jsx";
import ExpensesPage       from "./ExpensesPage.jsx";
import VendorsPage        from "./VendorsPage.jsx";
import ClaimsPage         from "./ClaimsPage.jsx";
import ProfilePage        from "./ProfilePage.jsx";
import OrganizationDetailsPage from "./OrganizationDetailPage.jsx";
import SettingsPage from "./SettingsPage.jsx";

const pageTitles = {
  dashboard:   { title:"Dashboard",             sub:"Overview of your organization's expense activity" },
  users:       { title:"Users",                 sub:"Manage team members and their access" },
  roles:       { title:"Roles & Permissions",   sub:"System-defined access roles" },
  departments: { title:"Departments",           sub:"Track expenses by department" },
  expenses:    { title:"Expenses",              sub:"Record and manage all expense entries" },
  vendors:     { title:"Vendors",               sub:"Manage vendor and supplier details" },
  claims:      { title:"Claims Verification",   sub:"Review and approve expense claims" },
  reports:     { title:"Reports & Analytics",   sub:"Spend insights and trends" },
  profile:     { title:"My Profile",            sub:"View and manage your account details" },
  "org-setup": { title:"Organization Details",    sub:"Manage your organization information and settings" },
  settings:    { title:"Settings",              sub:"Manage your organization preferences, settings and system access roles" },
};

const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

/* ── SVG icons for KPI cards ── */
const SpendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);
const PendingIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const DeptIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--info)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const DashboardHome = ({ isPending, setPage }) => {
  const { expenses, departments, currentUser } = useApp();

  const managerDepts = departments.filter(d => {
    if (["Admin", "Super Admin"].includes(currentUser?.role)) return true;
    if (currentUser?.role === "Manager") {
      const hasHeadship = d.headId === currentUser?.id || d.department_head === currentUser?.id || d.head === currentUser?.name;
      const isPrimary = d.name === currentUser?.department || d.id === currentUser?.department;
      return hasHeadship || isPrimary;
    }
    return d.name === currentUser?.department;
  });

  const totalSpend = expenses.reduce((s,e) => s + Number(e.amount||0), 0);
  const pending    = expenses.filter(e => e.status && (e.status.includes("Pending") || e.status === "Pending Approval")).length;
  const totalDepts = managerDepts.length;

  const byDate = {};
  expenses.forEach(e => { byDate[e.date] = (byDate[e.date]||0) + Number(e.amount); });
  const trendData = Object.entries(byDate).sort().slice(-6).map(([d,v]) => ({ d, v }));

  const showReminder = isPending && (
    currentUser?.role === "Super Admin" ||
    currentUser?.role === "Organization Creator" ||
    currentUser?.isCreator ||
    currentUser?.role === "Creator"
  );

  return (
    <div className="dashboard-body">
      {showReminder && (
        <div style={{
          background: "#FEF3C7", // amber-100
          border: "1px solid #FCD34D", // amber-300
          borderRadius: "16px",
          padding: "1.5rem 2rem",
          marginBottom: "1.5rem",
          color: "#92400E", // amber-800
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)"
        }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
            <h3 style={{ fontSize: "1.1rem", color: "#92400E", margin: 0, fontWeight: 800, display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span>⚠ Organization Information Incomplete</span>
            </h3>
            <p style={{ fontSize: "0.9rem", color: "#B45309", margin: 0, fontWeight: 500 }}>
              Your organization profile setup has not been completed yet. Please complete the organization details to finish the onboarding process.
            </p>
          </div>
          <button 
            onClick={() => setPage("settings")} 
            style={{
              background: "#D97706",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "0.6rem 1.2rem",
              fontSize: "0.9rem",
              fontWeight: 600,
              cursor: "pointer",
              marginLeft: "2rem",
              whiteSpace: "nowrap",
              transition: "background 0.2s",
              boxShadow: "0 2px 4px rgba(217, 119, 6, 0.2)"
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#B45309"}
            onMouseLeave={e => e.currentTarget.style.background = "#D97706"}
          >
            Complete Organization Details
          </button>
        </div>
      )}
      <div className="kpi-row">
        <KPIWidget title="Total Org. Spend" value={fmt(totalSpend)} subtitle="Across all departments" color="var(--primary)" />
        <KPIWidget title="Pending Approvals" value={pending} subtitle="Awaiting manager review"  color="#f59e0b" />
        <KPIWidget title="Total Departments"  value={totalDepts} subtitle="Active in the system"  color="var(--info)" />
      </div>

      {expenses.length === 0 && (
        <div className="glass-card" style={{ borderLeft:"4px solid #f59e0b", display:"flex", alignItems:"center", gap:"1.2rem", padding:"1.2rem 1.4rem" }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <div>
            <div style={{ fontWeight:700, color:"var(--text-primary)", marginBottom:"0.25rem" }}>Welcome to Expense Tracking!</div>
            <div style={{ fontSize:"0.82rem", color:"var(--text-secondary)" }}>
              Start by adding <strong>Departments</strong>, then <strong>Vendors</strong>, then <strong>Expenses</strong> — your dashboard will populate automatically.
            </div>
          </div>
        </div>
      )}
      <div style={{ marginTop: "16px" }}>
        <RecentExpenses />
      </div>
      {expenses.length > 0 && (
        <div style={{ marginTop: "16px" }}>
          <Analytics />
        </div>
      )}
    </div>
  );
};

const Dashboard = () => {
  const { organization, currentUser, logout, page, setPage } = useApp();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const meta = pageTitles[page] || pageTitles.dashboard;

  const role = currentUser?.role || "Employee";
  const allowedPages = {
    "Super Admin": ["dashboard", "users", "roles", "departments", "expenses", "vendors", "claims", "profile", "settings", "org-setup"],
    "Organization Creator": ["dashboard", "users", "roles", "departments", "expenses", "vendors", "claims", "profile", "settings", "org-setup"],
    "Creator": ["dashboard", "users", "roles", "departments", "expenses", "vendors", "claims", "profile", "settings", "org-setup"],
    "Admin":       ["dashboard", "users", "roles", "departments", "expenses", "vendors", "claims", "profile", "settings"],
    "Manager":     ["dashboard", "profile", "departments", "expenses", "claims"],
    "Employee":    ["profile", "expenses", "claims"],
  };

  const isAllowed = allowedPages[role]?.includes(page);

  useEffect(() => {
    // Automatically redirect if accessing an unallowed page
    if (!isAllowed) {
      setPage(allowedPages[role]?.[0] || "profile");
    }
  }, [isAllowed, page, role, setPage]);
  
  // Non-blocking setup status
  const isPending = organization?.organizationDetailsCompleted === false || organization?.setupStatus === "Pending" || organization?.setupComplete === false;

  const pageMap = {
    dashboard:   <DashboardHome isPending={isPending} setPage={setPage} />,
    users:       <UsersPage />,
    roles:       <RolesPage />,
    departments: <DepartmentsPage />,
    expenses:    <ExpensesPage />,
    vendors:     <VendorsPage />,
    claims:      <ClaimsPage />,
    profile:     <ProfilePage />,
    "org-setup": <OrganizationDetailsPage isDashboardMode={true} />,
    settings:    <SettingsPage />,
  };

  return (
    <div className="app-shell">
      {/* Dynamic Style block injected to eliminate hover style overlays inside parent tables */}
      <style>{`
        .main-content table tbody tr:hover,
        .main-content table tbody tr:hover td {
          background-color: transparent !important;
          background: initial !important;
        }
      `}</style>

      <Sidebar activePage={page} setActivePage={setPage} orgName={organization?.name} onLogoutClick={() => setShowLogoutConfirm(true)}/>
      <div className="main-content">

        <header className="top-header">
          <div className="header-title">
            <h1>{meta.title}</h1>
            <p>{meta.sub}</p>
          </div>
          <div className="header-right">
            <div style={{ position: "relative" }} ref={profileRef}>
              <div 
                style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", textAlign: "right" }}>
                  <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--text-primary)" }}>
                    {currentUser?.name || "User"}
                  </span>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 500 }}>
                    {currentUser?.role || "Role"}
                  </span>
                </div>
                <div className="header-avatar" style={{ margin: 0 }}>
                  {currentUser?.profileImage ? (
                    <img src={currentUser.profileImage} alt="Profile" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
                  ) : (
                    currentUser?.name?.trim().charAt(0).toUpperCase() || "U"
                  )}
                </div>
              </div>
              {showProfileMenu && (
                <div style={{ position: "absolute", top: "50px", right: 0, background: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", zIndex: 50, width: "160px", overflow: "hidden" }}>
                  <div 
                    style={{ padding: "0.8rem 1rem", fontSize: "0.85rem", color: "var(--text-primary)", cursor: "pointer", borderBottom: "1px solid #e2e8f0" }}
                    onClick={() => { setPage("profile"); }}
                    onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
                    onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                  >
                    View Profile
                  </div>
                  <div 
                    style={{ padding: "0.8rem 1rem", fontSize: "0.85rem", color: "#dc2626", cursor: "pointer" }}
                    onClick={() => { setShowLogoutConfirm(true); setShowProfileMenu(false); }}
                    onMouseEnter={e => e.currentTarget.style.background = "#fcf0f0"}
                    onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                  >
                    Sign Out
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>
        <div style={{ flex:1, overflow:"hidden", display:"flex", flexDirection:"column" }}>
          {isAllowed ? (
            pageMap[page] || pageMap.dashboard
          ) : (
            <div style={{ padding: "4rem", textAlign: "center" }}>
              <h2 style={{ color: "#dc2626", marginBottom: "0.5rem" }}>Access Denied</h2>
              <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>You don't have permission to view this page.</p>
              <button className="header-btn" onClick={() => setPage(allowedPages[role]?.[0] || "profile")}>Return to Home</button>
            </div>
          )}
        </div>
        
        {/* Sign Out Confirmation Modal */}
        <Modal
          isOpen={showLogoutConfirm}
          onClose={() => setShowLogoutConfirm(false)}
          title="Sign Out Confirmation"
          width="400px"
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", margin: 0, lineHeight: 1.5 }}>
              Are you sure you want to sign out of Expense Tracking? Your session data will be cleared, but all organization records will remain intact.
            </p>
            <div style={{ display: "flex", gap: "0.8rem", justifyContent: "flex-end", marginTop: "1.2rem", paddingTop: "1rem", borderTop: "1px solid var(--border)" }}>
              <button 
                onClick={() => setShowLogoutConfirm(false)}
                style={{ background: "#f5f7fa", border: "1px solid #e0e6ea", borderRadius: 6, padding: "0.55rem 1.2rem", color: "var(--text-secondary)", fontSize: "0.88rem", cursor: "pointer", fontWeight: 600 }}
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  setShowLogoutConfirm(false);
                  logout();
                }}
                style={{ background: "#dc2626", border: "none", borderRadius: 6, padding: "0.55rem 1.4rem", color: "#fff", fontSize: "0.88rem", fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 14px rgba(220, 38, 38, 0.2)" }}
              >
                Sign Out
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default Dashboard;