// src/components/RecentExpenses.jsx
import React, { useState } from "react";
import { useApp } from "../contexts/AppContext.jsx";
import { EmptyState } from "./Modal.jsx";
import Pagination from "./Pagination.jsx";

const STATUS_CFG = {
  "Auto-Recorded":    { color:"var(--primary)", bg:"var(--border)",   border:"var(--border)"   },
  "Pending Approval": { color:"#d97706", bg:"rgba(245,158,11,0.1)",  border:"rgba(245,158,11,0.25)"  },
  "Manager Pending": { color:"#ea580c", bg:"#fff7ed", border:"#fed7aa"  },
  "Admin Pending": { color:"#d97706", bg:"#fef3c7", border:"#fde68a"  },
  "Super Admin Pending": { color:"#b45309", bg:"#fef3c7", border:"#fcd34d"  },
  "Approved": { color:"#059669", bg:"rgba(5,150,105,0.1)",   border:"rgba(5,150,105,0.25)"   },
  "Rejected":         { color:"#dc2626", bg:"rgba(239,68,68,0.1)",   border:"rgba(239,68,68,0.25)"   },
};

const thS = { padding:"1rem 1rem", textAlign:"left", fontWeight:600, color:"var(--text-secondary)", borderBottom:"1px solid var(--border)", fontSize:"0.78rem", textTransform:"uppercase", letterSpacing:"0.5px", background:"#f7fffe" };
const tdS = { padding:"1rem 1rem", borderBottom:"1px solid var(--border)", color:"var(--text-secondary)", fontSize:"0.84rem" };
const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

const EmptyIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#c0d0da" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>
  </svg>
);

const RecentExpenses = () => {
  const { expenses } = useApp();
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 6;

  const sorted = [...expenses].reverse();
  const totalPages = Math.ceil(sorted.length / rowsPerPage);
  const paginated = sorted.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  return (
    <div className="glass-card">
      <div className="section-title" style={{ marginBottom:"0.8rem" }}>
        <span className="dot"></span>
        All Expenses
        <span style={{ marginLeft:"auto", fontSize:"0.75rem", color:"var(--text-muted)", fontWeight:500 }}>
          {expenses.length} total
        </span>
      </div>

      {sorted.length === 0 ? (
        <EmptyState icon={<EmptyIcon />} title="No expenses yet" subtitle="Expenses you log will appear here." />
      ) : (
        <div style={{ overflowX:"auto", borderRadius: 6, border:"1px solid var(--border)", display: "flex", flexDirection: "column", gap: 0 }}>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr>
                {["Description","Department","Amount","Date","Status"].map(h => <th key={h} style={thS}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {paginated.map((exp, i) => {
                const sc = STATUS_CFG[exp.status] || {};
                return (
                  <tr key={exp.id}
                    style={{ background: i%2===0 ? "#fafffe" : "#fff", transition:"background 0.2s", cursor:"default" }}
                    onMouseEnter={e => e.currentTarget.style.background = "var(--border)"}
                    onMouseLeave={e => e.currentTarget.style.background = i%2===0 ? "#fafffe" : "#fff"}
                  >
                    <td style={{ ...tdS, color:"var(--text-primary)", fontWeight:600 }}>{exp.description}</td>
                    <td style={tdS}>{exp.department}</td>
                    <td style={{ ...tdS, color:"#b45309", fontWeight:700 }}>{fmt(exp.amount)}</td>
                    <td style={tdS}>{exp.date}</td>
                    <td style={tdS}>
                      <span style={{ padding:"0.18rem 0.65rem", borderRadius:20, fontSize:"0.72rem", fontWeight:600, background:sc.bg, color:sc.color, border:`1px solid ${sc.border}`, whiteSpace:"nowrap" }}>
                        {exp.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
    </div>
  );
};

export default RecentExpenses;
