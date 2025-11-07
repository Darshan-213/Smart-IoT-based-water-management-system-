import React from "react";
import { useLocation } from "react-router-dom";
import "./Usage.css";
import "./Usage.extra.css";
import "./Usage.grid.css";
import CurveGraph from "./Graph";
import Gauge from "./Gauge";

const Usage = () => {
  // Usage statistics data
  const usageData = [
    { label: "Today", value: 30, max: 100, unit: "L", color: "#00c6ff" },
    { label: "Weekly", value: 65, max: 100, unit: "L", color: "#ff6347" },
    { label: "Monthly", value: 75, max: 100, unit: "L", color: "#32cd32" },
    { label: "Live Data", value: 42, max: 100, unit: "L", color: "#4CAF50" }, // Added Live Data section
  ];

  // read optional query param to show room name
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const room = params.get("room") || "Overall";

  // special layout for Bathroom: two centered parts
  if (room.toLowerCase() === "bathroom") {
    const bathroomParts = [
      { label: "Shower", value: 20, color: "#00aaff" },
      { label: "Tap", value: 12, color: "#ffa500" },
    ];

    return (
      <section className="usage-statistics bathroom-page">
        <h1 className="usage-title">Bathroom Water Usage</h1>
        <div className="bathroom-two-parts">
          {bathroomParts.map((p, i) => (
            <div className="bath-part" key={i}>
              <h3 className="part-title">{p.label}</h3>
              <Gauge label={null} value={p.value} unit="L" color={p.color} size="large" />
            </div>
          ))}
        </div>
        <CurveGraph title="Bathroom: Monthly Usage Trend" />
      </section>
    );
  }

  return (
    <section className="usage-statistics">
      <h1 className="usage-title">{room} Water Usage</h1>

      <div className="usage-cards-grid">
        {usageData.map((data, index) => (
          <div className="usage-card" key={index}>
            <div className="usage-card-header">
              <h3>{data.label}</h3>
              {data.label === "Live Data" && (
                <div className="live-indicator">
                  <span className="pulse"></span>
                  Live
                </div>
              )}
            </div>
            
            <div className="usage-card-body">
              <Gauge 
                label={null} 
                value={data.value} 
                unit={data.unit} 
                color={data.color} 
                size={data.label === "Live Data" ? "large" : "medium"} 
              />
            </div>

            <div className="usage-card-footer">
              <div className="range">
                <span>0{data.unit}</span>
                <span>{data.max}{data.unit}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="graph-section">
        <CurveGraph title="Monthly Usage Trend (This Year vs. Last Year)" />
      </div>
    </section>
  );
};

export default Usage;