export default function ContactForm() {
  return (
    <section className="pb-12 md:pb-16">
      <div className="grid gap-8 md:grid-cols-2">
        {/* Form */}
        <form
          method="POST"
          action="#"
          className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/40"
        >
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Full Name
            </label>
            <input
              type="text"
              required
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-green-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Email Address
            </label>
            <input
              type="email"
              required
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-green-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Phone Number
            </label>
            <input
              type="tel"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-green-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              placeholder="+91 XXXXX XXXXX"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Message
            </label>
            <textarea
              rows={4}
              required
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-green-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              placeholder="Tell us about your requirement..."
            />
          </div>

          <button
            type="submit"
            className="rounded-lg bg-green-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-green-500"
          >
            Send Enquiry
          </button>

          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            This is a static form. We’ll connect it to email delivery later.
          </p>
        </form>

        {/* Contact Info */}
        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/40">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
            Business Enquiries
          </h2>

          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <p>
              📍 Operations across agriculture, poultry, exports and
              infrastructure projects.
            </p>
            <p>📞 Phone: +91 XXXXX XXXXX</p>
            <p>📧 Email: info@rgpswaadhfarms.com</p>
            <p>
              ⏰ Working Hours: Monday – Saturday, 9:30 AM – 6:30 PM
            </p>
          </div>

          <div className="pt-3 text-xs text-slate-500 dark:text-slate-400">
            You can use this section to show your registered office address,
            branch locations or a simple Google Maps embed later.
          </div>
        </div>
      </div>
    </section>
  );
}
