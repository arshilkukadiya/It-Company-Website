import React from "react";
import "./Solutions.css";

const Solutions = () => {
  return (
    <section id="solutions" className="section solutions">
      <div className="container">
        <div className="section-title animate">
          <h2>AI-Powered Solutions</h2>
          <p>
            Transform your industrial operations with our cutting-edge AI
            technologies
          </p>
        </div>
        <div className="solutions-grid">
          <div className="solution-card animate">
            <div className="card-icon">
              <i className="fas fa-robot"></i>
            </div>
            <h3>Predictive Maintenance</h3>
            <a href="#" className="btn btn-primary">
              Learn More
            </a>
          </div>
          <div className="solution-card animate">
            <div className="card-icon">
              <i className="fas fa-chart-line"></i>
            </div>
            <h3>AI Dashboards</h3>
            <a href="#" className="btn btn-primary">
              Learn More
            </a>
          </div>
          <div className="solution-card animate">
            <div className="card-icon">
              <i className="fas fa-cogs"></i>
            </div>
            <h3>Process Optimization</h3>
            <a href="#" className="btn btn-primary">
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;

// /* eslint-disable jsx-a11y/anchor-is-valid */
// import React from 'react';
// import './Solutions.css'

// const Solutions = () => {
//     return (
//         // <!-- Solutions Section -->
//         <section id="solutions" className="section solutions">
//             <div className="container">
//                 <div className="section-title animate">
//                     <h2>AI-Powered Solutions</h2>
//                     <p>Transform your industrial operations with our cutting-edge AI technologies</p>
//                 </div>
//                 <div className="solutions-grid">
//                     <div className="solution-card animate">
//                         <div className="card-icon">
//                             <i className="fas fa-robot"></i>
//                         </div>
//                         <h3>Predictive Maintenance</h3>
//                         <a href="#" className="btn btn-primary">Learn More</a>
//                     </div>
//                     <div className="solution-card animate">
//                         <div className="card-icon">
//                             <i className="fas fa-chart-line"></i>
//                         </div>
//                         <h3>AI Dashboards</h3>
//                         <a href="#" className="btn btn-primary">Learn More</a>
//                     </div>
//                     <div className="solution-card animate">
//                         <div className="card-icon">
//                             <i className="fas fa-cogs"></i>
//                         </div>
//                         <h3>Process Optimization</h3>
//                         <a href="#" className="btn btn-primary">Learn More</a>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Solutions;
