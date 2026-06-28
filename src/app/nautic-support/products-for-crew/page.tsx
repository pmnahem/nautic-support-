import type { Metadata } from "next";
import ServicePageLayout from "@/components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Products for Crew in Panama | Nautic Support",
  description:
    "Personal care items, SIM cards, phone chargers, medicines, snacks, and emergency essentials delivered to crew in Panama. 24/7 service for seafarers.",
};

const items = [
  { icon: "🧴", title: "Personal Care Items", description: "Shampoo, soap, toothbrush, deodorant, and other hygiene essentials delivered to your location." },
  { icon: "🔌", title: "Phone Chargers & Cables", description: "USB-C, Lightning, and universal chargers available for immediate delivery." },
  { icon: "📱", title: "SIM Cards", description: "Local prepaid SIM cards with data plans so you can stay connected during your time in Panama." },
  { icon: "🪥", title: "Toiletries", description: "Complete toiletry kits or individual items for crew arriving without personal supplies." },
  { icon: "🆘", title: "Emergency Essentials", description: "Urgent items delivered quickly when crew face unexpected situations during transit." },
  { icon: "🍫", title: "Snacks & Beverages", description: "A selection of snacks, energy drinks, and beverages delivered onboard or to your hotel." },
  { icon: "🥫", title: "Canned Food & Spices", description: "Canned goods, spices, and cooking essentials for crew who prefer to prepare their own meals." },
  { icon: "💊", title: "Supplements & Medicines", description: "Over-the-counter medications, vitamins, and supplements. Prescription items subject to local regulations." },
  { icon: "🛒", title: "Last-Minute Shopping", description: "Forgot something? We handle last-minute shopping requests and deliver to your location." },
];

export default function ProductsForCrewPage() {
  return (
    <ServicePageLayout
      title="Products for Crew"
      subtitle="Everything your crew needs, delivered to your location in Panama."
      intro="Whether you need personal care items, SIM cards, medicines, or a quick snack run, Nautic Support delivers directly to your hotel, port, or anchorage. Available 24/7 via WhatsApp."
      items={items}
    />
  );
}
