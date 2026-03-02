import React from "react";

function FlowCard({ title, desc, tag, image }) {
  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      {/* icon/illustration placeholder */}
      <div className="mb-4 rounded-xl bg-slate-50 p-2">
        <img src={image} alt="" />
      </div>

      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{desc}</p>

      <div className="mt-4 inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
        {tag}
      </div>
    </div>
  );
}

const HowItWorks = () => {
  return (
    <section id="system" className="sm:py-2 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative">
        {/* subtle connector line */}
        <div className="pointer-events-none absolute left-6 right-6 top-1/2 hidden h-px -translate-y-1/2 bg-linear-to-r from-transparent via-slate-500 to-transparent md:block" />

        <div className="grid gap-6 md:grid-cols-4">
          <FlowCard
            title="Customer Ordering"
            desc="Customers place orders via kiosk or QR code."
            tag="Kiosk + QR"
            image="/ordering.png"
          />
          <FlowCard
            title="Payment"
            desc="Secure contactless payments processed instantly."
            tag="ANZ / Stripe"
            image="/payment.png"
          />
          <FlowCard
            title="Kitchen Printer"
            desc="Orders are sent directly to the kitchen for preparation."
            tag="Auto Print"
            image="/kitchen.png"
          />
          <FlowCard
            title="Boss Portal"
            desc="Track sales, peak hours, and best-sellers in real time."
            tag="Admin Dashboard"
            image="/admin.png"
          />
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
