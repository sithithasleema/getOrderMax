import React from "react";

const SectionTitle = ({ title, subtitle }) => (
  <div className="text-center mb-2">
    <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
      {title}
    </h2>
    {subtitle && (
      <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base ">
        {subtitle}
      </p>
    )}
  </div>
);
export default SectionTitle;
