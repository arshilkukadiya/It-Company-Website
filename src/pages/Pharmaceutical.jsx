import React, { useState } from "react";
import "./IoTCloud.css";
import image from "../assets/IoT/01.jpg";

const Pharmaceutical = () => {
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
          <h1>Pharmaceutical Industry</h1>
          <p>
            Ensure regulatory compliance, batch integrity, and operational excellence with intelligent pharma tech
            designed for high-stakes environments.
          </p>
        </section>

        {/* Feature Cards */}
        <section className="iot-cards">
          <div className="iot-card">
            <h3>Batch Traceability</h3>
            <p>Ensure complete traceability from raw materials to packaging across the value chain.</p>
          </div>
          <div className="iot-card">
            <h3>Smart Calibration</h3>
            <p>Automate calibration schedules and logs for balances, probes, reactors, and more.</p>
          </div>
          <div className="iot-card">
            <h3>Cleanroom Monitoring</h3>
            <p>Track HVAC, air quality, and pressure conditions in real time to prevent batch failures.</p>
          </div>
          <div className="iot-card">
            <h3>Audit-Ready Logs</h3>
            <p>Generate audit trails and compliance reports for all equipment and batch events.</p>
          </div>
        </section>

        {/* Overview */}
        <section id="overview" className="iot-section">
          <h2>Overview</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>GMP Digitalization</h3>
              <p>Digitize Good Manufacturing Practices for better compliance and efficiency.</p>
            </div>
            <div className="iot-card">
              <h3>Electronic Batch Records</h3>
              <p>Maintain tamper-proof batch records to meet FDA and global pharma standards.</p>
            </div>
            <div className="iot-card">
              <h3>Integrated Monitoring</h3>
              <p>Unify sensors, HVAC, and process data into a central dashboard for visibility.</p>
            </div>
            <div className="iot-card">
              <h3>Safe Manufacturing</h3>
              <p>Minimize contamination risk with automated cleanroom alerts and fail-safes.</p>
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section id="solution" className="iot-section">
          <h2>Solutions</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>AI-Powered QC</h3>
              <p>Automate inspection using computer vision for packaging, labeling, and defects.</p>
            </div>
            <div className="iot-card">
              <h3>Audit-Ready Workflows</h3>
              <p>Digitize work orders with compliance-safe trails for every technician and task.</p>
            </div>
            <div className="iot-card">
              <h3>CBM for Utilities</h3>
              <p>Predict and prevent failures in HVAC, AHU, and other critical support systems.</p>
            </div>
            <div className="iot-card">
              <h3>Batch Dashboards</h3>
              <p>Visualize and analyze each production batch’s performance, trends, and alerts.</p>
            </div>
          </div>
        </section>

        {/* Challenges */}
        <section id="challenges" className="iot-section">
          <h2>Challenges</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Human Inspection Errors</h3>
              <p>Manual checks for quality often miss subtle packaging or labeling defects.</p>
            </div>
            <div className="iot-card">
              <h3>Missed Calibrations</h3>
              <p>Lack of real-time alerts leads to gaps in instrument calibration and validation.</p>
            </div>
            <div className="iot-card">
              <h3>HVAC Failures</h3>
              <p>Unplanned breakdowns in AHU or cleanroom systems risk entire production batches.</p>
            </div>
            <div className="iot-card">
              <h3>Late Anomaly Detection</h3>
              <p>Without predictive tools, minor issues escalate into costly batch rejections.</p>
            </div>
          </div>
        </section>

        {/* Next Step */}
        <section id="nextstep" className="iot-section">
          <h2>Next Step</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Book a Demo</h3>
              <p>Explore our AI inspection system and pharma dashboards in a live session.</p>
            </div>
            <div className="iot-card">
              <h3>Audit Readiness Check</h3>
              <p>Get a gap analysis for your compliance logs, calibration records, and QC checks.</p>
            </div>
            <div className="iot-card">
              <h3>Pilot Program</h3>
              <p>Run a limited deployment in your QC or cleanroom zone before full rollout.</p>
            </div>
            <div className="iot-card">
              <h3>Talk to Experts</h3>
              <p>Connect with our pharma consultants to identify pain points and opportunities.</p>
            </div>
          </div>
        </section>

        {/* Dashboard Section */}
        {/* <section className="iot-dashboard">
          <h2>Pharma Operations Dashboard</h2>
          <img src={image} alt="Pharma Dashboard" />
        </section> */}
      </main>
    </div>
  );
};

export default Pharmaceutical;
