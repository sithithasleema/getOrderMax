import React from "react";

const PricingCard = ({ name, price, highlight, points }) => (
  <div
    className={[
      "rounded-2xl border bg-white p-6 shadow-sm",
      highlight
        ? "border-orange-300 ring-2 ring-orange-100"
        : "border-slate-200",
    ].join(" ")}
  >
    <div className="flex items-start justify-between">
      <div>
        <h3 className="text-base font-semibold text-slate-900">{name}</h3>
        <p className="mt-1 text-sm text-slate-600">
          {name === "Basic Plan" ? "Free to start" : "Billed monthly"}
        </p>
      </div>
      {highlight && (
        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          Popular
        </span>
      )}
    </div>

    <div className="mt-6 flex items-end gap-1">
      <div className="text-4xl font-bold text-orange-600">{price}</div>
      {price !== "Free" && (
        <div className="pb-1 text-sm text-slate-600">/month</div>
      )}
    </div>

    <ul className="mt-6 space-y-3 text-sm text-slate-700">
      {points.map((p) => (
        <li key={p} className="flex gap-2">
          <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-50 text-green-700">
            ✓
          </span>
          <span>{p}</span>
        </li>
      ))}
    </ul>
    <div className="mt-6">
      <button
        className={[
          "w-full rounded-xl px-5 py-3 text-sm font-semibold shadow-sm transition",
          highlight
            ? "bg-orange-600 hover:bg-orange-700 text-white"
            : "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50",
        ].join(" ")}
      >
        Get Started
      </button>
    </div>
  </div>
);

export default PricingCard;
