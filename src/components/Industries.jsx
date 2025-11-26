import React from "react";
import "./Industries.css";
import { Link } from "react-router-dom";

const industryData = [
  { title: "Chemicals", link: "/chemicals", brief: "Optimize critical assets with predictive maintenance and compliance-ready systems." },
  { title: "Pharmaceutical", link: "/pharmaceutical", brief: "Ensure batch integrity and compliance with AI-powered quality and utility control." },
  { title: "Industrial Machinery", link: "/industrial-machinery", brief: "Enable lifecycle tracking, root-cause insights, and asset performance management." },
  { title: "Oil & Gas", link: "/oil-gas", brief: "Real-time monitoring and failure prediction for pipelines, pumps, and offshore assets." },
  { title: "Manufacturing", link: "/manufacturing", brief: "Digitize shop floors with condition-based monitoring and production intelligence." },
  { title: "FMCG", link: "/fmcg", brief: "Improve packaging QA, dispatch logistics, and energy tracking for cold chains." },
  { title: "Supply Chain", link: "/supply-chain", brief: "From demand forecasting to dispatch, get visibility and control across networks." },
  { title: "Logistics", link: "/logistics", brief: "Fleet tracking, route optimization, and delivery analytics for end-to-end ops." }
];

const Industries = () => {
  return (
    <section className="industries-section">
      <div className="container">
        <div className="industries-header">
          <h2>Industries We Serve</h2>
          <p>Explore how our solutions power diverse sectors</p>
        </div>

        <div className="industries-grid">
          {industryData.map((item, idx) => (
            <Link to={item.link} key={idx} className="industry-card">
              <h3 className="industry-card-title">{item.title}</h3>
              <p className="industry-card-brief">{item.brief}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;




// import React, { useState, useRef, useEffect } from 'react';
// import './Industries.css';

// const industryData = [
//   {
//     title: "Manufacturing",
//     image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400",
//     brief: "Optimize production lines, reduce downtime, and improve quality control with our AI solutions.",
//     details: "Advanced predictive maintenance, real-time monitoring, and automated process optimization for maximum efficiency. Our AI solutions help manufacturers reduce costs, improve quality, and increase production capacity."
//   },
//   {
//     title: "Energy & Utilities",
//     image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400",
//     brief: "Monitor equipment health, predict failures, and optimize energy consumption in power plants.",
//     details: "Smart grid optimization, predictive maintenance, and energy consumption analysis. Our AI solutions help energy companies improve reliability, reduce costs, and meet sustainability goals."
//   },
//   {
//     title: "Pharmaceuticals",
//     image: "https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=400&h=400",
//     brief: "Ensure compliance, optimize processes, and maintain equipment in critical environments.",
//     details: "Quality control, process optimization, and supply chain management. Our AI solutions help pharmaceutical companies improve drug development, production efficiency, and patient safety."
//   },
//   {
//     title: "Food Manufacturing",
//     image: "https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=400&h=400",
//     brief: "Ensure food safety, optimize production, and maintain quality standards with our AI solutions.",
//     details: "Process optimization, quality control, and supply chain management. Our AI solutions help food manufacturers improve efficiency, reduce waste, and ensure product safety."
//   },
//   {
//     title: "Chemical",
//     image: "https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=400&h=400",
//     brief: "Optimize chemical processes, ensure safety, and improve production efficiency.",
//     details: "Process optimization, safety monitoring, and quality control. Our AI solutions help chemical companies improve efficiency, reduce costs, and meet safety standards."
//   },
//   {
//     title: "Logistics",
//     image: "https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=400&h=400",
//     brief: "Optimize supply chain, improve delivery times, and reduce operational costs.",
//     details: "Route optimization, demand forecasting, and real-time tracking. Our AI solutions help logistics companies improve efficiency, reduce costs, and enhance customer satisfaction."
//   }
// ];

// const Industries = () => {
//   const [activeIndex, setActiveIndex] = useState(null);
//   const cardRefs = useRef([]);

//   const toggleCard = (index) => {
//     setActiveIndex(prev => (prev === index ? null : index));
//   };

//   useEffect(() => {
//     if (activeIndex !== null && cardRefs.current[activeIndex]) {
//       cardRefs.current[activeIndex].scrollIntoView({ behavior: 'smooth', block: 'start' });
//     }
//   }, [activeIndex]);

//   return (
//     <section id="industries" className="section industries">
//       <div className="container">
//         <div className="section-title animate">
//           <h2 style={{ color: '#4a90e2' }}>Industries We Serve</h2>
//           <p>Transforming operations across multiple sectors with AI solutions</p>
//         </div>
//         <div className="industries-grid">
//           {industryData.map((industry, index) => (
//             <div
//               key={index}
//               ref={(el) => (cardRefs.current[index] = el)}
//               className={`industry-card ${activeIndex === index ? 'active' : ''}`}
//               onClick={() => toggleCard(index)}
//             >
//               <div className="industry-card-content">
//                 <div className="industry-card-image">
//                   <img src={industry.image} alt={industry.title} className="industry-image" />
//                   <div className="industry-card-overlay"></div>
//                   {/* <div className="icon-toggle">{activeIndex === index ? '−' : '+'}</div> */}
//                 </div>
//                 <div className="industry-card-info">
//                   <h3 className="industry-title">{industry.title}</h3>
//                   <div className="industry-content">
//                     <p className="industry-brief">{industry.brief}</p>
//                     <p className="industry-details">{industry.details}</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Industries;
    











// import React from 'react';
// import './Industries.css'

// const Industries = () => {
//     return (
//         // <!-- Industries Section -->
//         <section id="industries" className="section industries">
//             <div className="container">
//                 <div className="section-title animate">
//                     <h2 style={{color:'#4a90e2'}}>Industries We Serve</h2>
//                     <p>Transforming operations across multiple sectors with AI solutions</p>
//                 </div>
//                 <div className="row justify-content-center">
//                     <div className="industries-grid">
//                         <div className="industry-card">
//                             <div className="industry-card-content">
//                                 <div className="industry-card-image">
//                                     <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400" alt="Manufacturing" className="industry-image" />
//                                     <div className="industry-card-overlay"></div>
//                                 </div>
//                                 <div className="industry-card-info" style={{ color: '#ffffff' }}>
//                                     <h3 className="industry-title" style={{ color: '#ffffff' }}>Manufacturing</h3>
//                                     <div className="industry-content" style={{ color: '#ffffff' }}>
//                                         <p className="industry-brief" style={{ color: '#ffffff' }}>Optimize production lines, reduce downtime, and improve quality control with our AI solutions.</p>
//                                         <p className="industry-details" style={{ color: '#ffffff' }}>Advanced predictive maintenance, real-time monitoring, and automated process optimization for maximum efficiency. Our AI solutions help manufacturers reduce costs, improve quality, and increase production capacity.</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="industry-card">
//                             <div className="industry-card-content">
//                                 <div className="industry-card-image">
//                                     <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400" alt="Energy & Utilities" className="industry-image" />
//                                     <div className="industry-card-overlay"></div>
//                                 </div>
//                                 <div className="industry-card-info" style={{ color: '#ffffff' }}>
//                                     <h3 className="industry-title" style={{ color: '#ffffff' }}>Energy & Utilities</h3>
//                                     <div className="industry-content" style={{ color: '#ffffff' }}>
//                                         <p className="industry-brief" style={{ color: '#ffffff' }}>Monitor equipment health, predict failures, and optimize energy consumption in power plants.</p>
//                                         <p className="industry-details" style={{ color: '#ffffff' }}>Smart grid optimization, predictive maintenance, and energy consumption analysis. Our AI solutions help energy companies improve reliability, reduce costs, and meet sustainability goals.</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="industry-card">
//                             <div className="industry-card-content">
//                                 <div className="industry-card-image">
//                                     <img src="https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=400&h=400" alt="Pharmaceuticals" className="industry-image" />
//                                     <div className="industry-card-overlay"></div>
//                                 </div>
//                                 <div className="industry-card-info" style={{ color: '#ffffff' }}>
//                                     <h3 className="industry-title" style={{ color: '#ffffff' }}>Pharmaceuticals</h3>
//                                     <div className="industry-content" style={{ color: '#ffffff' }}>
//                                         <p className="industry-brief" style={{ color: '#ffffff' }}>Ensure compliance, optimize processes, and maintain equipment in critical environments.</p>
//                                         <p className="industry-details" style={{ color: '#ffffff' }}>Quality control, process optimization, and supply chain management. Our AI solutions help pharmaceutical companies improve drug development, production efficiency, and patient safety.</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="industry-card">
//                             <div className="industry-card-content">
//                                 <div className="industry-card-image">
//                                     <img src="https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=400&h=400" alt="Food Manufacturing" className="industry-image" />
//                                     <div className="industry-card-overlay"></div>
//                                 </div>
//                                 <div className="industry-card-info" style={{ color: '#ffffff' }}>
//                                     <h3 className="industry-title" style={{ color: '#ffffff' }}>Food Manufacturing</h3>
//                                     <div className="industry-content" style={{ color: '#ffffff' }}>
//                                         <p className="industry-brief" style={{ color: '#ffffff' }}>Ensure food safety, optimize production, and maintain quality standards with our AI solutions.</p>
//                                         <p className="industry-details" style={{ color: '#ffffff' }}>Process optimization, quality control, and supply chain management. Our AI solutions help food manufacturers improve efficiency, reduce waste, and ensure product safety.</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="industry-card">
//                             <div className="industry-card-content">
//                                 <div className="industry-card-image">
//                                     <img src="https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=400&h=400" alt="Chemical" className="industry-image" />
//                                     <div className="industry-card-overlay"></div>
//                                 </div>
//                                 <div className="industry-card-info" style={{ color: '#ffffff' }}>
//                                     <h3 className="industry-title" style={{ color: '#ffffff' }}>Chemical</h3>
//                                     <div className="industry-content" style={{ color: '#ffffff' }}>
//                                         <p className="industry-brief" style={{ color: '#ffffff' }}>Optimize chemical processes, ensure safety, and improve production efficiency.</p>
//                                         <p className="industry-details" style={{ color: '#ffffff' }}>Process optimization, safety monitoring, and quality control. Our AI solutions help chemical companies improve efficiency, reduce costs, and meet safety standards.</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="industry-card">
//                             <div className="industry-card-content">
//                                 <div className="industry-card-image">
//                                     <img src="https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=400&h=400" alt="Logistics" className="industry-image" />
//                                     <div className="industry-card-overlay"></div>
//                                 </div>
//                                 <div className="industry-card-info" style={{ color: '#ffffff' }}>
//                                     <h3 className="industry-title" style={{ color: '#ffffff' }}>Logistics</h3>
//                                     <div className="industry-content" style={{ color: '#ffffff' }}>
//                                         <p className="industry-brief" style={{ color: '#ffffff' }}>Optimize supply chain, improve delivery times, and reduce operational costs.</p>
//                                         <p className="industry-details" style={{ color: '#ffffff' }}>Route optimization, demand forecasting, and real-time tracking. Our AI solutions help logistics companies improve efficiency, reduce costs, and enhance customer satisfaction.</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Industries;