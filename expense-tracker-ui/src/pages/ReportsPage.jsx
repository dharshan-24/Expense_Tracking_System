// src/pages/ReportsPage.jsx
import React from "react";
import { useApp } from "../contexts/AppContext.jsx";
import { EmptyState } from "../components/Modal.jsx";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, AreaChart, Area } from "recharts";

const PALETTE = ["var(--primary)", "var(--info)", "#f59e0b", "#6c5ce7", "#f97316", "#10b981", "#ef4444", "#3b82f6"];
const TT = { background: "#fff", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text-primary)", fontSize: "0.78rem", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" };
const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const fmtK = (n) => n >= 1000 ? `₹${(n / 1000).toFixed(0)}k` : `₹${n}`;

const EmptyIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#c0d0da" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const SectionCard = ({ title, children, style }) => (
  <div className="glass-card" style={{ background: "#fff", ...style }}>
    <div className="section-title" style={{ marginBottom: "0.8rem" }}><span className="dot"></span>{title}</div>
    {children}
  </div>
);

const ReportsPage = () => {
  const { expenses, departments, vendors } = useApp();

  if (expenses.length === 0) return (
    <div style={{ padding: "1.4rem 1.8rem", display: "flex", flexDirection: "column", gap: "1rem", overflowY: "auto", height: "100%" }}>
      <div><h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)" }}>Reports & Analytics</h2>
        <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginTop: 2 }}>Spend insights powered by your data</p></div>
      <EmptyState icon={<EmptyIcon />} title="No data to visualize yet"
        subtitle="Add departments and log expenses — charts will appear here automatically." />
    </div>
  );

  const totalSpend = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
  const avgExp = totalSpend / expenses.length;

  const deptSpend = departments.map((d, i) => ({
    name: d.name, value: expenses.filter(e => e.department === d.name).reduce((s, e) => s + Number(e.amount || 0), 0), fill: PALETTE[i % PALETTE.length]
  })).filter(d => d.value > 0);

  const catMap = {};
  expenses.forEach(e => { catMap[e.category] = (catMap[e.category] || 0) + Number(e.amount || 0); });
  const catSpend = Object.entries(catMap).sort((a, b) => b[1] - a[1]).map(([cat, v]) => ({ cat, v }));

  const dateMap = {};
  expenses.forEach(e => { dateMap[e.date] = (dateMap[e.date] || 0) + Number(e.amount || 0); });
  const trendData = Object.entries(dateMap).sort().map(([d, v]) => ({ d, v }));

  const vendorSpend = vendors.map(v => ({
    name: v.name.length > 14 ? v.name.slice(0, 12) + "…" : v.name,
    spend: expenses.filter(e => e.vendor === v.name).reduce((s, e) => s + Number(e.amount || 0), 0)
  })).filter(v => v.spend > 0).sort((a, b) => b.spend - a.spend).slice(0, 8);

  return (
    <div style={{ padding: "0.8rem 1.8rem", display: "flex", flexDirection: "column", gap: "1.2rem", overflowY: "auto", height: "100%" }}>

      {/* KPI strip */}
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        {[
          { label: "Total Spend", value: fmt(totalSpend), color: "#b45309", icon: "💰" },
          { label: "Total Expenses", value: expenses.length, color: "var(--primary)" },
          { label: "Avg. per Expense", value: fmt(Math.round(avgExp)), color: "#1d7fb5" },
          { label: "Depts. Tracked", value: deptSpend.length, color: "#6c5ce7" },
        ].map(s => (
          <div key={s.label} className="glass-card" style={{ flex: 1, minWidth: 140,minHeight: "100px", padding: "0.8rem 1rem", background: "#fff",display: "flex",flexDirection: "column",justifyContent: "center" }}>
            <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{s.label}</div>
            <div style={{ fontSize: "1.1rem", fontWeight: 800, color: s.color, marginTop: "0.4rem" }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Trend + Dept Pie */}
      <div style={{ display: "grid", gridTemplateColumns: trendData.length > 1 ? "1.6fr 1fr" : "1fr", gap: "1rem" }}>
        {trendData.length > 1 && (
          <SectionCard title="Spend Trend">
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={trendData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <defs><linearGradient id="tGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                </linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="d" tick={{ fill: "var(--text-muted)", fontSize: 10 }} />
                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 10 }} tickFormatter={fmtK} />
                <Tooltip contentStyle={TT} formatter={v => [fmt(v), "Spend"]} />
                <Area type="monotone" dataKey="v" stroke="var(--primary)" strokeWidth={2.5} fill="url(#tGrad)" dot={{ fill: "var(--primary)", r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </SectionCard>
        )}
        {deptSpend.length > 0 && (
          <SectionCard title="Spend by Department">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={deptSpend} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={4}>
                  {deptSpend.map((d, i) => <Cell key={i} fill={d.fill} />)}
                </Pie>
                <Tooltip contentStyle={TT} formatter={v => [fmt(v), "Spend"]} />
                <Legend wrapperStyle={{ color: "var(--text-secondary)", fontSize: "0.75rem" }} />
              </PieChart>
            </ResponsiveContainer>
          </SectionCard>
        )}
      </div>

      {/* Category + Vendor */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        {catSpend.length > 0 && (
          <SectionCard title="Spend by Category">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={catSpend} layout="vertical" margin={{ top: 5, right: 20, left: 65, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis type="number" tick={{ fill: "var(--text-muted)", fontSize: 10 }} tickFormatter={fmtK} />
                <YAxis type="category" dataKey="cat" tick={{ fill: "var(--text-secondary)", fontSize: 10 }} width={70} />
                <Tooltip contentStyle={TT} formatter={v => [fmt(v), "Amount"]} cursor={{ fill: 'transparent' }} />
                <Bar dataKey="v" radius={[0, 4, 4, 0]}>{catSpend.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}</Bar>
              </BarChart>
            </ResponsiveContainer>
          </SectionCard>
        )}
        {vendorSpend.length > 0 && (
          <SectionCard title="Top Vendors by Spend">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={vendorSpend} margin={{ top: 5, right: 10, left: 0, bottom: 22 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" tick={{ fill: "var(--text-muted)", fontSize: 9, angle: -20, textAnchor: "end" }} />
                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 10 }} tickFormatter={fmtK} />
                <Tooltip contentStyle={TT} formatter={v => [fmt(v), "Spend"]} cursor={{ fill: 'transparent' }} />
                <Bar dataKey="spend" radius={[4, 4, 0, 0]}>{vendorSpend.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}</Bar>
              </BarChart>
            </ResponsiveContainer>
          </SectionCard>
        )}
      </div>
    </div>
  );
};

export default ReportsPage;
