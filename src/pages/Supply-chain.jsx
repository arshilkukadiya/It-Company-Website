import React, { useState } from "react";
import "./IoTCloud.css";
import image from "../assets/IoT/01.jpg";

const SupplyChain = () => {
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
          <h1>Supply Chain</h1>
          <p>
            Gain real-time visibility and intelligence across inventory, logistics, and procurement to reduce delays,
            optimize costs, and drive resilient supply chain performance.
          </p>
        </section>

        {/* Feature Cards */}
        <section className="iot-cards">
          <div className="iot-card">
            <h3>AI Demand Forecasting</h3>
            <p>Predict stock needs using ML models based on seasonality, events, and past data.</p>
          </div>
          <div className="iot-card">
            <h3>Digital Twin of Operations</h3>
            <p>Visualize your end-to-end supply chain flow and bottlenecks through simulations.</p>
          </div>
          <div className="iot-card">
            <h3>Smart Inventory Control</h3>
            <p>Balance inventory with dynamic reorder points and automated safety stock alerts.</p>
          </div>
          <div className="iot-card">
            <h3>Fleet & Route Optimization</h3>
            <p>Reduce delivery time and fuel usage with AI-powered route and capacity planning.</p>
          </div>
        </section>

        {/* Overview */}
        <section id="overview" className="iot-section">
          <h2>Overview</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Resilient Supply Planning</h3>
              <p>React faster to market changes, supplier issues, and demand surges with agile systems.</p>
            </div>
            <div className="iot-card">
              <h3>Warehouse-to-Last-Mile View</h3>
              <p>See operations across inbound logistics, fulfillment centers, and outbound delivery.</p>
            </div>
            <div className="iot-card">
              <h3>Proactive Risk Mitigation</h3>
              <p>Set automated thresholds and alerts for delayed shipments or overcapacity.</p>
            </div>
            <div className="iot-card">
              <h3>Connected Control Tower</h3>
              <p>Central dashboard with unified insights into procurement, logistics, and inventory.</p>
            </div>
          </div>
        </section>

        {/* Solution */}
        <section id="solution" className="iot-section">
          <h2>Solution</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Forecast Optimization Engine</h3>
              <p>Forecast demand down to SKU-location levels with seasonality and pricing elasticity.</p>
            </div>
            <div className="iot-card">
              <h3>Supply Chain Digital Twin</h3>
              <p>Create virtual models of your network to simulate disruptions and optimize routing.</p>
            </div>
            <div className="iot-card">
              <h3>Automated Procurement Triggers</h3>
              <p>Trigger vendor POs and inventory transfers automatically based on thresholds.</p>
            </div>
            <div className="iot-card">
              <h3>Smart Routing Algorithms</h3>
              <p>AI routes deliveries to minimize distance, fuel, and delays using traffic data.</p>
            </div>
          </div>
        </section>

        {/* Challenges */}
        <section id="challenges" className="iot-section">
          <h2>Challenges</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Inventory Mismatch</h3>
              <p>Poor demand visibility causes overstock or stock-outs, increasing cost or lost sales.</p>
            </div>
            <div className="iot-card">
              <h3>Delivery Inefficiencies</h3>
              <p>Manual routing and outdated fleet tracking reduce SLA adherence and raise logistics cost.</p>
            </div>
            <div className="iot-card">
              <h3>Undetected Bottlenecks</h3>
              <p>Without alerts, overloaded depots or delays cascade into downstream failures.</p>
            </div>
            <div className="iot-card">
              <h3>Lack of Coordination</h3>
              <p>Procurement, warehousing, and logistics often operate in silos with no shared KPIs.</p>
            </div>
          </div>
        </section>

        {/* Next Step */}
        <section id="nextstep" className="iot-section">
          <h2>Next Step</h2>
          <div className="iot-cards">
            <div className="iot-card">
              <h3>Connect with Our Experts</h3>
              <p>Book a session to map your current supply network and identify digital opportunities.</p>
            </div>
            <div className="iot-card">
              <h3>Start with Inventory AI</h3>
              <p>Launch a 30-day pilot to assess inventory forecasting accuracy and stock movement.</p>
            </div>
            <div className="iot-card">
              <h3>Explore Control Tower</h3>
              <p>Visualize all supply nodes and flows in a centralized dashboard with role-based access.</p>
            </div>
            <div className="iot-card">
              <h3>Optimize Dispatch</h3>
              <p>Get real-time fleet tracking, dispatch automation, and delivery route intelligence.</p>
            </div>
          </div>
        </section>

        {/* Dashboard Image */}
        {/* <section className="iot-dashboard">
          <h2>Supply Chain Dashboard</h2>
          <img src={image} alt="Supply Chain Dashboard" />
        </section> */}
      </main>
    </div>
  );
};

export default SupplyChain;
