// import { useState } from "react";

// function Notifications() {
//   const [openIndex, setOpenIndex] = useState(null);

//   const alerts = [
//     {
//       type: "Severe Pothole",
//       priority: "high",
//       severityScore: 0.92,
//       confidence: "93%",
//       location: "NH-48, Bengaluru",
//       lat: 12.9716,
//       lng: 77.5946,
//       image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a",
//       time: "2026-03-12 10:42 AM",
//     },
//     {
//       type: "Moderate Crack",
//       priority: "medium",
//       severityScore: 0.65,
//       confidence: "81%",
//       location: "MG Road, Chennai",
//       lat: 13.0827,
//       lng: 80.2707,
//       image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a",
//       time: "2026-03-12 09:15 AM",
//     },
//     {
//       type: "Minor Crack",
//       priority: "low",
//       severityScore: 0.32,
//       confidence: "67%",
//       location: "Local Road, Pune",
//       lat: 18.5204,
//       lng: 73.8567,
//       image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a",
//       time: "2026-03-11 06:50 PM",
//     },

//   ];

//   return (
//     <div className="page">
//       <h1>Priority-Based Road Damage Alerts</h1>
//       <div className="notifications-page"> </div>

//       <div className="alerts-list">
//         {alerts.map((alert, index) => (
//           <div
//             key={index}
//             className={`alert-card ${alert.priority}`}
//             onClick={() =>
//               setOpenIndex(openIndex === index ? null : index)
//             }
//           >
//             {/* SUMMARY */}
//             <div className="alert-summary">
//               <div>
//                 <h3>{alert.type}</h3>
//                 <p className="alert-location">{alert.location}</p>
//               </div>

//               <span className={`priority-badge ${alert.priority}`}>
//                 {alert.priority.toUpperCase()}
//               </span>
//             </div>

//             {/* EXPANDED DETAILS */}
//             {openIndex === index && (
//               <div className="alert-details">
//                 <div className="alert-grid alert-expanded">
                  
//                   {/* IMAGE */}
//                   <div className="alert-image">
//                     <img src={alert.image} alt="Road Damage" />
//                   </div>

//                   {/* INFO */}
//                   <div className="alert-info">
//                     <p><b>Severity Score:</b> {alert.severityScore}</p>
//                     <p><b>Confidence:</b> {alert.confidence}</p>
//                     <p><b>Detected At:</b> {alert.time}</p>
//                     <p><b>GPS Coordinates:</b> {alert.lat}, {alert.lng}</p>
//                   </div>

//                   {/* MAP */}
//                   <div className="alert-map">
//                     <iframe
//                       title="map"
//                       src={`https://www.google.com/maps?q=${alert.lat},${alert.lng}&z=15&output=embed`}
//                       loading="lazy"
//                     />
//                   </div>
                 

//                 </div>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Notifications;






// src/pages/Notifications.jsx
// Fetches live road-damage reports from the Flask backend and renders them.
// Drop this file into your existing React project to replace the mock data version.

// import { useState, useEffect } from "react";
// import { fetchNotifications } from "../services/notificationApi";

// function Notifications() {
//   const [alerts, setAlerts]     = useState([]);
//   const [loading, setLoading]   = useState(true);
//   const [error, setError]       = useState(null);
//   const [openIndex, setOpenIndex] = useState(null);

//   // Load data once when the page mounts
//   useEffect(() => {
//     fetchNotifications()
//       .then((data) => {
//         setAlerts(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         setError(err.message);
//         setLoading(false);
//       });
//   }, []);

//   // Map backend severity string → CSS class used by your existing stylesheet
//   const priorityClass = (severity) => {
//     if (!severity) return "low";
//     return severity.toLowerCase(); // "high" | "medium" | "low"
//   };

//   // Format ISO timestamp into a readable string
//   const formatTime = (iso) => {
//     if (!iso) return "Unknown";
//     return new Date(iso).toLocaleString("en-IN", {
//       dateStyle: "medium",
//       timeStyle: "short",
//     });
//   };

//   if (loading) return <div className="page"><p>Loading alerts…</p></div>;
//   if (error)   return <div className="page"><p style={{ color: "red" }}>Error: {error}</p></div>;
//   if (alerts.length === 0) return <div className="page"><p>No road damage reports yet.</p></div>;

//   return (
//     <div className="page">
//       <h1>Priority-Based Road Damage Alerts</h1>
//       <div className="notifications-page" />

//       <div className="alerts-list">
//         {alerts.map((alert, index) => (
//           <div
//             key={index}
//             className={`alert-card ${priorityClass(alert.severity)}`}
//             onClick={() => setOpenIndex(openIndex === index ? null : index)}
//           >
//             {/* ── SUMMARY ROW ───────────────────────────────────────────── */}
//             <div className="alert-summary">
//               <div>
//                 <h3>
//                   {alert.severity === "HIGH"
//                     ? "Severe Pothole"
//                     : alert.severity === "MEDIUM"
//                     ? "Moderate Crack"
//                     : "Minor Damage"}
//                 </h3>
//                 <p className="alert-location">
//                   {alert.latitude?.toFixed(5)}, {alert.longitude?.toFixed(5)}
//                 </p>
//               </div>

//               <span className={`priority-badge ${priorityClass(alert.severity)}`}>
//                 {alert.severity}
//               </span>
//             </div>

//             {/* ── EXPANDED DETAILS ──────────────────────────────────────── */}
//             {openIndex === index && (
//               <div className="alert-details">
//                 <div className="alert-grid alert-expanded">

//                   {/* Image captured at detection time */}
//                   <div className="alert-image">
//                     <img
//                       src={alert.image_url}
//                       alt="Road Damage"
//                       onError={(e) => { e.target.style.display = "none"; }}
//                     />
//                   </div>

//                   {/* Numeric info */}
//                   <div className="alert-info">
//                     <p><b>Severity:</b> {alert.severity}</p>
//                     <p><b>Confidence:</b> {(alert.confidence * 100).toFixed(1)}%</p>
//                     <p><b>Detected At:</b> {formatTime(alert.timestamp)}</p>
//                     <p><b>GPS Coordinates:</b> {alert.latitude}, {alert.longitude}</p>
//                   </div>

//                   {/* Embedded Google Maps pin */}
//                   <div className="alert-map">
//                     <iframe
//                       title="map"
//                       src={`https://www.google.com/maps?q=${alert.latitude},${alert.longitude}&z=15&output=embed`}
//                       loading="lazy"
//                     />
//                   </div>

//                 </div>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Notifications;



// src/pages/Notifications.jsx
// Polls the Flask backend every 3 seconds for new reports.
// New cards appear automatically — no page refresh needed.

import { useState, useEffect, useRef } from "react";
import { fetchNotifications } from "../services/notificationApi";

function Notifications() {
  const [alerts, setAlerts]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);
  const [openIndex, setOpenIndex] = useState(null);
  const prevCountRef              = useRef(0);
  const intervalRef               = useRef(null);

  // ── Fetch function (called on mount + every 3 s) ──────────────────────────
  const loadAlerts = () => {
    fetchNotifications()
      .then((data) => {
        setAlerts(data);
        if (prevCountRef.current > 0 && data.length > prevCountRef.current) {
          console.log("New detection arrived!");
        }
        prevCountRef.current = data.length;
        setLoading(false);
        setError(null);
      })
      .catch(() => {
        setError("Could not reach backend. Retrying...");
        setLoading(false);
      });
  };

  useEffect(() => {
    loadAlerts();
    intervalRef.current = setInterval(loadAlerts, 3000);
    return () => clearInterval(intervalRef.current);
  }, []);

  // ── Helpers ───────────────────────────────────────────────────────────────
  const priorityClass = (s) => (s ? s.toLowerCase() : "low");

  const formatTime = (iso) => {
    if (!iso) return "Unknown";
    return new Date(iso).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const damageLabel = (s) => {
    if (s === "HIGH")   return "Severe Pothole";
    if (s === "MEDIUM") return "Moderate Crack";
    return "Minor Damage";
  };

  // ── Render ────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="page"
       style={{
        paddingTop: "140px",   // 👈 increase this (important)
      minHeight: "100vh",
      boxSizing: "border-box"
   
  }}
      >
        <h1  style={{ marginBottom: "20px" }}>Priority-Based Road Damage Alerts</h1>
        <p>Connecting to backend...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 style={{ marginTop: "120px" }}>
  Priority-Based Road Damage Alerts</h1>

      {/* Live status indicator */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
        <span style={{
          display: "inline-block", width: "10px", height: "10px",
          borderRadius: "50%",
          background: error ? "#f59e0b" : "#22c55e",
          boxShadow: error ? "none" : "0 0 6px #22c55e",
          animation: error ? "none" : "livepulse 1.5s infinite",
        }} />
        <span style={{ fontSize: "0.85rem", opacity: 0.7 }}>
          {error
            ? error
            : `Live · ${alerts.length} report${alerts.length !== 1 ? "s" : ""} · auto-refreshes every 3s`}
        </span>
      </div>

      <style>{`
        @keyframes livepulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.3; }
        }
      `}</style>

      <div className="notifications-page" />

      {alerts.length === 0 ? (
        <p style={{ opacity: 0.6 }}>
          No road damage reports yet. Run the simulation to see detections appear here.
        </p>
      ) : (
        <div className="alerts-list">
          {alerts.map((alert, index) => (
            <div
              key={index}
              className={`alert-card ${priorityClass(alert.severity)}`}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              style={{
    marginBottom: "20px",
    padding: "20px",
    borderRadius: "14px"
  }}
            >
              {/* SUMMARY */}
              <div className="alert-summary">
                <div>
                  <h3>{damageLabel(alert.severity)}</h3>
                  <p className="alert-location">
                    {alert.latitude?.toFixed(5)}, {alert.longitude?.toFixed(5)}
                  </p>
                </div>
                <span className={`priority-badge ${priorityClass(alert.severity)}`}>
                  {alert.severity}
                </span>
              </div>

              {/* EXPANDED DETAILS */}
              {openIndex === index && (
                <div className="alert-details">
                  <div className="alert-grid alert-expanded">
                    <div className="alert-image">
                      <img
                        src={alert.image_url}
                        alt="Road Damage"
                        onError={(e) => { e.target.style.display = "none"; }}
                      />
                    </div>
                    <div className="alert-info">
                      <p><b>Severity:</b> {alert.severity}</p>
                      <p><b>Confidence:</b> {(alert.confidence * 100).toFixed(1)}%</p>
                      <p><b>Detected At:</b> {formatTime(alert.timestamp)}</p>
                      <p><b>GPS:</b> {alert.latitude?.toFixed(5)}, {alert.longitude?.toFixed(5)}</p>
                    </div>
                    <div className="alert-map">
                      <iframe
                        title="map"
                        src={`https://www.google.com/maps?q=${alert.latitude},${alert.longitude}&z=15&output=embed`}
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Notifications;

