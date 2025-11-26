import React, { useState } from "react";
import "./IoTCloud.css";
import image from "../assets/IoT/01.jpg";

const Chemicals = () => {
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
          <h1>Chemicals Industry</h1>
          <p>
            Leverage digital intelligence to transform chemical operations, reduce risks, and ensure sustainability through smart automation and analytics.
          </p>
        </section>

        {/* Overview */}
        <section id="overview" className="iot-section">
          <h2>Overview</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Real-Time Asset Visibility</h3>
              <p>Monitor critical chemical equipment like reactors and compressors in real time across your plant.</p>
            </div>
            <div className="iot-card">
              <h3>Digital Process Control</h3>
              <p>Automate temperature, flow, and pressure monitoring with smart sensors and PLC integration.</p>
            </div>
            <div className="iot-card">
              <h3>Data-Driven Safety</h3>
              <p>Enable automated incident tracking, MSDS logging, and shift-wise safety compliance.</p>
            </div>
            <div className="iot-card">
              <h3>Intelligent Reporting</h3>
              <p>Generate ESG, quality, and operations reports using real-time analytics dashboards.</p>
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section id="solution" className="iot-section">
          <h2>Solutions</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Predictive Maintenance</h3>
              <p>Deploy CBM & ML-based forecasting to predict failures in agitators, pumps, and chillers.</p>
            </div>
            <div className="iot-card">
              <h3>Compliance Automation</h3>
              <p>Automate logbooks, safety alerts, and inspection workflows to meet audit standards.</p>
            </div>
            <div className="iot-card">
              <h3>Sustainability Dashboards</h3>
              <p>Track energy, water, and emissions in real-time to ensure cost-effective compliance.</p>
            </div>
            <div className="iot-card">
              <h3>Operational Intelligence</h3>
              <p>Access centralized dashboards to monitor production, risk scores, and workforce KPIs.</p>
            </div>
          </div>
        </section>

        {/* Challenges */}
        <section id="challenges" className="iot-section">
          <h2>Challenges</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Unexpected Failures</h3>
              <p>Critical equipment failures in reactors and distillation units halt production unpredictably.</p>
            </div>
            <div className="iot-card">
              <h3>Regulatory Complexity</h3>
              <p>Maintaining calibration and safety logs manually results in errors and audit risks.</p>
            </div>
            <div className="iot-card">
              <h3>High Energy Waste</h3>
              <p>Legacy equipment and inefficient processes lead to excess utility costs and poor ROI.</p>
            </div>
            <div className="iot-card">
              <h3>No Unified Monitoring</h3>
              <p>Disparate systems prevent real-time visibility of equipment health and production output.</p>
            </div>
          </div>
        </section>

        {/* Next Step */}
        <section id="nextstep" className="iot-section">
          <h2>Next Step</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Book a Free Consultation</h3>
              <p>Speak with our industry advisors to assess your plant’s digital readiness.</p>
            </div>
            <div className="iot-card">
              <h3>Request a Demo</h3>
              <p>See our chemical dashboards and alerting systems in action on a sample use case.</p>
            </div>
            <div className="iot-card">
              <h3>Start with a Pilot</h3>
              <p>Begin with a 4-week pilot for maintenance automation or energy monitoring.</p>
            </div>
            <div className="iot-card">
              <h3>Scale With Us</h3>
              <p>Roll out scalable solutions across your global sites with our implementation team.</p>
            </div>
          </div>
        </section>

        {/* Dashboard Section */}
        {/* <section className="iot-dashboard">
          <h2>Industry Dashboard Preview</h2>
          <img src={image} alt="Chemicals Industry Dashboard" />
        </section> */}
      </main>
    </div>
  );
};

export default Chemicals;
