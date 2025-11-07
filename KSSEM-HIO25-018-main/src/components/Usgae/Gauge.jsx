import React from "react";
import "./Usage.css";

// Small reusable gauge component for left-column live values
const Gauge = ({ label, value, unit = "L", color = "#00c6ff" }) => {
  // value and unit displayed centrally; small semicircle background reused styles
  const percentage = value / 100;
  const rotation = (1 - percentage) * 180;

  return (
    <div className="mini-gauge">
      <div className="mini-gauge-label">{label}</div>
      <div className="mini-semicircle">
        <div
          className="mini-fill"
          style={{ transform: `rotate(${rotation}deg)`, background: color }}
        />
        <div className="mini-center">{value}{unit}</div>
      </div>
    </div>
  );
};

export default Gauge;
