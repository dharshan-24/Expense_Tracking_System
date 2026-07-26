// src/components/KPIWidget.jsx
import React from "react";
import { AreaChart, Area, Tooltip, ResponsiveContainer } from "recharts";

const KPIWidget = ({ title, value, subtitle, icon, color = "var(--primary)", chartData, trend }) => {
  const isPositive = trend >= 0;
  const bg = `${color}12`;

  return (
    <div className="kpi-card" style={{ "--kpi-color": color }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
        <div>
          <div style={{ fontSize:"0.72rem", color:"var(--text-secondary)", fontWeight:600, marginBottom:"0.3rem", textTransform:"uppercase", letterSpacing:"0.5px" }}>{title}</div>
          <div style={{ fontSize:"1.75rem", fontWeight:800, color:"var(--text-primary)", lineHeight:1.1 }}>{value}</div>
          {subtitle && <div style={{ fontSize:"0.73rem", color:"var(--text-muted)", marginTop:"0.2rem" }}>{subtitle}</div>}
        </div>
        {icon && (
          <div style={{ width:42, height:42, borderRadius: 6, background:bg, border:`1px solid ${color}22`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            {icon}
          </div>
        )}
      </div>

      {trend !== undefined && (
        <div style={{ fontSize:"0.73rem", display:"flex", alignItems:"center", gap:"0.4rem" }}>
          <span style={{ color: isPositive ? "#10b981" : "#ef4444", fontWeight:700 }}>
            {isPositive ? "▲" : "▼"} {Math.abs(trend)}%
          </span>
          <span style={{ color:"var(--text-muted)" }}>vs last month</span>
        </div>
      )}

      {chartData && chartData.length > 1 && (
        <ResponsiveContainer width="100%" height={55}>
          <AreaChart data={chartData} margin={{ top:0, right:0, left:0, bottom:0 }}>
            <defs>
              <linearGradient id="kpiGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={color} stopOpacity={0.22}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill="url(#kpiGrad)" dot={false}/>
            <Tooltip
              contentStyle={{ background:"#fff", border:"1px solid var(--border)", borderRadius:8, color:"var(--text-primary)", fontSize:"0.72rem", boxShadow:"0 4px 12px rgba(0,0,0,0.08)" }}
              formatter={v => [`₹${Number(v).toLocaleString("en-IN")}`, ""]}
              separator=""
              labelFormatter={() => ""}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}

      {chartData && chartData.length <= 1 && (
        <div style={{ height:40, display:"flex", alignItems:"center" }}>
          <span style={{ fontSize:"0.72rem", color:"#c0d0da" }}>Add more expenses to see trend</span>
        </div>
      )}
    </div>
  );
};

export default KPIWidget;
