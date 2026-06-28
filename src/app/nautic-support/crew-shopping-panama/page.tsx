import type { Metadata } from "next";
import ServicePageLayout from "@/components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Crew Shopping Services in Panama | Nautic Support",
  description:
    "Personal shopper service for crew in Panama. Mall shopping, electronics, clothing, and last-minute purchases delivered to your location.",
};

const items = [
  { icon: "🏬", title: "Mall Shopping", description: "We shop at Panama's top malls including Albrook Mall and Multiplaza on your behalf." },
  { icon: "🛍️", title: "Personal Shopper", description: "Tell us what you need and we handle the shopping, from specific brands to general requests." },
  { icon: "⏰", title: "Last-Minute Purchases", description: "Need something before your ship departs? We handle urgent shopping requests." },
  { icon: "👔", title: "Clothing & Apparel", description: "Uniforms, casual wear, shoes, and other clothing items sourced and delivered." },
  { icon: "📱", title: "Electronics", description: "Phones, tablets, headphones, adapters, and other electronics purchased and delivered." },
  { icon: "🚚", title: "Delivery Coordination", description: "Everything purchased is delivered to your hotel, port, anchorage, or crew location." },
];

export default function CrewShoppingPage() {
  return (
    <ServicePageLayout
      title="Shopping in Panama"
      subtitle="Personal shopper and delivery service for crew transiting Panama."
      intro="Don't waste your limited time ashore navigating unfamiliar malls. Nautic Support acts as your personal shopper in Panama, sourcing everything from clothing and electronics to personal items, and delivering directly to you."
      items={items}
    />
  );
}
