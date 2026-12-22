"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import type { CommissionInfo, CommissionStatus, PolicyItem } from "@entities/commission";
import { PRICE_STAGE_LABELS } from "@entities/commission";
import { PROFILE_LINKS } from "@entities/profile";
import CommissionSamples from "./CommissionSamples";
import PricingTable, { applyDiscount, type Choice } from "./PricingTable";

const STATUS: Record<CommissionStatus, string> = {
  open: "Open for requests",
  waitlist: "Waitlist only",
  closed: "Closed right now",
};

/** The order of work, as the terms describe it. */
const STEPS = [
  { title: "Send a request", text: "On VGen or Discord, with your references and a short description." },
  { title: "Pay the 50% deposit", text: "Work starts once it arrives." },
  { title: "Check the sketch", text: "Two minor revisions are included at this stage." },
  { title: "Approve the lineart", text: "Major changes after this may cost extra." },
  { title: "Get your files", text: "Pay the remaining half and I send the final piece." },
];

const Rules = ({ items, ok }: { items: PolicyItem[]; ok?: boolean }) => (
  <ul className="rules">
    {items.map((item) => (
      <li key={item.id}>{ok ? <Check size={18} aria-hidden="true" /> : <X size={18} aria-hidden="true" />}{item.text}</li>
    ))}
  </ul>
);

/** Commissions, in the order a client needs them: samples, prices, how to order, then the fine print. */
export default function CommissionSheet({ info }: { info: CommissionInfo }) {
  const { pricingTable: table } = info;
  const [choice, setChoice] = useState<Choice>({
    row: table.rows[0],
    stage: table.stages[table.stages.length - 1],
  });

  const listed = choice.row.prices[choice.stage] ?? "—";
  const price = applyDiscount(listed, table.discountPercent);
  const vgen = info.links.find((l) => l.id === "vgen")?.href;
  const discord = PROFILE_LINKS.find((l) => l.label === "Discord")?.href;

  return (
    <div className="shop">
      <div className="shop__main">
        <section>
          <h2 className="shop__title">Samples</h2>
          <CommissionSamples samples={info.samples ?? []} />
        </section>
        <section>
          <h2 className="shop__title">Prices {table.discountPercent && <mark>{table.discountPercent}% off</mark>}</h2>
          <p className="shop__muted">Pick a price to see it in your order.</p>
          <PricingTable table={table} choice={choice} onChoose={setChoice} />
        </section>
      </div>

      <aside className="order" aria-label="Your order">
        <p className={`order__status order__status--${info.status}`}>{STATUS[info.status]}</p>
        <div className="order__pick" aria-live="polite">
          <p className="order__name">{choice.row.type}, {PRICE_STAGE_LABELS[choice.stage].toLowerCase()}</p>
          <p className="order__price">{price} {price !== listed && <s>{listed}</s>}</p>
        </div>
        <div className="order__actions">
          {vgen && <a className="button" href={vgen} target="_blank" rel="noopener noreferrer">Request on VGen</a>}
          {discord && <a className="button button--plain" href={discord} target="_blank" rel="noopener noreferrer">Message on Discord</a>}
        </div>
        <p className="order__note">{info.contactNote}</p>
        <dl className="order__facts">
          <div><dt>Turnaround</dt><dd>{info.turnaroundTime}</dd></div>
          {table.rushNote && <div><dt>In a hurry</dt><dd>{table.rushNote}</dd></div>}
          <div><dt>Payment</dt><dd>{info.paymentMethods.map((m) => m.label + (m.note ? ` (${m.note})` : "")).join(", ")}</dd></div>
        </dl>
        <p className="order__terms">By commissioning, you agree to the <a href="#terms">terms</a> and confirm you meet the required age.</p>
      </aside>

      <div className="shop__more">
        <section>
          <h2 className="shop__title">How it works</h2>
          <ol className="steps">
            {STEPS.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </section>
        <section className="shop__rules">
          <div><h2 className="shop__title">I draw</h2><Rules items={info.dos} ok /></div>
          <div><h2 className="shop__title">I don&apos;t draw</h2><Rules items={info.donts} /></div>
        </section>
        <section>
          <h2 className="shop__title" id="terms">Terms and questions</h2>
          <div className="faq">
            <details open>
              <summary>Terms of service</summary>
              <ol>{info.terms.map((t) => <li key={t.id}>{t.text}</li>)}</ol>
            </details>
            <details><summary>Revisions</summary><p>{info.revisionPolicy}</p></details>
            <details><summary>Usage rights</summary><p>{info.usageRights}</p></details>
            <details>
              <summary>NSFW requests (18+)</summary>
              <ul>{info.nsfwPolicy.map((t) => <li key={t.id}>{t.text}</li>)}</ul>
            </details>
            {info.faq?.map((f) => <details key={f.id}><summary>{f.question}</summary><p>{f.answer}</p></details>)}
          </div>
        </section>
      </div>
    </div>
  );
}
