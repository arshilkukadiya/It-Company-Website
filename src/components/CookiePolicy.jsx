import React, { useState } from "react";
import "./CookiePolicy.css";

const sections = [
  "Introduction",
  "What Are Cookies?",
  "Types of Cookies We Use",
  "How We Use Cookies",
  "Managing Cookies",
  "Third-Party Cookies",
  "Updates to This Policy",
  "Contact Us",
];

const content = {
  "Introduction": `
This Cookie Policy explains how Techicom ("we", "our", or "us") uses cookies and similar tracking technologies when you visit our website www.techicom.com. By continuing to browse or use our services, you agree to the use of cookies as described in this policy.
  `,
  "What Are Cookies?": `
Cookies are small text files stored on your device (computer, tablet, smartphone) when you visit a website. They help improve your experience by remembering preferences, enabling certain functionality, and providing insights into site usage.
  `,
  "Types of Cookies We Use": `
We use the following types of cookies:

- Essential Cookies: Necessary for basic website functionality such as navigation and secure login.
- Performance Cookies: Help us understand how users interact with the site using analytics tools.
- Functional Cookies: Remember user preferences and choices to enhance experience.
- Marketing Cookies: Track user activity across websites to display relevant advertisements.
  `,
  "How We Use Cookies": `
Techicom uses cookies to:

- Improve website functionality and security.
- Analyze traffic and user behavior via tools like Google Analytics.
- Enable user preference retention, such as language or region settings.
- Support features like video playback or chat integrations.
  `,
  "Managing Cookies": `
You can manage or delete cookies at any time through your browser settings. Most browsers allow you to:

- View existing cookies.
- Block or allow all cookies.
- Set preferences for specific websites.
- Clear all cookies when closing the browser.

Note: Disabling cookies may limit some features or cause parts of the site to not function properly.
  `,
  "Third-Party Cookies": `
Some pages may use content or functionality provided by third-party providers (e.g., YouTube, LinkedIn). These third parties may place cookies on your device when you interact with their services embedded in our website.

We recommend reviewing the cookie policies of these third parties for full transparency.
  `,
  "Updates to This Policy": `
We may update this Cookie Policy periodically to reflect changes in technology, legislation, or our practices. Updates will be posted on this page with a revised "Effective Date" at the top. We encourage you to revisit this page regularly.
  `,
  "Contact Us": `
If you have any questions about our use of cookies or this Cookie Policy, please contact:

📧 Email: ea@techicom.com  
🌐 Website: www.techicom.com
  `,
};

const CookiePolicy = () => {
  const [activeTab, setActiveTab] = useState("Introduction");

  return (
    <div className="cookie-container">
      <aside className="cookie-sidebar">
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

      <main className="cookie-content">
        <div className="cookie-hero">
          <h1>Cookie Policy</h1>
          <p>Effective Date: January 1, 2025</p>
        </div>

        <section className="cookie-section">
          <h2>{activeTab}</h2>
          <pre>{content[activeTab]}</pre>
        </section>
      </main>
    </div>
  );
};

export default CookiePolicy;
