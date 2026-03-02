import React from "react";

const Devices = () => {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-5">
      <div className="col-span-3">
        <img src="/public/devices--1.png" alt="" />
      </div>

      <div className="col-span-2">
        <h3 className="text-2xl font-bold tracking-tight text-slate-900">
          One system.{" "}
          <span className="text-slate-600">Multiple ordering options.</span>
        </h3>
        <p className="mt-3 text-sm text-slate-600 sm:text-base">
          Kiosk, tablet, and mobile ordering - all consistent and easy to
          manage.
        </p>

        <div className="mt-6 space-y-3 text-sm text-slate-700">
          <div className="flex gap-2">
            <span className="text-green-700">✓</span> Works on kiosk + QR
          </div>
          <div className="flex gap-2">
            <span className="text-green-700">✓</span> Fast menu updates
          </div>
          <div className="flex gap-2">
            <span className="text-green-700">✓</span> Simple staff workflow
          </div>
        </div>
      </div>
    </div>
  );
};

export default Devices;
