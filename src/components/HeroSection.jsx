import React from "react";
import Button from "./Button";

const HeroSection = () => {
  return (
    <div className="relative grid items-center gap-10 py-14 lg:grid-cols-5 lg:py-20">
      {/* Left grid */}
      <div className="col-span-auto lg:col-span-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Don’t lose customers to{" "}
          <span className="text-orange-600">long wait times</span>.
        </h1>
        <p className="mt-5 max-w-xl text-base text-slate-600 sm:text-lg">
          Turn waiting time into earning time with smart self-service ordering.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            className="hidden text-sm font-semibold text-slate-700 hover:text-slate-900 md:inline"
            href="#contact"
          >
            {" "}
            <Button>Get Started</Button>
          </a>
          <a
            href="#how"
            className="text-sm font-semibold text-slate-700 hover:text-slate-900"
          >
            See how it works →
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm lg:text-md text-slate-700">
          <div className="flex items-center gap-2">
            <span className="text-green-700">✓</span> Simplify ordering
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-700">✓</span> Reduce queues
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-700">✓</span> Increase revenue
          </div>
        </div>
      </div>

      {/* Right -grid Illustration */}
      <div className="relative col-auto lg:col-span-3">
        <div>
          <img src="/public/heropic.png" alt="" />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
