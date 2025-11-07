import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { db } from "../firebase/firebase";
import { ref, onValue } from "firebase/database";
import "./Usage.css";
import "./Usage.extra.css";
import "./Usage.grid.css";
import "./Usage.live.css";
import CurveGraph from "./Graph";
import Gauge from "./Gauge";

const Usage = () => {
  // State for live data
  const [liveData, setLiveData] = useState(null);
  const [error, setError] = useState(null);

  // Usage statistics data
  const usageData = [
    { label: "Today", value: 30, max: 100, unit: "L", color: "#00c6ff" },
    { label: "Weekly", value: 65, max: 100, unit: "L", color: "#ff6347" },
    { label: "Monthly", value: 75, max: 100, unit: "L", color: "#32cd32" },
    { 
      label: "Live Data", 
      value: liveData?.waterLevel || 0, 
      max: 100, 
      unit: "L", 
      color: "#4CAF50",
      isLive: true 
    },
  ];

  // Firebase real-time listener
  useEffect(() => {
    const waterLevelRef = ref(db, 'sensor/waterLevel');
    
    const unsubscribe = onValue(waterLevelRef, (snapshot) => {
      if (snapshot.exists()) {
        const value = snapshot.val();
        setLiveData({ waterLevel: value });
        setError(null);
      } else {
        setError("No data available");
      }
    }, (error) => {
      console.error("Firebase error:", error);
      setError("Failed to fetch live data");
    });

    // Cleanup subscription
    return () => unsubscribe();
  }, []);

  // read optional query param to show room name
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const room = params.get("room") || "Overall";

  // special layout for Bathroom: two centered parts
  if (room.toLowerCase() === "bathroom") {
    const bathroomParts = [
      { 
        label: "Live Water Level", 
        value: liveData?.waterLevel || 0, 
        color: "#4CAF50",
        isLive: true 
      },
      { label: "Tap Usage", value: 12, color: "#ffa500" },
    ];

    return (
      <section className="usage-statistics bathroom-page">
        <h1 className="usage-title">Bathroom Water Usage</h1>
        <div className="bathroom-two-parts">
          {bathroomParts.map((p, i) => (
            <div className="bath-part" key={i}>
              <div className="bath-part-header">
                <h3 className="part-title">{p.label}</h3>
                {p.isLive && (
                  <div className="live-indicator">
                    <span className="pulse"></span>
                    Live
                  </div>
                )}
              </div>
              <Gauge label={null} value={p.value} unit="L" color={p.color} size="large" />
              {error && p.isLive && (
                <div className="error-message">{error}</div>
              )}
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