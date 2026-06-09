"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheckIcon, EyeIcon, LockClosedIcon } from "@heroicons/react/24/outline";

const SectionNumber: React.FC<{ n: number }> = ({ n }) => (
  <span
    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-primary/25 bg-blue-primary/10 font-mono text-sm text-blue-primary"
    aria-hidden="true"
  >
    {n}
  </span>
);

const PrivacyPolicy: React.FC = () => {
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
          <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-primary/25 bg-blue-primary/10">
            <ShieldCheckIcon className="h-7 w-7 text-blue-primary" />
          </div>

          <h1 className="section-title">Privacy Policy</h1>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 text-zinc-500 sm:flex-row sm:gap-6">
            <div className="flex items-center gap-2">
              <EyeIcon className="h-4 w-4" />
              <span className="font-mono text-xs">Effective: January 1, {currentYear}</span>
            </div>
            <div className="flex items-center gap-2">
              <LockClosedIcon className="h-4 w-4" />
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
            Your privacy is important. This Privacy Policy explains how we collect, use, and protect your personal information when you visit the portfolio website of Elio Gerges (&quot;the Website&quot;). By using the Website, you agree to the terms of this Privacy Policy.
          </p>

          {/* Section 1 */}
          <section className="surface-card p-6 sm:p-8">
            <h2 className="mb-5 flex items-center gap-3 font-display text-xl font-semibold text-white">
              <SectionNumber n={1} />
              Information We Collect
            </h2>
            <p className="mb-4 text-zinc-400">
              <strong className="text-zinc-200">1.1 Personal Information:</strong> We may collect personal information that you voluntarily provide through the Website, including:
            </p>
            <ul className="mb-4 ml-6 list-disc space-y-1 text-zinc-400 marker:text-blue-primary">
              <li>Name</li>
              <li>Email address</li>
              <li>Messages submitted via the contact form</li>
            </ul>

            <p className="mb-4 text-zinc-400">
              <strong className="text-zinc-200">1.2 Non-Personal Information:</strong> We may collect non-personal information automatically, such as:
            </p>
            <ul className="mb-4 ml-6 list-disc space-y-1 text-zinc-400 marker:text-blue-primary">
              <li>IP address</li>
              <li>Browser type and version</li>
              <li>Device type and operating system</li>
              <li>Pages viewed, visit duration, and click behavior</li>
            </ul>

            <p className="text-zinc-400">
              <strong className="text-zinc-200">1.3 Cookies and Similar Technologies:</strong> The Website uses cookies to enhance functionality and user experience.
            </p>
          </section>

          {/* Section 2 */}
          <section className="surface-card p-6 sm:p-8">
            <h2 className="mb-5 flex items-center gap-3 font-display text-xl font-semibold text-white">
              <SectionNumber n={2} />
              How We Use Your Information
            </h2>
            <p className="mb-4 text-zinc-400">Your information is used for:</p>
            <ul className="mb-4 ml-6 list-disc space-y-1 text-zinc-400 marker:text-blue-primary">
              <li>Responding to inquiries submitted through the contact form</li>
              <li>Analyzing Website performance to improve functionality</li>
              <li>Enhancing user experience with personalization</li>
            </ul>
            <p className="text-zinc-400">We do not sell or rent your personal data to third parties.</p>
          </section>

          {/* Section 3 */}
          <section className="surface-card p-6 sm:p-8">
            <h2 className="mb-5 flex items-center gap-3 font-display text-xl font-semibold text-white">
              <SectionNumber n={3} />
              Legal Basis for Processing Personal Data (GDPR Compliance)
            </h2>
            <p className="mb-4 text-zinc-400">Under GDPR, we process your data on the following legal bases:</p>
            <ul className="ml-6 list-disc space-y-1 text-zinc-400 marker:text-blue-primary">
              <li><strong className="text-zinc-200">Consent:</strong> Explicit consent for data collection (e.g., submitting a contact form).</li>
              <li><strong className="text-zinc-200">Legitimate Interest:</strong> To improve website performance and understand user behavior.</li>
              <li><strong className="text-zinc-200">Legal Obligations:</strong> To comply with applicable laws and regulations.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="surface-card p-6 sm:p-8">
            <h2 className="mb-5 flex items-center gap-3 font-display text-xl font-semibold text-white">
              <SectionNumber n={4} />
              How We Share Your Information
            </h2>
            <p className="mb-4 text-zinc-400">We only share your information in limited circumstances:</p>
            <ul className="ml-6 list-disc space-y-1 text-zinc-400 marker:text-blue-primary">
              <li><strong className="text-zinc-200">Service Providers:</strong> Trusted third-party services for hosting, analytics, or email delivery.</li>
              <li><strong className="text-zinc-200">Legal Compliance:</strong> When required by law or regulatory authorities.</li>
              <li><strong className="text-zinc-200">Business Transfers:</strong> In case of a website transfer or sale.</li>
            </ul>
          </section>

          {/* Section 5+ */}
          <section className="surface-card space-y-5 p-6 sm:p-8">
            <h2 className="flex items-center gap-3 font-display text-xl font-semibold text-white">
              <SectionNumber n={5} />
              Your Privacy Rights
            </h2>
            <h3 className="mt-4 text-base font-semibold text-zinc-200">5.1 GDPR Rights (EU Visitors)</h3>
            <p className="text-zinc-400">
              EU residents have the right to access, correct, delete, restrict processing, and more. Contact us at <a href="mailto:legal@eliogerges.com" className="text-blue-primary underline underline-offset-4 transition-colors hover:text-blue-light">legal@eliogerges.com</a> to exercise these rights.
            </p>

            <h3 className="mt-4 text-base font-semibold text-zinc-200">5.2 CCPA Rights (California Residents)</h3>
            <p className="text-zinc-400">
              California residents have the right to know, delete, and opt-out of data collection. Submit requests at <a href="mailto:legal@eliogerges.com" className="text-blue-primary underline underline-offset-4 transition-colors hover:text-blue-light">legal@eliogerges.com</a>.
            </p>

            <h3 className="mt-4 text-base font-semibold text-zinc-200">5.3 Dubai and Lebanon</h3>
            <p className="text-zinc-400">
              Visitors may request access, correction, or deletion of personal information by contacting <a href="mailto:legal@eliogerges.com" className="text-blue-primary underline underline-offset-4 transition-colors hover:text-blue-light">legal@eliogerges.com</a>.
            </p>

            <h2 className="mt-8 font-display text-lg font-semibold text-white">6. Cookies and Tracking Technologies</h2>
            <p className="text-zinc-400">We use cookies to improve your experience. Manage cookies through your browser settings.</p>

            <h2 className="mt-8 font-display text-lg font-semibold text-white">7. Data Retention</h2>
            <p className="text-zinc-400">Personal data is retained as long as necessary for outlined purposes or required by law.</p>

            <h2 className="mt-8 font-display text-lg font-semibold text-white">8. Data Security</h2>
            <p className="text-zinc-400">We implement measures to protect your data, including encryption and regular updates.</p>

            <h2 className="mt-8 font-display text-lg font-semibold text-white">9. Contact Us</h2>
            <p className="text-zinc-400">
              For questions, contact us at:
              <br />
              <strong className="text-zinc-200">Email:</strong> <a href="mailto:legal@eliogerges.com" className="text-blue-primary underline underline-offset-4 transition-colors hover:text-blue-light">legal@eliogerges.com</a>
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

export default PrivacyPolicy;
