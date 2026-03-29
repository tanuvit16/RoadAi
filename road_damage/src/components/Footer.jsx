// function Footer() {
//   return (
//     <footer
//       style={{
//         background: "linear-gradient(90deg, #0f172a, #1e3a8a)",
//         color: "#e5e7eb",
//         marginTop: "60px",
//         padding: "40px 20px",
//       }}
//     >
//       <div
//         style={{
//           maxWidth: "1100px",
//           margin: "auto",
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
//           gap: "30px",
//         }}
//       >
//         {/* Project Info */}
//         <div>
//           <h3 style={{ color: "#ffffff" }}>🚧 Road Damage Alert System</h3>
//           <p style={{ lineHeight: "1.6" }}>
//             An AI-powered system that detects road damage from images,
//             classifies severity levels, adds GPS location, and generates
//             priority-based alerts for faster road maintenance.
//           </p>
//         </div>

//         {/* Features */}
//         <div>
//           <h3 style={{ color: "#ffffff" }}>Key Features</h3>
//           <ul style={{ listStyle: "none", padding: 0, lineHeight: "1.8" }}>
//             <li>✔ CNN-based damage detection</li>
//             <li>✔ Severity classification</li>
//             <li>✔ Location-based alerts</li>
//             <li>✔ Citizen complaint system</li>
//           </ul>
//         </div>

//         {/* Contact */}
//         <div>
//           <h3 style={{ color: "#ffffff" }}>Contact</h3>
//           <p>Email: roadsupport@gov.in</p>
//           <p>Phone: +91-98765-43210</p>
//           <p>Smart City Road Authority</p>
//         </div>
//       </div>

//       {/* Bottom Bar */}
//       <div
//         style={{
//           borderTop: "1px solid rgba(255,255,255,0.2)",
//           marginTop: "30px",
//           paddingTop: "15px",
//           textAlign: "center",
//           fontSize: "14px",
//           color: "#cbd5f5",
//         }}
//       >
//         © 2026 Road Damage Severity Detection Project | Foundations of Data Science
//       </div>
//     </footer>
//   );
// }

// export default Footer;











function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(90deg, #0f172a, #1e3a8a)",
        color: "#e5e7eb",
        marginTop: "60px",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "30px",
        }}
      >
        {/* Project Info */}
        <div>
          <h3 style={{ color: "#ffffff" }}>🚧 Road Damage Alert System</h3>
          <p style={{ lineHeight: "1.6" }}>
            An AI-powered system that detects road damage from images,
            classifies severity levels, adds GPS location, and generates
            priority-based alerts for faster road maintenance.
          </p>
        </div>

        {/* Features */}
        <div>
          <h3 style={{ color: "#ffffff" }}>Key Features</h3>
          <ul style={{ listStyle: "none", padding: 0, lineHeight: "1.8" }}>
            <li>✔ CNN-based damage detection</li>
            <li>✔ Severity classification</li>
            <li>✔ Location-based alerts</li>
            <li>✔ Citizen complaint system</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 style={{ color: "#ffffff" }}>Contact</h3>
          <p>Email: roadsupport@gov.in</p>
          <p>Phone: +91-98765-43210</p>
          <p>Smart City Road Authority</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.2)",
          marginTop: "30px",
          paddingTop: "15px",
          textAlign: "center",
          fontSize: "14px",
          color: "#cbd5f5",
        }}
      >
        © 2026 Road Damage Severity Detection Project | Foundations of Data Science
      </div>
    </footer>
  );
}

export default Footer;
