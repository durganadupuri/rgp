// components/AboutHero.tsx
export default function AboutHero() {
  return (
    <section className="py-10 md:py-14">
      <div className="space-y-4 md:space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-green-600 dark:text-green-400">
          About RGP
        </p>
        <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl dark:text-slate-50">
          RGP Swaadh Farms – building sustainable value across agriculture,
          exports and infrastructure.
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          RGP is a diversified organization working across modern agriculture,
          poultry farming, food processing & exports, DTCP land development and
          infrastructure projects. We focus on long-term, sustainable growth for
          farmers, buyers, investors and development partners.
        </p>
      </div>
    </section>
  );
}
