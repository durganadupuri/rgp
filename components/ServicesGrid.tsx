import Link from "next/link";

const services = [
  {
    title: "Farm & Land Development",
    description:
      "Planning, developing and managing agricultural land, including layout planning, irrigation and crop planning.",
    points: [
      "Land assessment & planning",
      "Farm layout and basic infrastructure",
      "Long-term development support",
    ],
    link: "/farms",
    linkLabel: "Explore Farm Division →",
  },
  {
    title: "Poultry Projects",
    description:
      "Design and execution of poultry sheds and operations to match commercial requirements and compliance.",
    points: [
      "Poultry shed planning & construction",
      "Basic environmental controls",
      "Operational guidance & coordination",
    ],
  },
  {
    title: "Food Processing & Exports",
    description:
      "Support for frozen and processed food products with a focus on export documentation and buyer needs.",
    points: [
      "Product and process guidance",
      "Export paperwork coordination",
      "Buyer communication support",
    ],
    link: "/export",
    linkLabel: "Visit Export Division →",
  },
  {
    title: "DTCP Layouts & Infrastructure",
    description:
      "DTCP-approved layouts, industrial sheds and basic infrastructure for agro-based and allied units.",
    points: [
      "DTCP layout planning support",
      "Industrial shed construction guidance",
      "Coordination with consultants & engineers",
    ],
    link: "/projects",
    linkLabel: "View Projects →",
  },
  {
    title: "Project Planning & Consulting",
    description:
      "High-level project planning, basic feasibility and documentation support for agriculture and infrastructure projects.",
    points: [
      "Concept & basic project reports",
      "Guidance on regulatory aspects",
      "Connecting with relevant partners",
    ],
  },
  {
    title: "Buyer & Investor Coordination",
    description:
      "Helping connect farmers, processors and infrastructure owners with buyers and investors where relevant.",
    points: [
      "Basic profiling of opportunities",
      "Introductions & coordination",
      "Support in ongoing communication",
    ],
  },
];

export default function ServicesGrid() {
  return (
    <section className="pb-12 md:pb-16">
      <div className="grid gap-5 md:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.title}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/40"
          >
            <div className="space-y-2">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                {service.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {service.description}
              </p>
              <ul className="mt-2 space-y-1 text-xs text-slate-800 dark:text-slate-200">
                {service.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
            </div>

            {service.link && service.linkLabel && (
              <div className="pt-3">
                <Link
                  href={service.link}
                  className="text-xs font-medium text-green-700 hover:text-green-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  {service.linkLabel}
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
