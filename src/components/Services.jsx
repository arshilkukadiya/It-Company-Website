import React, { useState } from "react";
import "./Services.css";
import image from "../assets/IoT/01.jpg"; // Replace with section-specific image if available

const services = [
  "Predictive Maintenance Systems",
  "Condition-Based Monitoring (CBM)",
  "Downtime Analysis & OEE Monitoring",
  "Energy Efficiency & Sustainability Dashboards",
  "Supply Chain & Logistics Optimization",
  "Smart Quality Control with AI Vision",
  "Digital Twin & Asset Performance Management",
  "Centralized Maintenance & Work Order Automation",
];

const content = {
  "Predictive Maintenance Systems": {
    cards: [
      {
        title: "Failure Forecasting",
        text: "Use sensor data and ML models to detect early signs of machine failure.",
      },
      {
        title: "Downtime Prevention",
        text: "Identify equipment anomalies before they lead to costly unplanned shutdowns.",
      },
      {
        title: "Data-Driven Maintenance",
        text: "Switch from reactive to proactive service models using historical data trends.",
      },
    ],
    detail: `
Predictive Maintenance (PdM) leverages IoT sensors, analytics, and AI to predict potential equipment failures before they occur. This proactive approach ensures minimal disruption to operations, reduces costs associated with emergency repairs, and extends the lifespan of assets. By monitoring vibration, temperature, pressure, and sound anomalies, PdM allows maintenance teams to act only when necessary.

For example, a manufacturing firm deploying PdM across its CNC machines observed a 25% reduction in unexpected downtimes and a 17% improvement in asset utilization within the first six months. Integration with cloud-based platforms also enables centralized monitoring across multiple facilities.
    `,
  },

  "Condition-Based Monitoring (CBM)": {
    cards: [
      {
        title: "Real-Time Alerts",
        text: "Monitor vibration, pressure, and other indicators continuously.",
      },
      {
        title: "Threshold-Based Maintenance",
        text: "Service only when performance crosses critical thresholds.",
      },
      {
        title: "Sensor Integration",
        text: "Use smart sensors and dashboards for diagnostics.",
      },
    ],
    detail: `
Condition-Based Monitoring enables maintenance decisions based on the actual condition of equipment, not just on usage statistics or time intervals. Sensors embedded in machines detect anomalies and trigger alerts when performance deviates from safe operating thresholds.

CBM is particularly valuable in high-value assets like turbines or generators, where failure can lead to critical downtime. It empowers teams to intervene at the right moment, improving asset availability and safety while reducing unnecessary maintenance tasks.
    `,
  },

  "Downtime Analysis & OEE Monitoring": {
    cards: [
      {
        title: "Root Cause Identification",
        text: "Break down downtime into machine, operator, or material delays.",
      },
      {
        title: "OEE Visualization",
        text: "Track availability, performance, and quality KPIs.",
      },
      {
        title: "Shift-Wise Reports",
        text: "View production data by shift, day, or batch.",
      },
    ],
    detail: `
Overall Equipment Effectiveness (OEE) is the gold standard metric for measuring productivity. It combines availability, performance, and quality to offer a clear picture of how efficiently your equipment is running.

Downtime analysis is essential to pinpoint inefficiencies. With tools that log and categorize stoppages, manufacturers can identify bottlenecks and implement corrective actions. Companies using OEE dashboards report up to 40% faster root cause analysis and improved line balancing decisions.
    `,
  },

  "Energy Efficiency & Sustainability Dashboards": {
    cards: [
      {
        title: "Carbon Footprint Insights",
        text: "Track emissions and energy use across all departments.",
      },
      {
        title: "Cost Reduction",
        text: "Reduce peak energy usage and identify inefficiencies.",
      },
      {
        title: "Compliance Reporting",
        text: "Ensure ISO, GHG, and local sustainability mandates are met.",
      },
    ],
    detail: `
With rising energy costs and ESG mandates, energy efficiency has become a strategic priority. Dashboards offer real-time tracking of energy consumption, emission levels, and savings opportunities.

Advanced platforms help visualize energy trends, benchmark performance, and suggest actions to reduce waste. For example, an automotive plant reduced energy spend by 14% after deploying automated sustainability dashboards linked with HVAC and lighting systems.
    `,
  },

  "Supply Chain & Logistics Optimization": {
    cards: [
      {
        title: "Fleet Health Monitoring",
        text: "Keep vehicles road-ready with proactive diagnostics.",
      },
      {
        title: "Route Optimization",
        text: "Use AI to plan fast, fuel-efficient routes.",
      },
      {
        title: "Inventory Forecasting",
        text: "Avoid over/under stocking with demand projections.",
      },
    ],
    detail: `
An optimized supply chain can drive customer satisfaction, reduce costs, and streamline operations. Real-time logistics solutions provide insights into fleet performance, delivery timelines, and route planning.

Predictive analytics in warehousing helps forecast demand, minimizing holding costs while ensuring product availability. Companies like Amazon have leveraged ML-driven demand sensing to reduce delivery times and improve supply chain resilience.
    `,
  },

  "Smart Quality Control with AI Vision": {
    cards: [
      {
        title: "Defect Detection",
        text: "AI scans for micro-level anomalies in real time.",
      },
      {
        title: "Standardization Assurance",
        text: "Ensure compliance with product design tolerances.",
      },
      {
        title: "Image-Based Decisioning",
        text: "Use ML models on edge devices to classify defects instantly.",
      },
    ],
    detail: `
AI vision systems are revolutionizing quality assurance. Unlike manual inspections that are slow and error-prone, AI cameras can detect surface defects, dimensional inaccuracies, and packaging issues instantly.

Industries like pharmaceuticals and electronics rely on this for 100% inspection coverage. One global FMCG company replaced manual inspection with AI vision and reduced rework rates by 30% within the first quarter.
    `,
  },

  "Digital Twin & Asset Performance Management": {
    cards: [
      {
        title: "Virtual Equipment Modeling",
        text: "Create simulations of equipment in digital environments.",
      },
      {
        title: "Lifecycle Forecasting",
        text: "Predict wear and tear to schedule repairs or replacements.",
      },
      {
        title: "Integrated Monitoring",
        text: "Connect SCADA, IoT, and ERP systems into one view.",
      },
    ],
    detail: `
A digital twin is a virtual representation of a physical asset. It allows real-time monitoring and simulation of machine behavior, offering valuable insights into performance, reliability, and future failure risks.

Through lifecycle analytics, teams can forecast service intervals, identify underperforming assets, and plan upgrades. This not only reduces downtime but also supports CAPEX decisions with real-time ROI visibility.
    `,
  },

  "Centralized Maintenance & Work Order Automation": {
    cards: [
      {
        title: "Automated Scheduling",
        text: "Generate PM schedules and notify technicians automatically.",
      },
      {
        title: "Inventory Alerts",
        text: "Know when stock is low and reorder in time.",
      },
      {
        title: "Mobile Access",
        text: "Let staff log jobs, upload images, and close tickets on the go.",
      },
    ],
    detail: `
Centralizing your maintenance management eliminates siloed processes. A CMMS (Computerized Maintenance Management System) ensures that preventive and corrective tasks are tracked, technicians are alerted, and spares are available at the right time.

With mobile-first work order tools, field teams stay connected, report updates in real-time, and reduce paperwork. Many firms report up to 30% improvement in SLA adherence using automated CMMS platforms.
    `,
  },
};

const Services = () => {
  const [active, setActive] = useState(services[0]);

  return (
    <div className="issue-container">
      <aside className="issue-sidebar">
        {services.map((item) => (
          <button
            key={item}
            onClick={() => setActive(item)}
            className={active === item ? "active" : ""}
          >
            {item}
          </button>
        ))}
      </aside>

      <main className="issue-content">
        <div className="issue-hero">
          <h1>{active}</h1>
          <p>
            Explore how <strong>{active}</strong> enhances reliability,
            performance, and transformation across industries.
          </p>
        </div>

        <div className="issue-card-grid">
          {content[active].cards.map((item, i) => (
            <div className="issue-card" key={i}>
              <h5 className="issue-card-title">{item.title}</h5>
              <p className="issue-card-text">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="issue-detail-section">
          <h2>Detailed Overview</h2>
          <p style={{ whiteSpace: "pre-line" }}>{content[active].detail}</p>

          {/* <section className="issue-dashboard">
            <h2>Visual Insight</h2>
            <img src={image} alt={`${active} Visual`} />
          </section> */}
        </div>
      </main>
    </div>
  );
};

export default Services;
