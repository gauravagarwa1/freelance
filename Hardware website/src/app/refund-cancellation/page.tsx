import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";
import { BUSINESS_INFO } from "@/data/business";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Agarwal Hardware, Guwahati",
  description:
    "Clear return, exchange, cancellation, and refund rules for wholesale and retail orders at Agarwal Hardware, Ulubari, Guwahati.",
};

export default function RefundCancellationPage() {
  return (
    <LegalPageShell
      eyebrow="Consumer Protection Compliance"
      title="Refund & Cancellation Policy"
      lastUpdated="December 2026"
    >
      <section>
        <h2>1. Order Cancellation Before Dispatch</h2>
        <p>
          Orders confirmed at our counter or via WhatsApp may be cancelled
          without any hidden cancellation fee prior to dispatch or loading from
          our Ulubari store, except for custom-cut or special-order items already
          processed.
        </p>
      </section>

      <section>
        <h2>2. Returns &amp; Exchanges (Standard Hardware)</h2>
        <ul className="mt-2">
          <li>
            Standard, unmounted hardware items (handles, hinges, channels,
            fittings) may be returned or exchanged within{" "}
            <strong>7 days</strong> of purchase provided they remain unused,
            uninstalled, and in intact original packaging alongside the GST tax
            invoice.
          </li>
          <li>
            Items showing drill marks, adhesive residue, altered threads, or
            damaged packaging cannot be accepted for return unless defective.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Defective or Incorrect Items</h2>
        <p>
          If you receive a manufacturing-defective component or wrong SKU/size
          compared to your invoice, please notify us within{" "}
          <strong>48 hours</strong> of delivery/pickup at{" "}
          <strong>{BUSINESS_INFO.contact.phoneDisplay}</strong>. We will replace
          the item or issue a full credit/refund without extra transport cost.
        </p>
      </section>

      <section>
        <h2>4. Non-Returnable Custom Items</h2>
        <p>
          Custom-cut aluminium profiles, custom-tinted paints/coatings, cut
          pipes/cables, and special non-stock bulk procurements are non-returnable
          once cut or sourced to your specification, unless verified defective.
        </p>
      </section>

      <section>
        <h2>5. Refund Timeline &amp; Grievance Contact</h2>
        <p>
          Approved refunds are processed within{" "}
          <strong>5–7 working days</strong> via UPI, bank transfer, or original
          payment method (with zero hidden deductions). For escalations, contact{" "}
          {BUSINESS_INFO.grievanceOfficer.name} at{" "}
          {BUSINESS_INFO.grievanceOfficer.email} or{" "}
          {BUSINESS_INFO.grievanceOfficer.phone}.
        </p>
      </section>
    </LegalPageShell>
  );
}
