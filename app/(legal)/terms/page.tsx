"use client";

import React from "react";
import { motion } from "framer-motion";
import { DocumentTextIcon, ScaleIcon, GlobeAltIcon } from "@heroicons/react/24/outline";

const SectionNumber: React.FC<{ n: number }> = ({ n }) => (
  <span
    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-pink-primary/25 bg-pink-primary/10 font-mono text-sm text-pink-light"
    aria-hidden="true"
  >
    {n}
  </span>
);

const TermsAndConditions: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <main className="min-h-screen bg-aurora px-4 sm:px-6 lg:px-8 pt-36 pb-20">
      <div className="mx-auto max-w-3xl">
        {/* Hero Section */}
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-pink-primary/25 bg-pink-primary/10">
            <ScaleIcon className="h-7 w-7 text-pink-light" />
          </div>

          <h1 className="section-title">Terms and Conditions</h1>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 text-zinc-500 sm:flex-row sm:gap-6">
            <div className="flex items-center gap-2">
              <DocumentTextIcon className="h-4 w-4" />
              <span className="font-mono text-xs">Effective: January 1, {currentYear}</span>
            </div>
            <div className="flex items-center gap-2">
              <GlobeAltIcon className="h-4 w-4" />
              <span className="font-mono text-xs">Updated: January 1, {currentYear}</span>
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          className="prose-dark space-y-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <p className="text-zinc-400 leading-relaxed">
            Welcome to the personal portfolio website of Elio Gerges (&quot;the Website&quot;). By accessing or using this Website, you agree to be bound by these Terms and Conditions. If you do not agree, please refrain from using the Website.
          </p>

          {/* Section 1 */}
          <section className="surface-card p-6 sm:p-8" aria-labelledby="section-1-title">
            <h2 id="section-1-title" className="mb-5 flex items-center gap-3 font-display text-xl font-semibold text-white">
              <SectionNumber n={1} />
              Website Use
            </h2>
            <h3 className="mb-2 text-base font-semibold text-zinc-200">1.1 Purpose</h3>
            <p className="text-zinc-400">This Website is intended to showcase the professional portfolio of Elio Gerges, including information about his projects, skills, and contact details.</p>

            <h3 className="mb-2 mt-6 text-base font-semibold text-zinc-200">1.2 Restrictions</h3>
            <p className="mb-3 text-zinc-400">By using the Website, you agree not to:</p>
            <ul className="mb-4 ml-6 list-disc space-y-1 text-zinc-400 marker:text-pink-primary" role="list">
              <li>Use the Website for any unlawful purpose.</li>
              <li>Attempt to disrupt the functionality of the Website through hacking, phishing, or malware.</li>
              <li>Copy, distribute, or reproduce any content without prior permission.</li>
            </ul>

            <h3 className="mb-2 mt-6 text-base font-semibold text-zinc-200">1.3 Eligibility</h3>
            <p className="text-zinc-400">You must be at least 13 years old to access or use this Website.</p>
          </section>

          {/* Section 2 */}
          <section className="surface-card p-6 sm:p-8" aria-labelledby="section-2-title">
            <h2 id="section-2-title" className="mb-5 flex items-center gap-3 font-display text-xl font-semibold text-white">
              <SectionNumber n={2} />
              Intellectual Property
            </h2>
            <h3 className="mb-2 text-base font-semibold text-zinc-200">2.1 Ownership</h3>
            <p className="text-zinc-400">All content on this Website, including but not limited to text, images, graphics, and code, is the intellectual property of Elio Gerges unless otherwise stated.</p>

            <h3 className="mb-2 mt-6 text-base font-semibold text-zinc-200">2.2 Limited License</h3>
            <p className="text-zinc-400">You are granted a limited, non-exclusive, non-transferable license to access and view the Website for personal, non-commercial purposes.</p>

            <h3 className="mb-2 mt-6 text-base font-semibold text-zinc-200">2.3 Prohibited Actions</h3>
            <ul className="ml-6 list-disc space-y-1 text-zinc-400 marker:text-pink-primary" role="list">
              <li>Use content for commercial purposes without explicit permission.</li>
              <li>Modify, distribute, or republish any materials without prior consent.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="surface-card p-6 sm:p-8" aria-labelledby="section-3-title">
            <h2 id="section-3-title" className="mb-5 flex items-center gap-3 font-display text-xl font-semibold text-white">
              <SectionNumber n={3} />
              Privacy
            </h2>
            <p className="text-zinc-400">Your privacy is important to us. Please review our <a href="/privacy" className="text-blue-primary underline underline-offset-4 transition-colors hover:text-blue-light" aria-label="Read our Privacy Policy">Privacy Policy</a> to understand how your information is collected, used, and protected while using this Website.</p>
          </section>

          {/* Remaining sections */}
          <section className="surface-card space-y-5 p-6 sm:p-8" aria-labelledby="section-4-title">
            <h2 id="section-4-title" className="flex items-center gap-3 font-display text-xl font-semibold text-white">
              <SectionNumber n={4} />
              Disclaimer of Warranties
            </h2>
            <h3 className="mt-4 text-base font-semibold text-zinc-200">4.1 &quot;As-Is&quot; Basis</h3>
            <p className="text-zinc-400">This Website is provided on an &quot;as-is&quot; and &quot;as-available&quot; basis. Elio Gerges makes no representations or warranties of any kind regarding the Website or its content.</p>

            <h3 className="mt-4 text-base font-semibold text-zinc-200">4.2 No Guarantee</h3>
            <p className="text-zinc-400">While efforts are made to ensure the accuracy and reliability of the content, no guarantees are provided regarding the completeness, accuracy, or suitability of the information.</p>

            <h2 className="mt-8 font-display text-lg font-semibold text-white">5. Limitation of Liability</h2>
            <p className="text-zinc-400">To the fullest extent permitted by law, Elio Gerges shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising out of your use of or inability to use the Website.</p>

            <h2 className="mt-8 font-display text-lg font-semibold text-white">6. Third-Party Links</h2>
            <p className="text-zinc-400">The Website may include links to external websites for informational purposes. These links are provided as a convenience, and Elio Gerges is not responsible for the content or policies of third-party websites. Use these links at your own discretion.</p>

            <h2 className="mt-8 font-display text-lg font-semibold text-white">7. User Contributions</h2>
            <h3 className="mt-4 text-base font-semibold text-zinc-200">7.1 Submissions</h3>
            <p className="text-zinc-400">If you submit any content (e.g., contact form inquiries), you grant Elio Gerges a non-exclusive, royalty-free, worldwide license to use, reproduce, and display the content for the intended purpose.</p>

            <h3 className="mt-4 text-base font-semibold text-zinc-200">7.2 Prohibited Content</h3>
            <p className="mb-2 text-zinc-400">You may not submit content that is:</p>
            <ul className="ml-6 list-disc space-y-1 text-zinc-400 marker:text-pink-primary" role="list">
              <li>Unlawful, abusive, defamatory, or obscene.</li>
              <li>Violates intellectual property rights.</li>
            </ul>

            <h2 className="mt-8 font-display text-lg font-semibold text-white">8. Modifications to the Website</h2>
            <p className="text-zinc-400">Elio Gerges reserves the right to modify, suspend, or discontinue any part of the Website at any time without notice.</p>

            <h2 className="mt-8 font-display text-lg font-semibold text-white">9. Termination</h2>
            <p className="text-zinc-400">Elio Gerges reserves the right to terminate or suspend access to the Website for users who violate these Terms and Conditions or engage in prohibited conduct.</p>

            <h2 className="mt-8 font-display text-lg font-semibold text-white">10. Governing Law</h2>
            <h3 className="mt-4 text-base font-semibold text-zinc-200">10.1 Jurisdiction</h3>
            <p className="text-zinc-400">These Terms and Conditions are governed by the laws of California, US. Any disputes shall be resolved in the courts of California.</p>

            <h3 className="mt-4 text-base font-semibold text-zinc-200">10.2 International Use</h3>
            <p className="text-zinc-400">If you are accessing the Website from outside the US, you are responsible for compliance with local laws.</p>

            <h2 className="mt-8 font-display text-lg font-semibold text-white">11. Indemnification</h2>
            <p className="text-zinc-400">You agree to indemnify and hold harmless Elio Gerges from any claims, damages, or expenses (including legal fees) arising out of your use of the Website or violation of these Terms and Conditions.</p>

            <h2 className="mt-8 font-display text-lg font-semibold text-white">12. Changes to Terms and Conditions</h2>
            <p className="text-zinc-400">Elio Gerges may update these Terms and Conditions periodically. Changes will be posted with a new &quot;Effective Date,&quot; and continued use of the Website constitutes acceptance of the updated Terms.</p>

            <h2 className="mt-8 font-display text-lg font-semibold text-white">13. Contact Information</h2>
            <p className="text-zinc-400">
              For questions or concerns about these Terms and Conditions, please contact:
              <br />
              <strong className="text-zinc-200">Email:</strong> <a href="mailto:legal@eliogerges.com" className="text-blue-primary underline underline-offset-4 transition-colors hover:text-blue-light" aria-label="Email legal team">legal@eliogerges.com</a>
              <br />
              <strong className="text-zinc-200">Address:</strong> California, US
            </p>
          </section>
        </motion.div>

        <motion.p
          className="mt-12 text-center font-mono text-xs text-zinc-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          © {currentYear} Elio Gerges. All Rights Reserved.
        </motion.p>
      </div>
    </main>
  );
};

export default TermsAndConditions;
