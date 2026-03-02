import React from "react";

const Button = ({ children }) => (
  <button
    className={`bg-[#f76519] hover:bg-[#d9531c] rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-sm transition cursor-pointer`}
  >
    {children}
  </button>
);
export default Button;
