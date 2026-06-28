interface HeroProps {
  title: string;
  subtitle: string;
  showButtons?: boolean;
}

export default function Hero({ title, subtitle, showButtons = true }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-br from-[#0a2540] via-[#0d3456] to-[#0a2540] text-white pt-32 pb-20 px-4 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">{title}</h1>
        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10">{subtitle}</p>
        {showButtons && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/WHATSAPP_NUMBER_HERE?text=Hello%20Nautic%20Support%2C%20I%20need%20crew%20support%20in%20Panama"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#1da851] transition-colors text-lg shadow-lg shadow-green-500/20"
            >
              Contact Us on WhatsApp
            </a>
            <a
              href="#services"
              className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors text-lg border border-white/20"
            >
              View Services
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
