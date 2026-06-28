const areas = [
  { icon: "🚢", label: "Pacific Anchorage" },
  { icon: "⚓", label: "Atlantic Anchorage" },
  { icon: "🏖️", label: "Amador Causeway" },
  { icon: "🏨", label: "Hotels" },
  { icon: "🏗️", label: "Ports & Terminals" },
  { icon: "📍", label: "Crew Locations" },
];

export default function CoverageSection() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-[#0a2540] mb-4">Coverage Area</h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          We deliver and coordinate services across all major crew locations in Panama.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {areas.map((a) => (
            <div
              key={a.label}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex flex-col items-center gap-2"
            >
              <span className="text-3xl">{a.icon}</span>
              <span className="text-sm font-medium text-[#0a2540]">{a.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
