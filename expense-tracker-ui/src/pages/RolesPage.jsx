// src/pages/RolesPage.jsx
import React, { useState, useEffect } from "react";
import { useApp } from "../contexts/AppContext.jsx";
import Modal, { FormField, ModalActions } from "../components/Modal.jsx";
import Pagination from "../components/Pagination.jsx";
import { getRoles, createRole, updateRole, deleteRole } from "../service/Role";

/* ── SVG Icons ── */
import { EyeIcon, PencilIcon, TrashIcon } from "../components/ActionIcons.jsx";

const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

/* ── Default System Roles ── */
const DEFAULT_ROLES = [
  {
    roleId: "ROL-001",
    name: "Super Admin",
    description: "Full unrestricted access to the entire platform.",
    createdOn: "System Default",
    permissions: [
      "user_view", "user_create", "user_edit", "user_delete",
      "role_view", "role_create", "role_edit", "role_delete",
      "dept_view", "dept_create", "dept_edit", "dept_delete",
      "expense_view", "expense_create", "expense_edit", "expense_delete", "expense_approve",
      "vendor_view", "vendor_create", "vendor_edit", "vendor_delete",
      "claims_view", "claims_verify", "claims_reject",
      "reports_view", "reports_export",
      "settings_view", "settings_manage"
    ]
  },
  {
    roleId: "ROL-002",
    name: "Admin",
    description: "Organization-level administrative access.",
    createdOn: "System Default",
    permissions: [
      "user_view", "user_create", "user_edit",
      "role_view",
      "dept_view", "dept_create", "dept_edit",
      "expense_view", "expense_create", "expense_edit", "expense_approve",
      "vendor_view", "vendor_create", "vendor_edit",
      "reports_view", "reports_export"
    ]
  },
  {
    roleId: "ROL-003",
    name: "Manager",
    description: "Departmental oversight and team approval authority.",
    createdOn: "System Default",
    permissions: [
      "user_view",
      "dept_view",
      "expense_view", "expense_create", "expense_edit", "expense_approve",
      "vendor_view",
      "reports_view"
    ]
  },
  {
    roleId: "ROL-004",
    name: "Employee",
    description: "Standard access for day-to-day expense submission.",
    createdOn: "System Default",
    permissions: [
      "expense_view", "expense_create", "expense_edit"
    ]
  }
];

/* ── Permissions Categories ── */
const PERMISSION_CATEGORIES = [
  {
    category: "User Management",
    permissions: [
      { key: "user_view", label: "View Users" },
      { key: "user_create", label: "Create Users" },
      { key: "user_edit", label: "Edit Users" },
      { key: "user_delete", label: "Delete Users" }
    ]
  },
  {
    category: "Role Management",
    permissions: [
      { key: "role_view", label: "View Roles" },
      { key: "role_create", label: "Create Roles" },
      { key: "role_edit", label: "Edit Roles" },
      { key: "role_delete", label: "Delete Roles" }
    ]
  },
  {
    category: "Department Management",
    permissions: [
      { key: "dept_view", label: "View Departments" },
      { key: "dept_create", label: "Create Departments" },
      { key: "dept_edit", label: "Edit Departments" },
      { key: "dept_delete", label: "Delete Departments" }
    ]
  },
  {
    category: "Expense Management",
    permissions: [
      { key: "expense_view", label: "View Expenses" },
      { key: "expense_create", label: "Create Expenses" },
      { key: "expense_edit", label: "Edit Expenses" },
      { key: "expense_delete", label: "Delete Expenses" },
      { key: "expense_approve", label: "Approve Expenses" }
    ]
  },
  {
    category: "Vendor Management",
    permissions: [
      { key: "vendor_view", label: "View Vendors" },
      { key: "vendor_create", label: "Create Vendors" },
      { key: "vendor_edit", label: "Edit Vendors" },
      { key: "vendor_delete", label: "Delete Vendors" }
    ]
  },
  {
    category: "Claims Verification",
    permissions: [
      { key: "claims_view", label: "View Claims" },
      { key: "claims_verify", label: "Verify Claims" },
      { key: "claims_reject", label: "Reject Claims" }
    ]
  },
  {
    category: "Reports & Analytics",
    permissions: [
      { key: "reports_view", label: "View Reports" },
      { key: "reports_export", label: "Export Reports" }
    ]
  },
  {
    category: "Settings",
    permissions: [
      { key: "settings_view", label: "View Settings" },
      { key: "settings_manage", label: "Manage Settings" }
    ]
  }
];

const ToggleSwitch = ({ checked, onChange, disabled }) => {
  return (
    <div 
      onClick={disabled ? null : onChange}
      style={{
        width: "38px",
        height: "22px",
        borderRadius: "20px",
        background: checked ? (disabled ? "#93c5fd" : "#3b82f6") : "#cbd5e1",
        position: "relative",
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "background 0.2s ease-in-out",
        flexShrink: 0
      }}
    >
      <div 
        style={{
          width: "16px",
          height: "16px",
          borderRadius: "50%",
          background: "#fff",
          position: "absolute",
          top: "3px",
          left: checked ? "19px" : "3px",
          transition: "left 0.2s ease-in-out",
          boxShadow: "0 1px 3px rgba(0,0,0,0.15)"
        }}
      />
    </div>
  );
};

const RolesPage = () => {
  const { users, currentUser, updateUser, roles, setRoles } = useApp();

  useEffect(() => {
    const fetchRoles = async () => {
      const orgId = currentUser?.organization_id || currentUser?.organizationId || currentUser?.organization || currentUser?.orgId;
      try {
        const res = await getRoles(orgId);
        let fetchedRoles = res.data?.data || res.data;
        const storedRoles = loadStoredRoles() || [];
        if (!fetchedRoles || fetchedRoles.length === 0) {
          if (storedRoles.length > 0) {
            setRoles(storedRoles);
          } else {
            setRoles(DEFAULT_ROLES);
            persistRoles(DEFAULT_ROLES);
          }
        } else {
          const mappedRoles = fetchedRoles.map(r => {
            const name = r.role_name || r.name;
            const defaultRole = DEFAULT_ROLES.find(dr => dr.name === name);
            const storedRole = storedRoles.find(sr => sr.name === name);
            return {
              ...r,
              roleId: r.role_id || r.roleId || r.id,
              name: name,
              description: r.description || (defaultRole ? defaultRole.description : ""),
              createdOn: r.created_at ? r.created_at.split("T")[0] : (defaultRole ? defaultRole.createdOn : "System Default"),
              permissions: r.permissions && r.permissions.length > 0 
                ? r.permissions 
                : (storedRole && storedRole.permissions && storedRole.permissions.length > 0 
                    ? storedRole.permissions 
                    : (defaultRole ? defaultRole.permissions : []))
            };
          });
          const mergedRoles = [...mappedRoles];
          if (Array.isArray(storedRoles)) {
            storedRoles.forEach(sr => {
              const name = sr.role_name || sr.name;
              const exists = mergedRoles.some(mr => mr.name === name);
              if (!exists) {
                mergedRoles.push({
                  ...sr,
                  roleId: sr.roleId || sr.id,
                  name: name
                });
              }
            });
          }
          setRoles(mergedRoles);
          persistRoles(mergedRoles);
        }
      } catch (e) {
        console.error("Failed to fetch roles:", e);
        const storedRoles = loadStoredRoles();
        if (storedRoles && Array.isArray(storedRoles) && storedRoles.length > 0) {
          setRoles(storedRoles);
        } else {
          setRoles(DEFAULT_ROLES);
        }
      }
    };
    if (currentUser) {
      fetchRoles();
    }
  }, [currentUser]);

  const [activeTab, setActiveTab] = useState("roles");
  const [toast, setToast] = useState(null);
  
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 6;

  // Modal display states
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // Fields mapping
  const [roleName, setRoleName] = useState("");
  const [roleDesc, setRoleDesc] = useState("");
  const [editingRole, setEditingRole] = useState(null);
  const [viewingRole, setViewingRole] = useState(null);
  const [deletingRole, setDeletingRole] = useState(null);
  const [transferRoleName, setTransferRoleName] = useState("");
  const [roleErrors, setRoleErrors] = useState({});

  // Tab 2: Permissions Configuration states
  const [selectedRoleName, setSelectedRoleName] = useState("Super Admin");
  const [tempPermissions, setTempPermissions] = useState([]);

  // Sync tempPermissions on tab/role select changes
  useEffect(() => {
    const active = roles.find(r => r.name === selectedRoleName);
    if (active) {
      setTempPermissions(active.permissions || []);
    }
  }, [selectedRoleName, roles]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const persistRoles = (nextRoles) => {
    try {
      const orgId = currentUser?.organization_id || currentUser?.organizationId || currentUser?.organization || currentUser?.orgId;
      localStorage.setItem(`roles_${orgId}`, JSON.stringify(nextRoles));
    } catch (error) {
      console.warn("Unable to persist roles:", error);
    }
  };

  const loadStoredRoles = () => {
    try {
      const orgId = currentUser?.organization_id || currentUser?.organizationId || currentUser?.organization || currentUser?.orgId;
      const stored = localStorage.getItem(`roles_${orgId}`);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.warn("Failed to load stored roles:", error);
      return null;
    }
  };

  const getNextRoleId = (existingRoles) => {
    const maxId = existingRoles.reduce((max, role) => {
      const match = String(role.roleId || "").match(/ROL-(\d+)/);
      const num = match ? Number(match[1]) : 0;
      return num > max ? num : max;
    }, 4);
    return `ROL-${String(maxId + 1).padStart(3, "0")}`;
  };

  // ── ADD ROLE Handler ──
  const handleAddRoleSubmit = async () => {
    setRoleErrors({});
    if (!roleName.trim()) {
      setRoleErrors({ name: "Role Name is required." });
      return;
    }
    const duplicate = roles.some(
      r => r.name.toLowerCase() === roleName.trim().toLowerCase()
    );
    if (duplicate) {
      setRoleErrors({ name: "This role already exists." });
      return;
    }

    try {
      const payload = {
        role_name: roleName.trim(),
        description: roleDesc.trim(),
        organization: currentUser?.organization_id
      };
      const orgId = currentUser?.organization_id;
      const response = await createRole(orgId, payload);
      const data = response.data?.data || response.data;
      
      const newRole = {
        ...data,
        roleId: data?.role_id || data?.id || getNextRoleId(roles),
        name: data?.role_name || data?.name || roleName.trim(),
        description: data?.description || roleDesc.trim() || "",
        createdOn: data?.created_at || new Date().toISOString().split("T")[0],
        permissions: data?.permissions || []
      };

      const nextRoles = [...roles, newRole];
      setRoles(nextRoles);
      persistRoles(nextRoles);
      showToast("Role created successfully.");
      setIsAddOpen(false);
      setRoleName("");
      setRoleDesc("");
    } catch (e) {
      if (e.response && e.response.status === 400) {
        const errMsg = e.response.data?.message || e.response.data?.role_name?.[0] || e.response.data?.name?.[0] || "Failed to create role.";
        setRoleErrors({ name: errMsg });
        return;
      }
      const fallbackRole = {
        roleId: getNextRoleId(roles),
        name: roleName.trim(),
        description: roleDesc.trim(),
        createdOn: new Date().toISOString().split("T")[0],
        permissions: []
      };
      const nextRoles = [...roles, fallbackRole];
      setRoles(nextRoles);
      persistRoles(nextRoles);
      showToast("Role created locally.");
      setIsAddOpen(false);
      setRoleName("");
      setRoleDesc("");
    }
  };

  // ── VIEW ROLE Handler ──
  const handleViewRoleClick = (role) => {
    setViewingRole(role);
    setIsViewOpen(true);
  };

  // ── EDIT ROLE Handler ──
  const handleEditRoleClick = (role) => {
    setEditingRole(role);
    setRoleName(role.name);
    setRoleDesc(role.description || "");
    setRoleErrors({});
    setIsEditOpen(true);
  };

  const handleEditRoleSubmit = async () => {
    setRoleErrors({});
    if (!roleName.trim()) {
      setRoleErrors({ name: "Role Name is required." });
      return;
    }
    const duplicate = roles.some(
      r => r.name.toLowerCase() === roleName.trim().toLowerCase() && r.name !== editingRole.name
    );
    if (duplicate) {
      setRoleErrors({ name: "This role already exists." });
      return;
    }

    try {
      const payload = {
        role_name: roleName.trim(),
        description: roleDesc.trim(),
      };
      
      let data = {};
      // If it's a backend role with an ID, update it
      if (editingRole.role_id || editingRole.id || (editingRole.roleId && !editingRole.roleId.startsWith('ROL-0'))) {
        const orgId = currentUser?.organization_id || currentUser?.organizationId || currentUser?.organization || currentUser?.orgId;
        const response = await updateRole(orgId, editingRole.role_id || editingRole.id || editingRole.roleId, payload);
        data = response.data?.data || response.data;
      }

      const updated = roles.map(r => {
        if (r.name === editingRole.name) {
          return { ...r, name: roleName.trim(), description: roleDesc.trim() };
        }
        return r;
      });

      // Update select dropdown if renamed
      if (selectedRoleName === editingRole.name) {
        setSelectedRoleName(roleName.trim());
      }

      setRoles(updated);
      persistRoles(updated);
      showToast("Role updated successfully.");
      setIsEditOpen(false);
      setEditingRole(null);
      setRoleName("");
      setRoleDesc("");
      
    } catch (e) {
      if (e.response && e.response.status === 400) {
        const errMsg = e.response.data?.message || e.response.data?.role_name?.[0] || e.response.data?.name?.[0] || "Failed to update role.";
        setRoleErrors({ name: errMsg });
        return;
      }
      showToast("Failed to update role", "error");
    }
  };

  // ── DELETE ROLE Handler ──
  const handleDeleteRoleClick = (role) => {
    if (["Super Admin", "Admin", "Manager", "Employee"].includes(role.name)) return;
    setDeletingRole(role);
    setTransferRoleName("");
    setIsDeleteOpen(true);
  };

  const handleDeleteRoleSubmit = async () => {
    if (!deletingRole) return;
    const assignedUsersCount = users.filter(u => u.role === deletingRole.name).length;

    // Check if user transfer is required
    if (assignedUsersCount > 0) {
      if (!transferRoleName) {
        showToast("Please select a role to transfer users to.", "error");
        return;
      }

      // Reassign users via API context update logic
      const usersToUpdate = users.filter(u => u.role === deletingRole.name);
      for (const u of usersToUpdate) {
        await updateUser(u.id || u.user_id, { role: transferRoleName });
      }
    }

    try {
      if (deletingRole.role_id || deletingRole.id || (deletingRole.roleId && !deletingRole.roleId.startsWith('ROL-0'))) {
        const orgId = currentUser?.organization_id || currentUser?.organizationId || currentUser?.organization || currentUser?.orgId;
        try {
          await deleteRole(orgId, deletingRole.role_id || deletingRole.id || deletingRole.roleId);
        } catch (apiError) {
          // If the role doesn't exist on the server (404), allow deleting it locally.
          if (apiError.response && apiError.response.status === 404) {
            console.warn("Role not found on server, deleting locally.");
          } else {
            throw apiError;
          }
        }
      }
      // Delete the role from state
      const updatedRoles = roles.filter(r => r.name !== deletingRole.name);
      setRoles(updatedRoles);
      persistRoles(updatedRoles);
      
      showToast("Role deleted successfully.");
      setIsDeleteOpen(false);
      setDeletingRole(null);
      setTransferRoleName("");

    } catch (e) {
      showToast("Failed to delete role", "error");
    }
  };

  const handleTogglePermission = (key) => {
    setTempPermissions(prev => 
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  const handleSavePermissions = async () => {
    try {
      const updated = roles.map(r => {
        if (r.name === selectedRoleName) {
          return { ...r, permissions: tempPermissions };
        }
        return r;
      });
      setRoles(updated);
      persistRoles(updated);
      showToast(`Permissions saved successfully for ${selectedRoleName}.`);
    } catch(e) {
      showToast("Failed to save permissions", "error");
    }
  };

  return (
    <div className="roles-container">
      <style>{`
        .roles-container {
          padding: 1.5rem 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
          height: 100%;
          overflow-y: auto;
          box-sizing: border-box;
          background: #f8fafc;
          font-family: 'Inter', sans-serif;
        }
        .roles-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .tabs-bar {
          display: flex;
          border-bottom: 2px solid #e2e8f0;
          gap: 2rem;
          margin-bottom: 0.5rem;
        }
        .tab-btn {
          background: transparent;
          border: none;
          border-bottom: 2px solid transparent;
          padding: 0.75rem 0.25rem;
          font-size: 0.95rem;
          font-weight: 600;
          color: #64748b;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-bottom: -2px;
        }
        .tab-btn.active {
          color: var(--primary);
          border-bottom-color: var(--primary);
        }

        .permissions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.5rem;
        }
        .permission-card {
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.03);
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }
        .permission-card-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
          border-bottom: 1.5px solid #f1f5f9;
          padding-bottom: 0.5rem;
          margin-bottom: 0.25rem;
        }
        .permission-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.5rem 0;
          border-bottom: 1px solid #f8fafc;
        }
        .permission-row:last-child {
          border-bottom: none;
        }
        .permission-label {
          font-size: 0.85rem;
          font-weight: 500;
          color: #475569;
        }
        .th-style {
          padding: 0.75rem 1rem;
          text-align: left;
          font-weight: 600;
          color: var(--text-secondary);
          border-bottom: 1px solid var(--border);
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          background: #f8fafc;
        }
        .td-style {
          padding: 0.85rem 1rem;
          border-bottom: 1px solid var(--border);
          color: var(--text-primary);
          font-size: 0.88rem;
        }
      `}</style>

      {toast && (
        <div style={{ position: "fixed", top: "80px", right: "2rem", zIndex: 9999, background: toast.type === "error" ? "#fee2e2" : "#d1fae5", border: `1px solid ${toast.type === "error" ? "#fca5a5" : "#6ee7b7"}`, color: toast.type === "error" ? "#dc2626" : "#059669", padding: "0.8rem 1.2rem", borderRadius: "8px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)", fontWeight: 600, animation: "slideDown 0.3s ease", fontSize: "0.85rem" }}>
          {toast.message}
        </div>
      )}

      {/* Header Tabs */}
      <div className="roles-header">
        <div className="tabs-bar">
          <button className={`tab-btn${activeTab === "roles" ? " active" : ""}`} onClick={() => { setActiveTab("roles"); setCurrentPage(1); }}>
            Roles
          </button>
          <button className={`tab-btn${activeTab === "permissions" ? " active" : ""}`} onClick={() => setActiveTab("permissions")}>
            Permissions
          </button>
        </div>
        {activeTab === "roles" && (
          <button className="header-btn" onClick={() => { setRoleName(""); setRoleDesc(""); setRoleErrors({}); setIsAddOpen(true); }} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            Add Role
          </button>
        )}
      </div>

      {/* ── TAB 1: ROLES ── */}
      {activeTab === "roles" && (
        <div className="glass-card Table-card-wrapper" style={{ overflow: "hidden", marginBottom: "0", height: "auto", flexShrink: 0, paddingBottom: "0" }}>
          <div style={{ width: "100%", overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                  <th style={{ padding: "1rem", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>ROLE NAME</th>
                  <th style={{ padding: "1rem", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>DESCRIPTION</th>
                  <th style={{ padding: "1rem", fontSize: "0.8rem", fontWeight: 700, color: "#64748b", textAlign: "center" }}>USERS ASSIGNED</th>
                  <th style={{ padding: "1rem", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>CREATED DATE</th>
                  <th style={{ padding: "1rem", textAlign: "right", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {(() => {
                  const sortOrder = ["Super Admin", "Admin", "Manager", "Employee"];
                  const sortedRoles = [...roles].sort((a, b) => {
                    const indexA = sortOrder.indexOf(a.name);
                    const indexB = sortOrder.indexOf(b.name);
                    if (indexA !== -1 && indexB !== -1) return indexA - indexB;
                    if (indexA !== -1) return -1;
                    if (indexB !== -1) return 1;
                    return a.name.localeCompare(b.name);
                  });
                  
                  const totalPages = Math.ceil(sortedRoles.length / rowsPerPage);
                  const paginatedRoles = sortedRoles.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);
                  
                  const formatDate = (dateStr) => {
                    if (dateStr === "System Default" || !dateStr) return "System Default";
                    const d = new Date(dateStr);
                    if (isNaN(d.getTime())) return dateStr;
                    const day = String(d.getDate()).padStart(2, '0');
                    const month = String(d.getMonth() + 1).padStart(2, '0');
                    const year = d.getFullYear();
                    return `${day}-${month}-${year}`;
                  };

                  return paginatedRoles.length === 0 ? (
                    <tr><td colSpan="5" style={{ padding: "4rem 2rem", textAlign: "center", color: "var(--text-muted)" }}>No roles found.</td></tr>
                  ) : paginatedRoles.map((r, i) => {
                    const assignedCount = users.filter(u => u.role === r.name).length;
                    const isDefaultRole = ["Super Admin", "Admin", "Manager", "Employee"].includes(r.name);
                    return (
                    <tr key={r.name} style={{ borderBottom: "1px solid #f1f5f9" }} className="table-row-hover">
                      <td style={{ padding: "1rem", fontSize: "0.9rem", fontWeight: 700, color: "var(--text-primary)" }}>{r.name}</td>
                      <td style={{ padding: "1rem", fontSize: "0.85rem", color: "var(--text-secondary)" }}>{r.description || "—"}</td>
                      <td style={{ padding: "1rem", fontWeight: 600, color: "#1d7fb5", textAlign: "center" }}>{assignedCount}</td>
                      <td style={{ padding: "1rem", color: "var(--text-muted)", fontSize: "0.85rem" }}>{formatDate(r.createdOn)}</td>
                      <td style={{ padding: "1rem", textAlign: "right" }}>
                        <div style={{ display: "flex", gap: "0.4rem", justifyContent: "flex-end" }}>
                          <button title="View Role Details" className="action-btn action-btn-eye" onClick={() => handleViewRoleClick(r)}><EyeIcon /></button>
                          <button title="Edit Role" className="action-btn action-btn-pencil" onClick={() => handleEditRoleClick(r)}><PencilIcon /></button>
                          <button title={isDefaultRole ? `${r.name} cannot be deleted` : "Delete Role"} disabled={isDefaultRole} className="action-btn action-btn-trash" onClick={() => handleDeleteRoleClick(r)}><TrashIcon /></button>
                        </div>
                      </td>
                    </tr>
                  );
                });
              })()}
              </tbody>
            </table>
          </div>
          {Math.ceil(roles.length / rowsPerPage) > 0 && (
            <Pagination 
              currentPage={currentPage}
              totalPages={Math.ceil(roles.length / rowsPerPage)}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      )}

      {/* ── TAB 2: PERMISSIONS ── */}
      {activeTab === "permissions" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
          {/* Top Selection Row */}
          <div className="glass-card" style={{ display: "flex", alignItems: "center", gap: "1.2rem", padding: "1.2rem", background: "#fff", border: "1px solid var(--border)", borderRadius: "12px" }}>
            <span style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--text-primary)" }}>Select Role:</span>
            <select 
              value={selectedRoleName} 
              onChange={(e) => setSelectedRoleName(e.target.value)}
              style={{ padding: "0.55rem 1rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)", border: "1.5px solid #e2e8f0", borderRadius: "8px", outline: "none", cursor: "pointer", background: "#fff" }}
            >
              {[...roles].sort((a, b) => {
                const sortOrder = ["Super Admin", "Admin", "Manager", "Employee"];
                const indexA = sortOrder.indexOf(a.name);
                const indexB = sortOrder.indexOf(b.name);
                if (indexA !== -1 && indexB !== -1) return indexA - indexB;
                if (indexA !== -1) return -1;
                if (indexB !== -1) return 1;
                return a.name.localeCompare(b.name);
              }).map(r => (
                <option key={r.name} value={r.name}>{r.name}</option>
              ))}
            </select>
          </div>

          {selectedRoleName === "Super Admin" && (
            <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", color: "#1e3a8a", padding: "1rem 1.5rem", borderRadius: "12px", fontSize: "0.85rem", fontWeight: 600 }}>
              🛡️ Super Admin permissions are locked and cannot be disabled to ensure full access to the platform.
            </div>
          )}

          {/* Permissions Categories Grid */}
          <div className="permissions-grid">
            {PERMISSION_CATEGORIES.map((cat) => (
              <div key={cat.category} className="permission-card" style={{ opacity: selectedRoleName === "Super Admin" ? 0.75 : 1 }}>
                <div className="permission-card-title">{cat.category}</div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  {cat.permissions.map((p) => {
                    const isEnabled = selectedRoleName === "Super Admin" ? true : tempPermissions.includes(p.key);
                    return (
                      <div key={p.key} className="permission-row">
                        <span className="permission-label">{p.label}</span>
                        <ToggleSwitch checked={isEnabled} onChange={() => handleTogglePermission(p.key)} disabled={selectedRoleName === "Super Admin"} />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Save Action Button */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "0.5rem" }}>
            <button className="header-btn" onClick={handleSavePermissions} disabled={selectedRoleName === "Super Admin"} style={{ padding: "0.7rem 2rem", fontSize: "0.9rem", opacity: selectedRoleName === "Super Admin" ? 0.6 : 1, cursor: selectedRoleName === "Super Admin" ? "not-allowed" : "pointer" }}>
              Save Permissions
            </button>
          </div>
        </div>
      )}

      {/* ── View Role Modal ── */}
      <Modal isOpen={isViewOpen} onClose={() => setIsViewOpen(null)} title="View Role Details">
        {viewingRole && (
          <div style={{ padding: "0.5rem 0", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", borderBottom: "1px solid #f1f5f9", paddingBottom: "0.5rem" }}>
              <div>
                <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600, marginBottom: "0.25rem" }}>
                  Role ID
                </div>
                <div style={{ fontSize: "1rem", color: "var(--primary)", fontWeight: 700 }}>
                  {viewingRole.roleId || "—"}
                </div>
              </div>
              <div>
                <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600, marginBottom: "0.25rem" }}>
                  Role Name
                </div>
                <div style={{ fontSize: "1rem", color: "var(--text-primary)", fontWeight: 700 }}>
                  {viewingRole.name}
                </div>
              </div>
            </div>
            <div style={{ borderBottom: "1px solid #f1f5f9", paddingBottom: "0.5rem" }}>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600, marginBottom: "0.25rem" }}>
                Description
              </div>
              <div style={{ fontSize: "0.9rem", color: "var(--text-primary)", fontWeight: 500 }}>
                {viewingRole.description || "No description provided."}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", borderBottom: "1px solid #f1f5f9", paddingBottom: "0.5rem" }}>
              <div>
                <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600, marginBottom: "0.25rem" }}>
                  Total Assigned Users
                </div>
                <div style={{ fontSize: "0.9rem", color: "#1d7fb5", fontWeight: 700 }}>
                  {users.filter(u => u.role === viewingRole.name).length} users
                </div>
              </div>
              <div>
                <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600, marginBottom: "0.25rem" }}>
                  Created Date
                </div>
                <div style={{ fontSize: "0.9rem", color: "var(--text-primary)", fontWeight: 600 }}>
                  {viewingRole.createdOn || "System Default"}
                </div>
              </div>
            </div>
            <div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600, marginBottom: "0.5rem" }}>
                Assigned Permissions
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", maxHeight: "150px", overflowY: "auto", padding: "0.5rem", border: "1px solid #f1f5f9", borderRadius: "8px", background: "#f8fafc" }}>
                {viewingRole.permissions && viewingRole.permissions.length > 0 ? (
                  viewingRole.permissions.map(pKey => {
                    const match = PERMISSION_CATEGORIES.flatMap(c => c.permissions).find(p => p.key === pKey);
                    return (
                      <span key={pKey} style={{ background: "var(--primary-light)", color: "var(--primary)", fontSize: "0.72rem", padding: "0.25rem 0.5rem", borderRadius: "4px", fontWeight: 600 }}>
                        {match ? match.label : pKey}
                      </span>
                    );
                  })
                ) : (
                  <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontStyle: "italic" }}>No permissions assigned.</span>
                )}
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1rem" }}>
              <button className="header-btn" onClick={() => setIsViewOpen(false)} style={{ background: "#cbd5e1", color: "#334155", boxShadow: "none" }}
                onMouseEnter={e => e.currentTarget.style.background = "#94a3b8"}
                onMouseLeave={e => e.currentTarget.style.background = "#cbd5e1"}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* ── Add Role Modal ── */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Add Role">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
          <FormField label="Role Name" value={roleName} onChange={e => setRoleName(e.target.value)} placeholder="e.g. Finance Manager" error={roleErrors.name} required />
          <div style={{ marginBottom: "0.8rem" }}>
            <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.3rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Description</label>
            <textarea value={roleDesc} onChange={e => setRoleDesc(e.target.value)} placeholder="e.g. Manages finance-related approvals" 
              style={{ width: "100%", padding: "0.6rem 0.8rem", borderRadius: "6px", border: "1.5px solid #cbd5e1", outline: "none", background: "#f8fafc", minHeight: "80px", resize: "vertical", fontFamily: "inherit", fontSize: "0.85rem" }} 
              onFocus={e => { e.target.style.borderColor = "var(--primary)"; e.target.style.boxShadow= "0 0 0 3px var(--border)"; }}
              onBlur={e =>  { e.target.style.borderColor = "#cbd5e1"; e.target.style.boxShadow="none"; }}
            />
          </div>
        </div>
        <div style={{ marginTop: "1.5rem" }}>
          <ModalActions onCancel={() => setIsAddOpen(false)} onSubmit={handleAddRoleSubmit} submitLabel="Create Role" />
        </div>
      </Modal>

      {/* ── Edit Role Modal ── */}
      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title="Edit Role">
        {editingRole && (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            {/* If default roles (excluding Super Admin which is completely blocked), block name changes */}
            {["Admin", "Manager", "Employee"].includes(editingRole.name) ? (
              <div style={{ marginBottom: "0.8rem" }}>
                <label style={{ display: "block", marginBottom: "0.3rem", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Role Name <span style={{color:"#ef4444"}}>*</span></label>
                <input type="text" value={roleName} disabled style={{ width: "100%", padding: "0.6rem 0.8rem", border: "1.5px solid #e2e8f0", borderRadius: "6px", background: "#f1f5f9", color: "#64748b", cursor: "not-allowed", fontSize: "0.85rem" }} />
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>Default role names cannot be modified.</div>
              </div>
            ) : (
              <FormField label="Role Name" value={roleName} onChange={e => setRoleName(e.target.value)} placeholder="e.g. Finance Manager" error={roleErrors.name} required />
            )}
            <div style={{ marginBottom: "0.8rem" }}>
              <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.3rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Description</label>
              <textarea value={roleDesc} onChange={e => setRoleDesc(e.target.value)} placeholder="e.g. Manages finance-related approvals" 
                style={{ width: "100%", padding: "0.6rem 0.8rem", borderRadius: "6px", border: "1.5px solid #cbd5e1", outline: "none", background: "#f8fafc", minHeight: "80px", resize: "vertical", fontFamily: "inherit", fontSize: "0.85rem" }} 
                onFocus={e => { e.target.style.borderColor = "var(--primary)"; e.target.style.boxShadow= "0 0 0 3px var(--border)"; }}
                onBlur={e =>  { e.target.style.borderColor = "#cbd5e1"; e.target.style.boxShadow="none"; }}
              />
            </div>
          </div>
        )}
        <div style={{ marginTop: "1.5rem" }}>
          <ModalActions onCancel={() => setIsEditOpen(false)} onSubmit={handleEditRoleSubmit} submitLabel="Save Changes" />
        </div>
      </Modal>

      {/* ── Delete Confirmation & User Transfer Modal ── */}
      <Modal isOpen={isDeleteOpen} onClose={() => { setIsDeleteOpen(false); setDeletingRole(null); }} title="Delete Role?">
        {deletingRole && (() => {
          const assignedCount = users.filter(u => u.role === deletingRole.name).length;
          return (
            <div style={{ padding: "0.5rem 0", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ color: "#ef4444", fontWeight: 600, fontSize: "0.95rem" }}>
                Are you sure you want to delete the "{deletingRole.name}" role?
              </div>
              <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", background: "#fff5f5", border: "1px solid #fed7d7", padding: "0.8rem 1rem", borderRadius: "8px" }}>
                ⚠️ This role is currently assigned to <strong>{assignedCount}</strong> users.
              </div>
              
              {assignedCount > 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--text-primary)" }}>
                    Transfer Users To: <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <select 
                    value={transferRoleName} 
                    onChange={e => setTransferRoleName(e.target.value)}
                    style={{ width: "100%", padding: "0.6rem 0.8rem", fontSize: "0.85rem", color: "var(--text-primary)", border: "1.5px solid #cbd5e1", borderRadius: "8px", outline: "none", cursor: "pointer", background: "#fff" }}
                  >
                    <option value="">Select Reassignment Role...</option>
                    {roles.filter(r => r.name !== deletingRole.name).map(r => (
                      <option key={r.name} value={r.name}>{r.name}</option>
                    ))}
                  </select>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                    All users currently assigned to "{deletingRole.name}" must be transferred before deletion.
                  </div>
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.6rem", marginTop: "1rem" }}>
                <button className="header-btn" onClick={() => { setIsDeleteOpen(false); setDeletingRole(null); }} style={{ background: "#cbd5e1", color: "#334155", boxShadow: "none" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#94a3b8"}
                  onMouseLeave={e => e.currentTarget.style.background = "#cbd5e1"}
                >
                  Cancel
                </button>
                <button 
                  className="header-btn" 
                  onClick={handleDeleteRoleSubmit}
                  disabled={assignedCount > 0 && !transferRoleName}
                  style={{ 
                    background: "#ef4444", 
                    color: "#fff", 
                    boxShadow: "none", 
                    opacity: (assignedCount > 0 && !transferRoleName) ? 0.6 : 1,
                    cursor: (assignedCount > 0 && !transferRoleName) ? "not-allowed" : "pointer" 
                  }}
                  onMouseEnter={e => { if (!(assignedCount > 0 && !transferRoleName)) e.currentTarget.style.background = "#dc2626"; }}
                  onMouseLeave={e => { if (!(assignedCount > 0 && !transferRoleName)) e.currentTarget.style.background = "#ef4444"; }}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })()}
      </Modal>
    </div>
  );
};

export default RolesPage;