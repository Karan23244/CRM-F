import React from "react";
import PublicLayout from "./PublicLayout";
import "./privacy.css";

const NAV = [
  ["scope", "Who we are"],
  ["information", "Information we receive"],
  ["redirects", "Transparent redirect practices"],
  ["use", "How we use information"],
  ["sharing", "Who receives information"],
  ["choices", "Cookies and advertising IDs"],
  ["retention", "Retention"],
  ["contact", "Your rights and contact"],
];

const Privacy = () => (
  <PublicLayout fullWidth>
    <div className="pp">
      <div className="hero">
        <div className="wrap">
          <h1>Privacy policy</h1>
          <p>
            How Pidmetric handles information when you visit our website, click a campaign tracking
            link, or complete an action reported by an advertiser.
          </p>
        </div>
      </div>
      <div className="wrap layout">
        <nav aria-label="On this page">
          <strong>On this page</strong>
          <ul>
            {NAV.map(([id, label]) => (
              <li key={id}><a href={`#${id}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="policy">
          <section id="scope">
            <h2>Who we are</h2>
            <p>
              Pidmetric is a click and conversion measurement product of <strong>Click Orbits Pvt Ltd</strong>,
              registered at <strong>997/9 GovindPuri KalkaJi New Delhi 110019, Delhi, India</strong>. This
              policy governs the corporate website at <code>www.pidmetric.com</code> and the click-tracking
              and postback service hosted on <code>track.pidmetric.com</code>.
            </p>
            <p>
              This notice applies to end users whose ad clicks or conversions are routed through Pidmetric,
              as well as business users and partners interacting with our website in India, the European
              Economic Area (EEA), the United Kingdom, the United States, and internationally.
            </p>
            <p><strong>Effective date:</strong> December 1, 2025</p>
          </section>

          <section id="information">
            <h2>Information we receive</h2>
            <p>
              Pidmetric operates on a data-minimization architecture and does not store persistent personal
              profiles or behavioral histories. Information is processed transiently only as required to
              route traffic and attribute campaign events:
            </p>
            <ul>
              <li>
                <strong>When you click a campaign tracking link.</strong> When a user clicks an advertisement
                or promotional link routed through <code>track.pidmetric.com</code>, our servers transiently
                receive standard HTTP request signals and campaign URL parameters, including:
                <ul>
                  <li>A system-generated click identifier (<code>click_id</code>) used to match the click event to a subsequent conversion;</li>
                  <li>Campaign, traffic source, publisher, and sub-publisher identifiers appended by the campaign partner;</li>
                  <li>Standard HTTP header metadata transmitted by the browser or device (IP address, User-Agent string, device type, operating system, browser version, language, and referring URL);</li>
                  <li>Timestamp of the click request; and</li>
                  <li>Platform click identifiers (such as <code>gclid</code>) or mobile advertising identifiers (such as Google Advertising ID / GAID) only when explicitly passed in the tracking URL by the advertising platform or partner.</li>
                </ul>
              </li>
              <li>
                <strong>When an advertiser reports a conversion (Postbacks).</strong> When a user completes a
                qualifying action on an advertiser's property, the advertiser or its Mobile Measurement
                Partner (MMP) sends a server-to-server (S2S) postback to Pidmetric containing the originating{" "}
                <code>click_id</code>, conversion event type, timestamp, and, where configured by the
                advertiser, transaction reference or conversion value.
              </li>
              <li>
                <strong>When you visit our website or contact us.</strong> On <code>www.pidmetric.com</code>,
                we receive only the business contact details (such as name, work email address, company name,
                and message content) that you voluntarily submit when contacting us for support or onboarding.
              </li>
            </ul>
          </section>

          <section id="redirects">
            <h2>Transparent redirect practices</h2>
            <p>
              Pidmetric adheres to industry destination-transparency requirements. Click tracking URLs
              configured with a visible destination parameter (such as <code>redirection_url</code>) route
              visitors directly via a single server-side HTTP 302 redirect to the specified landing page
              without intermediate undisclosed tracking hops, cloaking, or user-agent-based destination
              switching.
            </p>
          </section>

          <section id="use">
            <h2>How we use information</h2>
            <p>Click Orbits Pvt Ltd processes transient click and conversion signals strictly for the following purposes:</p>
            <ul>
              <li><strong>Routing and attribution:</strong> To redirect users immediately to the intended advertiser landing page and match advertiser-reported postbacks to the originating campaign click.</li>
              <li><strong>Aggregated campaign reporting:</strong> To provide non-personal, aggregated click and conversion counts to advertisers and marketing partners.</li>
              <li><strong>Security and invalid traffic prevention:</strong> To detect, filter, and prevent automated bot traffic, click flooding, duplicate postbacks, open-redirect abuse, and fraudulent activity.</li>
              <li><strong>Service operations and support:</strong> To maintain infrastructure stability, debug routing errors, and respond to inquiries sent to our support desk.</li>
            </ul>
            <p>
              <strong>Lawful Basis under GDPR / UK GDPR:</strong> Under Article 6(1) of the GDPR and UK GDPR,
              we process transient routing and anti-fraud signals on the basis of{" "}
              <strong>legitimate interests</strong> (Article 6(1)(f)) in delivering requested ad destinations,
              measuring campaign performance, and securing our network against invalid traffic, or based on{" "}
              <strong>consent</strong> (Article 6(1)(a)) obtained by the publisher or advertiser on the
              originating property where required by law.
            </p>
          </section>

          <section id="sharing">
            <h2>Who receives information</h2>
            <p>
              Pidmetric acts as a measurement service provider/processor on behalf of its agency clients and
              advertising partners. We do not sell, rent, or trade personal data, nor do we build cross-site
              behavioral profiles for third-party ad targeting.
            </p>
            <ul>
              <li><strong>Advertisers and their measurement providers:</strong> When a click redirects to an advertiser's destination URL, standard HTTP request metadata and parameters included in that destination URL (such as <code>click_id</code> or campaign parameters) are received directly by the advertiser and its designated analytics or attribution provider.</li>
              <li><strong>Publishers and traffic partners:</strong> We share aggregated campaign metrics and pseudonymous postback confirmation signals (such as <code>click_id</code> and conversion status) with the originating publisher to reconcile campaign delivery.</li>
              <li><strong>Cloud hosting and security infrastructure:</strong> Our servers and infrastructure are hosted in the <strong>United States</strong>. Infrastructure providers process transient traffic strictly under our instructions and data processing agreements to maintain server availability and network security.</li>
              <li><strong>Legal compliance:</strong> We may disclose records only if strictly required to comply with applicable law, court orders, or valid regulatory requests.</li>
            </ul>
          </section>

          <section id="choices">
            <h2>Cookies and advertising IDs</h2>
            <ul>
              <li><strong>Stateless click tracking (<code>track.pidmetric.com</code>):</strong> Our redirect endpoint operates statelessly using URL-based click identifiers and does not set, read, or rely on cookies, pixels, or browser local storage during the redirect hop.</li>
              <li><strong>Corporate website (<code>www.pidmetric.com</code>):</strong> Our website does not deploy third-party advertising trackers or behavioral analytics cookies and uses only strictly necessary technical delivery mechanisms required to serve web pages securely.</li>
              <li><strong>Mobile Advertising IDs (GAID):</strong> Where a partner passes a Google Advertising ID (GAID) via URL parameters, Pidmetric uses it solely for transient attribution and fraud filtering in compliance with Google Play Developer Program policies and does not store persistent GAID profiles. Users can reset or delete their advertising ID or opt out of personalized ads at any time via device settings (on Android: <em>Settings &gt; Privacy &gt; Ads</em> or <em>Settings &gt; Google &gt; Ads</em>).</li>
            </ul>
          </section>

          <section id="retention">
            <h2>How long we keep information</h2>
            <ul>
              <li><strong>No persistent user storage:</strong> Pidmetric does not store persistent consumer profiles, cookie identifiers, or long-term device tracking histories.</li>
              <li><strong>Transient security and debugging logs:</strong> Operational server access logs and technical error logs are retained automatically for <strong>7 to 30 days</strong> solely for security monitoring, invalid-traffic auditing, and debugging, after which they are automatically purged.</li>
              <li><strong>Support communications:</strong> Emails sent to <code>support@pidmetric.com</code> are retained only as long as necessary to resolve your inquiry and fulfill legal obligations.</li>
            </ul>
          </section>

          <section id="contact">
            <h2>Your rights and how to contact us</h2>
            <p>
              Depending on your location—including under the EU/UK General Data Protection Regulation (GDPR),
              India's Digital Personal Data Protection Act (DPDPA), and applicable U.S. state privacy laws—you
              may have the right to request access to, correction of, restriction of, or erasure of personal
              data, to object to processing based on legitimate interests, or to withdraw consent at any time
              without affecting the lawfulness of prior processing.
            </p>
            <p>
              To exercise your privacy rights or contact us regarding this policy, email{" "}
              <a href="mailto:support@pidmetric.com">support@pidmetric.com</a>.
            </p>
            <p>
              <strong>Registered Office Address:</strong><br />
              Click Orbits Pvt Ltd<br />
              997/9 GovindPuri KalkaJi New Delhi 110019, Delhi, India
            </p>
            <p>
              If you are located in the EEA, the United Kingdom, or India and believe your privacy rights have
              not been addressed satisfactorily, you also have the right to lodge a complaint with your local
              Data Protection Authority (DPA) or the Data Protection Board of India.
            </p>
          </section>
        </div>
      </div>
    </div>
  </PublicLayout>
);

export default Privacy;
