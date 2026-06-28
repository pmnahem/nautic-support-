import type { Metadata } from "next";
import ServicePageLayout from "@/components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Crew Laundry Services in Panama | Nautic Support",
  description:
    "Laundry pickup and delivery for crew in Panama. Hotel coordination, crew change support, and emergency laundry services. 24/7 availability.",
};

const items = [
  { icon: "👕", title: "Laundry Pickup & Delivery", description: "We pick up, wash, and deliver your laundry to your hotel, vessel, or crew location." },
  { icon: "🏨", title: "Hotel Coordination", description: "We coordinate with your hotel to ensure laundry is ready when you need it." },
  { icon: "🔄", title: "Crew Change Support", description: "Laundry services timed around crew changes so departing and arriving crew are taken care of." },
  { icon: "⚡", title: "Emergency Laundry Requests", description: "Need laundry done urgently? We handle rush orders and same-day turnaround when possible." },
  { icon: "🕐", title: "24/7 Coordination", description: "Laundry coordination available around the clock to match your vessel schedule and transit times." },
];

export default function CrewLaundryPage() {
  return (
    <ServicePageLayout
      title="Laundry Services for Crew"
      subtitle="Pickup and delivery laundry service for seafarers in Panama."
      intro="Nautic Support coordinates laundry pickup and delivery for crew transiting Panama. Whether you are at a hotel, Amador, or waiting for crew change, we handle the logistics so you can focus on your schedule."
      items={items}
    />
  );
}
