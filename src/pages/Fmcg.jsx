import React, { useState } from "react";
import "./IoTCloud.css";
import image from "../assets/IoT/01.jpg";

const FMCG = () => {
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
      {/* Sidebar Navigation */}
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
          <h1>FMCG Industry</h1>
          <p>
            Enhance packaging accuracy, distribution efficiency, and cold chain performance with digital monitoring and AI-powered quality control across your fast-moving consumer goods operations.
          </p>
        </section>

        {/* Feature Cards */}
        <section className="iot-cards">
          <div className="iot-card">
            <h3>AI Visual Inspection</h3>
            <p>Detect packaging or labeling errors in real time using machine learning and vision.</p>
          </div>
          <div className="iot-card">
            <h3>Fleet & Dispatch Monitoring</h3>
            <p>Track delivery trucks and optimize routes to avoid delays and inefficiencies.</p>
          </div>
          <div className="iot-card">
            <h3>Cold Chain Energy Dashboard</h3>
            <p>Monitor energy usage and temperature conditions inside warehouses or vehicles.</p>
          </div>
          <div className="iot-card">
            <h3>Automated Maintenance Logs</h3>
            <p>Capture compliance and servicing records across packaging and refrigeration systems.</p>
          </div>
        </section>

        {/* Overview Section */}
        <section id="overview" className="iot-section">
          <h2>Overview</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Consumer-First Supply Chain</h3>
              <p>Ensure product quality, traceability, and delivery consistency from factory to shelf.</p>
            </div>
            <div className="iot-card">
              <h3>Real-Time Line Visibility</h3>
              <p>Monitor production KPIs, defect rates, and stoppage reasons live from any browser.</p>
            </div>
            <div className="iot-card">
              <h3>Distribution Intelligence</h3>
              <p>Enable visibility into fleet movement, condition compliance, and cold chain alerts.</p>
            </div>
            <div className="iot-card">
              <h3>Audit-Ready Records</h3>
              <p>Centralize maintenance and quality logs with time-stamps for traceable compliance.</p>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section id="solution" className="iot-section">
          <h2>Solution</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Packaging AI QC</h3>
              <p>Integrate camera-based defect detection on labels, seals, and fill levels.</p>
            </div>
            <div className="iot-card">
              <h3>Route Optimization System</h3>
              <p>Use GPS and traffic data to suggest best delivery paths and reduce fuel costs.</p>
            </div>
            <div className="iot-card">
              <h3>Cold Chain Monitoring</h3>
              <p>Track temperature and humidity for cold storage units and reefer trucks in real time.</p>
            </div>
            <div className="iot-card">
              <h3>Smart Maintenance Logs</h3>
              <p>Digitally schedule, execute, and track all service events and breakdowns.</p>
            </div>
          </div>
        </section>

        {/* Challenges Section */}
        <section id="challenges" className="iot-section">
          <h2>Challenges</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Missed Defects</h3>
              <p>Packaging or labeling errors escape manual QA, leading to batch recalls or brand damage.</p>
            </div>
            <div className="iot-card">
              <h3>Delivery Inefficiency</h3>
              <p>No live tracking of trucks or delivery routes causes costly delays and penalties.</p>
            </div>
            <div className="iot-card">
              <h3>Energy Blindspots</h3>
              <p>High electricity costs from cold storage units go unmonitored and unoptimized.</p>
            </div>
            <div className="iot-card">
              <h3>Audit Non-Compliance</h3>
              <p>Maintenance and calibration logs are stored in spreadsheets or not maintained consistently.</p>
            </div>
          </div>
        </section>

        {/* Next Step Section */}
        <section id="nextstep" className="iot-section">
          <h2>Next Step</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Book a Demo</h3>
              <p>See live dashboards for packaging QC, energy monitoring, and dispatch tracking.</p>
            </div>
            <div className="iot-card">
              <h3>Start with One Line</h3>
              <p>Begin by implementing AI QC on one packaging line and measure results in 30 days.</p>
            </div>
            <div className="iot-card">
              <h3>Discuss Fleet Visibility</h3>
              <p>Share current dispatch challenges and we’ll show route optimization insights.</p>
            </div>
            <div className="iot-card">
              <h3>Get Your Pilot Report</h3>
              <p>Run a 2-week cold chain energy audit and receive a full report with savings roadmap.</p>
            </div>
          </div>
        </section>

        {/* Image Section */}
        {/* <section className="iot-dashboard">
          <h2>FMCG Operations Dashboard</h2>
          <img src={image} alt="FMCG Dashboard" />
        </section> */}
      </main>
    </div>
  );
};

export default FMCG;
