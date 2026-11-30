import React from "react";
import PublicLayout from "./PublicLayout";

const sections = [
  ["Information We Collect", "We collect account details (name, business email, company), and campaign and tracking data such as click IDs, publisher IDs (PIDs), event timestamps, IP address, device and user-agent information, as needed to provide attribution and reporting."],
  ["How We Use Information", "We use data to operate the platform, attribute conversions, calculate payouts, detect fraud, provide support, and improve our services. We do not sell personal data."],
  ["Sharing of Information", "Tracking data is shared between the advertiser and publisher involved in a campaign, and with service providers who help us run the platform under confidentiality obligations. We may disclose data where required by law."],
  ["Cookies and Local Storage", "We use only essential storage needed for authentication and session management. We do not use it for advertising profiles."],
  ["Data Security", "We use encryption in transit, access controls, and audit logging to protect data. No system is completely secure, but we work to limit risk."],
  ["Data Retention", "We keep data only as long as needed for the purposes above or as required by law, then delete or anonymize it."],
  ["Your Rights", "Subject to applicable law, you may request access, correction, or deletion of your personal data by contacting us."],
  ["Changes to This Policy", "We may update this policy from time to time. The latest version is always available on this page."],
  ["Contact Us", "For privacy questions or requests, contact your Pidmetric account manager or our support team."],
];

const Privacy = () => (
  <PublicLayout>
    <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
    <p className="text-sm text-slate-500 mb-8">Last updated: {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}</p>
    <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
      {sections.map(([title, text], i) => (
        <section key={title}>
          <h2 className="text-lg font-semibold mb-1">{i + 1}. {title}</h2>
          <p className="text-slate-600">{text}</p>
        </section>
      ))}
    </div>
  </PublicLayout>
);

export default Privacy;
