// // // import { NavLink } from "react-router-dom";

// // // function Navbar() {
// // //   return (
// // //     <header className="lux-navbar">
// // //       <div className="lux-nav-container">
// // //         <div className="lux-logo">
// // //           <span>🚧</span> RoadAI
// // //         </div>

// // //         <nav className="lux-nav-links">
// // //           <NavLink to="/" end>Home</NavLink>
// // //           <NavLink to="/about">About</NavLink>
// // //           <NavLink to="/complaint">Complaint</NavLink>
// // //           <NavLink to="/notifications">Alerts</NavLink>
// // //           <NavLink to="/contact">Contact</NavLink>
// // //         </nav>
// // //       </div>
// // //     </header>
// // //   );
// // // }

// // // export default Navbar;





// // import { NavLink } from "react-router-dom";

// // function Navbar() {
// //   return (
// //     <header className="floating-navbar">
// //       <div className="nav-wrapper">

// //         <div className="nav-logo">
// //           <span className="logo-icon">🚧</span>
// //           <span className="logo-text">RoadAI</span>
// //         </div>

// //         <nav className="nav-links">
// //           <NavLink to="/" end>Home</NavLink>
// //           <NavLink to="/about">About</NavLink>
// //           <NavLink to="/complaint">Complaint</NavLink>
// //           <NavLink to="/notifications">Alerts</NavLink>
// //           <NavLink to="/contact">Contact</NavLink>
// //         </nav>

// //       </div>
// //     </header>
// //   );
// // }

// // export default Navbar;
















// import { NavLink } from "react-router-dom";

// function Navbar() {
//   return (
//     <header className="floating-navbar">
//       <div className="nav-wrapper">

//         {/* LOGO */}
//        <div className="nav-logo">
//   <div className="logo-mark">
//     <span className="logo-dot" />
//   </div>
//   <div className="logo-text">
//     <span className="logo-road">Road</span>
//     <span className="logo-ai">AI</span>
//   </div>
// </div>


//         {/* LINKS */}
//         <nav className="nav-links">
//           <NavLink to="/" end>Home</NavLink>
//           <NavLink to="/about">About</NavLink>
//           <NavLink to="/complaint">Complaint</NavLink>
//           <NavLink to="/notifications">Alerts</NavLink>

//           {/* CTA BUTTON */}
//           <NavLink to="/contact" className="nav-cta">
//             Contact
//           </NavLink>
//         </nav>

//       </div>
//     </header>
//   );
// }

// export default Navbar;












import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="floating-navbar">
      <div className="nav-wrapper-pro">

        {/* LOGO */}
        <div className="nav-logo-pro">
          <div className="logo-mark-pro">
            <span className="logo-dot-pro" />
          </div>
          <div className="logo-text-pro">
            <span className="logo-road">Road</span>
            <span className="logo-ai">AI</span>
          </div>
        </div>

        {/* NAV LINKS */}
        <nav className="nav-links-pro">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/complaint">Complaint</NavLink>
          <NavLink to="/notifications">Alerts</NavLink>
        </nav>

        {/* CTA */}
        <NavLink to="/contact" className="nav-cta-pro">
          Contact
        </NavLink>

      </div>
    </header>
  );
}

export default Navbar;
