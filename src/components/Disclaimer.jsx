import React, { useState } from "react";
import "./Disclaimer.css";

const sections = [
  "Accuracy of Information",
  "No Professional Advice",
  "External Links",
  "Limitation of Liability",
  "Changes to the Disclaimer",
  "Governing Law",
  "Consent",
  "Contact Us"
];

const content = {
  "Accuracy of Information": `While we strive to provide accurate and up-to-date information, the content on this website may contain errors, inaccuracies, or omissions, including but not limited to product descriptions, pricing, availability, and technical specifications. We do not guarantee the accuracy, completeness, or timeliness of the content, and we reserve the right to correct any errors or omissions at any time without notice.`,
  
  "No Professional Advice": `The content on this website is intended for general guidance only. It is not a substitute for professional advice. You should consult with qualified professionals, including but not limited to IT specialists, developers, business consultants, or legal advisors, before making any business or technical decisions based on the content on this website.`,

  "External Links": `Our website may contain links to external websites that are not operated by us. We are not responsible for the content, privacy practices, or the security of any third-party sites linked from our website. These links are provided for convenience only, and the inclusion of any link does not imply our endorsement or approval of the linked site.`,

  "Limitation of Liability": `In no event shall Techicom or its affiliates be liable for any damages, including but not limited to direct, indirect, incidental, special, consequential, or punitive damages, arising from or in connection with the use or inability to use the website, or the content, products, or services provided on the website. This includes damages caused by viruses, bugs, or other malicious software that may infect your computer or system as a result of accessing or using our website.`,

  "Changes to the Disclaimer": `We reserve the right to update or modify this disclaimer at any time without prior notice. Any changes will be reflected on this page, and the revised disclaimer will be effective immediately upon posting. Please check this page regularly to stay informed of any updates.`,

  "Governing Law": `This disclaimer shall be governed by and construed in accordance with the laws of the jurisdiction in which Techicom operates, without regard to its conflict of law principles. Any disputes arising from the use of this website shall be subject to the exclusive jurisdiction of the courts in that jurisdiction.`,

  "Consent": `By using this website, you consent to the terms of this disclaimer. If you do not agree with any part of this disclaimer, please refrain from using our website.`,

  "Contact Us": `If you have any questions about this disclaimer or any other aspects of our website, please contact us at: ea@techicom.com`
};

const Disclaimer = () => {
  const [activeTab, setActiveTab] = useState("Accuracy of Information");

  return (
    <div className="disclaimer-container">
      <aside className="disclaimer-sidebar">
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

      <main className="disclaimer-content">
        <section className="disclaimer-hero">
          <h1>Website Disclaimer</h1>
          <p>
            The information provided on www.techicom.com is for general
            informational purposes only. All content is accurate to the best of
            our knowledge at the time of publication.
          </p>
        </section>

        <section className="disclaimer-section">
          <h2>{activeTab}</h2>
          <p>{content[activeTab]}</p>
        </section>
      </main>
    </div>
  );
};

export default Disclaimer;
