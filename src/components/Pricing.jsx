function PlanCard({
  title,
  subtitle,
  price,
  priceSuffix,
  badge,
  rows,
  accent,
  ctaVariant,
  footnote,
}) {
  return (
    <div className={`rounded-3xl border bg-white p-6 shadow-sm ${accent}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
        </div>
        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          {badge}
        </span>
      </div>

      <div className="mt-6 flex items-end gap-1">
        <div className="text-4xl font-bold text-orange-600">{price}</div>
        {priceSuffix && (
          <div className="pb-1 text-sm text-slate-600">{priceSuffix}</div>
        )}
      </div>

      {/* Mini “table” but modern */}
      <div className="mt-6 space-y-3">
        {rows.map((r) => (
          <div
            key={r.k}
            className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3"
          >
            <div className="text-sm font-medium text-slate-700">{r.k}</div>
            <div className="text-sm text-slate-900">{r.v}</div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <a href="#contact">
          {" "}
          <button
            className={
              ctaVariant === "primary"
                ? "w-full rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700 cursor-pointer "
                : "w-full rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-300 cursor-pointer"
            }
          >
            Get Started
          </button>
        </a>
      </div>

      {footnote && <p className="mt-4 text-xs text-slate-500">{footnote}</p>}
    </div>
  );
}

const Pricing = () => {
  return (
    <section id="pricing" className="bg-slate-50 py-10">
      <div className="mt-2 grid gap-6 lg:grid-cols-3">
        <PlanCard
          title="Buy Once"
          subtitle="One-time purchase"
          price="From $999"
          badge="Own it"
          accent="border-slate-200"
          ctaVariant="outline"
          rows={[
            { k: "Fee", v: "One-time" },
            { k: "Payment", v: "Your choice" },
            { k: "Advertisement", v: "Yours" },
            { k: "QR Code", v: "Included" },
            { k: "Boss Portal", v: "Included" },
          ]}
        />

        <PlanCard
          title="Weekly Lease"
          subtitle="Flexible weekly plan"
          price="$9.99"
          priceSuffix="/week"
          badge="Popular"
          accent="border-orange-300 ring-2 ring-orange-100"
          ctaVariant="primary"
          rows={[
            { k: "Fee", v: "$9.99 / week" },
            { k: "Payment", v: "Your choice" },
            { k: "Advertisement", v: "Yours" },
            { k: "QR Code", v: "Included" },
            { k: "Boss Portal", v: "Included" },
          ]}
        />

        <PlanCard
          title="Free (Sponsored)"
          subtitle="Start with limited options"
          price="Free"
          badge="Starter"
          accent="border-slate-200"
          ctaVariant="outline"
          rows={[
            { k: "Fee", v: "Free" },
            { k: "Payment", v: "ANZ" },
            { k: "Advertisement", v: "OrderMax branding" },
            { k: "QR Code", v: "Included" },
            { k: "Boss Portal", v: "Included" },
          ]}
          footnote="Free plan includes OrderMax branding and uses ANZ for payments."
        />
      </div>
    </section>
  );
};

export default Pricing;
