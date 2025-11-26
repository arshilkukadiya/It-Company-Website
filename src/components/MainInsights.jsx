// src/pages/Insights.jsx
import React, { useState } from "react";
import "./InsightsPage.css";
import sampleImage from "../assets/IoT/01.jpg"; // Replace with relevant image

const tabs = [
  "AI & Automation",
  "Digital Engineering",
  "Cloud Transformation",
  "Cybersecurity",
  "Data & Analytics",
  "IT Operations",
];

const insightsContent = {
  "AI & Automation": {
    hero: "AI-driven automation is revolutionizing industries by optimizing workflows, reducing manual labor, and enabling smarter decisions in real-time.",
    cards: [
      {
        title: "Smart Process Automation",
        text: "Use AI bots to automate repetitive back-office tasks like invoice processing, HR onboarding, or claims validation.",
      },
      {
        title: "Natural Language Processing",
        text: "Enable human-like chatbots, sentiment analysis, and voice-based interactions in support systems.",
      },
      {
        title: "Predictive Decisioning",
        text: "Train AI models on enterprise data to make real-time decisions — from supply chain to fraud detection.",
      },
    ],
  },
  "Digital Engineering": {
    hero: "Digital engineering empowers agile development of smart, connected products across automotive, aerospace, and consumer tech industries.",
    cards: [
      {
        title: "Digital Twin Simulation",
        text: "Model physical systems in virtual space to optimize performance, reduce downtime, and enhance innovation.",
      },
      {
        title: "Embedded Software Design",
        text: "Build secure firmware and OS modules for IoT devices and next-gen electronics.",
      },
      {
        title: "Agile Product Lifecycle",
        text: "Streamline design, test, and launch cycles using DevOps and CI/CD best practices.",
      },
    ],
  },
  "Cloud Transformation": {
    hero: "Re-architecting enterprise infrastructure with cloud-native apps, hybrid platforms, and cost-efficient scalability.",
    cards: [
      {
        title: "Multi-cloud Strategy",
        text: "Deploy workloads on AWS, Azure, GCP for flexibility and vendor neutrality.",
      },
      {
        title: "Serverless Infrastructure",
        text: "Write apps without worrying about provisioning servers or managing uptime.",
      },
      {
        title: "Disaster Recovery-as-a-Service",
        text: "Ensure business continuity with geographically redundant cloud backups.",
      },
    ],
  },
  Cybersecurity: {
    hero: "Today’s threat landscape requires proactive monitoring, zero trust, and end-to-end cyber resilience across all assets.",
    cards: [
      {
        title: "Zero Trust Architecture",
        text: "Deny access by default — verify users, devices, and network zones continuously.",
      },
      {
        title: "SOC-as-a-Service",
        text: "Outsource threat monitoring and incident response with expert 24/7 security teams.",
      },
      {
        title: "IoT & OT Security",
        text: "Secure industrial devices, sensors, and SCADA systems with advanced anomaly detection.",
      },
    ],
  },
  "Data & Analytics": {
    hero: "Unlock insights from structured and unstructured data to drive growth, precision, and proactive decisions.",
    cards: [
      {
        title: "Data Lake & Warehousing",
        text: "Centralize enterprise data for cross-functional visibility and BI dashboards.",
      },
      {
        title: "Real-time Analytics",
        text: "Stream data from apps and sensors to dashboards with instant insights.",
      },
      {
        title: "ML Model Operationalization",
        text: "Deploy, monitor, and retrain ML models at scale across enterprise pipelines.",
      },
    ],
  },
  "IT Operations": {
    hero: "IT Ops powers digital uptime — managing assets, automating patching, and ensuring user experience across hybrid environments.",
    cards: [
      {
        title: "Infrastructure Monitoring",
        text: "Track performance metrics across cloud, on-prem, and edge nodes from a single pane.",
      },
      {
        title: "Service Desk Automation",
        text: "Resolve L1/L2 tickets via AI chatbots and automated triage workflows.",
      },
      {
        title: "Capacity Planning",
        text: "Use analytics to predict system load and allocate resources preemptively.",
      },
    ],
  },
};

const MainInsights = () => {
  const [activeTab, setActiveTab] = useState("AI & Automation");

  const current = insightsContent[activeTab];

  return (
    <div className="issue-container">
      {/* Sidebar */}
      <aside className="issue-sidebar">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`insight-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </aside>

      {/* Content Area */}
      <main className="issue-content">
        <div className="issue-hero">
          <h1>{activeTab}</h1>
          <p>{current.hero}</p>
        </div>

        <div className="insight-card-grid">
          {current.cards.map((item, idx) => (
            <div className="insight-card" key={idx}>
              <h5 className="insight-card-title">{item.title}</h5>
              <p >{item.text}</p>
            </div>
          ))}
        </div>

        {/* <div className="insight-image-section">
          <h2>Explore In Action</h2>
          <img src={sampleImage} alt="Insights in Action" />
        </div> */}
      </main>
    </div>
  );
};

export default MainInsights;
