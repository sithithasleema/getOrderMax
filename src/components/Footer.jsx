import React from "react";

const Footer = () => {
  return (
    <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
      <div className="text-sm text-slate-600">
        © {new Date().getFullYear()} OrderMax. All rights reserved.
      </div>
      <div className="flex gap-6 text-sm text-slate-600">
        <a className="hover:text-slate-900" href="#features">
          Features
        </a>
        <a className="hover:text-slate-900" href="#pricing">
          Pricing
        </a>
        <a className="hover:text-slate-900" href="#contact">
          Contact
        </a>
      </div>
    </div>
  );
};

export default Footer;
