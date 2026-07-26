// src/pages/VendorsPage.jsx
import React, { useState, useEffect } from "react";
import { useApp } from "../contexts/AppContext.jsx";
import Modal, { FormField, ModalActions, EmptyState } from "../components/Modal.jsx";
import Pagination from "../components/Pagination.jsx";

import { EyeIcon, PencilIcon, TrashIcon } from "../components/ActionIcons.jsx";

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const BuildingIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>
  </svg>
);
const WalletIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>
  </svg>
);
const BriefcaseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
  </svg>
);
const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);
const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);
const MapPinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);

const CATEGORIES = ["Cloud Infrastructure","Software","CRM","Design Tool","Travel","Office Supplies","Marketing","Facilities","Training","Other"];
const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const BLANK = { vendorId:"", name:"", category: CATEGORIES[0], contact:"", phone:"", contactPerson: "", address: "", status: "Active" };

const EmptyIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#c0d0da" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);

const thS = { padding: "1.1rem 1.2rem", textAlign: "left", fontWeight: 700, color: "#64748b", borderBottom: "1px solid #e2e8f0", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em", background: "#f8fafc", whiteSpace: "nowrap" };
const tdS = { padding: "1rem 1.2rem", borderBottom: "1px solid #f1f5f9", color: "#475569", fontSize: "0.85rem", fontWeight: 600, whiteSpace: "nowrap", verticalAlign: "middle" };

const VendorsPage = () => {
  const { vendors = [], addVendor, updateVendor, deleteVendor, expenses = [] } = useApp();
  const [open,   setOpen]   = useState(false);
  const [form,   setForm]   = useState(BLANK);
  const [search, setSearch] = useState("");
  const [error,  setError]  = useState("");
  
  // Track which vendor is being edited (null means adding a new vendor)
  const [editingId, setEditingId] = useState(null);
  const [viewingVendor, setViewingVendor] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const filtered = vendors.filter(v =>
    (v.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (v.category || "").toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  // Safeguard pagination boundaries when filtered list updates
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [filtered.length, totalPages, currentPage]);

  const handleOpenAddModal = () => {
    setEditingId(null);
    const newId = `VEND${String(vendors.length + 1).padStart(3, '0')}`;
    setForm({ ...BLANK, vendorId: newId });
    setError("");
    setOpen(true);
  };

  const handleOpenEditModal = (vendor) => {
    setEditingId(vendor.id);
    setForm({
      vendorId: vendor.vendorId || "",
      name: vendor.name || "",
      category: vendor.category || CATEGORIES[0],
      contact: vendor.contact || "",
      phone: vendor.phone || "",
      contactPerson: vendor.contactPerson || "",
      address: vendor.address || "",
      status: vendor.status || "Active"
    });
    setError("");
    setOpen(true);
  };

  const handleSubmit = async () => {
    if (!form.vendorId || !form.name || !form.category || !form.contact || !form.phone) { 
      setError("Vendor ID, Name, Category, Contact Email, and Phone Number are required."); 
      return; 
    }
    
    // Check duplicate name, ignoring the vendor currently being edited
    const isDuplicate = vendors.find(v => 
      v.name?.toLowerCase() === form.name.toLowerCase() && String(v.id) !== String(editingId)
    );
    
    if (isDuplicate) {
      setError("A vendor with this name already exists."); 
      return;
    }

    try {
      if (editingId) {
        await updateVendor(editingId, form);
      } else {
        await addVendor(form);
      }

      setForm(BLANK); 
      setEditingId(null);
      setError(""); 
      setOpen(false);
    } catch (err) {
      console.error(err);
      const apiError = err.response?.data;
      if (apiError) {
        if (typeof apiError === "object") {
          let messages = "";
          const errorObj = apiError.errors || apiError;
          if (typeof errorObj === "object") {
            messages = Object.entries(errorObj)
              .map(([key, val]) => {
                const label = key === "non_field_errors" || key === "detail" || key === "status" ? "" : `${key}: `;
                const msg = Array.isArray(val) ? val.join(", ") : (typeof val === "object" ? JSON.stringify(val) : val);
                return `${label}${msg}`;
              })
              .filter(m => m.trim() !== "false" && m.trim() !== "")
              .join(" | ");
          } else {
            messages = String(errorObj);
          }
          setError(messages || apiError.message || "Failed to save vendor.");
        } else {
          setError(String(apiError));
        }
      } else {
        setError(err.message || "Failed to save vendor. Please check input values.");
      }
    }
  };

  const handleDeleteSubmit = async () => {
    if (!deleteTarget) return;
    try {
      await deleteVendor(deleteTarget.id);
      setDeleteTarget(null);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to delete vendor.");
    }
  };

  const vendorSpend = (name) => expenses.filter(e => e.vendor === name).reduce((s, e) => s + Number(e.amount || 0), 0);

  const paginatedVendors = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div style={{ padding:"1.4rem 1.8rem", display:"flex", flexDirection:"column", gap:"0.5rem", overflowY:"auto", height:"100%" }}>

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" , marginBottom:"0.25rem"}}>
        <h2 style={{ fontSize:"1.1rem", fontWeight:700, color:"var(--text-primary)", margin: 0 }}>Vendors</h2>
        <button className="header-btn" onClick={handleOpenAddModal}>Add Vendor</button>
      </div>

      {vendors.length === 0 ? (
        <EmptyState icon={<EmptyIcon />} title="No vendors added yet"
          subtitle="Add vendors so you can link them when logging expenses."
          action={<button className="header-btn" onClick={handleOpenAddModal}>Add Vendor</button>}
        />
      ) : (
        <>
          <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap" }}>
            {[
              { label:"Total Vendors",  value:vendors.length,                                             color:"#1d7fb5" },
              { label:"Active Vendors", value:vendors.filter(v=>v.status==="Active").length,                color:"var(--primary)" },
              { label:"Total Spend",    value:fmt(vendors.reduce((s,v)=>s+vendorSpend(v.name),0)),          color:"#b45309" },
            ].map(s => (
              <div key={s.label} className="glass-card" style={{ flex:1, minWidth:140, padding:"0.80rem 0.9rem", background:"#fff" }}>
                <div style={{ fontSize:"0.65rem", color:"var(--text-muted)", textTransform:"uppercase", letterSpacing:"0.5px" }}>{s.label}</div>
                <div style={{ fontSize:"1.35rem", fontWeight:800, color:s.color, marginTop:"0.2rem" }}>{s.value}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:"0.75rem", marginBottom:"0.5rem" }}>
            <div className="search-wrapper">
              <SearchIcon />
              <input value={search} onChange={e=>{setSearch(e.target.value); setCurrentPage(1);}} placeholder="Search vendors…" />
            </div>

            <div className="glass-card" style={{ padding: 0, overflowX: "auto", border: "1px solid var(--border)", marginTop: "1rem" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th style={thS}>Vendor Name</th>
                    <th style={thS}>Category</th>
                    <th style={thS}>Contact</th>
                    <th style={thS}>Status</th>
                    <th style={thS}>Total Spend</th>
                    <th style={thS}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedVendors.map((v,i) => {
                    const spend = vendorSpend(v.name);
                    let getShadow = "0 2px 8px rgba(59, 130, 246, 0.35)"; 
                    if (v.status === "Active" || !v.status) getShadow = "0 2px 8px rgba(16, 185, 129, 0.35)";
                    if (v.status === "Inactive") getShadow = "0 2px 8px rgba(239, 68, 68, 0.35)";

                    return (
                      <tr 
                        key={v.id}
                        style={{ background: "#fff", transition: "background 0.2s" }}
                        onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
                        onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                      >
                        <td style={{ ...tdS, color: "#1e293b", fontWeight: 700 }}>{v.name}</td>
                        <td style={{ ...tdS }}>{v.category}</td>
                        <td style={{ ...tdS }}>
                          {v.contact || v.phone || "—"}
                        </td>
                        <td style={tdS}>
                          <span style={{ 
                            padding: "0.35rem 0.85rem", 
                            borderRadius: "20px", 
                            fontSize: "0.75rem", 
                            fontWeight: 700, 
                            whiteSpace: "nowrap",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: v.status === "Inactive" ? "rgba(239,68,68,0.12)" : "rgba(16,185,129,0.12)", 
                            color: v.status === "Inactive" ? "#ef4444" : "#10b981", 
                            border: v.status === "Inactive" ? "1px solid rgba(239,68,68,0.25)" : "1px solid rgba(16,185,129,0.25)",
                            boxShadow: getShadow
                          }}>
                            {v.status || "Active"}
                          </span>
                        </td>
                        <td style={{ ...tdS, color: "#ea580c", fontWeight: 700 }}>
                          {fmt(spend)}
                        </td>
                        <td style={{ ...tdS, textAlign: "left" }}>
                          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                            <button title="View Vendor" style={{ background: "none", border: "none", cursor: "pointer", color: "#3b82f6", padding: 0 }} onClick={() => setViewingVendor(v)}><EyeIcon /></button>
                            <button title="Edit Vendor" style={{ background: "none", border: "none", cursor: "pointer", color: "#1e293b", padding: 0 }} onClick={() => handleOpenEditModal(v)}><PencilIcon /></button>
                            <button title="Delete Vendor" style={{ background: "none", border: "none", cursor: "pointer", color: "#ef4444", padding: 0 }} onClick={() => setDeleteTarget(v)}><TrashIcon /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {paginatedVendors.length === 0 && (
                    <tr>
                      <td colSpan="6" style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>No vendors found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
              
              {totalPages > 1 && (
                <Pagination 
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              )}
            </div>
          </div>
        </>
      )}

      <Modal isOpen={open} onClose={() => setOpen(false)} title={editingId ? "Edit Vendor" : "Add Vendor"} width="520px">
        {error && <div style={{ background:"#fff5f5", border:"1px solid #fecaca", borderRadius:8, padding:"0.6rem", marginBottom:"0.8rem", fontSize:"0.8rem", color:"#dc2626" }}>{error}</div>}
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}>
          <FormField label="Vendor Name"   value={form.name}     onChange={set("name")}     placeholder="e.g. Zoho Corporation" required />
          <FormField label="Category"      value={form.category} onChange={set("category")} type="select" options={CATEGORIES} required />
        </div>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}>
          <FormField label="Contact Email" value={form.contact}  onChange={set("contact")}  placeholder="billing@vendor.com" type="email" required />
          <FormField label="Phone Number"  value={form.phone}    onChange={set("phone")}    placeholder="+91 98765 43210" required />
        </div>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}>
          <FormField label="Contact Person" value={form.contactPerson} onChange={set("contactPerson")} placeholder="John Doe" />
          {editingId ? (
            <FormField label="Status" value={form.status} onChange={set("status")} type="select" options={["Active", "Inactive"]} required />
          ) : <div />}
        </div>
        
        <div style={{ marginBottom: "0.5rem" }}>
          <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.3rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Address</label>
          <textarea value={form.address} onChange={set("address")} placeholder="Vendor Address"
            style={{ width: "100%", padding: "0.6rem 0.8rem", borderRadius: "6px", border: "1.5px solid #c5ede8", outline: "none", background: "#f7fffe", minHeight: "50px", resize: "vertical", fontFamily: "inherit", fontSize: "0.85rem" }}
            onFocus={e => { e.target.style.borderColor = "var(--primary)"; e.target.style.boxShadow = "0 0 0 3px var(--border)"; }}
            onBlur={e => { e.target.style.borderColor = "#c5ede8"; e.target.style.boxShadow = "none"; }}
          />
        </div>

        <ModalActions onCancel={() => setOpen(false)} onSubmit={handleSubmit} submitLabel={editingId ? "Save Changes" : "Add Vendor"} />
      </Modal>

      {/* Read-Only View Vendor Modal */}
      <Modal isOpen={!!viewingVendor} onClose={() => setViewingVendor(null)} title="Vendor Details" width="530px">
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          
          {/* Main Top Section */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              {/* Large Building Icon Container */}
              <div style={{ width: "56px", height: "56px", background: "#f0f5ff", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <BuildingIcon />
              </div>
              
              {/* Name and Status */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                <h2 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#1e293b", margin: 0 }}>
                  {viewingVendor?.name || "—"}
                </h2>
                <div>
                  <span style={{ 
                    display: "inline-flex", alignItems: "center", gap: "0.3rem", 
                    padding: "0.15rem 0.5rem", borderRadius: "10px", 
                    fontSize: "0.7rem", fontWeight: 700,
                    background: viewingVendor?.status === "Inactive" ? "#fef2f2" : "#ecfdf5", 
                    color: viewingVendor?.status === "Inactive" ? "#ef4444" : "#10b981" 
                  }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: viewingVendor?.status === "Inactive" ? "#ef4444" : "#10b981" }} />
                    {viewingVendor?.status || "Active"}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Total Spend Box */}
            <div style={{ padding: "0.6rem 0.8rem", border: "1px solid #e2e8f0", borderRadius: "10px", minWidth: "110px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.1rem" }}>
                <span style={{ fontSize: "0.65rem", fontWeight: 600, color: "#64748b" }}>Total Spend</span>
                <span style={{ fontSize: "1.05rem", fontWeight: 700, color: "#3b82f6" }}>
                  {viewingVendor ? fmt(vendorSpend(viewingVendor.name)) : "₹0"}
                </span>
              </div>
              <div style={{ background: "#eff6ff", width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginLeft: "0.8rem" }}>
                <WalletIcon />
              </div>
            </div>
          </div>
          
          {/* Category Box */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", padding: "0 0.3rem" }}>
            <div style={{ width: "32px", height: "32px", background: "#f0f5ff", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <BriefcaseIcon />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "#64748b" }}>Category</span>
              <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#334155" }}>{viewingVendor?.category || "—"}</span>
            </div>
          </div>

          <div style={{ height: "1px", background: "#f1f5f9", margin: "0.1rem 0" }} />

          {/* Contact Information */}
          <div style={{ border: "1px solid #e2e8f0", borderRadius: "10px", padding: "0.9rem 1.1rem" }}>
            <h4 style={{ fontSize: "0.7rem", fontWeight: 700, color: "#3b82f6", textTransform: "uppercase", letterSpacing: "0.5px", margin: "0 0 1rem 0" }}>
              CONTACT INFORMATION
            </h4>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              
              <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                <div style={{ width: 30, height: 30, background: "#f0f5ff", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <UserIcon />
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "#64748b" }}>Contact Person</span>
                  <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>{viewingVendor?.contactPerson || "—"}</span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                <div style={{ width: 30, height: 30, background: "#f0f5ff", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <PhoneIcon />
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "#64748b" }}>Phone Number</span>
                  <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>{viewingVendor?.phone || "—"}</span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", gridColumn: "span 2" }}>
                <div style={{ width: 30, height: 30, background: "#f0f5ff", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <MailIcon />
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "#64748b" }}>Email</span>
                  <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>{viewingVendor?.contact || "—"}</span>
                </div>
              </div>

            </div>
          </div>

          {/* Address */}
          <div style={{ border: "1px solid #e2e8f0", borderRadius: "10px", padding: "0.9rem 1.1rem" }}>
            <h4 style={{ fontSize: "0.7rem", fontWeight: 700, color: "#3b82f6", textTransform: "uppercase", letterSpacing: "0.5px", margin: "0 0 1rem 0" }}>
              ADDRESS
            </h4>
            <div style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start" }}>
              <div style={{ width: 30, height: 30, background: "#f0f5ff", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <MapPinIcon />
              </div>
              <div style={{ display: "flex", flexDirection: "column", paddingTop: "0.1rem" }}>
                <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b", lineHeight: "1.4" }}>
                  {viewingVendor?.address ? viewingVendor.address.split('\n').map((line, i) => <React.Fragment key={i}>{line}<br/></React.Fragment>) : "—"}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.6rem", marginTop: "0.2rem" }}>
            <button onClick={() => setViewingVendor(null)} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "6px", padding: "0.5rem 1.2rem", color: "#334155", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = "#f1f5f9"}
              onMouseLeave={e => e.currentTarget.style.background = "#f8fafc"}
            >
              Close
            </button>
            <button onClick={() => { setViewingVendor(null); handleOpenEditModal(viewingVendor); }} style={{ background: "#3b82f6", border: "none", borderRadius: "6px", padding: "0.5rem 1.2rem", color: "#fff", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer", transition: "all 0.2s", boxShadow: "0 4px 12px rgba(59, 130, 246, 0.25)" }}
              onMouseEnter={e => e.currentTarget.style.background = "#2563eb"}
              onMouseLeave={e => e.currentTarget.style.background = "#3b82f6"}
            >
              Edit Vendor
            </button>
          </div>

        </div>
      </Modal>
      
      {/* DELETE CONFIRMATION MODAL */}
      <Modal isOpen={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} title="Confirm System Record Purge" width="420px">
        <p style={{ fontSize: "0.9rem", color: "var(--text-primary)", margin: 0 }}>Are you certain you want to deactivate the vendor <strong>"{deleteTarget?.name}"</strong>?</p>
        <p style={{ fontSize: "0.8rem", color: "#ef4444", marginTop: "0.5rem", fontWeight: 500 }}>Warning: This action will mark this vendor as inactive in the system registry. You can reverse this later by editing the vendor configuration.</p>
        <div style={{ marginTop: "1.5rem" }}>
          <ModalActions onCancel={() => setDeleteTarget(null)} onSubmit={handleDeleteSubmit} submitLabel="Delete Permanently" />
        </div>
      </Modal>
    </div>
  );
};

export default VendorsPage;