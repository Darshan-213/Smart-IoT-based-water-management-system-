import React from "react";
import "./Usage.css";

// Small reusable gauge component for inline or small displays
const Gauge = ({ label, value, unit = "L", color = "#00c6ff", size = "small" }) => {
  // normalize percentage between 0 and 1
  const percentage = Math.max(0, Math.min(1, (Number(value) || 0) / 100));
  const rotation = (1 - percentage) * 180;
  const rootClass = size === "large" ? "gauge-large" : "mini-gauge";

  return (
    <div className={rootClass}>
      {label && <div className={`${rootClass}-label`}>{label}</div>}
      <div className={`${rootClass}-semicircle`}>
        <div
          className={`${rootClass}-fill`}
          style={{ transform: `rotate(${rotation}deg)`, background: color }}
        />
        <div className={`${rootClass}-center`}>{value}{unit}</div>
      </div>
    </div>
  );
};

export default Gauge;
