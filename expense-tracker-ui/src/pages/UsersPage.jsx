import React, { useState } from "react";
import { useApp } from "../contexts/AppContext.jsx";
import Modal, { FormField, ModalActions } from "../components/Modal.jsx";
import Pagination from "../components/Pagination.jsx";
import { EyeIcon, PencilIcon, TrashIcon } from "../components/ActionIcons.jsx";

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const UsersIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const ToggleIcon = ({ isActive }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="12" x="2" y="6" rx="6" ry="6" />
    <circle cx={isActive ? "16" : "8"} cy="12" r="2" fill={isActive ? "currentColor" : "none"} />
  </svg>
);

const STATUSES = ["Active", "Inactive"];

const BLANK_FORM = { name: "", email: "", phone: "", address: "", role: "", department: "", departmentAccess: [], password: "", confirmPassword: "", status: "Active" };

const UsersPage = () => {
  const { users, addUser, updateUser, deleteUser, fetchUsers, departments, roles, currentUser } = useApp();

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(BLANK_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [editingUser, setEditingUser] = useState(null);
  const [viewingUser, setViewingUser] = useState(null);

  const [expandedDeptOverlay, setExpandedDeptOverlay] = useState(null);
  const [toast, setToast] = useState(null);
  const [confirmModal, setConfirmModal] = useState({ open: false, user: null, action: "" });

  const [search, setSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [deptFilter, setDeptFilter] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("Active");

  React.useEffect(() => {
    if (["Super Admin", "Admin"].includes(currentUser?.role)) {
      setDeptFilter("All Departments");
    } else {
      setDeptFilter(currentUser?.department || "Department Access");
    }
  }, [currentUser?.role, currentUser?.department]);

  const [showPassword, setShowPassword] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 6;

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const allowedRolesMapping = {
    "Super Admin": ["Super Admin", "Admin", "Manager", "Employee"],
    "Admin": ["Admin", "Manager", "Employee"],
    "Manager": ["Employee"],
    "Employee": []
  };

  const visibleRolesMapping = {
    "Super Admin": ["Super Admin", "Admin", "Manager", "Employee"],
    "Admin": ["Admin", "Manager", "Employee"],
    "Manager": ["Manager", "Employee"],
    "Employee": []
  };

  // If roles array from API is populated, use it for UI options, otherwise fallback to hardcoded mappings
  const dynamicRoles = roles && roles.length > 0 ? roles.map(r => r.name) : null;
  const dbAllowedRoles = dynamicRoles 
    ? dynamicRoles.filter(r => {
        if (currentUser?.role === "Super Admin") {
          return true;
        }
        if (currentUser?.role === "Admin") {
          return r !== "Super Admin";
        }
        if (currentUser?.role === "Manager") {
          return r === "Employee";
        }
        return false;
      })
    : (allowedRolesMapping[currentUser?.role] || []);

  const dbVisibleRoles = dynamicRoles 
    ? dynamicRoles.filter(r => {
        if (currentUser?.role === "Super Admin") {
          return true;
        }
        if (currentUser?.role === "Admin") {
          return r !== "Super Admin";
        }
        if (currentUser?.role === "Manager") {
          return r === "Manager" || r === "Employee";
        }
        return false;
      })
    : (visibleRolesMapping[currentUser?.role] || []);

  const roleHierarchy = ["Super Admin", "Admin", "Manager", "Employee"];
  const allowedRoles = [...dbAllowedRoles].sort((a, b) => roleHierarchy.indexOf(a) - roleHierarchy.indexOf(b));
  const visibleRoles = [...dbVisibleRoles].sort((a, b) => roleHierarchy.indexOf(a) - roleHierarchy.indexOf(b));

  const canManage = (targetUser) => {
    if (targetUser.id === currentUser?.id) return true;
    if (currentUser?.role === "Super Admin") {
      return targetUser.role !== "Super Admin";
    }
    if (currentUser?.role === "Admin") {
      return targetUser.role !== "Super Admin";
    }
    if (currentUser?.role === "Manager") {
      return targetUser.role === "Employee";
    }
    return false;
  };

  const set = (k) => (e) => {
    setForm(f => ({ ...f, [k]: e.target.value }));
    if (formErrors[k]) setFormErrors(prev => ({ ...prev, [k]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name || form.name.length < 3 || form.name.length > 100) errs.name = "Full Name must be between 3 and 100 characters.";

    if (!form.email) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Please enter a valid email address.";
    else {
      const duplicateEmail = users.find(u => u.email.toLowerCase() === form.email.toLowerCase());
      if (duplicateEmail && (!editingUser || duplicateEmail.id !== editingUser.id)) {
        errs.email = "Email is already registered.";
      }
    }

    if (!form.phone) errs.phone = "Phone number is required.";
    else if (!/^\d{10}$/.test(form.phone)) errs.phone = "Phone number must be exactly 10 digits.";

    if (!form.address || form.address.length < 10) errs.address = "Address must be at least 10 characters.";
    if (!form.role) errs.role = "Role is required.";
    if (!["Admin", "Super Admin", "Manager"].includes(form.role) && !form.department) {
      errs.department = "Department is required.";
    }

    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!editingUser) {
      if (!form.password) errs.password = "Password is required.";
      else if (!passRegex.test(form.password)) errs.password = "Password must be at least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char.";
      if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match.";
    } else {
      if (form.password) {
        if (!passRegex.test(form.password)) errs.password = "Password must be at least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char.";
        if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match.";
      }
    }

    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    const payload = {
      name: form.name, email: form.email, phone: form.phone, address: form.address, role: form.role,
      department: ["Admin", "Super Admin"].includes(form.role) ? "Global Access" : (form.role === "Manager" ? "Department Access" : form.department),
      departmentAccess: [],
      status: form.status,
    };
    if (form.password) {
      payload.password = form.password;
      payload.confirmPassword = form.confirmPassword;
    }

    try {
      if (editingUser) {
        await updateUser(editingUser.id, payload);
        showToast("User updated successfully.");
      } else {
        await addUser(payload);
        showToast("User created successfully.");
      }
      setForm(BLANK_FORM);
      setEditingUser(null);
      setFormErrors({});
      setOpen(false);
      if (fetchUsers) {
        await fetchUsers(statusFilter === "Inactive" ? "inactive" : "active");
      }
    } catch (err) {
      console.error("Error submitting user form:", err);
      // Try to read specific errors from response
      const apiErrors = err.response?.data?.errors;
      const errorMsg = apiErrors 
        ? Object.entries(apiErrors).map(([field, msgs]) => `${field}: ${Array.isArray(msgs) ? msgs.join(', ') : msgs}`).join('; ')
        : (err.response?.data?.message || err.message || "Operation failed.");
      showToast(errorMsg, "error");
    }
  };

  const handleToggleStatus = (u) => {
    const newStatus = u.status === "Active" ? "Inactive" : "Active";
    setConfirmModal({ open: true, user: u, action: newStatus === "Inactive" ? "Deactivate" : "Activate" });
  };

  const confirmToggleStatus = async () => {
    const u = confirmModal.user;
    const newStatus = confirmModal.action === "Activate" ? "Active" : "Inactive";
    try {
      if (newStatus === "Inactive") {
        await deleteUser(u.id);
        showToast("User deactivated successfully.");
      } else {
        await updateUser(u.id, { ...u, status: "Active" });
        showToast("User activated successfully.");
      }
      setConfirmModal({ open: false, user: null, action: "" });
      if (fetchUsers) {
        await fetchUsers(statusFilter === "Inactive" ? "inactive" : "active");
      }
    } catch (err) {
      console.error("Error toggling user status:", err);
      const errorMsg = err.response?.data?.message || err.message || "Failed to update user status.";
      showToast(errorMsg, "error");
    }
  };

  const openForm = (deptName = "") => {
    const defaultRole = allowedRoles.length === 1 ? allowedRoles[0] : "";
    let defaultDept = deptName;
    if (currentUser?.role === "Manager") {
      defaultDept = currentUser.department;
    }
    setForm({ ...BLANK_FORM, department: defaultDept, role: defaultRole });
    setEditingUser(null);
    setFormErrors({});
    setOpen(true);
  };

  const editUser = (u) => {
    setEditingUser(u);
    setForm({
      name: u.name, email: u.email, phone: u.phone || "", address: u.address || "", role: u.role,
      department: u.department || "", 
      departmentAccess: Array.isArray(u.department_access) ? u.department_access.map(id => departments.find(d => (d.deptId || d.id) === id)?.name).filter(Boolean) : (u.departmentAccess || []),
      status: u.status || "Active", password: "", confirmPassword: ""
    });
    setFormErrors({});
    setOpen(true);
  };

  const viewableUsers = users.filter(u => {
    if (statusFilter === "Active" && u.status === "Inactive") return false;
    if (statusFilter === "Inactive" && u.status !== "Inactive") return false;
    if (u.id === currentUser?.id) return true;
    if (!visibleRoles.includes(u.role)) return false;
    if (currentUser?.role === "Manager" && u.department !== currentUser?.department) return false;
    return true;
  });

  const filteredUsers = viewableUsers.filter(u => {
    if (search && !u.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (roleFilter !== "All Roles" && u.role !== roleFilter) return false;
    
    if (deptFilter === "Global Access" && !["Super Admin", "Admin"].includes(u.role)) return false;
    else if (deptFilter === "Department Access" && u.role !== "Manager") return false;
    else if (deptFilter !== "All Departments" && deptFilter !== "Global Access" && deptFilter !== "Department Access" && u.department !== deptFilter) return false;
    
    return true;
  });

  const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);
  const paginatedUsers = filteredUsers.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  const overlayUsers = expandedDeptOverlay ? viewableUsers.filter(u => u.department === expandedDeptOverlay || (expandedDeptOverlay === "Global Access" && ["Super Admin", "Admin"].includes(u.role)) || (expandedDeptOverlay === "Department Access" && u.role === "Manager")) : [];

  return (
    <div style={{ position: "relative", display: "flex", flexDirection: "column", height: "calc(100vh - 60px)", boxSizing: "border-box", overflow: "hidden", background: "var(--bg-secondary)" }}>
      {toast && (
        <div style={{ position: "fixed", top: "80px", right: "2rem", zIndex: 9999, background: toast.type === "error" ? "#fee2e2" : "#d1fae5", border: `1px solid ${toast.type === "error" ? "#fca5a5" : "#f0481aff"}`, color: toast.type === "error" ? "#dc2626" : "#059669", padding: "0.8rem 1.2rem", borderRadius: "8px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)", fontWeight: 600, animation: "slideDown 0.3s ease", fontSize: "0.85rem" }}>
          {toast.message}
        </div>
      )}

      {/* Main Page Content */}
      <div style={{ padding: "1rem 1.2rem", transition: "margin-right 0.3s ease", marginRight: expandedDeptOverlay ? "25vw" : "0", flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>

        {/* Top Filters Row */}
        <div className="glass-card controls-wrapper" style={{ padding: "0.75rem 1rem", marginBottom: "1rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
          <div style={{ display: "flex", gap: "0.75rem", flex: 1, minWidth: "280px" }}>
            <div className="search-wrapper">
              <SearchIcon />
              <input type="text" name="search_q_str" autoComplete="new-password" placeholder="Search by user name" value={search} readOnly={!searchFocused} onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} />
            </div>
            <select value={roleFilter} onChange={e => { setRoleFilter(e.target.value); setCurrentPage(1); }} className="filter-select" style={{ padding: "0.5rem", borderRadius: "8px", border: "1px solid #e2e8f0", outline: "none", color: "var(--text-primary)" }}>
              <option value="All Roles">All Roles</option>
              {visibleRoles.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            <select value={deptFilter} onChange={e => { setDeptFilter(e.target.value); setCurrentPage(1); }} className="filter-select" style={{ padding: "0.5rem", borderRadius: "8px", border: "1px solid #e2e8f0", outline: "none", color: "var(--text-primary)" }}>
              {["Super Admin", "Admin"].includes(currentUser?.role) ? (
                <>
                  <option value="All Departments">All Departments</option>
                  <option value="Global Access">Global Access</option>
                  <option value="Department Access">Department Access</option>
                  {departments.map(d => <option key={d.name} value={d.name}>{d.name}</option>)}
                </>
              ) : (
                <option value={currentUser?.department || "Department Access"}>{currentUser?.department || "Department Access"}</option>
              )}
            </select>
            <select value={statusFilter} onChange={e => { 
                const val = e.target.value;
                setStatusFilter(val); 
                setCurrentPage(1); 
                if (fetchUsers) {
                  let apiStatus = "active";
                  if (val === "Inactive") apiStatus = "inactive";
                  fetchUsers(apiStatus);
                }
              }} className="filter-select" style={{ padding: "0.5rem", borderRadius: "8px", border: "1px solid #e2e8f0", outline: "none", color: "var(--text-primary)" }}>
              <option value="Active">Active Users</option>
              <option value="Inactive">Deactivated Users</option>
            </select>
          </div>
          {allowedRoles.length > 0 && (
            <button className="header-btn" onClick={() => openForm()} style={{ display: "flex", alignItems: "center", gap: "0.5rem", whiteSpace: "nowrap" }}>Add User</button>
          )}
        </div>

        {/* Flat Users Table */}
        <div className="glass-card Table-card-wrapper" style={{ overflow: "hidden", marginBottom: "0", height: "auto", flexShrink: 0, paddingBottom: "0" }}>
          <div style={{ width: "100%", overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                  <th style={{ padding: "1rem", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>EMPLOYEE NAME</th>
                  <th style={{ padding: "1rem", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>ROLE</th>
                  <th style={{ padding: "1rem", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>DEPARTMENT</th>
                  <th style={{ padding: "1rem", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>STATUS</th>
                  <th style={{ padding: "1rem", textAlign: "right", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {paginatedUsers.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center", padding: "4rem 2rem", color: "var(--text-muted)" }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
                        <UsersIcon />
                        <h3 style={{ margin: "1rem 0 0.2rem 0", color: "var(--text-primary)", fontSize: "1.05rem" }}>No users found.</h3>
                        <p style={{ margin: 0, fontSize: "0.85rem" }}>Create your first user to get started.</p>
                      </div>
                    </td>
                  </tr>
                ) : paginatedUsers.map((u) => (
                  <tr key={u.id} style={{ borderBottom: "1px solid #f1f5f9" }} className="table-row-hover">
                    <td style={{ padding: "1rem", fontSize: "0.9rem", fontWeight: 700, color: "var(--text-primary)" }}>{u.name}</td>
                    <td style={{ padding: "1rem", fontSize: "0.85rem" }}>{u.role}</td>
                    <td style={{ padding: "1rem 1.2rem" }}>
                      {["Admin", "Super Admin"].includes(u.role) ? (
                        <span style={{ fontSize: "0.85rem", color: "var(--primary)", fontWeight: 500, textDecoration: "underline", cursor: "pointer" }} onClick={() => setExpandedDeptOverlay(expandedDeptOverlay === "Global Access" ? null : "Global Access")}>
                          Global Access
                        </span>
                      ) : u.role === "Manager" ? (
                        <span style={{ fontSize: "0.85rem", color: "var(--primary)", fontWeight: 500, textDecoration: "underline", cursor: "pointer" }} onClick={() => setExpandedDeptOverlay(expandedDeptOverlay === "Department Access" ? null : "Department Access")}>
                          Department Access
                        </span>
                      ) : (
                        <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>{u.department}</span>
                      )}
                    </td>
                    <td style={{ padding: "1rem" }}>
                      <span className={`status-badge ${u.status === "Inactive" ? "inactive" : "active"}`}>{u.status || "Active"}</span>
                    </td>
                    <td style={{ padding: "1rem", textAlign: "right" }}>
                      <div style={{ display: "flex", gap: "0.4rem", justifyContent: "flex-end" }}>
                        <button title="View User" className="action-btn action-btn-eye" onClick={() => setViewingUser(u)}><EyeIcon /></button>
                        {canManage(u) && (
                          <>
                            {currentUser?.role === "Super Admin" && u.role !== "Super Admin" && (
                              <button
                                title={u.status === "Inactive" ? "Activate User" : "Deactivate User"}
                                className="action-btn"
                                style={{ color: u.status === "Inactive" ? "#94a3b8" : "#ea150eff", border: "none" }}
                                onClick={() => handleToggleStatus(u)}
                              >
                                <ToggleIcon isActive={u.status !== "Inactive"} />
                              </button>
                            )}
                            <button title="Edit User" className="action-btn action-btn-pencil" onClick={() => editUser(u)}><PencilIcon /></button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {totalPages > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </div>

      {/* 25vw Overlay Drawer */}
      <div style={{ position: "fixed", top: 60, right: 0, bottom: 0, width: "25vw", minWidth: "320px", background: "#f8fafc", boxShadow: "-4px 0 24px rgba(0,0,0,0.1)", zIndex: 100, display: "flex", flexDirection: "column", borderLeft: "1px solid var(--border)", transform: expandedDeptOverlay ? "translateX(0)" : "translateX(100%)", transition: "transform 0.3s ease" }}>
        {expandedDeptOverlay && (
          <>
            <div style={{ padding: "1rem 1.2rem", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff" }}>
              <h3 style={{ margin: 0, color: "var(--text-primary)", fontSize: "1.05rem", fontWeight: 700 }}>{expandedDeptOverlay} Team</h3>
              <button onClick={() => setExpandedDeptOverlay(null)} style={{ background: "transparent", border: "none", fontSize: "1.2rem", cursor: "pointer", color: "var(--text-secondary)" }}>✕</button>
            </div>

            <div style={{ padding: "1rem", overflowY: "auto", flex: 1, display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              {overlayUsers.length === 0 ? (
                <div style={{ textAlign: "center", padding: "2rem", color: "var(--text-muted)", fontSize: "0.85rem" }}>No members visible.</div>
              ) : overlayUsers.map(u => (
                <div key={u.id} style={{ padding: "0.8rem 1rem", border: "1px solid var(--border)", borderRadius: "6px", background: "#fff", position: "relative" }}>
                  <div style={{ position: "absolute", top: "1rem", right: "1rem", display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.7rem", fontWeight: 700, color: u.status === 'Inactive' ? "#dc2626" : "#059669" }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: u.status === 'Inactive' ? "#dc2626" : "#10b981" }} />
                    {u.status || "Active"}
                  </div>

                  <div style={{ fontWeight: 700, color: "var(--text-primary)", fontSize: "0.95rem", marginBottom: "0.1rem", paddingRight: "60px" }}>{u.name}</div>
                  <a href={`mailto:${u.email}`} style={{ fontSize: "0.8rem", color: "var(--primary)", textDecoration: "none", display: "block", marginBottom: "0.2rem", wordBreak: "break-all" }}>{u.email}</a>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.8rem" }}>{u.role}</div>

                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.4rem" }}>
                    <button title="View User" className="action-btn action-btn-eye" onClick={() => setViewingUser(u)}><EyeIcon /></button>
                    {canManage(u) && (
                      <>
                        {currentUser?.role === "Super Admin" && u.role !== "Super Admin" && (
                          <button
                            title={u.status === "Inactive" ? "Activate User" : "Deactivate User"}
                            className="action-btn"
                            style={{ color: u.status === "Inactive" ? "#94a3b8" : "#10b981", border: "none" }}
                            onClick={() => handleToggleStatus(u)}
                          >
                            <ToggleIcon isActive={u.status !== "Inactive"} />
                          </button>
                        )}
                        <button title="Edit User" className="action-btn action-btn-pencil" onClick={() => editUser(u)}><PencilIcon /></button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {allowedRoles.length > 0 && (
              <div style={{ padding: "1rem", borderTop: "1px solid var(--border)", background: "#fff" }}>
                <button className="header-btn" style={{ width: "100%", padding: "0.6rem", fontSize: "0.85rem" }} onClick={() => openForm(expandedDeptOverlay)}>Add Member</button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal / Drawer for Employee Form */}
      <Modal isOpen={open} onClose={() => setOpen(false)} title={editingUser ? "Edit User" : "Add User"} width="460px">
        <div style={{ maxHeight: "60vh", overflowY: "auto", paddingRight: "0.5rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
          
          {/* Honeypot fields to trap Chrome's aggressive autofill */}
          <div style={{ width: 0, height: 0, overflow: "hidden", position: "absolute", zIndex: -1, opacity: 0 }}>
            <input type="email" name="fake_email" id="fake_email" autoComplete="email" />
            <input type="password" name="fake_password" id="fake_password" autoComplete="current-password" />
          </div>

          <FormField label="Full Name" value={form.name} onChange={set("name")} placeholder="e.g. Jane Doe" error={formErrors.name} autoComplete="off" required />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
            <FormField label="Email Address" value={form.email} onChange={set("email")} type="email" placeholder="jane@example.com" error={formErrors.email} autoComplete="off" required disabled={!!editingUser} />
            <FormField label="Phone Number" value={form.phone} onChange={set("phone")} placeholder="e.g. 1234567890" error={formErrors.phone} autoComplete="off" required />
          </div>

          <div style={{ marginBottom: "0.8rem" }}>
            <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.3rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Address <span style={{ color: "#ef4444" }}>*</span></label>
            <textarea value={form.address} onChange={set("address")} placeholder="Full Address" autoComplete="off"
              style={{ width: "100%", padding: "0.6rem 0.8rem", borderRadius: "6px", border: `1.5px solid ${formErrors.address ? "#ef4444" : "#c5ede8"}`, outline: "none", background: "#f7fffe", minHeight: "60px", resize: "vertical", fontFamily: "inherit", fontSize: "0.85rem" }}
              onFocus={e => { e.target.style.borderColor = formErrors.address ? "#ef4444" : "var(--primary)"; e.target.style.boxShadow = formErrors.address ? "0 0 0 3px #fee2e2" : "0 0 0 3px var(--border)"; }}
              onBlur={e => { e.target.style.borderColor = formErrors.address ? "#ef4444" : "#c5ede8"; e.target.style.boxShadow = "none"; }}
            />
            {formErrors.address && <div style={{ color: "#ef4444", fontSize: "0.75rem", marginTop: "0.2rem", fontWeight: 500 }}>{formErrors.address}</div>}
          </div>

          <FormField label="Role" value={form.role} onChange={set("role")} type="select" options={allowedRoles} error={formErrors.role} required />

          {["Admin", "Super Admin"].includes(form.role) ? (
            <div style={{ marginBottom: "0.8rem" }}>
              <label style={{ display: "block", marginBottom: "0.3rem", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Department <span style={{ color: "#ef4444" }}>*</span></label>
              <input type="text" value="Global Access" disabled style={{ width: "100%", padding: "0.6rem 0.8rem", border: "1.5px solid #e2e8f0", borderRadius: "6px", background: "#f1f5f9", color: "#64748b", cursor: "not-allowed", fontSize: "0.85rem" }} />
            </div>
          ) : currentUser?.role === "Manager" ? (
            <div style={{ marginBottom: "0.8rem" }}>
              <label style={{ display: "block", marginBottom: "0.3rem", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Department <span style={{ color: "#ef4444" }}>*</span></label>
              <input type="text" value={currentUser.department || "Unknown"} disabled style={{ width: "100%", padding: "0.6rem 0.8rem", border: "1.5px solid #e2e8f0", borderRadius: "6px", background: "#f1f5f9", color: "#64748b", cursor: "not-allowed", fontSize: "0.85rem" }} />
            </div>
          ) : form.role === "Manager" ? (
            <div style={{ marginBottom: "0.8rem" }}>
              <label style={{ display: "block", marginBottom: "0.3rem", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Department <span style={{ color: "#ef4444" }}>*</span></label>
              <input type="text" value="Department Access" disabled style={{ width: "100%", padding: "0.6rem 0.8rem", border: "1.5px solid #e2e8f0", borderRadius: "6px", background: "#f1f5f9", color: "#64748b", cursor: "not-allowed", fontSize: "0.85rem" }} />
            </div>
          ) : (
            <FormField label="Department" value={form.department} onChange={set("department")} type="select" options={departments.map((d) => d.name)} error={formErrors.department} required />
          )}

          {!editingUser && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
              <FormField label="Password" error={formErrors.password} required>
                <div style={{ position: "relative" }}>
                  <input type={showPassword ? "text" : "password"} value={form.password} onChange={set("password")} placeholder="Min 8 chars" autoComplete="new-password" style={{ width: "100%", padding: "0.6rem 0.8rem", borderRadius: "6px", border: `1.5px solid ${formErrors.password ? "#ef4444" : "#c5ede8"}`, outline: "none", background: "#f7fffe", fontFamily: "inherit", fontSize: "0.85rem", paddingRight: "2.5rem" }} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", right: "0.5rem", top: "50%", transform: "translateY(-50%)", background: "transparent", border: "none", cursor: "pointer", display: "flex", color: "var(--text-secondary)" }}>
                    {showPassword ? <EyeIcon /> : <span style={{ textDecoration: "line-through", fontSize: "0.8rem" }}><EyeIcon /></span>}
                  </button>
                </div>
              </FormField>
              <FormField label="Confirm Password" error={formErrors.confirmPassword} required>
                <div style={{ position: "relative" }}>
                  <input type={showPassword ? "text" : "password"} value={form.confirmPassword} onChange={set("confirmPassword")} placeholder="Min 8 chars" autoComplete="new-password" style={{ width: "100%", padding: "0.6rem 0.8rem", borderRadius: "6px", border: `1.5px solid ${formErrors.confirmPassword ? "#ef4444" : "#c5ede8"}`, outline: "none", background: "#f7fffe", fontFamily: "inherit", fontSize: "0.85rem", paddingRight: "2.5rem" }} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", right: "0.5rem", top: "50%", transform: "translateY(-50%)", background: "transparent", border: "none", cursor: "pointer", display: "flex", color: "var(--text-secondary)" }}>
                    {showPassword ? <EyeIcon /> : <span style={{ textDecoration: "line-through", fontSize: "0.8rem" }}><EyeIcon /></span>}
                  </button>
                </div>
              </FormField>
            </div>
          )}

          {editingUser && (
            <FormField label="Status" value={form.status} onChange={set("status")} type="select" options={STATUSES} />
          )}
        </div>

        <div style={{ marginTop: "1rem" }}>
          <ModalActions onCancel={() => setOpen(false)} onSubmit={handleSubmit} submitLabel={editingUser ? "Save Changes" : "Add User"} />
        </div>
      </Modal>

      {/* Read-Only View User Modal */}
      <Modal isOpen={!!viewingUser} onClose={() => setViewingUser(null)} title="View User Details" width="460px">
        <div style={{ padding: "0.5rem 0", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {[
            { label: "Employee Name", value: viewingUser?.name || "-" },
            { label: "Email Address", value: viewingUser?.email || "—" },
            { label: "Phone Number", value: viewingUser?.phone || "—" },
            { label: "Role", value: viewingUser?.role || "—" },
            { label: "Department", value: ["Super Admin", "Admin"].includes(viewingUser?.role) ? "Global Access" : (viewingUser?.department || "—") },
            { label: "Status", value: viewingUser?.status || "Active" },
            { label: "Date Joined", value: viewingUser?.joinedOn || "—" }
          ].map((field) => (
            <div key={field.label} style={{ borderBottom: "1px solid #f1f5f9", paddingBottom: "0.5rem" }}>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600, marginBottom: "0.25rem" }}>
                {field.label}
              </div>
              <div style={{ fontSize: "0.9rem", color: "var(--text-primary)", fontWeight: 500 }}>
                {field.label === "Status" ? (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", fontSize: "0.78rem", fontWeight: 600, color: field.value === "Inactive" ? "#dc2626" : "#059669" }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: field.value === "Inactive" ? "#dc2626" : "#10b981" }} />
                    {field.value}
                  </span>
                ) : (
                  field.value
                )}
              </div>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1rem" }}>
            <button className="header-btn" onClick={() => setViewingUser(null)} style={{ background: "#cbd5e1", color: "#334155", boxShadow: "none" }}
              onMouseEnter={e => e.currentTarget.style.background = "#94a3b8"}
              onMouseLeave={e => e.currentTarget.style.background = "#cbd5e1"}
            >
              Close
            </button>
          </div>
        </div>
      </Modal>

      {/* Confirmation Modal */}
      <Modal
        isOpen={confirmModal.open}
        onClose={() => setConfirmModal({ open: false, user: null, action: "" })}
        title={confirmModal.action === "Deactivate" ? "Deactivate User" : "Activate User"}
        width="400px"
      >
        <div style={{ padding: "1rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
          {confirmModal.action === "Deactivate"
            ? "Are you sure you want to deactivate this user? They will not be able to log in until their account is reactivated."
            : "Are you sure you want to activate this user? They will be able to log in again."}
        </div>
        <div style={{ marginTop: "1rem" }}>
          <ModalActions
            onCancel={() => setConfirmModal({ open: false, user: null, action: "" })}
            onSubmit={confirmToggleStatus}
            submitLabel={confirmModal.action}
          />
        </div>
      </Modal>
    </div>
  );
};

export default UsersPage;