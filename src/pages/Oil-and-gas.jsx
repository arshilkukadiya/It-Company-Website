import React, { useState } from "react";
import "./IoTCloud.css";
import image from "../assets/IoT/01.jpg";

const OilAndGas = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const scrollToSection = (id) => {
    setActiveTab(id);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="iot-container">
      {/* Sidebar */}
      <aside className="iot-tab-sidebar">
        <button onClick={() => scrollToSection("overview")} className={activeTab === "overview" ? "active" : ""}>
          Overview
        </button>
        <button onClick={() => scrollToSection("solution")} className={activeTab === "solution" ? "active" : ""}>
          Solution
        </button>
        <button onClick={() => scrollToSection("challenges")} className={activeTab === "challenges" ? "active" : ""}>
          Challenges
        </button>
        <button onClick={() => scrollToSection("nextstep")} className={activeTab === "nextstep" ? "active" : ""}>
          Next Step
        </button>
      </aside>

      {/* Main Content */}
      <main className="iot-content">
        <section className="iot-hero">
          <h1>Oil & Gas Industry</h1>
          <p>
            Reduce operational risk, boost compliance, and improve visibility across upstream, midstream, and downstream operations with smart monitoring and automation.
          </p>
        </section>

        {/* Features */}
        <section className="iot-cards">
          <div className="iot-card">
            <h3>Pressure Equipment Monitoring</h3>
            <p>Real-time CBM for pumps, valves, compressors, and flow systems.</p>
          </div>
          <div className="iot-card">
            <h3>Predictive Maintenance</h3>
            <p>Prevent failures in rotating/pipeline equipment using predictive analytics.</p>
          </div>
          <div className="iot-card">
            <h3>Sustainability Dashboards</h3>
            <p>Track emissions, compliance, and energy KPIs with actionable insights.</p>
          </div>
          <div className="iot-card">
            <h3>Maintenance Log System</h3>
            <p>Centralize service history and compliance records across assets and sites.</p>
          </div>
        </section>

        {/* Overview */}
        <section id="overview" className="iot-section">
          <h2>Overview</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Asset-Critical Monitoring</h3>
              <p>Connect pressure and vibration sensors across critical pipeline infrastructure.</p>
            </div>
            <div className="iot-card">
              <h3>Real-Time Risk Visibility</h3>
              <p>Visualize risks like overheating or pressure imbalance with early alerts.</p>
            </div>
            <div className="iot-card">
              <h3>Distributed Field Coverage</h3>
              <p>Manage multiple plant locations from a centralized digital command center.</p>
            </div>
            <div className="iot-card">
              <h3>Regulatory Alignment</h3>
              <p>Stay ahead of safety and emissions standards with real-time compliance dashboards.</p>
            </div>
          </div>
        </section>

        {/* Solution */}
        <section id="solution" className="iot-section">
          <h2>Solution</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>CBM for Flow & Pressure</h3>
              <p>Deploy sensors to continuously monitor flow, vibration, and pressure trends.</p>
            </div>
            <div className="iot-card">
              <h3>Predictive Pipeline Health</h3>
              <p>Forecast pipeline degradation, corrosion risks, and valve failure using ML models.</p>
            </div>
            <div className="iot-card">
              <h3>Emissions Dashboard</h3>
              <p>Track CO₂, NOx, and other emissions to meet safety and environmental KPIs.</p>
            </div>
            <div className="iot-card">
              <h3>Maintenance Management</h3>
              <p>Centralize preventive maintenance schedules and inspection checklists.</p>
            </div>
          </div>
        </section>

        {/* Challenges */}
        <section id="challenges" className="iot-section">
          <h2>Challenges</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Unplanned Failures</h3>
              <p>Critical failures in pumps or compressors lead to hazardous safety risks.</p>
            </div>
            <div className="iot-card">
              <h3>Compliance Complexity</h3>
              <p>Maintaining environmental and safety logs across sites is difficult and fragmented.</p>
            </div>
            <div className="iot-card">
              <h3>Energy Overspend</h3>
              <p>High power usage goes untracked due to missing or siloed energy data.</p>
            </div>
            <div className="iot-card">
              <h3>Disconnected Logs</h3>
              <p>Maintenance records exist in silos across departments and vendors.</p>
            </div>
          </div>
        </section>

        {/* Next Step */}
        <section id="nextstep" className="iot-section">
          <h2>Next Step</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Consult with Experts</h3>
              <p>Let our oil & gas consultants assess your infrastructure and asset visibility gaps.</p>
            </div>
            <div className="iot-card">
              <h3>Book a Demo</h3>
              <p>Watch how pipeline integrity and sustainability dashboards work in real time.</p>
            </div>
            <div className="iot-card">
              <h3>Deploy in Pilot Mode</h3>
              <p>Test the system on a small location and evaluate impact before scaling.</p>
            </div>
            <div className="iot-card">
              <h3>Go Full Scale</h3>
              <p>Deploy unified monitoring across all upstream, midstream, or downstream assets.</p>
            </div>
          </div>
        </section>

        {/* Dashboard Image */}
        {/* <section className="iot-dashboard">
          <h2>Oil & Gas Visibility Dashboard</h2>
          <img src={image} alt="Oil and Gas Dashboard" />
        </section> */}
      </main>
    </div>
  );
};

export default OilAndGas;
