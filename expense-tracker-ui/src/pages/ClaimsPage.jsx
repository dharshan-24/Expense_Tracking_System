// src/pages/ClaimsPage.jsx
import React, { useState } from "react";
import { useApp } from "../contexts/AppContext.jsx";
import Modal, { EmptyState } from "../components/Modal.jsx";
import Pagination from "../components/Pagination.jsx";

const STAGE = {
  "Manager Pending": { color: "#ea580c", bg: "#fff7ed", border: "#fed7aa" },
  "Admin Pending": { color: "#d97706", bg: "#fef3c7", border: "#fde68a" },
  "Super Admin Pending": { color: "#b45309", bg: "#fef3c7", border: "#fcd34d" },
  "Approved": { color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0" },
  "Rejected": { color: "#dc2626", bg: "#fef2f2", border: "#fecaca" },
};

const isSelfClaim = (claim, user) => {
  if (!claim || !user) return false;
  const currentUserId = user.id || user.user_id;
  const currentUserName = (user.name || user.employee_name || "").toLowerCase().trim();
  const currentUserEmail = (user.email || "").toLowerCase().trim();

  const claimUserId = claim.user_id || claim.user || claim.created_by || claim.createdBy;
  if (currentUserId && claimUserId) {
    if (String(claimUserId) === String(currentUserId)) return true;
    if (typeof claimUserId === "object" && (String(claimUserId.id) === String(currentUserId) || String(claimUserId.user_id) === String(currentUserId))) return true;
  }

  const claimUserName = (claim.employee_name || claim.user_name || (typeof claim.user === "string" ? claim.user : "")).toLowerCase().trim();
  if (currentUserName && claimUserName && claimUserName === currentUserName) return true;

  const claimEmail = (claim.email || claim.user_email || "").toLowerCase().trim();
  if (currentUserEmail && claimEmail && claimEmail === currentUserEmail) return true;

  return false;
};

import { EyeIcon } from "../components/ActionIcons.jsx";

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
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

const ImageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
);

const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

const EmptyIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#c0d0da" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <polyline points="9 15 11 17 15 13" />
  </svg>
);

const ClaimsPage = () => {
  const { claims, updateExpenseStatus, currentUser } = useApp();
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [approvalDecision, setApprovalDecision] = useState("Pending Approval");
  const [previewImage, setPreviewImage] = useState(null);
  const [feedbackModal, setFeedbackModal] = useState(null);
  const rowsPerPage = 6;

  const approve = async (id) => {
    await updateExpenseStatus(id, "Approve");
  };

  const reject = async (id) => {
    await updateExpenseStatus(id, "Rejected");
  };

  const handleApprovalAction = async (claim, actionType) => {
    try {
      if (actionType === "Reject") {
        await reject(claim.id);
        setFeedbackModal({
          type: "success",
          title: "Claim Rejected",
          message: "The claim has been successfully rejected."
        });
      } else if (actionType === "Approve") {
        await approve(claim.id);
        setFeedbackModal({
          type: "success",
          title: "Claim Approved",
          message: "The claim has been successfully approved."
        });
      }
      setDrawerOpen(false);
    } catch (error) {
      console.error("Error performing approval action:", error);
      const backendMsg = error.response?.data?.message || error.response?.data?.detail;
      setFeedbackModal({
        type: "error",
        title: "Action Failed",
        message: backendMsg || error.message || "Failed to perform action."
      });
    }
  };

  const isAdmin = ["Admin", "Super Admin"].includes(currentUser?.role);
  const isManager = currentUser?.role === "Manager";

  const scopedClaims = claims; // Backend API already enforces role-based access

  const counts = (k) => scopedClaims.filter((c) => c.status === k).length;

  const sortedClaims = [...scopedClaims]
    .filter(c =>
      c.id.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase()) ||
      c.department.toLowerCase().includes(search.toLowerCase())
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

  const totalPages = Math.ceil(sortedClaims.length / rowsPerPage);
  const paginatedClaims = sortedClaims.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  return (
    /* FIXED: Changed height to 100vh and added sizing box calculations to guarantee the scroll track activates */
    <div style={{ padding: "1.4rem 1.8rem", display: "flex", flexDirection: "column", gap: "0.6rem", overflowY: "auto", height: "calc(100vh - 60px)", boxSizing: "border-box" }}>

      {claims.length === 0 ? (
        <EmptyState
          icon={<EmptyIcon />}
          title="No expenses to review"
          subtitle='All expenses will appear here for manager and finance review.'
        />
      ) : (
        <>
          {/* Summary Metrics Row */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", flexShrink: 0 }}>
            {(() => {
              const role = currentUser?.role;
              const cards = [];
              if (role === "Manager") cards.push(["Manager Pending", counts("Manager Pending"), "#ea580c"]);
              else if (role === "Admin") cards.push(["Admin Pending", counts("Admin Pending"), "#d97706"]);
              else if (role === "Super Admin") cards.push(["Super Admin Pending", counts("Super Admin Pending"), "#b45309"]);
              else cards.push(["Pending Approvals", counts("Manager Pending") + counts("Admin Pending") + counts("Super Admin Pending"), "#ea580c"]);
              
              cards.push(["Approved", counts("Approved"), "#059669"]);
              cards.push(["Rejected", counts("Rejected"), "#dc2626"]);
              return cards;
            })().map(([l, v, c]) => (
              <div key={l} className="glass-card" style={{ flex: 1, minWidth: 130, padding: "0.8rem 1rem", background: "#fff", borderLeft: `3px solid ${c}` }}>
                <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{l}</div>
                <div style={{ fontSize: "1.6rem", fontWeight: 800, color: c, marginTop: "0.15rem" }}>{v}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "flex-start", alignItems: "center", marginTop: "0.5rem", marginBottom: "0.5rem", }}>
            <div className="search-wrapper">
              <SearchIcon />
              <input 
                value={search} 
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }} 
                placeholder="Search claims..." 
              />
            </div>
          </div>

          {/* Claims Table Layout */}
          <div className="modern-table-container">
            <style>{`
              .modern-table-container {
                overflow-x: auto;
                overflow-y: auto;
                max-height: calc(100vh - 270px);
                background: #fff;
                border: 1px solid #e2e8f0;
                border-radius: 8px;
                box-shadow: 0 1px 3px rgba(0,0,0,0.05);
                display: flex;
                flex-direction: column;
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
                padding: 0.6rem 0.75rem;
                font-size: 0.72rem;
                font-weight: 600;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                color: #64748b;
                border-bottom: 1px solid #e2e8f0;
                z-index: 10;
                white-space: nowrap;
              }
              .modern-table td {
                padding: 0.8rem 1rem;
                font-size: 0.85rem;
                font-weight: 500;
                color: var(--text-primary);
                border-bottom: 1px solid var(--border);
                white-space: nowrap;
              }
              .modern-table th:last-child {
                position: sticky;
                right: 0;
                background: #f8fafc;
                z-index: 11;
              }
              .modern-table td:last-child {
                position: sticky;
                right: 0;
                background: inherit;
                z-index: 1;
              }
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

              .badge {
                padding: 0.2rem 0.6rem;
                border-radius: 12px;
                font-size: 0.72rem;
                font-weight: 600;
                white-space: nowrap;
                display: inline-block;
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
            <table className="modern-table">
              <thead>
                <tr>
                  <th style={{ textTransform: "uppercase", fontSize: "0.7rem", color: "#9ca3af", letterSpacing: "0.05em", paddingBottom: "1rem" }}>Description</th>
                  <th style={{ textTransform: "uppercase", fontSize: "0.7rem", color: "#9ca3af", letterSpacing: "0.05em", paddingBottom: "1rem" }}>Department</th>
                  <th style={{ textTransform: "uppercase", fontSize: "0.7rem", color: "#9ca3af", letterSpacing: "0.05em", paddingBottom: "1rem" }}>Amount</th>
                  <th style={{ textTransform: "uppercase", fontSize: "0.7rem", color: "#9ca3af", letterSpacing: "0.05em", paddingBottom: "1rem" }}>Date</th>
                  <th style={{ textTransform: "uppercase", fontSize: "0.7rem", color: "#9ca3af", letterSpacing: "0.05em", paddingBottom: "1rem" }}>Status</th>
                  <th style={{ textTransform: "uppercase", fontSize: "0.7rem", color: "#9ca3af", letterSpacing: "0.05em", paddingBottom: "1rem", textAlign: "center" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedClaims.map((claim) => {
                  const sc = STAGE[claim.status] || {};
                  return (
                    <tr key={claim.id}>
                      <td><span className="truncate-text" title={claim.description} style={{ fontWeight: 600, color: "#1f2937", fontSize: "0.85rem" }}>{claim.description}</span></td>
                      <td style={{ color: "#4b5563", fontSize: "0.85rem", fontWeight: 500 }}>{claim.department}</td>
                      <td style={{ color: "#b45309", fontWeight: 700, fontSize: "0.85rem" }}>{fmt(claim.amount)}</td>
                      <td style={{ color: "#9ca3af", fontSize: "0.8rem", fontWeight: 500 }}>{claim.date || "—"}</td>
                      <td>
                        <span className="badge" style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>
                          {claim.status}
                        </span>
                      </td>
                      <td style={{ textAlign: "center" }}>
                        <button 
                          title="View Claim Details" 
                          onClick={() => { setSelectedClaim(claim); setDrawerOpen(true); }}
                          style={{ 
                            background: "#3b82f6", 
                            color: "#fff", 
                            border: "none", 
                            borderRadius: "6px", 
                            padding: "0.45rem 1rem", 
                            fontSize: "0.75rem", 
                            fontWeight: 600, 
                            cursor: "pointer",
                            boxShadow: "0 2px 4px rgba(59, 130, 246, 0.2)"
                          }}
                        >
                          View Claim
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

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

      {/* Drawer */}
      {drawerOpen && selectedClaim && (
        <>
          <div className="drawer-overlay" onClick={() => setDrawerOpen(false)} />
          
          <div className="drawer-content">
            
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.9rem 1.2rem", borderBottom: "1px solid #e2e8f0", background: "#fff", zIndex: 10 }}>
              <h3 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 700, color: "#1e293b" }}>Claim Details</h3>
              <button onClick={() => setDrawerOpen(false)} style={{ background: "transparent", border: "none", cursor: "pointer", color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center", padding: "0.3rem", borderRadius: "6px", transition: "all 0.2s" }} onMouseEnter={ev => ev.currentTarget.style.background = "#f1f5f9"} onMouseLeave={ev => ev.currentTarget.style.background = "transparent"}>
                <CloseIcon />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "1.2rem 1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", paddingBottom: "1rem", borderBottom: "1px solid #e2e8f0" }}>
                <div style={{ display: "flex", gap: "0.8rem", alignItems: "center" }}>
                  <div style={{ width: "48px", height: "48px", background: "#eff6ff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#3b82f6" }}>
                    <DocumentIcon />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem" }}>
                    <h2 style={{ fontSize: "1.15rem", fontWeight: 800, color: "#1e293b", margin: 0 }}>
                      {selectedClaim.description}
                    </h2>
                    <div style={{ fontSize: "0.75rem", color: "#64748b", fontWeight: 600 }}>
                      Logged on {selectedClaim.date}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.3rem" }}>
                  <span style={{ fontSize: "1.2rem", fontWeight: 800, color: "#3b82f6" }}>
                    {fmt(selectedClaim.amount)}
                  </span>
                  <span style={{ 
                      padding: "0.2rem 0.6rem", borderRadius: "20px", 
                      fontSize: "0.65rem", fontWeight: 700,
                      background: STAGE[selectedClaim.status]?.bg, 
                      color: STAGE[selectedClaim.status]?.color, 
                      border: `1px solid ${STAGE[selectedClaim.status]?.border}`
                    }}>
                      {selectedClaim.status}
                  </span>
                </div>
              </div>

              <div className="info-card">
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                    <div style={{ color: "#94a3b8" }}><UsersIcon /></div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "#64748b" }}>Department</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>{selectedClaim.department}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                    <div style={{ color: "#94a3b8" }}><TagIcon /></div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "#64748b" }}>Category</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>{selectedClaim.category}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                    <div style={{ color: "#94a3b8" }}><BuildingIcon /></div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "#64748b" }}>Vendor</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>{selectedClaim.vendor || "—"}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                    <div style={{ color: "#94a3b8" }}><CalendarIcon /></div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "#64748b" }}>Claim Date</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>{selectedClaim.date}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="info-card">
                <h4 style={{ fontSize: "0.75rem", fontWeight: 700, color: "#475569", margin: 0, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Description
                </h4>
                <p style={{ fontSize: "0.85rem", color: "#334155", margin: 0, lineHeight: 1.5 }}>
                  {selectedClaim.description}
                </p>
              </div>

              <div className="info-card">
                <h4 style={{ fontSize: "0.75rem", fontWeight: 700, color: "#475569", margin: 0, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Receipt & Attachments
                </h4>
                <div style={{ display: "flex", gap: "0.8rem", marginTop: "0.2rem" }}>
                  {selectedClaim.attachment && (selectedClaim.attachment.match(/\.(jpeg|jpg|gif|png)$/i) || selectedClaim.attachment.startsWith("data:image")) ? (
                    <div 
                      style={{ width: "140px", height: "140px", borderRadius: "8px", border: "1px solid #e2e8f0", overflow: "hidden", cursor: "zoom-in", position: "relative" }}
                      onClick={() => { setPreviewImage(selectedClaim.attachment.startsWith('/') ? `http://localhost:8000${selectedClaim.attachment}` : selectedClaim.attachment); }}
                    >
                      <img 
                        src={selectedClaim.attachment.startsWith('/') ? `http://localhost:8000${selectedClaim.attachment}` : selectedClaim.attachment} 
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

              <div className="info-card" style={{ background: "transparent", border: "none", padding: "0 0.5rem" }}>
                <h4 style={{ fontSize: "0.75rem", fontWeight: 700, color: "#475569", margin: "0 0 1rem 0", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Timeline
                </h4>
                <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
                  
                  <div style={{ position: "absolute", left: "9px", top: "10px", bottom: "30px", width: "2px", background: "#e2e8f0", zIndex: 0 }}></div>
                  
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", position: "relative", zIndex: 1, marginBottom: "1.2rem" }}>
                    <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#fff", border: "2px solid #10b981", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "2px" }}>
                      <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10b981" }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", flex: 1 }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem" }}>
                        <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>Claim Submitted</span>
                        <span style={{ fontSize: "0.75rem", color: "#64748b" }}>{selectedClaim.date}</span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem", textAlign: "right" }}>
                        <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#475569" }}>System</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", position: "relative", zIndex: 1 }}>
                    <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#fff", border: selectedClaim.status.includes("Approved") ? "2px solid #10b981" : "2px solid #94a3b8", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "2px" }}>
                      <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: selectedClaim.status.includes("Approved") ? "#10b981" : "#94a3b8" }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", flex: 1 }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem" }}>
                        <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1e293b" }}>{selectedClaim.status}</span>
                        <span style={{ fontSize: "0.75rem", color: "#64748b" }}>Current Status</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {(() => {
              const role = currentUser?.role;
              if (selectedClaim.status === "Approved" || selectedClaim.status === "Rejected") return null;
              if (role === "Employee") return null;
              if (isSelfClaim(selectedClaim, currentUser)) return null;
              return (
                <div style={{ padding: "16px 20px", borderTop: "1px solid #e5e7eb", background: "#fff", display: "flex", gap: "12px", zIndex: 10, flexShrink: 0 }}>
                  <button
                    onClick={() => handleApprovalAction(selectedClaim, "Reject")}
                    style={{ flex: 1, height: "46px", background: "#fff", border: "1.5px solid #ef4444", borderRadius: "8px", color: "#ef4444", fontSize: "0.95rem", fontWeight: 700, cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "#fef2f2"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "#fff"; }}
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => handleApprovalAction(selectedClaim, "Approve")}
                    style={{ flex: 1, height: "46px", background: "#10b981", border: "none", borderRadius: "8px", color: "#fff", fontSize: "0.95rem", fontWeight: 700, cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(16, 185, 129, 0.25)" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "#059669"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "#10b981"; }}
                  >
                    Approve
                  </button>
                </div>
              );
            })()}
          </div>
        </>
      )}
      {previewImage && (
        <div 
          onClick={() => setPreviewImage(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.75)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 20000,
            cursor: "zoom-out"
          }}
        >
          <div style={{ position: "relative", maxWidth: "90%", maxHeight: "90%", display: "flex", flexDirection: "column", gap: "10px" }}>
            <button
              onClick={(e) => { e.stopPropagation(); setPreviewImage(null); }}
              style={{
                position: "absolute",
                top: "-40px",
                right: "0px",
                background: "none",
                border: "none",
                color: "#fff",
                fontSize: "1.2rem",
                cursor: "pointer",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: "5px"
              }}
            >
              ✕ Close
            </button>
            <img 
              src={previewImage} 
              alt="Receipt Preview" 
              style={{ maxWidth: "100%", maxHeight: "80vh", borderRadius: "8px", boxShadow: "0 10px 25px rgba(0,0,0,0.5)", objectFit: "contain" }} 
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
      {feedbackModal && (
        <div 
          onClick={() => setFeedbackModal(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(15, 23, 42, 0.4)",
            backdropFilter: "blur(4px)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 30000
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              borderRadius: "16px",
              padding: "2rem",
              width: "400px",
              maxWidth: "90%",
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "1.25rem",
              border: "1px solid #f1f5f9"
            }}
          >
            {/* Icon */}
            <div style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: feedbackModal.type === "success" ? "#ecfdf5" : "#fef2f2",
              color: feedbackModal.type === "success" ? "#10b981" : "#ef4444"
            }}>
              {feedbackModal.type === "success" ? (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              )}
            </div>

            {/* Title & Description */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0f172a", margin: 0 }}>
                {feedbackModal.title}
              </h3>
              <p style={{ fontSize: "0.9rem", color: "#64748b", margin: 0, lineHeight: "1.5" }}>
                {feedbackModal.message}
              </p>
            </div>

            {/* Action Button */}
            <button
              onClick={() => setFeedbackModal(null)}
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: "10px",
                border: "none",
                background: feedbackModal.type === "success" ? "#10b981" : "#ef4444",
                color: "#fff",
                fontSize: "0.95rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "background 0.2s",
                boxShadow: feedbackModal.type === "success" 
                  ? "0 4px 12px rgba(16, 185, 129, 0.2)" 
                  : "0 4px 12px rgba(239, 68, 68, 0.2)"
              }}
              onMouseEnter={e => { e.currentTarget.style.background = feedbackModal.type === "success" ? "#059669" : "#dc2626"; }}
              onMouseLeave={e => { e.currentTarget.style.background = feedbackModal.type === "success" ? "#10b981" : "#ef4444"; }}
            >
              Okay
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClaimsPage;