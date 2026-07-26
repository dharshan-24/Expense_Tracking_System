// src/pages/DepartmentsPage.jsx
import React, { useState, useEffect } from "react";
import { useApp } from "../contexts/AppContext.jsx";
import Modal, { FormField, ModalActions } from "../components/Modal.jsx";
import Pagination from "../components/Pagination.jsx";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, Legend } from "recharts";

/* ── SVG Icons ── */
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

const FileIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

const BuildingIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
    <line x1="9" y1="22" x2="9" y2="16" />
    <line x1="15" y1="22" x2="15" y2="16" />
    <line x1="9" y1="16" x2="15" y2="16" />
  </svg>
);

const CardSpendIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const fmtK = (n) => n >= 1000 ? `₹${(n / 1000).toFixed(0)}k` : `₹${n}`;

const mapCategory = (cat) => {
  switch (cat) {
    case "Travel": return "Travel";
    case "Software":
    case "Cloud Infrastructure":
      return "Software";
    case "Office Supplies": return "Office Supplies";
    case "Equipment": return "Equipment";
    case "Utilities":
    case "Facilities":
      return "Utilities";
    default: return "Miscellaneous";
  }
};

const DepartmentsPage = () => {
  const {
    departments,
    addDepartment,
    updateDepartment,
    deleteDepartment,
    assignDepartmentHead,
    expenses,
    users,
    currentUser,
    updateUser,
    organization,
    claims
  } = useApp();

  const orgCurrency = organization?.currency || "INR";
  const currencySymbol = orgCurrency === "USD" ? "$" : orgCurrency === "EUR" ? "€" : orgCurrency === "GBP" ? "£" : "₹";

  const [toast, setToast] = useState(null);

  const userRole = currentUser?.role || "Employee";
  const userDeptName = currentUser?.department || "";
  const isSuperAdmin = userRole === "Super Admin";
  const isAdmin = userRole === "Admin";
  const isManager = userRole === "Manager";
  const isEmployee = userRole === "Employee";

  const [selectedDeptForDetail, setSelectedDeptForDetail] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedDeptFilter, setSelectedDeptFilter] = useState("All Departments");
  const [trendFilter, setTrendFilter] = useState("Monthly");
  const [pieFilter, setPieFilter] = useState("Monthly");

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 6;
  const [sortField, setSortField] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDetailAddMemberOpen, setIsDetailAddMemberOpen] = useState(false);
  const [viewingEmployee, setViewingEmployee] = useState(null);

  const [deptName, setDeptName] = useState("");
  const [deptDesc, setDeptDesc] = useState("");
  const [deptStatus, setDeptStatus] = useState("Active");
  const [deptHead, setDeptHead] = useState("");
  const [errors, setErrors] = useState({});

  const [editingDept, setEditingDept] = useState(null);
  const [deletingDept, setDeletingDept] = useState(null);
  const [selectedMemberToAdd, setSelectedMemberToAdd] = useState("");

  useEffect(() => {
    // Reset overflow properties on unmount handled by layout, but kept for safety
  }, []);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    if (isEmployee) {
      const targetDept = departments.find(d => d.name === userDeptName);
      if (targetDept) {
        setSelectedDeptForDetail(targetDept);
      }
    }
  }, [userDeptName, departments, isEmployee]);

  useEffect(() => {
    if (selectedDeptForDetail) {
      const refreshed = departments.find(d => d.id === selectedDeptForDetail.id);
      if (refreshed) {
        setSelectedDeptForDetail(refreshed);
      }
    }
  }, [departments, selectedDeptForDetail]);

  const getDeptHeadName = (deptName) => {
    const dept = departments.find(d => d.name === deptName);
    if (dept && dept.headId) {
      const managerUser = users.find(u => u.id === dept.headId || u.user_id === dept.headId);
      if (managerUser) return managerUser.name;
    }
    const deptManagers = users.filter(u => u.department === deptName && u.role === "Manager" && u.status === "Active");
    if (deptManagers.length > 0) return deptManagers[0].name;
    return dept && dept.head ? dept.head : "Not Assigned";
  };

  const getMonthlyExpense = (deptName) => {
    const currentMonthStr = new Date().toISOString().slice(0, 7);
    return expenses
      .filter(e => e.department === deptName && e.date && e.date.startsWith(currentMonthStr) && e.status !== "Rejected")
      .reduce((sum, e) => sum + Number(e.amount || 0), 0);
  };

  const getCumulativeExpense = (deptName) => {
    return expenses
      .filter(e => e.department === deptName && e.status !== "Rejected")
      .reduce((sum, e) => sum + Number(e.amount || 0), 0);
  };

  const visibleDepts = departments.filter(d => {
    if (["Admin", "Super Admin"].includes(userRole)) return true;
    if (isManager) {
      const hasHeadship = d.headId === currentUser?.id || d.department_head === currentUser?.id || d.head === currentUser?.name;
      const isPrimary = d.name === currentUser?.department || d.id === currentUser?.department;
      return hasHeadship || isPrimary;
    }
    // Employee
    return d.name === currentUser?.department;
  });
  const totalDepts = visibleDepts.length;

  const totalEmployees = users.filter(u =>
    u.status === "Active" &&
    u.department !== "Global Access" &&
    u.department !== "—"
  ).length;

  const totalCumulativeExpenses = expenses
    .filter(e => e.status !== "Rejected")
    .reduce((sum, e) => sum + Number(e.amount || 0), 0);

  let topSpendDept = "—";
  let topSpendAmount = 0;
  visibleDepts.forEach(d => {
    const spend = getCumulativeExpense(d.name);
    if (spend > topSpendAmount) {
      topSpendAmount = spend;
      topSpendDept = d.name;
    }
  });

  const filteredDepartments = visibleDepts.filter(d => {
    const matchesDropdown = selectedDeptFilter === "All Departments" || (d.name || "") === selectedDeptFilter;
    const matchesSearch = (d.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (getDeptHeadName(d.name || "")).toLowerCase().includes(search.toLowerCase());
    return matchesDropdown && matchesSearch;
  });

  const sortedDepartments = [...filteredDepartments].sort((a, b) => {
    let aValue, bValue;
    if (sortField === "id") {
      aValue = a.deptId || a.id;
      bValue = b.deptId || b.id;
    } else if (sortField === "name") {
      aValue = (a.name || "").toLowerCase();
      bValue = (b.name || "").toLowerCase();
    } else if (sortField === "head") {
      aValue = getDeptHeadName(a.name).toLowerCase();
      bValue = getDeptHeadName(b.name).toLowerCase();
    } else if (sortField === "employees") {
      aValue = users.filter(u => u.department === a.name).length;
      bValue = users.filter(u => u.department === b.name).length;
    } else if (sortField === "expense") {
      aValue = getMonthlyExpense(a.name);
      bValue = getMonthlyExpense(b.name);
    } else if (sortField === "status") {
      aValue = a.status || "Active";
      bValue = b.status || "Active";
    }

    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sortedDepartments.length / rowsPerPage);
  const paginatedDepartments = sortedDepartments.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const barChartData = visibleDepts.map(d => ({
    name: d.name,
    spend: getCumulativeExpense(d.name)
  }));

  const getTrendData = (deptName) => {
    const data = [];
    const now = new Date();
    
    if (trendFilter === "Monthly") {
      for (let i = 11; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const label = d.toLocaleString("en-US", { month: "short", year: "2-digit" });
        const yearMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        data.push({ key: yearMonth, label, spend: 0 });
      }
    } else if (trendFilter === "Quarterly") {
      for (let i = 3; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - (i * 3), 1);
        const q = Math.floor(d.getMonth() / 3) + 1;
        const label = `Q${q} '${d.getFullYear().toString().slice(-2)}`;
        data.push({ year: d.getFullYear(), quarter: q, label, spend: 0 });
      }
    } else if (trendFilter === "Yearly") {
      for (let i = 4; i >= 0; i--) {
        const y = now.getFullYear() - i;
        const label = `${y}`;
        data.push({ year: y, label, spend: 0 });
      }
    }

    expenses
      .filter(e => e.department === deptName && e.status !== "Rejected")
      .forEach(e => {
        const eDate = new Date(e.date);
        if (isNaN(eDate.getTime())) return;

        if (trendFilter === "Monthly") {
          const ym = (e.date || "").slice(0, 7);
          const match = data.find(m => m.key === ym);
          if (match) match.spend += Number(e.amount || 0);
        } else if (trendFilter === "Quarterly") {
          const q = Math.floor(eDate.getMonth() / 3) + 1;
          const match = data.find(m => m.year === eDate.getFullYear() && m.quarter === q);
          if (match) match.spend += Number(e.amount || 0);
        } else if (trendFilter === "Yearly") {
          const match = data.find(m => m.year === eDate.getFullYear());
          if (match) match.spend += Number(e.amount || 0);
        }
      });

    return data;
  };

  const getCategoryBreakdown = (deptName) => {
    const breakdown = {
      "Travel": 0,
      "Software": 0,
      "Equipment": 0,
      "Office Supplies": 0,
      "Utilities": 0,
      "Miscellaneous": 0
    };

    let total = 0;
    expenses
      .filter(e => {
        if (e.department !== deptName || e.status === "Rejected") return false;
        const eDate = new Date(e.date);
        if (isNaN(eDate.getTime())) return false;
        
        const now = new Date();
        const diffYears = now.getFullYear() - eDate.getFullYear();
        const diffMonths = diffYears * 12 + (now.getMonth() - eDate.getMonth());
        
        if (pieFilter === "Yearly") {
           return diffYears <= 4 && diffYears >= 0;
        } else {
           return diffMonths <= 11 && diffMonths >= 0;
        }
      })
      .forEach(e => {
        const amount = Number(e.amount || 0);
        const mapped = mapCategory(e.category);
        breakdown[mapped] += amount;
        total += amount;
      });

    return Object.entries(breakdown).map(([category, amount]) => ({
      category,
      amount,
      percentage: total > 0 ? Math.round((amount / total) * 100) : 0
    }));
  };

  const handleAddSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setErrors({});
    const newErrors = {};

    try {
      if (!deptName.trim()) {
        newErrors.name = "Department Name is required.";
      } else {
        const duplicate = (departments || []).some(
          d => d.name.toLowerCase() === deptName.trim().toLowerCase()
        );
        if (duplicate) newErrors.name = "Department Name must be unique.";
      }

      if (!deptDesc.trim()) {
        newErrors.desc = "Description is required.";
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }

      const newDept = await addDepartment({
        name: deptName.trim(),
        description: deptDesc.trim(),
        status: "Active",
        head: deptHead
      });

      if (deptHead) {
        const headUser = users.find(u => u.id === deptHead || u.user_id === deptHead);
        if (headUser && newDept) {
          await updateUser(headUser.id, { role: "Manager", department: newDept.id });
        }
      }

      showToast("Department created successfully.");
      setIsAddOpen(false);
      setDeptName("");
      setDeptDesc("");
      setDeptStatus("Active");
      setDeptHead("");
    } catch (err) {
      console.error("Error in handleAddSubmit:", err);
      const msg = err.response?.data?.message || err.message || "Failed to create department";
      const details = err.response?.data ? JSON.stringify(err.response.data) : "";
      alert(`Error creating department: ${msg} | Details: ${details}`);
      showToast(msg, "error");
    }
  };

  const handleEditClick = (dept) => {
    setEditingDept(dept);
    setDeptName(dept.name);
    setDeptDesc(dept.description || "");
    setDeptStatus(dept.status || "Active");
    let headValue = "";
    if (dept.headId) {
      headValue = dept.headId;
    } else if (dept.head) {
      const u = users.find(usr => usr.name === dept.head);
      if (u) headValue = u.id || u.user_id;
    }
    setDeptHead(headValue);
    setErrors({});
    setIsEditOpen(true);
  };

  const handleEditSubmit = async () => {
    setErrors({});
    const newErrors = {};
    if (!deptName.trim()) {
      newErrors.name = "Department Name is required.";
    } else {
      const duplicate = departments.some(
        d => d.name.toLowerCase() === deptName.trim().toLowerCase() && d.id !== editingDept.id
      );
      if (duplicate) newErrors.name = "Department Name must be unique.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await updateDepartment(editingDept.id, {
        name: deptName.trim(),
        description: deptDesc.trim(),
        status: deptStatus,
        head: deptHead
      });

      if (deptHead) {
        const headUser = users.find(u => u.id === deptHead || u.user_id === deptHead);
        if (headUser) {
          await updateUser(headUser.id, { role: "Manager", department: editingDept.id });
        }
      }

      showToast("Department updated successfully.");
      setIsEditOpen(false);
      setEditingDept(null);
      setDeptName("");
      setDeptDesc("");
      setDeptHead("");
    } catch (e) {
      showToast(e.response?.data?.message || "Failed to update department", "error");
    }
  };

  const handleDeleteClick = (dept) => {
    setDeletingDept(dept);
    setIsDeleteOpen(true);
  };

  const handleDeleteSubmit = async () => {
    if (!deletingDept) return;

    try {
      await deleteDepartment(deletingDept.id);

      const deptMembers = users.filter(u => u.department === deletingDept.name);
      deptMembers.forEach(u => {
        updateUser(u.id, { department: "—" });
      });

      showToast(`Department "${deletingDept.name}" deleted successfully.`);
      setIsDeleteOpen(false);
      setDeletingDept(null);
    } catch (e) {
      showToast(e.response?.data?.message || "Failed to delete department", "error");
    }
  };

  const handleExportCSV = () => {
    const headers = ["Department ID", "Department Name", "Department Head", "Employee Count", "Monthly Spend", "Cumulative Spend", "Status"];
    const rows = sortedDepartments.map(d => {
      const head = getDeptHeadName(d.name);
      const count = users.filter(u => u.department === d.name).length;
      const monthly = getMonthlyExpense(d.name);
      const cumulative = getCumulativeExpense(d.name);
      return [d.deptId || d.id, d.name, head, count, monthly, cumulative, d.status || "Active"];
    });

    const csvContent = "data:text/csv;charset=utf-8,"
      + [headers.join(","), ...rows.map(r => r.map(val => `"${String(val).replace(/"/g, '""')}"`).join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `departments_export_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("CSV exported successfully.");
  };

  const handleRemoveMember = (member) => {
    if (window.confirm(`Are you sure you want to remove ${member.name} from the department?`)) {
      updateUser(member.id, { department: "—" });
      showToast(`Removed ${member.name} from department.`);
    }
  };

  const handleAddMemberSubmit = (deptName) => {
    if (!selectedMemberToAdd) return;
    updateUser(selectedMemberToAdd, { department: deptName });
    showToast("Added employee to department.");
    setSelectedMemberToAdd("");
    setIsDetailAddMemberOpen(false);
  };

  const filterOptions = departments.map(d => d.name);

  // Layout Styles to ensure scroll functionality
  const rootScrollStyle = {
    padding: "1rem 1.2rem",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    overflowY: "auto",
    height: "100%",
    boxSizing: "border-box"
  };

  const gridLayoutStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "1.5rem",
    height: "auto"
  };

  /* ── VIEW 1: SINGLE DEPARTMENT DETAIL DEEP-DIVE ── */
  if (selectedDeptForDetail) {
    const dept = selectedDeptForDetail;
    const deptMembers = users.filter(u => u.department === dept.name);
    const deptManagers = deptMembers.filter(u => u.role === "Manager" && u.status === "Active");
    const deptExpenses = getCumulativeExpense(dept.name);
    const breakdownData = getCategoryBreakdown(dept.name);
    const filteredDeptExpenses = breakdownData.reduce((sum, item) => sum + item.amount, 0);
    const trendData = getTrendData(dept.name);
    const eligibleUsersToAdd = users.filter(u => u.department !== "Global Access" && u.status === "Active");

    // Additional data for new dashboard
    const deptPendingClaims = expenses.filter(c => c.department === dept.name && c.status === "Pending Approval");
    const deptApprovedClaims = expenses.filter(c => c.department === dept.name && (c.status === "Approved"));
    const monthlySpend = getMonthlyExpense(dept.name);

    const pieColors = ["#4361ee", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444", "#06b6d4"];

    return (
      <div className="dept-container" style={rootScrollStyle}>
        {/* CSS Block for Dashboard */}
        <style>{`
          .dash-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; flex-shrink: 0; }
          .dash-title-group { display: flex; flex-direction: column; gap: 0.15rem; }
          .dash-breadcrumb { font-size: 0.8rem; color: var(--text-muted); font-weight: 500; display: flex; gap: 0.4rem; align-items: center; }
          .dash-title { font-size: 1.4rem; font-weight: 800; color: var(--text-primary); margin: 0; letter-spacing: -0.5px; }
          .dash-subtitle { font-size: 0.8rem; color: var(--text-secondary); margin: 0; }
          .dash-actions { display: flex; gap: 0.5rem; align-items: center; }
          
          .kpi-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.75rem; margin-bottom: 1rem; flex-shrink: 0; }
          .kpi-card { background: var(--bg-surface); border-radius: var(--radius-md); padding: 1rem; box-shadow: 0 2px 10px rgba(0,0,0,0.03); display: flex; align-items: center; gap: 0.75rem; transition: transform 0.2s, box-shadow 0.2s; }
          .kpi-card:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0,0,0,0.06); }
          .kpi-icon { width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; flex-shrink: 0; }
          .kpi-content { display: flex; flex-direction: column; gap: 0.15rem; }
          .kpi-label { font-size: 0.75rem; font-weight: 600; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; margin: 0; }
          .kpi-value { font-size: 1.2rem; font-weight: 800; color: var(--text-primary); margin: 0; line-height: 1.2; }
          .kpi-subtext { font-size: 0.7rem; font-weight: 600; margin: 0; }
          
          .dash-grid-top { display: grid; grid-template-columns: 1fr 2fr; gap: 1rem; margin-bottom: 1rem; flex-shrink: 0; }
          .dash-grid-bottom { display: grid; grid-template-columns: 2fr 1fr; gap: 1rem; margin-bottom: 1rem; flex-shrink: 0; }
          
          .dash-card { background: var(--bg-surface); border-radius: var(--radius-md); padding: 1rem; box-shadow: 0 2px 10px rgba(0,0,0,0.03); display: flex; flex-direction: column; }
          .dash-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; }
          .dash-card-title { font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin: 0; }
          
          .overview-grid { display: flex; flex-direction: column; gap: 0.75rem; }
          .overview-row { display: flex; align-items: flex-start; gap: 0.75rem; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }
          .overview-row:last-child { border-bottom: none; padding-bottom: 0; }
          .overview-icon { color: var(--text-muted); width: 20px; flex-shrink: 0; margin-top: 2px; }
          .overview-content { display: flex; flex-direction: column; flex: 1; }
          .overview-label { font-size: 0.8rem; color: var(--text-muted); font-weight: 600; }
          .overview-val { font-size: 0.9rem; font-weight: 600; color: var(--text-primary); margin-top: 0.1rem; }
          
          .emp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 0.75rem; }
          .emp-card { border: 1px solid var(--border); border-radius: 8px; padding: 0.75rem; display: flex; flex-direction: column; gap: 0.75rem; transition: all 0.2s; background: #fff; }
          .emp-card:hover { border-color: var(--primary-light); box-shadow: 0 4px 12px rgba(67, 97, 238, 0.08); }
          .emp-header { display: flex; gap: 1rem; align-items: center; }
          .emp-avatar { width: 44px; height: 44px; border-radius: 50%; background: var(--primary-light); color: var(--primary); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 1.1rem; flex-shrink: 0; }
          .emp-info { display: flex; flex-direction: column; }
          .emp-name { font-weight: 700; font-size: 0.95rem; color: var(--text-primary); }
          .emp-role { font-size: 0.8rem; color: var(--text-secondary); font-weight: 500; }
          .emp-meta { display: flex; flex-direction: column; gap: 0.4rem; background: #f8fafc; padding: 0.5rem; border-radius: 6px; font-size: 0.75rem; }
          .emp-meta-row { display: flex; justify-content: space-between; align-items: center; }
          .emp-meta-lbl { color: var(--text-muted); font-weight: 600; }
          .emp-meta-val { font-weight: 600; color: var(--text-primary); }
          .emp-actions { display: flex; gap: 0.4rem; justify-content: flex-end; margin-top: auto; }
          
          .claims-table th { padding: 0.5rem 1rem; font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; border-bottom: 1px solid var(--border); }
          .claims-table td { padding: 0.5rem 1rem; font-size: 0.85rem; font-weight: 500; border-bottom: 1px solid var(--border); }
          
          @media (max-width: 1024px) {
            .dash-grid-top, .dash-grid-bottom, .dash-grid-half { grid-template-columns: 1fr; }
          }
        `}</style>

        {toast && (
          <div style={{ position: "fixed", top: "80px", right: "2rem", zIndex: 9999, background: toast.type === "error" ? "#fee2e2" : "#d1fae5", border: `1px solid ${toast.type === "error" ? "#fca5a5" : "#6ee7b7"}`, color: toast.type === "error" ? "#dc2626" : "#059669", padding: "0.8rem 1.2rem", borderRadius: "8px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)", fontWeight: 600, fontSize: "0.85rem" }}>
            {toast.message}
          </div>
        )}

        <div className="dash-header">
          <div style={{ width: "100%" }}>

            <div className="dash-breadcrumb">
              <span
                style={{ cursor: "pointer", color: "var(--primary)" }}
                onClick={() => setSelectedDeptForDetail(null)}
              >
                Departments
              </span>
              <span>&gt;</span>
              <span>{dept.name}</span>
            </div>

            {/* Title + Button Row */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "0.5rem"
              }}
            >
              <h1 className="dash-title" style={{ margin: 0 }}>
                {dept.name} Department
              </h1>

              {(isSuperAdmin || isAdmin || isManager) && (
                <button
                  className="header-btn"
                  onClick={() => setIsDetailAddMemberOpen(true)}
                >
                  Add Employee
                </button>
              )}
            </div>

            <p className="dash-subtitle">
              Track, manage and analyze department expenses
            </p>

          </div>
        </div>

        <div className="kpi-row">
          <div className="kpi-card">
            <div className="kpi-icon" style={{ background: "#e0e7ff", color: "#4f46e5" }}><UsersIcon /></div>
            <div className="kpi-content">
              <span className="kpi-label">Total Employees</span>
              <span className="kpi-value">{deptMembers.length}</span>
              <span className="kpi-subtext" style={{ color: "#10b981" }}>Active Members</span>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon" style={{ background: "#dbeafe", color: "#2563eb" }}>{currencySymbol}</div>
            <div className="kpi-content">
              <span className="kpi-label">Total Expenses</span>
              <span className="kpi-value">{fmt(deptExpenses)}</span>
              <span className="kpi-subtext" style={{ color: "#3b82f6" }}>All Time</span>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon" style={{ background: "#fef3c7", color: "#d97706" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>
            </div>
            <div className="kpi-content">
              <span className="kpi-label">Pending Claims</span>
              <span className="kpi-value">{deptPendingClaims.length}</span>
              <span className="kpi-subtext" style={{ color: "#d97706" }}>Needs Review</span>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon" style={{ background: "#dcfce7", color: "#16a34a" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            </div>
            <div className="kpi-content">
              <span className="kpi-label">Approved Claims</span>
              <span className="kpi-value">{deptApprovedClaims.length}</span>
              <span className="kpi-subtext" style={{ color: "#16a34a" }}>This Year</span>
            </div>
          </div>
        </div>

        {/* Full width Employee Details Table */}
        <div className="glass-card Table-card-wrapper" style={{ overflow: "hidden", marginBottom: "1rem", height: "auto", flexShrink: 0, paddingBottom: "0" }}>
          <div style={{ padding: "1rem", borderBottom: "1px solid #e2e8f0" }}>
            <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>Department Employees</h3>
          </div>
          <div style={{ width: "100%", overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                  <th style={{ padding: "1rem", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>EMPLOYEE NAME</th>
                  <th style={{ padding: "1rem", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>EMAIL</th>
                  <th style={{ padding: "1rem", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>DESIGNATION</th>
                  <th style={{ padding: "1rem", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>STATUS</th>
                  <th style={{ padding: "1rem", textAlign: "right", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {deptMembers.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: "center", padding: "4rem 2rem", color: "var(--text-muted)" }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
                        <UsersIcon />
                        <h3 style={{ margin: "1rem 0 0.2rem 0", color: "var(--text-primary)", fontSize: "1.05rem" }}>No employees found.</h3>
                        <p style={{ margin: 0, fontSize: "0.85rem" }}>Add employees to this department to see them here.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  deptMembers.map(member => (
                    <tr key={member.id} style={{ borderBottom: "1px solid #f1f5f9" }} className="table-row-hover">
                      <td style={{ padding: "1rem", fontSize: "0.9rem", fontWeight: 700, color: "var(--text-primary)" }}>{member.name}</td>
                      <td style={{ padding: "1rem", fontSize: "0.85rem" }}>{member.email}</td>
                      <td style={{ padding: "1rem", fontSize: "0.85rem" }}>{member.role || "Employee"}</td>
                      <td style={{ padding: "1rem" }}>
                        <span className={`status-badge ${member.status === "Inactive" ? "inactive" : "active"}`}>{member.status || "Active"}</span>
                      </td>
                      <td style={{ padding: "1rem", textAlign: "right" }}>
                        <div style={{ display: "flex", gap: "0.4rem", justifyContent: "flex-end" }}>
                          <button title="View Employee" className="action-btn action-btn-eye" onClick={() => setViewingEmployee(member)}><EyeIcon /></button>
                          {(isSuperAdmin || isAdmin || isManager) && (
                            <button title="Remove Employee" className="action-btn action-btn-trash" onClick={() => handleRemoveMember(member)}><TrashIcon /></button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Two-column layout for Trend and Category */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1rem", marginBottom: "1rem", flexShrink: 0 }} className="dash-grid-top">
          <div className="dash-card">
            <div className="dash-card-header">
              <h3 className="dash-card-title">Expense Trend (Last 12 Months)</h3>
              <select value={trendFilter} onChange={(e) => setTrendFilter(e.target.value)} className="filter-select" style={{ padding: "0.4rem 0.8rem", borderRadius: "8px", fontSize: "0.85rem", color: "var(--text-primary)" }}>
                <option value="Monthly">Monthly</option>
                <option value="Quarterly">Quarterly</option>
                <option value="Yearly">Yearly</option>
              </select>
            </div>
            <div style={{ width: "100%", height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4361ee" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#4361ee" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} tickFormatter={fmtK} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', fontWeight: 600 }}
                    formatter={(v) => [fmt(v), "Spend"]}
                  />
                  <Area type="monotone" dataKey="spend" stroke="#4361ee" strokeWidth={3} fillOpacity={1} fill="url(#colorSpend)" activeDot={{ r: 6, strokeWidth: 0 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="dash-card">
            <div className="dash-card-header">
              <h3 className="dash-card-title">Expense by Category</h3>
              <select value={pieFilter} onChange={(e) => setPieFilter(e.target.value)} className="filter-select" style={{ padding: "0.4rem 0.8rem", borderRadius: "8px", fontSize: "0.85rem", color: "var(--text-primary)" }}>
                <option value="Monthly">Monthly</option>
                <option value="Quarterly">Quarterly</option>
                <option value="Yearly">Yearly</option>
              </select>
            </div>
            {breakdownData.length > 0 && breakdownData.some(d => d.amount > 0) ? (
              <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "center", alignItems: "center" }}>
                <div style={{ width: "100%", height: 260, position: "relative" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={breakdownData}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={100}
                        paddingAngle={2}
                        dataKey="amount"
                        stroke="none"
                      >
                        {breakdownData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => fmt(v)} contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 25px rgba(0,0,0,0.1)", fontWeight: 600 }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
                    <span style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--text-primary)" }}>{fmt(filteredDeptExpenses)}</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600 }}>Total Spend</span>
                  </div>
                </div>
                <div style={{ width: "100%", marginTop: "0.75rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {breakdownData.map((entry, index) => (
                    <div key={entry.category} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.85rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <div style={{ width: 10, height: 10, borderRadius: "50%", background: pieColors[index % pieColors.length] }}></div>
                        <span style={{ fontWeight: 600, color: "var(--text-secondary)" }}>{entry.category}</span>
                      </div>
                      <div style={{ display: "flex", gap: "1rem" }}>
                        <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>{fmt(entry.amount)}</span>
                        <span style={{ color: "var(--text-muted)", width: "35px", textAlign: "right" }}>{entry.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)" }}>
                No expense data available.
              </div>
            )}
          </div>

        </div>

        <div className="dash-card" style={{ marginBottom: "1rem", flexShrink: 0 }}>
          <div className="dash-card-header">
            <h3 className="dash-card-title">Pending Claims Requiring Review</h3>
            <button onClick={() => window.location.hash = "#claims"} style={{ color: "var(--primary)", background: "transparent", border: "none", padding: 0, fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", textDecoration: "none" }} onMouseEnter={e => e.currentTarget.style.textDecoration = "underline"} onMouseLeave={e => e.currentTarget.style.textDecoration = "none"}>View All Claims &rarr;</button>
          </div>
          <div style={{ width: "100%", overflowX: "auto" }}>
            <table className="claims-table" style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th style={{ textAlign: "right" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {deptPendingClaims.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center", padding: "2rem", color: "var(--text-muted)" }}>No pending claims require review at this time.</td>
                  </tr>
                ) : (
                  deptPendingClaims.map(claim => {
                    return (
                      <tr key={claim.id}>
                        <td>{claim.category}</td>
                        <td style={{ fontWeight: 700 }}>{fmt(claim.amount)}</td>
                        <td>{new Date(claim.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</td>
                        <td><span className="status-badge-inline" style={{ background: "#fef3c7", color: "#d97706" }}>Pending</span></td>
                        <td style={{ textAlign: "right" }}>
                          <button className="header-btn" onClick={() => window.location.hash = "#claims"} style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.4rem 0.8rem", fontSize: "0.75rem", borderRadius: "6px" }}><EyeIcon /> Review Claim</button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <Modal isOpen={isDetailAddMemberOpen} onClose={() => setIsDetailAddMemberOpen(false)} title={`Add Employee to ${dept.name}`} width="440px">
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem", paddingRight: "0.5rem" }}>
            <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)" }}>SELECT EMPLOYEE</label>
            <select value={selectedMemberToAdd} onChange={e => setSelectedMemberToAdd(e.target.value)} className="filter-select" style={{ width: "100%" }}>
              <option value="">Choose Employee...</option>
              {eligibleUsersToAdd.map(u => (
                <option key={u.id} value={u.id}>{u.name} ({u.role} - {u.department})</option>
              ))}
            </select>
          </div>
          <div style={{ marginTop: "1.5rem" }}>
            <ModalActions onCancel={() => setIsDetailAddMemberOpen(false)} onSubmit={() => handleAddMemberSubmit(dept.name)} submitLabel="Add Member" />
          </div>
        </Modal>

        <Modal isOpen={!!viewingEmployee} onClose={() => setViewingEmployee(null)} title="Employee Details" width="450px">
          {viewingEmployee && (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", padding: "0.5rem 0" }}>
              {[
                { label: "Employee Name", value: viewingEmployee.name },
                { label: "Employee ID", value: viewingEmployee.id },
                { label: "Email Address", value: viewingEmployee.email },
                { label: "Phone Number", value: viewingEmployee.phone || "—" },
                { label: "Role", value: viewingEmployee.role },
                { label: "Department", value: viewingEmployee.department },
                { label: "Account Status", value: viewingEmployee.status || "Active" }
              ].map((field) => (
                <div key={field.label} style={{ borderBottom: "1px solid #f1f5f9", paddingBottom: "0.5rem" }}>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 700, marginBottom: "0.2rem" }}>{field.label}</div>
                  <div style={{ fontSize: "0.875rem", color: "var(--text-primary)", fontWeight: 500 }}>
                    {field.label === "Account Status" ? (
                      <span className={`status-badge-inline ${field.value === "Inactive" ? "inactive" : "active"}`}>{field.value}</span>
                    ) : field.value}
                  </div>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1rem" }}>
                <button className="header-btn compact-btn" onClick={() => setViewingEmployee(null)} style={{ background: "#cbd5e1", color: "#334155", boxShadow: "none" }}>Close</button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    );
  }

  /* ── VIEW 2: EMPTY STATE ── */
  if (isEmployee && !selectedDeptForDetail) {
    return (
      <div className="dept-container" style={rootScrollStyle}>
        {toast && (
          <div style={{ position: "fixed", top: "80px", right: "2rem", zIndex: 9999, background: toast.type === "error" ? "#fee2e2" : "#d1fae5", border: `1px solid ${toast.type === "error" ? "#fca5a5" : "#6ee7b7"}`, color: toast.type === "error" ? "#dc2626" : "#059669", padding: "0.8rem 1.2rem", borderRadius: "8px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)", fontWeight: 600, fontSize: "0.85rem" }}>
            {toast.message}
          </div>
        )}
        <div className="detail-header"><h1 className="page-title">Departments</h1></div>
        <div className="empty-state-card">
          <div className="empty-illustration">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <h2>No Assigned Department</h2>
          <p>{userDeptName && userDeptName !== "—" ? `Your assigned department "${userDeptName}" has not been created yet.` : "You are not currently assigned to any department. Please contact your administrator."}</p>
        </div>
      </div>
    );
  }

  /* ── VIEW 3: ADMIN / MANAGER MASTER DASHBOARD ── */
  return (
    <div className="dept-container" style={rootScrollStyle}>
      {toast && (
        <div style={{ position: "fixed", top: "80px", right: "2rem", zIndex: 9999, background: toast.type === "error" ? "#fee2e2" : "#d1fae5", border: `1px solid ${toast.type === "error" ? "#fca5a5" : "#6ee7b7"}`, color: toast.type === "error" ? "#dc2626" : "#059669", padding: "0.8rem 1.2rem", borderRadius: "8px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)", fontWeight: 600, fontSize: "0.85rem" }}>
          {toast.message}
        </div>
      )}

      {/* Removed separate dashboard header to save vertical space */}

      <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem", marginBottom: "1rem", flexShrink: 0 }}>
        <div className="glass-card stat-card" style={{ padding: "1.5rem", minHeight: "10px", display: "flex", alignItems: "center", gap: "1rem" }}>
          <div className="stat-icon-wrapper" style={{ padding: "1rem", background: "#eff6ff", color: "#3b82f6", borderRadius: "8px" }}><BuildingIcon /></div>
          <div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>TOTAL DEPARTMENTS</div>
            <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)" }}>{totalDepts}</div>
          </div>
        </div>
        <div className="glass-card stat-card" style={{ padding: "1.5rem", minHeight: "10px", display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div className="stat-icon-wrapper" style={{ padding: "1rem", background: "#ecfdf5", color: "#10b981", borderRadius: "8px" }}><UsersIcon /></div>
          <div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>TOTAL ACTIVE EMPLOYEES</div>
            <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)" }}>{totalEmployees}</div>
          </div>
        </div>
        <div className="glass-card stat-card" style={{ padding: "1.5rem", minHeight: "10px", display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div className="stat-icon-wrapper" style={{ padding: "1rem", background: "#fef2f2", color: "#ef4444", borderRadius: "8px", fontSize: "1rem", fontWeight: "bold", display: "flex", alignItems: "center", justifycontent: "center" }}>
            {currencySymbol}
          </div>
          <div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>TOTAL EXPENSES</div>
            <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#ef4444" }}>{fmt(totalCumulativeExpenses)}</div>
          </div>
        </div>
        <div className="glass-card stat-card" style={{ padding: "1.5rem", minHeight: "10px", display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div className="stat-icon-wrapper" style={{ padding: "1rem", background: "#fffbeb", color: "#f59e0b", borderRadius: "8px" }}><BuildingIcon /></div>
          <div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>HIGHEST SPENDING DEPT</div>
            <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "180px" }} title={topSpendDept}>{topSpendDept}</div>
          </div>
        </div>
      </div>

      <div className="glass-card controls-wrapper" style={{ padding: "0.75rem 1rem", marginBottom: "0.5rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: "0.75rem", flex: 1, minWidth: "280px" }}>
          <div className="search-wrapper">
            <SearchIcon />
            <input type="text" placeholder="Search by dept name or head..." value={search} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} />
          </div>

        </div>
        <button className="header-btn" onClick={() => setIsAddOpen(true)} style={{ display: "flex", alignItems: "center", gap: "0.5rem", whiteSpace: "nowrap" }}> Create Department</button>
      </div>

      <div className="glass-card Table-card-wrapper" style={{ overflow: "hidden", marginBottom: "1rem", height: "auto", flexShrink: 0 }}>
        <div style={{ width: "100%", overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                <th onClick={() => handleSort("name")} style={{ padding: "1rem", cursor: "pointer", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>DEPARTMENT NAME</th>
                <th onClick={() => handleSort("head")} style={{ padding: "1rem", cursor: "pointer", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>DEPARTMENT HEAD</th>
                <th onClick={() => handleSort("employees")} style={{ padding: "1rem", cursor: "pointer", fontSize: "0.8rem", fontWeight: 700, color: "#64748b", textAlign: "center" }}>EMPLOYEES</th>
                <th onClick={() => handleSort("expense")} style={{ padding: "1rem", cursor: "pointer", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>MONTHLY SPEND</th>
                <th style={{ padding: "1rem", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}> TOTAL SPEND</th>
                <th style={{ padding: "1rem", textAlign: "right", fontSize: "0.8rem", fontWeight: 700, color: "#64748b" }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {paginatedDepartments.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "4rem 2rem", color: "var(--text-muted)" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
                      <BuildingIcon />
                      <h3 style={{ margin: "1rem 0 0.2rem 0", color: "var(--text-primary)", fontSize: "1.05rem" }}>No departments found.</h3>
                      <p style={{ margin: 0, fontSize: "0.85rem" }}>Create your first department to get started.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedDepartments.map(d => {
                  const empCount = users.filter(u => u.department === d.name).length;
                  return (
                    <tr key={d.id} style={{ borderBottom: "1px solid #f1f5f9" }} className="table-row-hover">
                      <td style={{ padding: "1rem", fontSize: "0.9rem", fontWeight: 700, color: "var(--text-primary)" }}>{d.name}</td>
                      <td style={{ padding: "1rem", fontSize: "0.85rem" }}>{getDeptHeadName(d.name)}</td>
                      <td style={{ padding: "1rem", textAlign: "center", fontSize: "0.85rem", fontWeight: 600 }}>{empCount}</td>
                      <td style={{ padding: "1rem", fontSize: "0.85rem" }}>{fmt(getMonthlyExpense(d.name))}</td>
                      <td style={{ padding: "1rem", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary)" }}>{fmt(getCumulativeExpense(d.name))}</td>
                      <td style={{ padding: "1rem", textAlign: "right" }}>
                        <div style={{ display: "flex", gap: "0.4rem", justifyContent: "flex-end" }}>
                          <button title="View Deep Analytics" className="action-btn action-btn-eye" onClick={() => setSelectedDeptForDetail(d)}><EyeIcon /></button>
                          {(isSuperAdmin || isAdmin || isManager) && (
                            <>
                              <button title="Modify Fields" className="action-btn action-btn-pencil" onClick={() => handleEditClick(d)}><PencilIcon /></button>
                              <button title="Purge Record" className="action-btn action-btn-trash" onClick={() => handleDeleteClick(d)}><TrashIcon /></button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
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

      <div className="glass-card" style={{ padding: "1rem", flexShrink: 0 }}>
        <h3 style={{ margin: "0 0 1rem 0", fontSize: "1rem", fontWeight: 650, color: "var(--text-primary)" }}>Department Analytics</h3>

        {barChartData.some(d => d.spend > 0) ? (
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barChartData} margin={{ top: 30, right: 30, left: 20, bottom: 30 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} angle={-25} textAnchor="end" />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} tickFormatter={(value) => value.toLocaleString("en-IN")} width={50} />
                <Tooltip cursor={{ fill: "#f8fafc" }} formatter={(val) => [fmt(val), "Cumulative Spend"]} contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }} />
                <Bar dataKey="spend" fill="var(--primary, #3b82f6)" radius={[6, 6, 0, 0]} maxBarSize={60}>
                  <LabelList dataKey="spend" position="top" formatter={(value) => value.toLocaleString("en-IN")} style={{ fill: "#64748b", fontSize: 13, fontWeight: 700 }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "3rem 1rem", color: "var(--text-muted)", background: "#f8fafc", borderRadius: "10px", border: "1px dashed #cbd5e1" }}>
            <CardSpendIcon />
            <h3 style={{ margin: "1rem 0 0.2rem 0", color: "var(--text-primary)", fontSize: "1.05rem" }}>No spending data available.</h3>
            <p style={{ margin: 0, fontSize: "0.85rem" }}>Expenses will appear here once recorded.</p>
          </div>
        )}
      </div>

      {/* CREATE MODAL */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Create Department" width="460px">
        <FormField
          label="Department Name"
          value={deptName}
          onChange={e => setDeptName(e.target.value)}
          placeholder="Human Resources"
          error={errors.name}
          required
        />
        <FormField
          label="Department Head"
          type="select"
          value={deptHead}
          onChange={e => setDeptHead(e.target.value)}
          options={users.filter(u => u.status === "Active" && u.role === "Manager").map(u => ({ value: u.id || u.user_id, label: u.name }))}
        />
        <FormField
          label="Description"
          type="textarea"
          value={deptDesc}
          onChange={e => setDeptDesc(e.target.value)}
          placeholder="Provide summary detail"
          error={errors.desc}
          required
        />

        <div style={{ marginTop: "1.5rem" }}>
          <ModalActions onCancel={() => setIsAddOpen(false)} onSubmit={handleAddSubmit} submitLabel="Create" />
        </div>
      </Modal>

      {/* EDIT MODAL */}
      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title="Modify Department Configuration" width="460px">
        <FormField
          label="Department Name"
          value={deptName}
          onChange={e => setDeptName(e.target.value)}
          error={errors.name}
          required
        />
        <FormField
          label="Department Head"
          type="select"
          value={deptHead}
          onChange={e => setDeptHead(e.target.value)}
          options={users.filter(u => u.status === "Active" && u.role === "Manager").map(u => ({ value: u.id || u.user_id, label: u.name }))}
        />
        <FormField
          label="Operational Description"
          type="textarea"
          value={deptDesc}
          onChange={e => setDeptDesc(e.target.value)}
          error={errors.desc}
          required
        />
        <FormField
          label="Status Allocation"
          type="select"
          value={deptStatus}
          onChange={e => setDeptStatus(e.target.value)}
          options={["Active", "Inactive"]}
          error={errors.status}
          required
        />
        <div style={{ marginTop: "1.5rem" }}>
          <ModalActions onCancel={() => setIsEditOpen(false)} onSubmit={handleEditSubmit} submitLabel="Apply Modifications" />
        </div>
      </Modal>

      {/* DELETE CONFIRMATION MODAL */}
      <Modal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} title="Confirm System Record Purge" width="420px">
        <p style={{ fontSize: "0.9rem", color: "var(--text-primary)", margin: 0 }}>Are you certain you want to delete the department <strong>"{deletingDept?.name}"</strong>?</p>
        <p style={{ fontSize: "0.8rem", color: "#ef4444", marginTop: "0.5rem", fontWeight: 500 }}>Warning: This action will cleanly unassign all allocated staff members back into unallocated organizational pools. It cannot be reversed.</p>
        <div style={{ marginTop: "1.5rem" }}>
          <ModalActions onCancel={() => setIsDeleteOpen(false)} onSubmit={handleDeleteSubmit} submitLabel="Delete Permanently" />
        </div>
      </Modal>
    </div>
  );
};

export default DepartmentsPage;