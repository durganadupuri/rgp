// components/AboutOverview.tsx
export default function AboutOverview() {
  return (
    <section className="pb-12 md:pb-16">
      <div className="grid gap-6 md:grid-cols-3">
        {/* Company Overview */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/40">
          <h2 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
            Company Overview
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            RGP brings together agriculture, poultry, food processing, export
            operations, DTCP layouts and infrastructure projects under one
            integrated platform. Our teams work end-to-end – from planning and
            execution to project monitoring and support.
          </p>
        </div>

        {/* Vision */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/40">
          <h2 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
            Our Vision
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            To be a trusted partner in sustainable agriculture, food supply and
            infrastructure development, creating reliable opportunities for
            rural communities, entrepreneurs and global buyers.
          </p>
        </div>

        {/* Mission */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/40">
          <h2 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
            Our Mission
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            To design and execute practical, scalable projects in farming,
            exports and infrastructure – combining on-ground experience, strong
            compliance, and transparent operations for every stakeholder.
          </p>
        </div>
      </div>
    </section>
  );
}
