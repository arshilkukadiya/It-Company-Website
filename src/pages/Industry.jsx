// src/pages/Industry.jsx
import React from "react";
import "./IndustryPage.css";
import { Link } from "react-router-dom";

const industryCards = [
  { title: "Chemicals", link: "/chemicals" },
  { title: "Pharmaceutical", link: "/pharmaceutical" },
  { title: "Industrial Machinery", link: "/industrial-machinery" },
  { title: "Oil & Gas", link: "/oil-gas" },
  { title: "Manufacturing", link: "/manufacturing" },
  { title: "FMCG", link: "/fmcg" },
  { title: "Supply Chain", link: "/supply-chain" },
  { title: "Logistics", link: "/logistics" },
];

const IndustriesPage = () => {
  return (
    <div className="industries-page">
      <div className="industry-hero-section">
        <div className="industry-hero-text">
          <h1>Industries We Transform</h1>
          <p>
            From chemical plants to global logistics networks, Techicom helps industry leaders digitize operations, improve efficiency, and drive innovation.
          </p>
        </div>
      </div>

      <div className="industry-page-layout-wrapper ">
        <div className="industry-page-layout">
          <nav className="iot-sidebar ">
            {industryCards.map((item, index) => (
              <Link key={index} to={item.link}>{item.title}</Link>
            ))}
          </nav>

          <div className="industry-card-grid">
            {industryCards.map((item, index) => (
              <Link to={item.link} className="industry-card-link" key={index}>
                <div className="industry-card-box">
                  <h5 className="industry-card-title">{item.title}</h5>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndustriesPage;
