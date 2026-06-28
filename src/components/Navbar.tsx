"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/nautic-support", label: "Home" },
  { href: "/nautic-support/products-for-crew", label: "Products" },
  { href: "/nautic-support/crew-duty-free-products", label: "Duty Free" },
  { href: "/nautic-support/crew-laundry-panama", label: "Laundry" },
  { href: "/nautic-support/lost-baggage-airport-support", label: "Lost Baggage" },
  { href: "/nautic-support/crew-shopping-panama", label: "Shopping" },
  { href: "/nautic-support/anchorage-delivery-panama", label: "Delivery" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/nautic-support" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-[#0a2540] flex items-center justify-center">
              <span className="text-white font-bold text-lg">NS</span>
            </div>
            <div className="leading-tight">
              <span className="font-bold text-[#0a2540] text-lg">Nautic Support</span>
              <span className="block text-[10px] text-gray-500 -mt-1">by Panama Marine Solutions</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-3 py-2 text-sm text-gray-700 hover:text-[#0a2540] hover:bg-gray-50 rounded-md transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="https://wa.me/WHATSAPP_NUMBER_HERE?text=Hello%20Nautic%20Support%2C%20I%20need%20crew%20support%20in%20Panama"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-4 py-2 bg-[#25D366] text-white text-sm font-semibold rounded-lg hover:bg-[#1da851] transition-colors"
            >
              WhatsApp
            </a>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-gray-700"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden bg-white border-t border-gray-100 px-4 pb-4">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-gray-700 hover:text-[#0a2540] text-sm"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://wa.me/WHATSAPP_NUMBER_HERE?text=Hello%20Nautic%20Support%2C%20I%20need%20crew%20support%20in%20Panama"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block text-center px-4 py-2 bg-[#25D366] text-white text-sm font-semibold rounded-lg"
          >
            WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
