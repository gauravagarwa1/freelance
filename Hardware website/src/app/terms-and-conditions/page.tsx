import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";
import { BUSINESS_INFO } from "@/data/business";

export const metadata: Metadata = {
  title: "Terms & Conditions | Agarwal Hardware, Guwahati",
  description:
    "Terms of trade, transparent pricing, GST invoicing, and warranty conditions for Agarwal Hardware, Ulubari, Guwahati.",
};

export default function TermsAndConditionsPage() {
  return (
    <LegalPageShell
      eyebrow="Terms of Trade & Use"
      title="Terms & Conditions"
      lastUpdated="December 2026"
    >
      <section>
        <h2>1. Business Identity &amp; Scope</h2>
        <p>
          These Terms &amp; Conditions govern your use of this website and trade
          enquiries placed with <strong>{BUSINESS_INFO.legalEntity}</strong>{" "}
          (Established {BUSINESS_INFO.estdYear} · GSTIN:{" "}
          <strong>{BUSINESS_INFO.gstin}</strong>),{" "}
          {BUSINESS_INFO.address.line1}, {BUSINESS_INFO.address.line2}.
        </p>
      </section>

      <section>
        <h2>2. Catalogue Listings &amp; Quotations</h2>
        <p>
          Product categories, SKU counts, and specifications shown on this
          website represent stocked product lines available for wholesale,
          contractor, and retail supply. Submitting a quote enquiry via the
          website or WhatsApp constitutes an invitation to quote—not a binding
          purchase contract—until stock availability and rates are confirmed on
          a proforma invoice or counter bill.
        </p>
      </section>

      <section>
        <h2>3. Transparent Pricing &amp; No Hidden Charges</h2>
        <ul className="mt-2">
          <li>
            All formal quotations clearly break down unit rates, applicable GST,
            and any loading or Guwahati transport charges before you confirm an
            order.
          </li>
          <li>
            There are zero hidden platform fees or undisclosed surcharges.
            Wholesale slab rates apply strictly to bulk/carton quantities as
            specified on the quotation.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Delivery, Inspection &amp; Manufacturer Warranty</h2>
        <p>
          Counter pickups and local Guwahati site deliveries should be inspected
          for visible transit damage or count discrepancies at the time of
          handover. Branded hardware, power tools, and hydraulic fittings carry
          manufacturer warranties subject to original invoice presentation and
          proper carpenter/plumber installation.
        </p>
      </section>

      <section>
        <h2>5. Governing Law &amp; Jurisdiction</h2>
        <p>
          All transactions and disputes arising out of orders or website usage
          are governed by the laws of India, including the Indian Contract Act,
          1872, Sale of Goods Act, 1930, and Consumer Protection Act, 2019, and
          are subject to the exclusive jurisdiction of competent courts in{" "}
          <strong>Guwahati, Assam</strong>.
        </p>
      </section>
    </LegalPageShell>
  );
}
