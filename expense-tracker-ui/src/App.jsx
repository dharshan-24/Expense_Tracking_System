// src/App.jsx
import React from "react";
import { AppProvider, useApp } from "./contexts/AppContext.jsx";
import LoginPage  from "./pages/LoginPage.jsx";
import Dashboard  from "./pages/Dashboard.jsx";

import OrganizationDetailsPage from "./pages/OrganizationDetailPage.jsx";

const AppContent = () => {
  const { isLoggedIn, currentUser, organization, page } = useApp();
  
  if (!isLoggedIn) {
    if (page === "org-setup") {
      return <OrganizationDetailsPage isDashboardMode={false} />;
    }
    return <LoginPage />;
  }

  // Only Super Admin sees the org setup page when details are incomplete
  const isSuperAdmin = currentUser?.role === "Super Admin";
  const isOrgIncomplete = organization && organization.organizationSetupCompleted === false;

  if (isSuperAdmin && isOrgIncomplete) {
    return <OrganizationDetailsPage isDashboardMode={false} />;
  }

  return <Dashboard />;
};

const App = () => (
  <AppProvider>
    <AppContent />
  </AppProvider>
);

export default App;
