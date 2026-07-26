// src/pages/ExpensesPage.jsx
import React, { useState } from "react";
import { useApp } from "../contexts/AppContext.jsx";
import Modal, { FormField, ModalActions, EmptyState } from "../components/Modal.jsx";
import Pagination from "../components/Pagination.jsx";

const CATEGORIES = ["Software", "Travel", "Marketing", "Cloud Infrastructure", "Office Supplies", "Facilities", "Entertainment", "Training", "Other"];

const SC = {
  "Auto-Recorded":     { color: "#2563eb", bg: "#eff6ff", border: "#bfdbfe" },
  "Manager Pending": { color: "#ea580c", bg: "#fff7ed", border: "#fed7aa" },
  "Admin Pending": { color: "#d97706", bg: "#fef3c7", border: "#fde68a" },
  "Super Admin Pending": { color: "#b45309", bg: "#fef3c7", border: "#fcd34d" },
  "Approved": { color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0" },
  "Rejected": { color: "#dc2626", bg: "#fef2f2", border: "#fecaca" },
};

import { EyeIcon, PencilIcon, TrashIcon as ActionTrashIcon } from "../components/ActionIcons.jsx";

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const BLANK = { description: "", department: "", vendor: "", category: "", amount: "", type: "without" };

const EmptyIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#c0d0da" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" />
  </svg>
);

const DocumentIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);

const UsersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

const TagIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
    <line x1="7" y1="7" x2="7.01" y2="7"></line>
  </svg>
);

const BuildingIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
    <path d="M9 22v-4h6v4"></path>
    <path d="M8 6h.01"></path>
    <path d="M16 6h.01"></path>
    <path d="M12 6h.01"></path>
    <path d="M12 10h.01"></path>
    <path d="M12 14h.01"></path>
    <path d="M16 10h.01"></path>
    <path d="M16 14h.01"></path>
    <path d="M8 10h.01"></path>
    <path d="M8 14h.01"></path>
  </svg>
);

const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const ButtonPencilIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
    <path d="M12 20h9"></path>
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
  </svg>
);

const ZoomInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
);
const ZoomOutIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
);
const DownloadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
);
const ChevronLeftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
);
const ChevronRightIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
);
const ImageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
);

const STATUSES = ["All", "Manager Pending", "Admin Pending", "Super Admin Pending", "Approved", "Rejected"];

const ExpensesPage = () => {
  const { expenses, addExpense, updateExpense, deleteExpense, updateExpenseStatus, departments, vendors, currentUser } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(BLANK);
  const [editingExpense, setEditingExpense] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [fullScreenImage, setFullScreenImage] = useState(null);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 6;
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [activeDropdownId, setActiveDropdownId] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    }
    return () => { 
      document.body.style.overflow = ''; 
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const resetExpenseForm = () => {
    setForm(BLANK);
    setEditingExpense(null);
    setError("");
  };

  const openCreateModal = () => {
    resetExpenseForm();
    setOpen(true);
  };

  const openEditModal = (expense) => {
    setEditingExpense(expense);
    setForm({
      description: expense.description || "",
      department: expense.department || "",
      vendor: expense.vendor || "",
      category: expense.category || "",
      amount: expense.amount || "",
      type: expense.type === "with" ? "with" : "without",
      attachment: expense.attachment || "",
    });
    setError("");
    setOpen(true);
  };

  const closeExpenseModal = () => {
    setOpen(false);
    resetExpenseForm();
  };

  const isAdmin = ["Admin", "Super Admin"].includes(currentUser?.role);
  let availableDepartments = [];
  if (isAdmin) {
    availableDepartments = departments.map(d => d.name);
  } else if (currentUser?.role === "Manager") {
    availableDepartments = departments.filter(d => {
      const hasHeadship = d.headId === currentUser?.id || d.department_head === currentUser?.id || d.head === currentUser?.name;
      const isPrimary = d.name === currentUser?.department || d.id === currentUser?.department;
      const hasAccess = currentUser?.department_access && (
        currentUser.department_access.includes(d.id) || 
        currentUser.department_access.includes(d.deptId) || 
        currentUser.department_access.includes(d.department_id)
      );
      return hasHeadship || isPrimary || hasAccess;
    }).map(d => d.name);
  } else {
    availableDepartments = currentUser?.department ? [currentUser.department] : [];
  }

  const handleSubmit = async () => {
    if (!form.description || !form.department || !form.category || !form.amount) {
      setError("Description, department, category and amount are required.");
      return;
    }
    if (isNaN(form.amount) || Number(form.amount) <= 0) {
      setError("Enter a valid positive amount.");
      return;
    }
    try {
      if (editingExpense) {
        await updateExpense(editingExpense.id, form);
        showToast("Expense updated successfully!");
      } else {
        await addExpense(form);
        showToast("Expense logged successfully!");
      }
      setForm(BLANK);
      setError("");
      setEditingExpense(null);
      setOpen(false);
    } catch (err) {
      console.error(err);
      const apiError = err.response?.data;
      if (apiError) {
        if (typeof apiError === "object") {
          const messages = Object.entries(apiError)
            .map(([key, val]) => `${key}: ${Array.isArray(val) ? val.join(", ") : val}`)
            .join(" | ");
          setError(messages);
        } else {
          setError(String(apiError));
        }
      } else {
        setError(err.message || (editingExpense ? "Failed to update expense." : "Failed to log expense."));
      }
    }
  };

  const handleDeleteSubmit = async () => {
    if (!deleteTarget) return;
    try {
      await deleteExpense(deleteTarget.id);
      setDeleteTarget(null);
      showToast("Expense deleted successfully!");
    } catch (err) {
      console.error(err);
      const apiError = err.response?.data;
      if (apiError) {
        if (typeof apiError === "object") {
          const messages = apiError.message || Object.entries(apiError)
            .map(([key, val]) => `${key}: ${Array.isArray(val) ? val.join(", ") : val}`)
            .join(" | ");
          setError(messages);
        } else {
          setError(String(apiError));
        }
      } else {
        setError(err.message || "Failed to delete expense.");
      }
    }
  };

  const handleStatusChange = async (expense, newStatus) => {
    try {
      await updateExpenseStatus(expense.id, newStatus);
      showToast(`Expense status updated to ${newStatus}`);
    } catch (err) {
      console.error(err);
      const apiError = err.response?.data?.message || err.message || "Failed to update status";
      showToast(apiError, "error");
    }
  };

  const isManager = currentUser?.role === "Manager";
  const isEmployee = currentUser?.role === "Employee";

  const scopedExpenses = expenses; // Backend API already enforces role-based access

  const filtered = [...scopedExpenses]
    .filter(e =>
      (filter === "All" || e.status === filter || activeDropdownId === e.id) &&
      (e.description?.toLowerCase().includes(search.toLowerCase()) ||
        e.department?.toLowerCase().includes(search.toLowerCase()))
    )
    .sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      const dateDiff = dateB - dateA;
      if (dateDiff !== 0) return dateDiff;
      
      const idA = typeof a.id === 'number' ? a.id : parseInt(String(a.id).replace(/\D/g, '')) || 0;
      const idB = typeof b.id === 'number' ? b.id : parseInt(String(b.id).replace(/\D/g, '')) || 0;
      if (idA !== idB) return idB - idA;
      return String(b.id).localeCompare(String(a.id));
    });

  const totalShown = filtered.reduce((s, e) => s + Number(e.amount || 0), 0);
  const totalPages = Math.ceil(filtered.length / rowsPerPage);
  const paginatedExpenses = filtered.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  return (
    <div style={{ padding: "1.4rem 1.8rem", display: "flex", flexDirection: "column", gap: "1.2rem", overflowY: "auto", height: "100%" }}>
      {/* Dynamic Toast */}
      {toast && (
        <div style={{ position: "fixed", top: "80px", right: "2rem", zIndex: 9999, background: toast.type === "error" ? "#fee2e2" : "#d1fae5", border: `1px solid ${toast.type === "error" ? "#fca5a5" : "#6ee7b7"}`, color: toast.type === "error" ? "#dc2626" : "#059669", padding: "0.8rem 1.2rem", borderRadius: "8px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)", fontWeight: 600, fontSize: "0.85rem" }}>
          {toast.message}
        </div>
      )}



      {expenses.length === 0 ? (
        <EmptyState 
          icon={<EmptyIcon />} 
          title="No expenses logged yet"
          subtitle="Log your first expense to start tracking organizational spend."
          action={<button className="header-btn" onClick={openCreateModal}>Log Expense</button>}
        />
      ) : (
        <>
          {/* Department-Style KPI Cards */}
          <div className="kpi-row">
            <div className="kpi-card">
              <div className="kpi-icon" style={{ background: "#dbeafe", color: "#2563eb" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              </div>
              <div className="kpi-content">
                <span className="kpi-label">Total Expenses</span>
                <span className="kpi-value">{fmt(totalShown)}</span>
                <span className="kpi-subtext" style={{ color: "#3b82f6" }}>Currently shown</span>
              </div>
            </div>

            <div className="kpi-card">
              <div className="kpi-icon" style={{ background: "#fef3c7", color: "#d97706" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              </div>
              <div className="kpi-content">
                <span className="kpi-label">Pending</span>
                <span className="kpi-value">{scopedExpenses.filter(e => e.status && e.status.includes("Pending")).length}</span>
                <span className="kpi-subtext" style={{ color: "#d97706" }}>Needs review</span>
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-icon" style={{ background: "#d1fae5", color: "#059669" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </div>
              <div className="kpi-content">
                <span className="kpi-label">Approved</span>
                <span className="kpi-value">{scopedExpenses.filter(e => e.status === "Approved").length}</span>
                <span className="kpi-subtext" style={{ color: "#059669" }}>Finance verified</span>
              </div>
            </div>
          </div>

          {/* Controls Wrapper */}
          <div className="glass-card controls-wrapper" style={{ padding: "0.75rem 1rem", marginBottom: "1rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
            <div style={{ display: "flex", gap: "0.75rem", flex: 1, minWidth: "280px" }}>
              <div className="search-wrapper">
                <SearchIcon />
                <input 
                  value={search} 
                  onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} 
                  placeholder="Search by description or department…"
                />
              </div>
              <select 
                value={filter} 
                onChange={(e) => { setFilter(e.target.value); setCurrentPage(1); }}
                className="filter-select"
                style={{
                  padding: "0.45rem 1rem",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  fontSize: "0.85rem",
                  color: "var(--text-primary)",
                  outline: "none",
                  cursor: "pointer",
                  background: "#fff",
                  minWidth: "150px"
                }}
              >
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <button className="header-btn" onClick={openCreateModal}>Log Expense</button>
          </div>

          {/* Table Container */}
          <div className="modern-table-container">
            <style>{`
              .dash-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; flex-shrink: 0; }
              .dash-title { font-size: 1.4rem; font-weight: 800; color: var(--text-primary); margin: 0; letter-spacing: -0.5px; }
              .dash-subtitle { font-size: 0.8rem; color: var(--text-secondary); margin: 0; }
              
              .kpi-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.75rem; margin-bottom: 1rem; flex-shrink: 0; }
              .kpi-card { background: var(--bg-surface); border-radius: var(--radius-md); padding: 1rem; box-shadow: 0 2px 10px rgba(0,0,0,0.03); display: flex; align-items: center; gap: 0.75rem; transition: transform 0.2s, box-shadow 0.2s; }
              .kpi-card:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0,0,0,0.06); }
              .kpi-icon { width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; flex-shrink: 0; }
              .kpi-content { display: flex; flex-direction: column; gap: 0.15rem; }
              .kpi-label { font-size: 0.75rem; font-weight: 600; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; margin: 0; }
              .kpi-value { font-size: 1.2rem; font-weight: 800; color: var(--text-primary); margin: 0; line-height: 1.2; }
              .kpi-subtext { font-size: 0.7rem; font-weight: 600; margin: 0; }
              
              .modern-table-container {
                background: #fff;
                border: 1px solid #e2e8f0;
                border-radius: 8px;
                box-shadow: 0 1px 3px rgba(0,0,0,0.05);
                width: 100%;
                max-width: 100%;
              }
              .modern-table {
                width: 100%;
                border-collapse: collapse;
                text-align: left;
                min-width: 1000px;
              }
              .modern-table th {
                position: sticky;
                top: 0;
                background: #f8fafc;
                padding: 1.1rem 1.2rem;
                font-size: 0.75rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: #64748b;
                border-bottom: 1px solid #e2e8f0;
                z-index: 10;
                white-space: nowrap;
                text-align: left;
              }
              .modern-table td {
                padding: 1rem 1.2rem;
                font-size: 0.85rem;
                font-weight: 600;
                color: #475569;
                border-bottom: 1px solid #f1f5f9;
                white-space: nowrap;
                vertical-align: middle;
              }
              /* Removed sticky right column to prevent overlap issues */
              .modern-table tbody tr {
                background: #fff;
              }
              .modern-table tr:hover td {
                background: #f8fafc;
              }
              .modern-table tr:last-child td {
                border-bottom: none;
              }
              .truncate-text {
                max-width: 150px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                display: inline-block;
                vertical-align: bottom;
              }

              .status-badge {
                padding: 0.35rem 0.85rem;
                border-radius: 20px;
                font-size: 0.75rem;
                font-weight: 700;
                white-space: nowrap;
                display: inline-flex;
                align-items: center;
                justify-content: center;
              }
              .drawer-overlay {
                position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.35); z-index: 9999;
                opacity: 0; animation: fadeIn 0.3s ease-in-out forwards;
              }
              .drawer-content {
                position: fixed; top: 0; right: 0; bottom: 0; width: 460px; background: #f8fafc; z-index: 10000;
                box-shadow: -4px 0 25px rgba(0,0,0,0.1); display: flex; flex-direction: column;
                transform: translateX(100%); animation: slideIn 0.3s ease-in-out forwards;
              }
              .info-card {
                background: #fff;
                border: 1px solid #e2e8f0;
                border-radius: 10px;
                padding: 1rem;
                display: flex;
                flex-direction: column;
                gap: 0.75rem;
              }
              @media (max-width: 768px) {
                .drawer-content { width: 100%; }
              }
              @keyframes fadeIn { to { opacity: 1; } }
              @keyframes slideIn { to { transform: translateX(0); } }
            `}</style>
            <div style={{ width: "100%", overflowX: "auto" }}>
              <table className="modern-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Department</th>
                  <th>Vendor</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Date</th>

                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedExpenses.map((e) => {
                  const sc = SC[e.status] || {};
                  
                  let getShadow = "0 2px 8px rgba(59, 130, 246, 0.35)";
                  if (e.status === "Approved") getShadow = "0 2px 8px rgba(16, 185, 129, 0.35)";
                  if (e.status === "Rejected") getShadow = "0 2px 8px rgba(239, 68, 68, 0.35)";
                  if (e.status && e.status.includes("Pending")) getShadow = "0 2px 8px rgba(249, 115, 22, 0.35)";

                  const displayStatus = e.status;

                  return (
                    <tr key={e.id}>
                      <td><span className="truncate-text" title={e.description} style={{ color: "#1e293b", fontWeight: 700 }}>{e.description}</span></td>
                      <td>{e.department}</td>
                      <td><span className="truncate-text" title={e.vendor || "—"}>{e.vendor || "—"}</span></td>
                      <td>{e.category}</td>
                      <td style={{ color: "#ea580c", fontWeight: 700 }}>{fmt(e.amount)}</td>
                      <td style={{ color: "#94a3b8", fontSize: "0.8rem", fontWeight: 500 }}>{e.date ? e.date.split('-').reverse().join('-') : ''}</td>

                      <td style={{ position: "relative" }}>
                        <span 
                          className="status-badge" 
                          style={{ 
                            background: sc.bg, 
                            color: sc.color, 
                            border: `1px solid ${sc.border}`,
                            boxShadow: getShadow
                          }}
                        >
                          {displayStatus}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#3b82f6", padding: 0 }} title="View Expense Details" onClick={() => { setSelectedExpense(e); setDrawerOpen(true); }}>
                            <EyeIcon />
                          </button>
                          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#1e293b", padding: 0 }} title="Edit Expense" onClick={() => openEditModal(e)}>
                            <PencilIcon />
                          </button>
                          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#ef4444", padding: 0 }} title="Delete Expense" onClick={() => { setError(""); setDeleteTarget(e); }}>
                            <ActionTrashIcon />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>

            {/* Empty matching result exception feedback */}
            {filtered.length === 0 && (
              <div style={{ textAlign: "center", padding: "2rem", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                No expenses match the current filter.
              </div>
            )}

            {totalPages > 0 && (
              <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        </>
      )}

      {/* Modal */}
      <Modal isOpen={open} onClose={closeExpenseModal} title={editingExpense ? "Edit Expense" : "Log New Expense"} width="520px">
        {error && <div style={{ background: "#fff5f5", border: "1px solid #fecaca", borderRadius: 8, padding: "0.6rem", marginBottom: "0.8rem", fontSize: "0.8rem", color: "#dc2626" }}>{error}</div>}
        
        <FormField label="Description" value={form.description} onChange={set("description")} placeholder="e.g. Adobe Creative Cloud" required />
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}>
          <FormField label="Department" value={form.department} onChange={set("department")} type="select" options={availableDepartments} required />
          <FormField label="Vendor" value={form.vendor} onChange={set("vendor")} type="select" options={vendors.map(v => v.name)} />
        </div>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}>
          <FormField label="Category" value={form.category} onChange={set("category")} type="select" options={CATEGORIES} required />
          <FormField label="Amount (₹)" value={form.amount} onChange={set("amount")} placeholder="e.g. 5000" type="number" required />
        </div>



        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Upload File
          </label>
          <input 
            type="file" 
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                setForm(f => ({ ...f, attachmentFile: file }));
                const reader = new FileReader();
                reader.onload = (event) => setForm(f => ({ ...f, attachment: event.target.result }));
                reader.readAsDataURL(file);
              }
            }}
            style={{ display: "block", width: "100%", padding: "0.5rem", fontSize: "0.85rem", border: "1.5px dashed #c5ede8", borderRadius: "8px", background: "#f7fffe", color: "var(--text-secondary)", cursor: "pointer" }} 
          />
        </div>
        
        <ModalActions onCancel={closeExpenseModal} onSubmit={handleSubmit} submitLabel={editingExpense ? "Save Changes" : "Log Expense"} />
      </Modal>

      <Modal isOpen={Boolean(deleteTarget)} onClose={() => { setDeleteTarget(null); setError(""); }} title="Delete Expense" width="420px">
        {error && <div style={{ background:"#fff5f5", border:"1px solid #fecaca", borderRadius:8, padding:"0.6rem", marginBottom:"0.8rem", fontSize:"0.8rem", color:"#dc2626" }}>{error}</div>}
        <div style={{ color: "var(--text-primary)", fontSize: "0.95rem", lineHeight: 1.6 }}>
          <p style={{ margin: "0 0 0.6rem" }}>Are you sure you want to delete this expense?</p>
          <p style={{ margin: 0, fontWeight: 600, color: "var(--text-secondary)" }}>{deleteTarget?.description}</p>
        </div>
        <ModalActions onCancel={() => { setDeleteTarget(null); setError(""); }} onSubmit={handleDeleteSubmit} submitLabel="Delete" />
      </Modal>

      {/* View Expense Drawer (Replaces Modal) */}
      {drawerOpen && selectedExpense && (
        <>
          {/* Overlay */}
          <div className="drawer-overlay" onClick={() => setDrawerOpen(false)} />
          
          {/* Drawer Container */}
          <div className="drawer-content">
            
            {/* Sticky Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.9rem 1.2rem", borderBottom: "1px solid #e2e8f0", background: "#fff", zIndex: 10 }}>
              <h3 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 700, color: "#1e293b" }}>Expense Details</h3>
              <button onClick={() => setDrawerOpen(false)} style={{ background: "transparent", border: "none", cursor: "pointer", color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center", padding: "0.3rem", borderRadius: "6px", transition: "all 0.2s" }} onMouseEnter={ev => ev.currentTarget.style.background = "#f1f5f9"} onMouseLeave={ev => ev.currentTarget.style.background = "transparent"}>
                <CloseIcon />
              </button>
            </div>

            {/* Scrollable Content Area */}
            <div style={{ flex: 1, overflowY: "auto", padding: "1.2rem 1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              
              {/* Main Info Section */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", paddingBottom: "1rem", borderBottom: "1px solid #e2e8f0" }}>
                <div style={{ display: "flex", gap: "0.8rem", alignItems: "center" }}>
                  <div style={{ width: "48px", height: "48px", background: "#eff6ff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#3b82f6" }}>
                    <DocumentIcon />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem" }}>
                    <h2 style={{ fontSize: "1.15rem", fontWeight: 800, color: "#1e293b", margin: 0 }}>
                      {selectedExpense.description}
                    </h2>
                    <div style={{ fontSize: "0.75rem", color: "#64748b", fontWeight: 600 }}>
                      Logged on {selectedExpense.date}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.3rem" }}>
                  <span style={{ fontSize: "1.2rem", fontWeight: 800, color: "#3b82f6" }}>
                    {fmt(selectedExpense.amount)}
                  </span>
                  <span style={{ 
                      padding: "0.2rem 0.6rem", borderRadius: "20px", 
                      fontSize: "0.65rem", fontWeight: 700,
                      background: SC[selectedExpense.status]?.bg, 
                      color: SC[selectedExpense.status]?.color, 
                      border: `1px solid ${SC[selectedExpense.status]?.border}`
                    }}>
                      {selectedExpense.status}
                  </span>
                </div>
              </div>

              {/* Grid Attributes (Two-Column Card) */}
              <div className="info-card">
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                    <div style={{ color: "#94a3b8" }}><UsersIcon /></div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "#64748b" }}>Department</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>{selectedExpense.department}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                    <div style={{ color: "#94a3b8" }}><TagIcon /></div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "#64748b" }}>Category</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>{selectedExpense.category}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                    <div style={{ color: "#94a3b8" }}><BuildingIcon /></div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "#64748b" }}>Vendor</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>{selectedExpense.vendor || "—"}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                    <div style={{ color: "#94a3b8" }}><CalendarIcon /></div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "#64748b" }}>Expense Date</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>{selectedExpense.date}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="info-card">
                <h4 style={{ fontSize: "0.75rem", fontWeight: 700, color: "#475569", margin: 0, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Description
                </h4>
                <p style={{ fontSize: "0.85rem", color: "#334155", margin: 0, lineHeight: 1.5 }}>
                  {selectedExpense.description} {selectedExpense.category === "Software" ? "subscription for sales and support team." : ""}
                </p>
              </div>

              {/* Attachments */}
              <div className="info-card">
                <h4 style={{ fontSize: "0.75rem", fontWeight: 700, color: "#475569", margin: 0, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Receipt & Attachments
                </h4>
                <div style={{ display: "flex", gap: "0.8rem", marginTop: "0.2rem" }}>
                  {selectedExpense.attachment && (selectedExpense.attachment.match(/\.(jpeg|jpg|gif|png)$/i) || selectedExpense.attachment.startsWith("data:image")) ? (
                    <div 
                      style={{ width: "140px", height: "140px", borderRadius: "8px", border: "1px solid #e2e8f0", overflow: "hidden", cursor: "zoom-in", position: "relative" }}
                      onClick={() => { setFullScreenImage(selectedExpense.attachment.startsWith('/') ? `http://localhost:8000${selectedExpense.attachment}` : selectedExpense.attachment); setZoomLevel(1); }}
                    >
                      <img 
                        src={selectedExpense.attachment.startsWith('/') ? `http://localhost:8000${selectedExpense.attachment}` : selectedExpense.attachment} 
                        alt="Receipt" 
                        style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                      />
                    </div>
                  ) : (
                    <div style={{ width: "140px", height: "140px", borderRadius: "8px", border: "1px dashed #cbd5e1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#f8fafc", color: "#64748b", gap: "0.5rem" }}>
                      <ImageIcon />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.2rem" }}>
                        <span style={{ fontSize: "0.75rem", fontWeight: 600 }}>No Receipt Uploaded</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Timeline */}
              <div className="info-card" style={{ background: "transparent", border: "none", padding: "0 0.5rem" }}>
                <h4 style={{ fontSize: "0.75rem", fontWeight: 700, color: "#475569", margin: "0 0 1rem 0", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Timeline
                </h4>
                <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
                  
                  {/* Vertical Line Connecting All */}
                  <div style={{ position: "absolute", left: "9px", top: "10px", bottom: "30px", width: "2px", background: "#e2e8f0", zIndex: 0 }}></div>
                  
                  {/* Timeline Item 1 */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", position: "relative", zIndex: 1, marginBottom: "1.2rem" }}>
                    <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#fff", border: "2px solid #10b981", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "2px" }}>
                      <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10b981" }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", flex: 1 }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem" }}>
                        <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>Expense Created</span>
                        <span style={{ fontSize: "0.75rem", color: "#64748b" }}>{selectedExpense.date} at 10:30 AM</span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem", textAlign: "right" }}>
                        <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#475569" }}>By John Doe</span>
                      </div>
                    </div>
                  </div>

                  {/* Timeline Item 2 */}
                  {(selectedExpense.status === "Approved") && (
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", position: "relative", zIndex: 1, marginBottom: "1.2rem" }}>
                      <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#fff", border: "2px solid #10b981", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "2px" }}>
                        <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10b981" }} />
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", flex: 1 }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem" }}>
                          <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>{selectedExpense.status}</span>
                          <span style={{ fontSize: "0.75rem", color: "#64748b" }}>{selectedExpense.date} at 10:45 AM</span>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem", textAlign: "right" }}>
                          <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#475569" }}>By Prakash</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Timeline Item 3 (Completed) */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", position: "relative", zIndex: 1 }}>
                    <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#fff", border: "2px solid #10b981", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "2px" }}>
                      <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10b981" }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", flex: 1 }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem" }}>
                        <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>Completed</span>
                        <span style={{ fontSize: "0.75rem", color: "#64748b" }}>{selectedExpense.date} at 11:00 AM</span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem", textAlign: "right" }}>
                        <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#475569" }}>System</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Actions Footer */}
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", padding: "0.75rem 1.2rem", borderTop: "1px solid #e2e8f0", background: "#fff", zIndex: 10 }}>
              <button onClick={() => setDrawerOpen(false)} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "0.4rem 1.2rem", color: "#334155", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer", transition: "all 0.2s", height: "38px" }}
                onMouseEnter={e => e.currentTarget.style.background = "#f1f5f9"}
                onMouseLeave={e => e.currentTarget.style.background = "#f8fafc"}
              >
                Close
              </button>
              <button onClick={() => { setDrawerOpen(false); openEditModal(selectedExpense); }} style={{ background: "#3b82f6", border: "none", borderRadius: "8px", padding: "0.4rem 1.2rem", color: "#fff", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", boxShadow: "0 4px 12px rgba(59, 130, 246, 0.25)", height: "38px" }}
                onMouseEnter={e => e.currentTarget.style.background = "#2563eb"}
                onMouseLeave={e => e.currentTarget.style.background = "#3b82f6"}
              >
                <ButtonPencilIcon /> Edit Expense
              </button>
            </div>

          </div>
        </>
      )}

      {/* Full Screen Image Modal */}
      {fullScreenImage && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", background: "rgba(0,0,0,0.85)", zIndex: 99999, display: "flex", justifyContent: "center", alignItems: "center" }} onClick={() => setFullScreenImage(null)}>
          {/* Top Bar with Lightbox Controls */}
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, padding: "1rem 2rem", display: "flex", justifyContent: "flex-end", gap: "0.8rem", background: "linear-gradient(rgba(0,0,0,0.5), transparent)" }} onClick={e => e.stopPropagation()}>
            <button style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "#fff", cursor: "pointer", padding: "0.5rem", borderRadius: "6px", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center" }} onMouseEnter={e => e.currentTarget.style.background="rgba(255,255,255,0.25)"} onMouseLeave={e => e.currentTarget.style.background="rgba(255,255,255,0.15)"} onClick={() => setZoomLevel(z => Math.min(z + 0.25, 3))}>
              <ZoomInIcon />
            </button>
            <button style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "#fff", cursor: "pointer", padding: "0.5rem", borderRadius: "6px", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center" }} onMouseEnter={e => e.currentTarget.style.background="rgba(255,255,255,0.25)"} onMouseLeave={e => e.currentTarget.style.background="rgba(255,255,255,0.15)"} onClick={() => setZoomLevel(z => Math.max(z - 0.25, 0.5))}>
              <ZoomOutIcon />
            </button>
            <a href={fullScreenImage} download="receipt.jpg" style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "#fff", cursor: "pointer", padding: "0.5rem", borderRadius: "6px", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center" }} onMouseEnter={e => e.currentTarget.style.background="rgba(255,255,255,0.25)"} onMouseLeave={e => e.currentTarget.style.background="rgba(255,255,255,0.15)"}>
              <DownloadIcon />
            </a>
            <button style={{ background: "rgba(239,68,68,0.9)", border: "none", color: "#fff", cursor: "pointer", padding: "0.5rem", borderRadius: "6px", transition: "all 0.2s", marginLeft: "1rem", display: "flex", alignItems: "center", justifyContent: "center" }} onMouseEnter={e => e.currentTarget.style.background="rgba(239,68,68,1)"} onMouseLeave={e => e.currentTarget.style.background="rgba(239,68,68,0.9)"} onClick={() => setFullScreenImage(null)}>
              <CloseIcon />
            </button>
          </div>
          
          {/* Navigation Prev (Mocked disabled for single image flow) */}
          <button style={{ position: "absolute", left: "20px", top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.1)", border: "none", color: "rgba(255,255,255,0.5)", cursor: "not-allowed", padding: "0.8rem 0.4rem", borderRadius: "8px" }} onClick={e => e.stopPropagation()}>
            <ChevronLeftIcon />
          </button>
          
          {/* Navigation Next (Mocked disabled for single image flow) */}
          <button style={{ position: "absolute", right: "20px", top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.1)", border: "none", color: "rgba(255,255,255,0.5)", cursor: "not-allowed", padding: "0.8rem 0.4rem", borderRadius: "8px" }} onClick={e => e.stopPropagation()}>
            <ChevronRightIcon />
          </button>

          <img src={fullScreenImage} alt="Fullscreen Attachment" style={{ maxWidth: "85%", maxHeight: "85%", objectFit: "contain", borderRadius: "4px", boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)", transform: `scale(${zoomLevel})`, transition: "transform 0.2s ease-out" }} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
};

export default ExpensesPage;