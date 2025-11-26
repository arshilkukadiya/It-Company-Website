import React, { useState } from "react";
import "./Accessibility.css";

const sections = [
  "Our Commitment",
  "Digital Accessibility Standards",
  "Assistive Technologies",
  "Feedback & Support",
  "Ongoing Improvements",
  "Third-Party Content",
  "Contact Us"
];

const content = {
  "Our Commitment": `
Techicom is dedicated to making our digital platforms accessible to everyone, including people with disabilities. We believe in equal access to information, products, and services, and we continually strive to improve usability for all users regardless of ability or technology.
  `,
  "Digital Accessibility Standards": `
We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA wherever possible. Our website design practices consider color contrast, keyboard navigation, screen reader compatibility, and flexible layouts that work across devices and assistive tools.
  `,
  "Assistive Technologies": `
We ensure compatibility with screen readers, voice input software, screen magnifiers, and alternative navigation devices. Our site is tested on commonly used tools such as NVDA, JAWS, and VoiceOver.
  `,
  "Feedback & Support": `
We welcome feedback on the accessibility of our website. If you encounter any barriers while using www.techicom.com, please let us know. Your input is invaluable and will help us improve user experience for everyone.
  `,
  "Ongoing Improvements": `
Accessibility is not a one-time effort. Our development and design teams regularly review the website to identify and address any new challenges. As we expand our digital services, accessibility remains a core focus in our product development lifecycle.
  `,
  "Third-Party Content": `
Some pages on our site may include content provided by third-party services (like embedded videos, maps, or widgets). While we do not control these services directly, we work with providers to encourage accessibility wherever feasible.
  `,
  "Contact Us": `
If you experience any difficulty accessing content or services on our site, please reach out to us:

📧 Email: ea@techicom.com  
📍 Address: Techicom HQ, India

We aim to respond to all accessibility-related inquiries within 48 hours.
  `
};

const Accessibility = () => {
  const [activeTab, setActiveTab] = useState("Our Commitment");

  return (
    <div className="accessibility-container">
      <aside className="accessibility-sidebar">
        {sections.map((section) => (
          <button
            key={section}
            onClick={() => setActiveTab(section)}
            className={activeTab === section ? "active" : ""}
          >
            {section}
          </button>
        ))}
      </aside>

      <main className="accessibility-content">
        <section className="accessibility-hero">
          <h1>Accessibility Statement</h1>
          <p>Last Updated: January 1, 2025</p>
        </section>

        <section className="accessibility-section">
          <h2>{activeTab}</h2>
          <pre>{content[activeTab]}</pre>
        </section>
      </main>
    </div>
  );
};

export default Accessibility;
