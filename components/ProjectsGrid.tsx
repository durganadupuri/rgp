const projects = [
  {
    label: "DTCP Layouts",
    title: "Residential & Agro-Based Layouts",
    description:
      "Support in planning and executing DTCP-compliant layouts that are suitable for residential and agro-based development.",
    details: [
      "Plot planning and basic concept layouts",
      "Coordination with technical consultants and surveyors",
      "Infrastructure elements like approach roads and utilities (through partners)",
    ],
  },
  {
    label: "Industrial Sheds",
    title: "Sheds for Agro & Allied Units",
    description:
      "Project coordination for industrial and semi-industrial sheds suited for cold storage, processing units and allied businesses.",
    details: [
      "Basic planning support for shed sizing and layout",
      "Coordinating with structural and civil engineers",
      "Aligning sheds with intended agro / food operations",
    ],
  },
  {
    label: "Integrated Farm Projects",
    title: "Land, Crops & Poultry Integration",
    description:
      "Farm projects that combine land development, crop planning and poultry / livestock operations for better utilization.",
    details: [
      "Farm layout and resource planning",
      "Identifying suitable crop and poultry combinations",
      "Basic project documentation and monitoring",
    ],
  },
  {
    label: "Export-Linked Facilities",
    title: "Infrastructure for Export Operations",
    description:
      "Projects designed to support export-ready production, including storage, basic processing and handling facilities.",
    details: [
      "Planning for storage and handling spaces",
      "Ensuring basic flow for export documentation and movement",
      "Coordination with buyers and logistics partners",
    ],
  },
  {
    label: "Rural & Community Projects",
    title: "Local Development-Oriented Work",
    description:
      "Projects that aim to improve rural livelihoods through better farming, infrastructure and market access.",
    details: [
      "Supporting farmer collectives and small clusters",
      "Connecting with buyers and processing units",
      "Basic planning for shared infrastructure",
    ],
  },
  {
    label: "Custom Project Support",
    title: "Tailored Assistance for New Ideas",
    description:
      "Every project is unique. RGP offers flexible support where we can add value through our experience and network.",
    details: [
      "Understanding project concept and objectives",
      "Suggesting practical steps and partners",
      "Providing ongoing coordination where needed",
    ],
  },
];

export default function ProjectsGrid() {
  return (
    <section className="pb-12 md:pb-16">
      <div className="grid gap-5 md:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.title}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/40"
          >
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-green-700 dark:text-green-300">
                {project.label}
              </p>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                {project.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {project.description}
              </p>
              <ul className="mt-2 space-y-1 text-xs text-slate-800 dark:text-slate-200">
                {project.details.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
