import Hero from "./Hero";
import CTAWhatsApp from "./CTAWhatsApp";

interface ServiceItem {
  icon: string;
  title: string;
  description: string;
}

interface ServicePageLayoutProps {
  title: string;
  subtitle: string;
  intro: string;
  items: ServiceItem[];
  note?: string;
}

export default function ServicePageLayout({ title, subtitle, intro, items, note }: ServicePageLayoutProps) {
  return (
    <>
      <Hero title={title} subtitle={subtitle} showButtons={false} />
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <p className="text-gray-600 text-lg text-center max-w-3xl mx-auto mb-14">{intro}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center text-2xl mb-4">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-[#0a2540] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
          {note && (
            <p className="mt-10 text-center text-sm text-gray-500 italic">{note}</p>
          )}
        </div>
      </section>
      <CTAWhatsApp />
    </>
  );
}
