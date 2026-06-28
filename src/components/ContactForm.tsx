"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", vessel: "", service: "", location: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hello Nautic Support, my name is ${form.name}. Vessel/Company: ${form.vessel}. Service needed: ${form.service}. Location: ${form.location}. Message: ${form.message}`;
    window.open(`https://wa.me/WHATSAPP_NUMBER_HERE?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-[#0a2540] text-center mb-4">Send Us a Request</h2>
        <p className="text-gray-600 text-center mb-10">
          Fill out the form and we&apos;ll open a WhatsApp conversation with your details.
        </p>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
              placeholder="Your full name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Vessel / Company</label>
            <input
              type="text"
              value={form.vessel}
              onChange={(e) => setForm({ ...form, vessel: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
              placeholder="Vessel name or company"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Service Needed</label>
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
            >
              <option value="">Select a service</option>
              <option value="Products for Crew">Products for Crew</option>
              <option value="Liquor & Duty Free">Liquor & Duty Free</option>
              <option value="Laundry Services">Laundry Services</option>
              <option value="Lost Baggage Support">Lost Baggage Support</option>
              <option value="Shopping in Panama">Shopping in Panama</option>
              <option value="Anchorage Delivery">Anchorage Delivery</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
              placeholder="Hotel, port, anchorage, etc."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
              placeholder="Tell us what you need..."
            />
          </div>
          <button
            type="submit"
            className="w-full py-4 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#1da851] transition-colors text-lg"
          >
            Send via WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
