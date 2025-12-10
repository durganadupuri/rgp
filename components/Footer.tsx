export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-slate-300">
        <div className="grid gap-6 md:grid-cols-3">
          {/* Company info */}
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-100">
              RGP Swaadh Farms Pvt. Ltd.
            </h2>
            <p className="text-xs text-slate-400">
              Diversified agriculture, poultry, food processing, export, DTCP
              layouts and infrastructure projects.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Quick Links
            </h3>
            <ul className="space-y-1 text-xs text-slate-300">
              <li>About</li>
              <li>Services</li>
              <li>Projects</li>
              <li>Export Division</li>
              <li>Farm Division</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Contact snippet (we’ll refine later) */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Contact
            </h3>
            <p className="text-xs text-slate-300">
              For enquiries related to agriculture, poultry, food processing,
              export and infrastructure projects, please reach out via the
              contact page.
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-800 pt-4 text-[11px] text-slate-500">
          © {new Date().getFullYear()} RGP Swaadh Farms. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
