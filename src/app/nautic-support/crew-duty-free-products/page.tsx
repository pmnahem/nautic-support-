import type { Metadata } from "next";
import ServicePageLayout from "@/components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Liquor, Cigarettes & Vapes for Crew in Panama | Nautic Support",
  description:
    "Liquor, cigarettes, vapes, and nicotine products available for crew transiting Panama. Convenient delivery to hotels, ports, and anchorage areas.",
};

const items = [
  { icon: "🥃", title: "Liquors & Spirits", description: "Wide selection of whiskey, rum, vodka, and other spirits available for crew purchase and delivery." },
  { icon: "🚬", title: "Cigarettes", description: "Popular international and local cigarette brands available for crew in transit." },
  { icon: "💨", title: "Vapes & E-Cigarettes", description: "Disposable vapes, pods, and e-liquid available upon request." },
  { icon: "📦", title: "Nicotine Pouches", description: "Smokeless nicotine pouches in various strengths and flavors." },
  { icon: "🛒", title: "Crew Convenience Products", description: "Additional convenience items commonly requested by crew during port calls and transits." },
];

export default function DutyFreeProductsPage() {
  return (
    <ServicePageLayout
      title="Liquor, Cigarettes, Vapes & Nicotine Products"
      subtitle="Crew convenience products delivered to your location in Panama."
      intro="Nautic Support sources and delivers liquor, cigarettes, vapes, and nicotine products for crew transiting the Panama Canal. Simply send us your request via WhatsApp and we coordinate delivery."
      items={items}
      note="All products are subject to availability and local regulations."
    />
  );
}
