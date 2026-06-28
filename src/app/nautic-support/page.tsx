import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import CoverageSection from "@/components/CoverageSection";
import HowItWorks from "@/components/HowItWorks";
import TestimonialCard from "@/components/TestimonialCard";
import ContactForm from "@/components/ContactForm";
import CTAWhatsApp from "@/components/CTAWhatsApp";

export const metadata: Metadata = {
  title: "Nautic Support | Crew Support Services in Panama | Panama Marine Solutions",
  description:
    "24/7 delivery and assistance for seafarers, yacht crew, and commercial vessels transiting the Panama Canal. Products, laundry, shopping, lost baggage support and anchorage delivery.",
  keywords:
    "Panama Canal crew support, seafarer services Panama, crew delivery Panama, anchorage delivery Panama, Panama maritime support, yacht crew Panama",
};

const services = [
  {
    icon: "🛒",
    title: "Products for Crew",
    description: "Personal care, SIM cards, chargers, snacks, medicines, and emergency essentials delivered to your location.",
    href: "/nautic-support/products-for-crew",
  },
  {
    icon: "🥃",
    title: "Duty Free Products",
    description: "Liquor, cigarettes, vapes, and nicotine products available for crew in transit.",
    href: "/nautic-support/crew-duty-free-products",
  },
  {
    icon: "👕",
    title: "Laundry Services",
    description: "Pickup and delivery laundry service coordinated with your schedule. Emergency requests welcome.",
    href: "/nautic-support/crew-laundry-panama",
  },
  {
    icon: "🧳",
    title: "Lost Baggage Support",
    description: "Baggage follow-up, airport coordination, and delivery to your location in Panama.",
    href: "/nautic-support/lost-baggage-airport-support",
  },
  {
    icon: "🛍️",
    title: "Shopping in Panama",
    description: "Personal shopper service for clothing, electronics, and last-minute purchases.",
    href: "/nautic-support/crew-shopping-panama",
  },
  {
    icon: "🚤",
    title: "Anchorage Delivery",
    description: "Delivery to Pacific and Atlantic anchorage, Amador, hotels, ports, and terminals.",
    href: "/nautic-support/anchorage-delivery-panama",
  },
];

const testimonials = [
  {
    name: "Capt. Erik Johansen",
    role: "Master, Bulk Carrier",
    text: "Nautic Support delivered supplies to our vessel at Pacific anchorage within hours. Professional and reliable service that made our transit through Panama seamless.",
    rating: 5,
  },
  {
    name: "Maria Santos",
    role: "Crew Manager, Mediterranean Shipping",
    text: "We use Nautic Support for all our crew changes in Panama. Their laundry coordination and product delivery save us significant time and logistics headaches.",
    rating: 5,
  },
  {
    name: "James O'Brien",
    role: "Chief Officer, Container Vessel",
    text: "Lost my luggage on the way to join the ship. Nautic Support coordinated with the airline and delivered my bag to Amador the same day. Highly recommended.",
    rating: 4,
  },
  {
    name: "Yuki Tanaka",
    role: "2nd Engineer, Car Carrier",
    text: "Great service for crew in transit. They got us SIM cards, personal items, and even did a mall shopping run for the crew. Fast WhatsApp communication.",
    rating: 5,
  },
];

export default function NauticSupportHome() {
  return (
    <>
      <Hero
        title="Crew Support Services in Panama"
        subtitle="24/7 delivery and assistance for seafarers, yacht crew, commercial vessels and crews transiting the Panama Canal."
      />

      <section className="py-6 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-600">
            <strong className="text-[#0a2540]">Nautic Support</strong> is a division of{" "}
            <strong className="text-[#0a2540]">Panama Marine Solutions</strong>, specialized in crew welfare
            and logistics for vessels transiting the Panama Canal.
          </p>
        </div>
      </section>

      <section id="services" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#0a2540] text-center mb-4">Our Services</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Everything your crew needs while in Panama, coordinated and delivered directly to you.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <ServiceCard key={s.href} {...s} />
            ))}
          </div>
        </div>
      </section>

      <CoverageSection />
      <HowItWorks />

      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#0a2540] text-center mb-4">What Crews Say</h2>
          <p className="text-gray-600 text-center mb-12">Trusted by seafarers and crew managers worldwide.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>

      <ContactForm />
      <CTAWhatsApp />
    </>
  );
}
