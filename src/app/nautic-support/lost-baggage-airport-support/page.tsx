import type { Metadata } from "next";
import ServicePageLayout from "@/components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Lost Baggage & Airport Support for Crew in Panama | Nautic Support",
  description:
    "Lost baggage follow-up, airport pickup coordination, and delivery to hotels or vessels for crew arriving in Panama. Fast support for travel delays.",
};

const items = [
  { icon: "🧳", title: "Lost Baggage Follow-Up", description: "We coordinate with airlines and the airport to track and recover your lost or delayed baggage." },
  { icon: "✈️", title: "Airport Pickup Coordination", description: "We arrange pickup of recovered baggage from Tocumen International Airport." },
  { icon: "🚗", title: "Delivery to Your Location", description: "Baggage delivered to your hotel, vessel agent, Amador, or any crew location in Panama." },
  { icon: "⏱️", title: "Travel Delay Support", description: "Assistance for crew dealing with flight cancellations, delays, or rebooking issues." },
];

export default function LostBaggagePage() {
  return (
    <ServicePageLayout
      title="Lost Baggage & Airport Support"
      subtitle="We help crew recover lost baggage and coordinate airport logistics in Panama."
      intro="Arriving in Panama without your luggage is stressful, especially when you need to join a vessel. Nautic Support handles baggage follow-up with airlines, coordinates airport pickups, and delivers recovered bags directly to your location."
      items={items}
    />
  );
}
