import React, { useState } from "react";
import "./IoTCloud.css";
import image from "../assets/IoT/01.jpg";

const Logistics = () => {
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
          <h1>Logistics</h1>
          <p>
            Drive timely, cost-effective, and optimized transportation operations with intelligent fleet tracking,
            predictive maintenance, and AI-powered logistics insights.
          </p>
        </section>

        {/* Feature Cards */}
        <section className="iot-cards">
          <div className="iot-card">
            <h3>Fleet Health Monitoring</h3>
            <p>Track vehicle performance and predict failures before they disrupt deliveries.</p>
          </div>
          <div className="iot-card">
            <h3>AI Route Planning</h3>
            <p>Automatically calculate best routes based on real-time traffic, fuel, and load constraints.</p>
          </div>
          <div className="iot-card">
            <h3>Real-Time Visibility</h3>
            <p>Monitor delivery status across regions with GPS, driver behavior, and ETA dashboards.</p>
          </div>
          <div className="iot-card">
            <h3>Efficiency Analytics</h3>
            <p>Measure fuel usage, driver performance, and delivery delays across fleet operations.</p>
          </div>
        </section>

        {/* Overview Section */}
        <section id="overview" className="iot-section">
          <h2>Overview</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Logistics Digitalization</h3>
              <p>Bring digital transformation to fleet, drivers, and delivery systems in one ecosystem.</p>
            </div>
            <div className="iot-card">
              <h3>Operational Control</h3>
              <p>Manage warehouse dispatch, last-mile delivery, and route optimization centrally.</p>
            </div>
            <div className="iot-card">
              <h3>Real-Time Intelligence</h3>
              <p>Track delays, idle time, fuel waste, and alerts using live maps and IoT sensors.</p>
            </div>
            <div className="iot-card">
              <h3>Scalability</h3>
              <p>Whether 10 or 10,000 vehicles — deploy our platform at scale with zero downtime.</p>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section id="solution" className="iot-section">
          <h2>Solution</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Predictive Maintenance</h3>
              <p>Use vehicle sensor data and patterns to anticipate failures and schedule proactive fixes.</p>
            </div>
            <div className="iot-card">
              <h3>AI Routing Engine</h3>
              <p>Dynamic routing that adapts to real-time traffic, weather, and load weights.</p>
            </div>
            <div className="iot-card">
              <h3>Live Tracking & Alerts</h3>
              <p>See every vehicle in motion, with delivery ETAs, exceptions, and escalation flows.</p>
            </div>
            <div className="iot-card">
              <h3>Driver & Fuel Analytics</h3>
              <p>Generate efficiency reports on route compliance, idle time, braking, and refueling trends.</p>
            </div>
          </div>
        </section>

        {/* Challenges Section */}
        <section id="challenges" className="iot-section">
          <h2>Challenges</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Vehicle Downtime</h3>
              <p>Unexpected breakdowns halt shipments and increase repair costs.</p>
            </div>
            <div className="iot-card">
              <h3>Manual Planning</h3>
              <p>Route planning and dispatch handled manually causes delays and inefficiencies.</p>
            </div>
            <div className="iot-card">
              <h3>No Predictive Insights</h3>
              <p>Reactive maintenance instead of predictive leads to asset underutilization.</p>
            </div>
            <div className="iot-card">
              <h3>Lack of Visibility</h3>
              <p>Without real-time data, operations managers can’t track delivery deviations or SLAs.</p>
            </div>
          </div>
        </section>

        {/* Next Step Section */}
        <section id="nextstep" className="iot-section">
          <h2>Next Step</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Request Demo</h3>
              <p>See our logistics platform in action with your current fleet and routes.</p>
            </div>
            <div className="iot-card">
              <h3>Start Pilot Deployment</h3>
              <p>Enable a fleet of 5–50 vehicles to validate ROI, savings, and delivery improvements.</p>
            </div>
            <div className="iot-card">
              <h3>Connect with Experts</h3>
              <p>Let our supply chain consultants assess your needs and recommend rollout strategies.</p>
            </div>
            <div className="iot-card">
              <h3>Full-Fleet Rollout</h3>
              <p>Launch full predictive maintenance and dispatch automation across geographies.</p>
            </div>
          </div>
        </section>

        {/* Dashboard Section */}
        {/* <section className="iot-dashboard">
          <h2>Fleet Tracking Dashboard</h2>
          <img src={image} alt="Logistics Dashboard" />
        </section> */}
      </main>
    </div>
  );
};

export default Logistics;
