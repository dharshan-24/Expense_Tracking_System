// src/components/Badge.jsx
import React from "react";

export const Badge = ({color, children}) => (
  <span style={{
    backgroundColor: color,
    color: "#000",
    borderRadius: "8px",
    padding: "0.2rem 0.6rem",
    fontWeight: "600",
    fontSize: "0.85rem"
  }}>
    {children}
  </span>
);

export default Badge;
