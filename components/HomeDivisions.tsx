import Link from "next/link";

export default function HomeDivisions() {
  return (
    <section className="py-6 md:py-10">
      <div className="space-y-4 md:space-y-6">
        <div className="max-w-xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
            What We Do
          </p>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50 md:text-2xl">
            Integrated agriculture, exports & infrastructure under one roof.
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300">
            RGP works across the full value chain – from farm-level production
            and poultry to processing, exports and land development. Each
            division is managed with a focus on quality, compliance and
            long-term value creation.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {/* Card 1 – Agriculture & Poultry */}
          <div className="space-y-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/40 p-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Agriculture & Poultry
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              Modern farming practices, poultry operations and integrated farm
              management for steady, scalable production.
            </p>
            <ul className="space-y-1 text-xs text-slate-800 dark:text-slate-200">
              <li>• Commercial crop cultivation</li>
              <li>• Poultry farming & sheds</li>
              <li>• Farm development & layouts</li>
            </ul>
            <Link
              href="/farms"
              className="inline-block text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300"
            >
              Explore Farm Division →
            </Link>
          </div>

          {/* Card 2 – Food Processing & Exports */}
          <div className="space-y-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/40 p-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Food Processing & Exports
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              Frozen and processed food products aligned to export requirements,
              with a focus on quality and buyer expectations.
            </p>
            <ul className="space-y-1 text-xs text-slate-800 dark:text-slate-200">
              <li>• Frozen & value-added products</li>
              <li>• Export documentation support</li>
              <li>• Buyer coordination & supply</li>
            </ul>
            <Link
              href="/export"
              className="inline-block text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300"
            >
              Visit Export Division →
            </Link>
          </div>

          {/* Card 3 – Land & Infrastructure */}
          <div className="space-y-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/40 p-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Land & Infrastructure
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              DTCP-layouts, land development and industrial sheds to support
              agro-based and allied businesses.
            </p>
            <ul className="space-y-1 text-xs text-slate-800 dark:text-slate-200">
              <li>• DTCP-approved layouts</li>
              <li>• Industrial shed construction</li>
              <li>• Project planning & consulting</li>
            </ul>
            <Link
              href="/projects"
              className="inline-block text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300"
            >
              View Projects →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
