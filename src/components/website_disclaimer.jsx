import React from 'react';
import './website_disclaimer.css'
import PageHeader from './PageHeader';

const Website_disclaimer = () => {
    return (
        <main className="fix">
            {/* <!-- breadcrumb-area --> */}
            <PageHeader Title="Website Disclaimer"/>
            {/* <!-- breadcrumb-area-end --> */}
            {/* <!-- team-area --> */}
            <section className="team__area-four">
                <div className="container">
                    <p>The information provided on <strong>www.techicom.com</strong> ("we", "us", or "our") is for general informational purposes only. All content on this website is accurate to the best of our knowledge at the time of publication. However, we make no representations or warranties, expressed or implied, regarding the completeness, accuracy, reliability, or availability of the information, products, services, or related graphics on the website.</p>

                    <p><strong>1. Accuracy of Information</strong></p>

                    <p>While we strive to provide accurate and up-to-date information, the content on this website may contain errors, inaccuracies, or omissions, including but not limited to product descriptions, pricing, availability, and technical specifications. We do not guarantee the accuracy, completeness, or timeliness of the content, and we reserve the right to correct any errors or omissions at any time without notice.</p>

                    <p><strong>2. No Professional Advice</strong></p>

                    <p>The content on this website is intended for general guidance only. It is not a substitute for professional advice. You should consult with qualified professionals, including but not limited to IT specialists, developers, business consultants, or legal advisors, before making any business or technical decisions based on the content on this website.</p>

                    <p><strong>3. External Links</strong></p>

                    <p>Our website may contain links to external websites that are not operated by us. We are not responsible for the content, privacy practices, or the security of any third-party sites linked from our website. These links are provided for convenience only, and the inclusion of any link does not imply our endorsement or approval of the linked site.</p>

                    <p><strong>4. Limitation of Liability</strong></p>

                    <p>In no event shall <strong>Techicom</strong> or its affiliates be liable for any damages, including but not limited to direct, indirect, incidental, special, consequential, or punitive damages, arising from or in connection with the use or inability to use the website, or the content, products, or services provided on the website. This includes damages caused by viruses, bugs, or other malicious software that may infect your computer or system as a result of accessing or using our website.</p>

                    <p><strong>5. Changes to the Disclaimer</strong></p>

                    <p>We reserve the right to update or modify this disclaimer at any time without prior notice. Any changes will be reflected on this page, and the revised disclaimer will be effective immediately upon posting. Please check this page regularly to stay informed of any updates.</p>

                    <p><strong>6. Governing Law</strong></p>

                    <p>This disclaimer shall be governed by and construed in accordance with the laws of the jurisdiction in which <strong>Techicom</strong> operates, without regard to its conflict of law principles. Any disputes arising from the use of this website shall be subject to the exclusive jurisdiction of the courts in that jurisdiction.</p>

                    <p><strong>7. Consent</strong></p>

                    <p>By using this website, you consent to the terms of this disclaimer. If you do not agree with any part of this disclaimer, please refrain from using our website.</p>

                    <p><strong>Contact Us</strong></p>

                    <p>If you have any questions about this disclaimer or any other aspects of our website, please contact us at:
                        <a href="mailto:ea@techicom.com">ea@techicom.com</a></p>


                </div>
            </section>
            {/* <!-- team-area-end --> */}
        </main>
    );
};

export default Website_disclaimer;