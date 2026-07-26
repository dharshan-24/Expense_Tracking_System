// src/components/ProcessFlow.jsx
import React from "react";

const steps = [
  {
    label: "Expense Creation",
    icon: "📝",
    description: "Employee submits expense",
    paths: [
      { label: "Without Approval", badge: "Auto-Recorded", badgeClass: "badge-teal" },
      { label: "With Approval", badge: "Pending Manager Approval", badgeClass: "badge-amber" },
    ]
  },
  {
    label: "Manager Approval",
    icon: "👔",
    description: "Line manager reviews & approves",
    paths: null
  },
  {
    label: "Claims Verification",
    icon: "🧾",
    description: "Finance team verifies documents",
    paths: null
  },
  {
    label: "Finance Approval",
    icon: "✅",
    description: "CFO / Finance head approves",
    paths: null
  },
];

const ProcessFlow = () => {
  return (
    <div className="glass-card">
      <div className="section-title">
        <span className="dot"></span>
        Expense Workflow — Approval Pipeline
      </div>

      {/* Two flow paths at top */}
      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem", flexWrap: "wrap" }}>
        <div style={pathBox("#00b4a2")}>
          <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Path A – Without Approval</span>
          <span className="badge badge-teal" style={{ marginTop: "0.3rem" }}>⚡ Auto-Recorded</span>
          <span style={{ fontSize: "0.72rem", color: "var(--text-secondary)", marginTop: "0.3rem" }}>Instant expense log, no manual steps required</span>
        </div>
        <div style={pathBox("#ffb74d")}>
          <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Path B – With Approval</span>
          <span className="badge badge-amber" style={{ marginTop: "0.3rem" }}>⏳ Pending Manager Approval</span>
          <span style={{ fontSize: "0.72rem", color: "var(--text-secondary)", marginTop: "0.3rem" }}>Follows full 4-stage approval pipeline below</span>
        </div>
      </div>

      {/* Pipeline */}
      <div style={{ display: "flex", alignItems: "center", gap: "0", overflowX: "auto", paddingBottom: "0.3rem" }}>
        {steps.map((step, i) => (
          <React.Fragment key={step.label}>
            <div style={stepCard(i)}>
              <div style={{ fontSize: "1.4rem", marginBottom: "0.4rem" }}>{step.icon}</div>
              <div style={{ fontWeight: 600, fontSize: "0.83rem", color: "var(--text-primary)", textAlign: "center" }}>{step.label}</div>
              <div style={{ fontSize: "0.68rem", color: "var(--text-secondary)", textAlign: "center", marginTop: "0.2rem" }}>{step.description}</div>
            </div>
            {i < steps.length - 1 && (
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", padding: "0 6px" }}>
                <div style={{ width: 32, height: 2, background: "var(--primary), var(--soft-blue))", borderRadius: 2 }} />
                <div style={{ fontSize: "0.7rem", color: "var(--teal)", marginTop: 3 }}>▶</div>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

const pathBox = (accent) => ({
  flex: 1,
  minWidth: "180px",
  padding: "0.8rem 1rem",
  borderRadius: "10px",
  border: `1px solid ${accent}44`,
  background: `${accent}0d`,
  display: "flex",
  flexDirection: "column",
  gap: "2px"
});

const stepCard = (i) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "12px",
  padding: "0.8rem 0.7rem",
  minWidth: "120px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
});

export default ProcessFlow;
