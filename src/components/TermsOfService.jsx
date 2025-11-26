import React, { useState } from "react";
import "./TermsOfService.css";

const termsSections = [
  "Introduction",
  "Use of the Website",
  "Intellectual Property",
  "User Accounts",
  "Services and Content",
  "Limitation of Liability",
  "Third-Party Links",
  "Termination",
  "Indemnification",
  "Changes to the Terms",
  "Governing Law",
  "Contact Us",
];

const termsContent = {
  "Introduction": `
Welcome to www.techicom.com ("we", "our", "us"). By accessing or using our website, you agree to comply with and be bound by these Terms of Service ("Terms"). Please read these Terms carefully before using our services. If you do not agree with any part of these Terms, please refrain from using our website.
  `,
  "Use of the Website": `
You agree to use our website only for lawful purposes and in accordance with these Terms. You may not use the website:

- In any way that violates applicable local, national, or international laws or regulations.
- To engage in any fraudulent, harmful, or unlawful activity.
- To transmit or upload any harmful material, including viruses, malware, or any other code designed to disrupt the functionality of the website or services.
  `,
  "Intellectual Property": `
All content on this website, including text, images, logos, graphics, and software, is the property of Techicom or its licensors and is protected by copyright, trademark, and other intellectual property laws. You may not copy, reproduce, distribute, or modify any content from this website without our prior written consent.
  `,
  "User Accounts": `
If you create an account on our website, you are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.
  `,
  "Services and Content": `
We reserve the right to modify, suspend, or discontinue any part of our services or content at any time without prior notice. We are not liable for any unavailability of the website or services at any time.
  `,
  "Limitation of Liability": `
To the fullest extent permitted by law, we shall not be liable for any direct, indirect, incidental, special, or consequential damages arising out of or in connection with your use of the website, services, or content. This includes, but is not limited to, loss of data, business interruption, or any other damages caused by your reliance on our website or services.
  `,
  "Third-Party Links": `
Our website may contain links to third-party websites that are not owned or controlled by us. We are not responsible for the content, policies, or practices of these websites. You access these links at your own risk and should review the terms and policies of these third-party websites.
  `,
  "Termination": `
We reserve the right to terminate or suspend your access to the website at our sole discretion, without prior notice, if you violate these Terms or engage in any unlawful or harmful activity.
  `,
  "Indemnification": `
You agree to indemnify and hold harmless Techicom, its affiliates, employees, and agents from any claims, liabilities, damages, losses, or expenses (including legal fees) arising from your use of the website, violation of these Terms, or infringement of any third-party rights.
  `,
  "Changes to the Terms": `
We may update these Terms from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. Any updates will be posted on this page with the updated effective date. Your continued use of the website constitutes acceptance of the revised Terms.
  `,
  "Governing Law": `
These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Techicom operates. Any disputes arising out of or relating to these Terms shall be resolved in the courts of that jurisdiction.
  `,
  "Contact Us": `
If you have any questions about these Terms or require further information, please contact us at:

ea@techicom.com
  `,
};

const TermsOfService = () => {
  const [activeTab, setActiveTab] = useState("Introduction");

  return (
    <div className="terms-container">
      <aside className="terms-sidebar">
        {termsSections.map((section) => (
          <button
            key={section}
            onClick={() => setActiveTab(section)}
            className={activeTab === section ? "active" : ""}
          >
            {section}
          </button>
        ))}
      </aside>

      <main className="terms-content">
        <section className="terms-hero">
          <h1>Terms of Service</h1>
          <p>Effective Date: January 1, 2025</p>
        </section>

        <section className="terms-section">
          <h2>{activeTab}</h2>
          <pre>{termsContent[activeTab]}</pre>
        </section>
      </main>
    </div>
  );
};

export default TermsOfService;
