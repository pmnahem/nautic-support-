import type { Metadata } from "next";
import ServicePageLayout from "@/components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Vessel & Anchorage Delivery in Panama | Nautic Support",
  description:
    "Delivery to Pacific and Atlantic anchorage, Amador, hotels, ports, and terminals in Panama. Connected with Panama Marine Solutions launch boat operations.",
};

const items = [
  { icon: "🌊", title: "Pacific Anchorage Delivery", description: "Supplies and products delivered to vessels at Pacific anchorage via coordinated launch boat service." },
  { icon: "🌅", title: "Atlantic Anchorage Delivery", description: "Delivery service to vessels anchored on the Atlantic side of the Panama Canal." },
  { icon: "🏖️", title: "Amador Delivery", description: "Fast delivery to crew located at the Amador Causeway area, including marinas and crew facilities." },
  { icon: "🏨", title: "Hotel Delivery", description: "Products and services delivered directly to crew hotels across Panama City and Colon." },
  { icon: "🏗️", title: "Port & Terminal Coordination", description: "Deliveries coordinated with port security and terminal schedules for seamless handover." },
  { icon: "🚤", title: "Launch Boat Operations", description: "Connected with Panama Marine Solutions launch boat operations for direct vessel delivery at anchorage." },
];

export default function AnchorageDeliveryPage() {
  return (
    <ServicePageLayout
      title="Vessel & Anchorage Delivery"
      subtitle="Delivery to vessels, anchorages, ports, and crew locations across Panama."
      intro="Nautic Support delivers directly to your vessel at anchorage, your hotel, or any crew location in Panama. As a division of Panama Marine Solutions, we leverage our own launch boat operations for reliable anchorage deliveries on both the Pacific and Atlantic sides of the Canal."
      items={items}
    />
  );
}
