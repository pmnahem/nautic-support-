import Link from "next/link";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  href: string;
}

export default function ServiceCard({ icon, title, description, href }: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group block bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-cyan-200 transition-all duration-300"
    >
      <div className="w-14 h-14 rounded-xl bg-[#0a2540]/5 flex items-center justify-center text-2xl mb-4 group-hover:bg-cyan-50 transition-colors">
        {icon}
      </div>
      <h3 className="font-semibold text-[#0a2540] text-lg mb-2">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      <span className="inline-block mt-4 text-cyan-600 text-sm font-medium group-hover:translate-x-1 transition-transform">
        Learn more &rarr;
      </span>
    </Link>
  );
}
