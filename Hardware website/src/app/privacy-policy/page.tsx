import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";
import { BUSINESS_INFO } from "@/data/business";

export const metadata: Metadata = {
  title: "Privacy Policy (DPDP Act, 2023) | Agarwal Hardware, Guwahati",
  description:
    "Privacy Policy and Digital Personal Data Protection Act, 2023 disclosures for Agarwal Hardware, Dr. B.K. Kakati Road, Ulubari, Guwahati.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      eyebrow="DPDP Act, 2023 & IT Rules Compliance"
      title="Privacy Policy"
      lastUpdated="December 2026"
    >
      <section>
        <h2>1. Data Fiduciary Identity</h2>
        <p>
          This website is operated by <strong>{BUSINESS_INFO.legalEntity}</strong>,
          located at {BUSINESS_INFO.address.line1}, {BUSINESS_INFO.address.line2}.
          We respect your privacy and handle personal data in accordance with the{" "}
          <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>{" "}
          and the <strong>Information Technology Act, 2000</strong>.
        </p>
      </section>

      <section>
        <h2>2. Data Minimization — Only Essential Information</h2>
        <p>
          We collect only the minimum personal information strictly necessary to
          prepare and respond to your hardware quotation or counter enquiry:
        </p>
        <ul className="mt-3">
          <li>Your Name</li>
          <li>Phone / WhatsApp Number</li>
          <li>Selected Hardware Categories, Buyer Role, and Requirement Notes</li>
        </ul>
        <p className="mt-3">
          We do <strong>not</strong> collect Aadhaar numbers, PAN cards, payment
          card details, or background location data on this website.
        </p>
      </section>

      <section>
        <h2>3. Consent &amp; Purpose Limitation</h2>
        <p>
          Personal details submitted in our quote form are processed solely on
          the basis of your explicit affirmative consent (via the consent
          checkbox) to prepare a wholesale or retail quotation and coordinate
          store pickup or local Guwahati delivery. If you choose to message us on
          WhatsApp, your interaction is additionally governed by WhatsApp&apos;s
          own privacy policy.
        </p>
      </section>

      <section>
        <h2>4. Cookies, Local Storage &amp; Third-Party Embeds</h2>
        <ul className="mt-2">
          <li>
            <strong>Essential Browser Storage:</strong> Stores your privacy
            consent preference locally so the banner does not reappear on every
            page load.
          </li>
          <li>
            <strong>Analytics:</strong> We do not run third-party advertising
            pixels or behavioral ad trackers on this website.
          </li>
          <li>
            <strong>Google Maps Embed:</strong> The interactive map in our
            footer is disabled by default until you accept optional third-party
            embeds or click &ldquo;Load Interactive Map&rdquo;. Loading it shares
            your IP address and browser metadata with Google LLC.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Data Retention &amp; Your Rights (Data Principal)</h2>
        <p>
          Enquiry details are retained only for as long as needed to fulfill
          your quotation, ongoing project supply, or statutory GST accounting
          requirements. Under the DPDP Act, 2023, you have the right to:
        </p>
        <ul className="mt-2">
          <li>Request confirmation and a summary of personal data held</li>
          <li>Request correction, completion, or updating of your details</li>
          <li>Withdraw consent or request erasure of enquiry data</li>
          <li>Nominate another individual in accordance with applicable law</li>
        </ul>
      </section>

      <section id="grievance-officer">
        <h2>6. Grievance Officer Details</h2>
        <p>
          To exercise your rights or report any data or privacy concern, please
          contact our Grievance Officer:
        </p>
        <ul className="mt-2">
          <li>
            <strong>Officer:</strong> {BUSINESS_INFO.grievanceOfficer.name}
          </li>
          <li>
            <strong>Designation:</strong>{" "}
            {BUSINESS_INFO.grievanceOfficer.designation}
          </li>
          <li>
            <strong>Email:</strong> {BUSINESS_INFO.grievanceOfficer.email}
          </li>
          <li>
            <strong>Phone:</strong> {BUSINESS_INFO.grievanceOfficer.phone}
          </li>
          <li>
            <strong>Address:</strong> {BUSINESS_INFO.grievanceOfficer.address}
          </li>
          <li>
            <strong>Hours &amp; SLA:</strong>{" "}
            {BUSINESS_INFO.grievanceOfficer.timings} ·{" "}
            {BUSINESS_INFO.grievanceOfficer.sla}
          </li>
        </ul>
      </section>
    </LegalPageShell>
  );
}
