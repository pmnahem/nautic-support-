const steps = [
  {
    number: "1",
    title: "Send Your Request",
    description: "Message us on WhatsApp with what you need, your location, and any details.",
  },
  {
    number: "2",
    title: "We Confirm Details",
    description: "We confirm availability, pricing, and estimated delivery time.",
  },
  {
    number: "3",
    title: "We Deliver",
    description: "We coordinate delivery to your hotel, Amador, port, or anchorage.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-[#0a2540] mb-4">How It Works</h2>
        <p className="text-gray-600 mb-12">Three simple steps to get what you need in Panama.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.number} className="relative">
              <div className="w-16 h-16 rounded-full bg-cyan-50 text-cyan-600 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {s.number}
              </div>
              <h3 className="font-semibold text-[#0a2540] text-lg mb-2">{s.title}</h3>
              <p className="text-gray-600 text-sm">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
