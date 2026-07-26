// src/pages/SettingsPage.jsx
import React, { useState } from "react";
import { useApp } from "../contexts/AppContext.jsx";
import OrganizationDetailsPage from "./OrganizationDetailPage.jsx";
import RolesPage from "./RolesPage.jsx";

const SettingsPage = () => {
  const { currentUser } = useApp();
  const role = currentUser?.role || "Employee";

  const showOrgSetup = role === "Super Admin";
  const showRoles = ["Super Admin", "Admin"].includes(role);

  // Default tab selection
  const [activeTab, setActiveTab] = useState(() => {
    if (showOrgSetup) return "org-setup";
    if (showRoles) return "roles";
    return "";
  });

  if (!showOrgSetup && !showRoles) {
    return <div style={{ padding: "2rem", color: "var(--text-secondary)", fontWeight: 600 }}>Access Denied</div>;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", width: "100%", overflow: "hidden" }}>
      {/* Tab Header bar */}
      <div style={{
        display: "flex",
        background: "#ffffff",
        borderBottom: "1px solid #e2e8f0",
        padding: "0.5rem 2rem 0 2rem",
        gap: "2rem",
        flexShrink: 0
      }}>
        {showOrgSetup && (
          <button
            onClick={() => setActiveTab("org-setup")}
            style={{
              padding: "0.8rem 0.2rem",
              background: "transparent",
              border: "none",
              borderBottom: activeTab === "org-setup" ? "2.5px solid var(--primary)" : "2.5px solid transparent",
              color: activeTab === "org-setup" ? "var(--primary)" : "var(--text-secondary)",
              fontWeight: 700,
              fontSize: "0.9rem",
              cursor: "pointer",
              transition: "all 0.2s ease",
              outline: "none"
            }}
          >
            Organization Details
          </button>
        )}
        {showRoles && (
          <button
            onClick={() => setActiveTab("roles")}
            style={{
              padding: "0.8rem 0.2rem",
              background: "transparent",
              border: "none",
              borderBottom: activeTab === "roles" ? "2.5px solid var(--primary)" : "2.5px solid transparent",
              color: activeTab === "roles" ? "var(--primary)" : "var(--text-secondary)",
              fontWeight: 700,
              fontSize: "0.9rem",
              cursor: "pointer",
              transition: "all 0.2s ease",
              outline: "none"
            }}
          >
            Roles & Permissions
          </button>
        )}
      </div>

      {/* Tab Content area */}
      <div style={{ flex: 1, overflowY: "auto", width: "100%" }}>
        {activeTab === "org-setup" && <OrganizationDetailsPage isDashboardMode={true} />}
        {activeTab === "roles" && <RolesPage />}
      </div>
    </div>
  );
};

export default SettingsPage;
