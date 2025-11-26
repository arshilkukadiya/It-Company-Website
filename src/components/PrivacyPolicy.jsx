import React, { useState } from "react";
import "./PrivacyPolicy.css";

const sections = [
  "Introduction",
  "Information We Collect",
  "How We Use Your Information",
  "Cookies and Tracking Technologies",
  "Sharing Your Information",
  "Data Security",
  "Your Rights",
  "Third-Party Links",
  "Changes to This Privacy Policy",
  "Contact Us",
];

const content = {
  "Introduction": `
Welcome to www.techicom.com ("we", "our", "us"). We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, and disclose your information when you visit our website or use our services.
  `,
  "Information We Collect": `
We may collect the following types of information from you:

- Personal Information: Includes your name, email address, phone number, and any other details you provide through forms on our website.
- Non-Personal Information: Includes data such as your IP address, browser type, and pages visited, collected automatically for analytics purposes.
  `,
  "How We Use Your Information": `
We use the information we collect for the following purposes:

- To provide and improve our services.
- To communicate with you about inquiries, updates, and promotional offers.
- To analyze website performance and user behavior.
- To ensure compliance with legal obligations and secure our website.
  `,
  "Cookies and Tracking Technologies": `
We use cookies and similar technologies to enhance your experience on our website. Cookies help us analyze user behavior and improve website functionality. You can choose to disable cookies through your browser settings, but some features of the site may not function properly without them.
  `,
  "Sharing Your Information": `
We do not sell, rent, or trade your personal information to third parties. However, we may share your data with:

- Trusted service providers who assist us in operating our website or providing services.
- Legal authorities if required by law to comply with legal obligations or protect our rights.
  `,
  "Data Security": `
We implement industry-standard security measures to protect your personal information from unauthorized access, use, or disclosure. Despite our efforts, no method of data transmission over the internet is completely secure, and we cannot guarantee absolute security.
  `,
  "Your Rights": `
You have the right to:

- Access the personal information we hold about you.
- Request corrections to inaccurate or incomplete data.
- Withdraw your consent to the use of your information, where applicable.
- Request deletion of your personal information, subject to legal requirements.
  `,
  "Third-Party Links": `
Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these websites. We encourage you to review their privacy policies before providing any personal information.
  `,
  "Changes to This Privacy Policy": `
We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. Any updates will be posted on this page with the updated effective date.
  `,
  "Contact Us": `
If you have any questions about this Privacy Policy or how we handle your personal information, please contact us at: ea@techicom.com
  `,
};

const PrivacyPolicy = () => {
  const [activeTab, setActiveTab] = useState("Introduction");

  return (
    <div className="privacy-container">
      <aside className="privacy-sidebar">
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

      <main className="privacy-content">
        <section className="privacy-hero">
          <h1>Privacy Policy</h1>
          <p>Effective Date: January 1, 2025</p>
        </section>

        <section className="privacy-section">
          <h2>{activeTab}</h2>
          <pre>{content[activeTab]}</pre>
        </section>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
