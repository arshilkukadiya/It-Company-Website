import React, { useState } from "react";
import "./IoTCloud.css";
import image from "../assets/IoT/01.jpg";

const Manufacturing = () => {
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
          <h1>Manufacturing Industry</h1>
          <p>
            Boost shop floor efficiency, product quality, and energy optimization with AI-powered insights and automated industrial operations across general, auto, and process manufacturing.
          </p>
        </section>

        {/* Feature Cards */}
        <section className="iot-cards">
          <div className="iot-card">
            <h3>Downtime Monitoring</h3>
            <p>Capture unplanned stoppages, root causes, and line-level OEE data in real-time.</p>
          </div>
          <div className="iot-card">
            <h3>AI Vision Inspection</h3>
            <p>Detect visual defects in welding, stamping, and packaging using machine vision.</p>
          </div>
          <div className="iot-card">
            <h3>Predictive Maintenance</h3>
            <p>Monitor equipment behavior and predict anomalies before actual breakdowns.</p>
          </div>
          <div className="iot-card">
            <h3>Energy Analytics</h3>
            <p>Track energy and utility consumption patterns to reduce wastage and cost.</p>
          </div>
        </section>

        {/* Overview */}
        <section id="overview" className="iot-section">
          <h2>Overview</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Real-Time Factory Insights</h3>
              <p>Gain full visibility into every line, shift, and machine in real time via unified dashboards.</p>
            </div>
            <div className="iot-card">
              <h3>Integrated Production Monitoring</h3>
              <p>Connect sensors, PLCs, and SCADA to bring process and asset data into one system.</p>
            </div>
            <div className="iot-card">
              <h3>Scalable Architecture</h3>
              <p>Deploy edge-to-cloud analytics that scale from one plant to global manufacturing networks.</p>
            </div>
            <div className="iot-card">
              <h3>Operational Intelligence</h3>
              <p>Drive lean and agile manufacturing with insights from digital KPIs and system alerts.</p>
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section id="solution" className="iot-section">
          <h2>Solution</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>OEE Dashboards</h3>
              <p>Visualize availability, performance, and quality metrics with drill-down by shift and line.</p>
            </div>
            <div className="iot-card">
              <h3>AI Vision Systems</h3>
              <p>Deploy camera-based quality inspection on the assembly line with real-time alerts.</p>
            </div>
            <div className="iot-card">
              <h3>CBM with IoT Sensors</h3>
              <p>Enable continuous monitoring of vibration, temperature, and pressure data.</p>
            </div>
            <div className="iot-card">
              <h3>Energy Dashboards</h3>
              <p>Get plant-level and process-wise breakdown of energy, air, and utility usage.</p>
            </div>
          </div>
        </section>

        {/* Challenges */}
        <section id="challenges" className="iot-section">
          <h2>Challenges</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Line Downtime</h3>
              <p>No structured system to record downtime reasons and calculate OEE accurately.</p>
            </div>
            <div className="iot-card">
              <h3>Undetected Defects</h3>
              <p>Issues in welding, molding, or stamping go unnoticed until later QA stages.</p>
            </div>
            <div className="iot-card">
              <h3>No Real-Time Visibility</h3>
              <p>Equipment health metrics only available post-breakdown or manually entered.</p>
            </div>
            <div className="iot-card">
              <h3>High Energy Cost</h3>
              <p>Electricity, compressed air, and utility usage untracked and unaccounted for.</p>
            </div>
          </div>
        </section>

        {/* Next Step */}
        <section id="nextstep" className="iot-section">
          <h2>Next Step</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Connect with Our Experts</h3>
              <p>Get a plant audit and manufacturing digitization roadmap tailored to your operations.</p>
            </div>
            <div className="iot-card">
              <h3>Run a Pilot</h3>
              <p>Deploy our system in one line or asset group to validate performance improvement.</p>
            </div>
            <div className="iot-card">
              <h3>OEE Discovery Workshop</h3>
              <p>Learn how to improve OEE through digital logs, RCA tagging, and operator feedback loops.</p>
            </div>
            <div className="iot-card">
              <h3>Request a Demo</h3>
              <p>See how our dashboards and insights tools can transform your shop floor outcomes.</p>
            </div>
          </div>
        </section>

        {/* Dashboard Image */}
        {/* <section className="iot-dashboard">
          <h2>Manufacturing Dashboard</h2>
          <img src={image} alt="Manufacturing Dashboard" />
        </section> */}
      </main>
    </div>
  );
};

export default Manufacturing;
