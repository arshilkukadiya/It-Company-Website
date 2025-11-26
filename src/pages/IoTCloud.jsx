import React from "react";
import { Link } from "react-router-dom";
import "./IoTCloud.css";
import image from "../assets/IoT/01.jpg";

const IoTCloud = () => {
  return (
    <div className="iot-container">
      <nav className="iot-sidebar">
        <Link
          to="/iot-cloud"
          onClick={() => {
            if (window.location.pathname === "/iot-cloud") {
              window.location.reload(); // Force full reload
            }
          }}
        >
          IoT & Cloud
        </Link>
        <Link to="/enterprise-solutions">Enterprise Solutions</Link>
        <Link to="/customised-softwares">Customised Softwares</Link>
        <Link to="/mobile-applications">Mobile Applications</Link>
        <Link to="/ecommerce">eCommerce</Link>
        <Link to="/uiux-website">UI/UX Websites</Link>
        <Link to="/chatbot-automation">Chatbot Automation</Link>
        <Link to="/managed-it-support">Managed IT Support</Link>
      </nav>

      <main className="iot-content">
        <section className="iot-hero">
          <h1>IoT & Cloud Integration</h1>
          <p>
            Empower your business with intelligent device connectivity and
            scalable cloud platforms that streamline operations and unlock
            real-time insights.
          </p>
        </section>

        <section className="iot-cards">
          <div className="iot-card">
            <h3>Smart Device Connectivity</h3>
            <p>
              Enable seamless integration between edge devices and cloud
              services for centralized control.
            </p>
          </div>
          <div className="iot-card">
            <h3>Data Pipeline Automation</h3>
            <p>
              Automate data collection and processing from IoT devices to cloud
              analytics platforms.
            </p>
          </div>
          <div className="iot-card">
            <h3>Real-Time Monitoring</h3>
            <p>
              Track metrics and generate alerts to take immediate action on
              anomalies or events.
            </p>
          </div>
          <div className="iot-card">
            <h3>Scalable Infrastructure</h3>
            <p>
              Build elastic, cost-efficient cloud infrastructure to support
              expanding IoT ecosystems.
            </p>
          </div>
        </section>

        {/* <section className="iot-dashboard">
          <h2>Live Monitoring Dashboard</h2>
          <img src={image} alt="IoT Dashboard" />
        </section> */}
      </main>
    </div>
  );
};

export default IoTCloud;
