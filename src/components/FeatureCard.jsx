import React from "react";

const FeatureCard = ({ icon, title, desc }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
      {icon}
    </div>

    <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
      {title}
    </h3>

    <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
  </div>
);

export default FeatureCard;
