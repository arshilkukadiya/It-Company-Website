import React, { useState } from "react";
import "./IoTCloud.css";
import image from "../assets/IoT/01.jpg";

const IndustrialMachinery = () => {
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
          <h1>Industrial Machinery Manufacturing</h1>
          <p>
            Empower your factory floor with predictive analytics, intelligent maintenance systems, and asset visibility tools that reduce downtime and improve performance.
          </p>
        </section>

        {/* Feature Cards */}
        <section className="iot-cards">
          <div className="iot-card">
            <h3>Predictive Maintenance</h3>
            <p>Prevent failures with real-time insights from vibration, heat, and runtime data.</p>
          </div>
          <div className="iot-card">
            <h3>Digital Twin Simulation</h3>
            <p>Simulate machine behavior digitally to test scenarios before real-world deployment.</p>
          </div>
          <div className="iot-card">
            <h3>Service Automation</h3>
            <p>Automate service logs, maintenance calendars, and technician task assignments.</p>
          </div>
          <div className="iot-card">
            <h3>Asset Lifecycle Dashboard</h3>
            <p>Track wear, usage, and value across the entire equipment lifecycle.</p>
          </div>
        </section>

        {/* Overview */}
        <section id="overview" className="iot-section">
          <h2>Overview</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Digitized Factory Monitoring</h3>
              <p>Move from reactive to predictive by visualizing machine behavior in real time.</p>
            </div>
            <div className="iot-card">
              <h3>Failure Prevention Strategy</h3>
              <p>Implement models that predict issues in test-beds, assembly lines, or subsystems.</p>
            </div>
            <div className="iot-card">
              <h3>Connected Systems</h3>
              <p>Connect sensors, machines, PLCs, and operator dashboards into one system.</p>
            </div>
            <div className="iot-card">
              <h3>Production Agility</h3>
              <p>Gain control over every aspect of machinery uptime and performance metrics.</p>
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section id="solution" className="iot-section">
          <h2>Solution</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Digital Twin + PdM</h3>
              <p>Simulate machinery performance and identify anomalies before failure occurs.</p>
            </div>
            <div className="iot-card">
              <h3>Service Automation</h3>
              <p>Create service calendars, technician schedules, and parts inventory alerts.</p>
            </div>
            <div className="iot-card">
              <h3>Root Cause Analysis</h3>
              <p>Tag downtime causes and get auto-generated RCA reports with insights.</p>
            </div>
            <div className="iot-card">
              <h3>Lifecycle Intelligence</h3>
              <p>Track runtime, usage intensity, and depreciation across asset categories.</p>
            </div>
          </div>
        </section>

        {/* Challenges */}
        <section id="challenges" className="iot-section">
          <h2>Challenges</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Unexpected Downtime</h3>
              <p>Failures in test-beds or assembly stages occur with no prior fault indications.</p>
            </div>
            <div className="iot-card">
              <h3>Untracked Lifecycle</h3>
              <p>No structured method to track component health or technician performance.</p>
            </div>
            <div className="iot-card">
              <h3>Unexplained Failures</h3>
              <p>Recurring issues occur with no structured root cause investigation or records.</p>
            </div>
            <div className="iot-card">
              <h3>Manual Logs</h3>
              <p>Downtime records are handwritten and lack analytical value or trends.</p>
            </div>
          </div>
        </section>

        {/* Next Step */}
        <section id="nextstep" className="iot-section">
          <h2>Next Step</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Request Audit</h3>
              <p>We’ll assess your current maintenance practices and suggest automation layers.</p>
            </div>
            <div className="iot-card">
              <h3>Book a Demo</h3>
              <p>Explore digital twin simulations and real-time dashboards in a live session.</p>
            </div>
            <div className="iot-card">
              <h3>Run a Pilot</h3>
              <p>Test the full platform on a specific asset line before scaling across plants.</p>
            </div>
            <div className="iot-card">
              <h3>Talk to Our Experts</h3>
              <p>Let’s plan your smart factory roadmap—from sensors to analytics to control.</p>
            </div>
          </div>
        </section>

        {/* Dashboard Section */}
        {/* <section className="iot-dashboard">
          <h2>Machinery Analytics Dashboard</h2>
          <img src={image} alt="Industrial Machinery Dashboard" />
        </section> */}
      </main>
    </div>
  );
};

export default IndustrialMachinery;
