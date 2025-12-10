const farmItems = [
  {
    label: "Land & Layouts",
    title: "Agricultural Land Development",
    description:
      "Helping landowners and farmers plan and develop their land for efficient and sustainable agriculture.",
    points: [
      "Basic land assessment and planning",
      "Farm road and plot layout concepts",
      "Infrastructure like borewells and fencing (through partners)",
    ],
  },
  {
    label: "Crop Planning",
    title: "Practical Crop Strategies",
    description:
      "Guidance on cropping patterns suited to local conditions and market opportunities.",
    points: [
      "Identifying suitable crops and combinations",
      "Aligning cropping with resources and water availability",
      "Basic market-linked planning where possible",
    ],
  },
  {
    label: "Poultry Projects",
    title: "Sheds & Operations",
    description:
      "Support for planning and basic execution of poultry sheds and related farm structures.",
    points: [
      "Shed sizing and layout ideas",
      "Basic ventilation and orientation guidance",
      "Linking poultry units with overall farm plan",
    ],
  },
  {
    label: "Farm Monitoring",
    title: "Ongoing Oversight",
    description:
      "Helping owners track the progress of farm and poultry operations through structured updates.",
    points: [
      "Periodic updates on key activities",
      "Flagging issues that need decisions",
      "Coordinating with on-ground teams",
    ],
  },
  {
    label: "Farmer & Staff Support",
    title: "On-Ground Team Enablement",
    description:
      "Assisting farm teams with basic systems and clarity on roles to improve daily operations.",
    points: [
      "Simple processes and checklists",
      "Clarity on responsibilities",
      "Connecting with technical advisors when needed",
    ],
  },
  {
    label: "Integrated Farm Models",
    title: "Combining Crops, Poultry & More",
    description:
      "Exploring integrated farm models that can improve utilization of land, water and infrastructure.",
    points: [
      "Multi-activity planning on the same land",
      "Aligning crops, poultry and other units",
      "Documenting learnings for future projects",
    ],
  },
];

export default function FarmGrid() {
  return (
    <section className="pb-12 md:pb-16">
      <div className="grid gap-5 md:grid-cols-3">
        {farmItems.map((item) => (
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
