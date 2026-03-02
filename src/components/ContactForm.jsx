import React from "react";
import { ORANGE, ORANGE_HOVER } from "../App";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const onChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ type: "loading", msg: "Sending..." });

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: "New message from OrderMax page",
          from_name: "OrderMax",
          ...form,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus({ type: "success", msg: "Message sent successfully!" });
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus({ type: "error", msg: data.message || "Failed to send." });
      }
    } catch {
      setStatus({ type: "error", msg: "Network error. Please try again." });
    }
  }

  return (
    <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
        <input
          name="name"
          value={form.name}
          onChange={onChange}
          required
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-200"
          placeholder="Name"
        />
        <input
          name="email"
          value={form.email}
          onChange={onChange}
          type="email"
          required
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-200"
          placeholder="Email"
        />
        <input
          name="phone"
          value={form.phone}
          onChange={onChange}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-200 sm:col-span-2"
          placeholder="Phone (optional)"
        />
        <textarea
          name="message"
          value={form.message}
          onChange={onChange}
          required
          className="min-h-[120px] rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-200 sm:col-span-2"
          placeholder="Your message"
        />

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={status.type === "loading"}
            className={`w-full rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition cursor-pointer ${
              status.type === "loading"
                ? "bg-orange-400 cursor-not-allowed"
                : "bg-orange-600 hover:bg-orange-700"
            }`}
          >
            {status.type === "loading" ? "Sending..." : "Send message"}
          </button>
        </div>

        {status.msg && (
          <p
            className={`sm:col-span-2 text-sm ${
              status.type === "success" ? "text-green-700" : "text-red-600"
            }`}
          >
            {status.msg}
          </p>
        )}
      </form>
    </div>
  );
}
