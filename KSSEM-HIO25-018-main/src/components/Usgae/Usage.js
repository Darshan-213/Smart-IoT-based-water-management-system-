import React from "react";
import { useLocation } from "react-router-dom";
import "./Usage.css";
import CurveGraph from "./Graph";
import Gauge from "./Gauge";

const Usage = () => {
  // UX Improvement: Consolidate data into a clear array of objects.
  // This makes it easier to manage and fixes the gauge logic.
  const usageData = [
    { label: "Today", value: 30, max: 100, unit: "L", color: "#00c6ff" },
    { label: "Weekly", value: 65, max: 100, unit: "L", color: "#ff6347" },
    { label: "Monthly", value: 75, max: 100, unit: "L", color: "#32cd32" },
  ];

  // read optional query param to show room name
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const room = params.get("room") || "Overall";

  return (
    // page layout: left gauges + main content
    <section className="usage-statistics usage-page">
      <aside className="left-gauges">
        <Gauge label="Today" value={30} unit="L" color="#00c6ff" />
        <Gauge label="Weekly" value={65} unit="L" color="#ff6347" />
        <Gauge label="Monthly" value={75} unit="L" color="#32cd32" />
      </aside>

      <main className="usage-main">
        <h1 className="usage-title">{room} Water Usage</h1>

        <div className="usage-container">
          {usageData.map((data, index) => {
            const percentage = data.value / data.max;
            const rotation = (1 - percentage) * 180;

            return (
              <div className="card" key={index}>
                <h3>{data.label} Usage</h3>
                <div className="semicircle-wrapper">
                  <div className="semicircle-bg">
                    <div
                      className="semicircle-fill"
                      style={{
                        transform: `rotate(${rotation}deg)`,
                        background: data.color,
                      }}
                    ></div>
                  </div>
                  <div className="center-text">
                    <span>{`${data.value}${data.unit}`}</span>
                  </div>
                </div>
                <div className="range">
                  <span>0{data.unit}</span>
                  <span>{data.max}{data.unit}</span>
                </div>
              </div>
            );
          })}
        </div>

        <CurveGraph title="Monthly Usage Trend (This Year vs. Last Year)" />
      </main>
    </section>
  );
};

export default Usage;