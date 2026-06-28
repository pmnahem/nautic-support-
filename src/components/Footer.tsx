import Link from "next/link";

const serviceLinks = [
  { href: "/nautic-support/products-for-crew", label: "Products for Crew" },
  { href: "/nautic-support/crew-duty-free-products", label: "Duty Free Products" },
  { href: "/nautic-support/crew-laundry-panama", label: "Laundry Services" },
  { href: "/nautic-support/lost-baggage-airport-support", label: "Lost Baggage Support" },
  { href: "/nautic-support/crew-shopping-panama", label: "Shopping in Panama" },
  { href: "/nautic-support/anchorage-delivery-panama", label: "Anchorage Delivery" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a2540] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <span className="font-bold text-lg">NS</span>
              </div>
              <div>
                <span className="font-bold text-lg">Nautic Support</span>
                <span className="block text-xs text-gray-400">Division of Panama Marine Solutions</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              24/7 crew support services for seafarers and vessels transiting the Panama Canal.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a
                  href="https://wa.me/WHATSAPP_NUMBER_HERE?text=Hello%20Nautic%20Support%2C%20I%20need%20crew%20support%20in%20Panama"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors"
                >
                  WhatsApp: WHATSAPP_NUMBER_HERE
                </a>
              </li>
              <li>
                <a href="mailto:info@panamamarinesolutions.com" className="hover:text-white transition-colors">
                  info@panamamarinesolutions.com
                </a>
              </li>
              <li>Panama Canal Crew Support</li>
              <li>Panama City, Panama</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Nautic Support &mdash; A division of Panama Marine Solutions. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
