const exportItems = [
  {
    label: "Product Categories",
    title: "Frozen & Processed Products",
    description:
      "Support for frozen and processed agri and food products intended for export markets.",
    points: [
      "Frozen & value-added food items",
      "Agri-based raw and semi-processed products",
      "Custom product mapping based on buyer needs",
    ],
  },
  {
    label: "Quality & Compliance",
    title: "Standards for Export",
    description:
      "Helping stakeholders understand and align with basic quality and export requirements.",
    points: [
      "Awareness of buyer expectations and standards",
      "Basic guidance on hygiene and handling",
      "Coordination with processing and QA teams",
    ],
  },
  {
    label: "Documentation Support",
    title: "Paperwork & Procedures",
    description:
      "Assistance in handling the documentation chain for export shipments.",
    points: [
      "Support with invoices, packing lists & basic documents",
      "Coordination with CHA / logistics partners (through networks)",
      "Tracking key milestones in documentation flow",
    ],
  },
  {
    label: "Buyer Coordination",
    title: "Connecting Supply & Demand",
    description:
      "Bridging the gap between producers, processors and overseas buyers.",
    points: [
      "Sharing product profiles with buyers",
      "Clarifying queries on specifications and volumes",
      "Supporting ongoing communication during shipments",
    ],
  },
  {
    label: "Sourcing & Aggregation",
    title: "Building Consistent Supply",
    description:
      "Working with farms, processors and intermediaries to build reliable supply for export orders.",
    points: [
      "Coordinating with multiple suppliers where needed",
      "Helping plan production around export timelines",
      "Aligning supply with buyer requirements",
    ],
  },
  {
    label: "Long-Term Partnerships",
    title: "Stable, Repeat Business",
    description:
      "Focusing on repeat orders and stable relationships rather than one-time transactions.",
    points: [
      "Structured communication with buyers and suppliers",
      "Support for trial shipments and scale-up",
      "Transparent and long-term working approach",
    ],
  },
];

export default function ExportGrid() {
  return (
    <section className="pb-12 md:pb-16">
      <div className="grid gap-5 md:grid-cols-3">
        {exportItems.map((item) => (
          <div
            key={item.title}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/40"
          >
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-green-700 dark:text-green-300">
                {item.label}
              </p>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                {item.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
              <ul className="mt-2 space-y-1 text-xs text-slate-800 dark:text-slate-200">
                {item.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
