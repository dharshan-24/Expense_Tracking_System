// src/components/Analytics.jsx
import React from "react";
import { useApp } from "../contexts/AppContext.jsx";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

const PALETTE = ["var(--primary)","var(--info)","#f59e0b","#6c5ce7","#f97316","#10b981","#ef4444","#3b82f6"];
const fmt  = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const fmtK = (n) => n >= 1000 ? `₹${(n/1000).toFixed(0)}k` : `₹${n}`;
const TT   = { background:"#fff", border:"1px solid var(--border)", borderRadius:8, color:"var(--text-primary)", fontSize:"0.78rem", boxShadow:"0 4px 12px rgba(0,0,0,0.08)" };

const Analytics = () => {
  const { expenses, departments } = useApp();

  const deptSpend = departments.map((d,i) => ({
    name:  d.name,
    value: expenses.filter(e => e.department===d.name).reduce((s,e)=>s+Number(e.amount||0),0),
  })).filter(d => d.value > 0);

  const catMap = {};
  expenses.forEach(e => { catMap[e.category] = (catMap[e.category]||0)+Number(e.amount||0); });
  const catData = Object.entries(catMap).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([c,v])=>({ c, v }));

  if (!deptSpend.length && !catData.length) return null;

  return (
    <div className="glass-card">
      <div className="section-title" style={{ marginBottom:"0.8rem" }}><span className="dot"></span>Analytics</div>
      <div style={{ display:"flex", gap:"1.5rem", flexWrap:"wrap" }}>
        {deptSpend.length > 0 && (
          <div style={{ flex:1, minWidth:240 }}>
            <h4 style={{ color:"var(--text-secondary)", marginBottom:"0.5rem", fontSize:"0.82rem", fontWeight:600, textTransform:"uppercase", letterSpacing:"0.5px" }}>Spend by Department</h4>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={deptSpend} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4}>
                  {deptSpend.map((_,i) => <Cell key={i} fill={PALETTE[i%PALETTE.length]} />)}
                </Pie>
                <Tooltip contentStyle={TT} formatter={v=>[fmt(v),"Spend"]} />
                <Legend wrapperStyle={{ color:"var(--text-secondary)", fontSize:"0.75rem" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
        {catData.length > 0 && (
          <div style={{ flex:2, minWidth:300 }}>
            <h4 style={{ color:"var(--text-secondary)", marginBottom:"0.5rem", fontSize:"0.82rem", fontWeight:600, textTransform:"uppercase", letterSpacing:"0.5px" }}>Spend by Category</h4>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={catData} margin={{ top:5, right:10, left:0, bottom:5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="c" tick={{ fill:"var(--text-muted)", fontSize:10 }} />
                <YAxis tick={{ fill:"var(--text-muted)", fontSize:10 }} tickFormatter={fmtK} />
                <Tooltip contentStyle={TT} formatter={v=>[fmt(v),"Spend"]} cursor={{fill: 'transparent'}} />
                <Bar dataKey="v" radius={[4,4,0,0]}>
                  {catData.map((_,i) => <Cell key={i} fill={PALETTE[i%PALETTE.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;
