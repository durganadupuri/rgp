import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-4 text-center">
      {/* Your custom 404 image */}
      <div className="relative h-56 w-56 md:h-72 md:w-72">
        <Image
          src="/404.png"   // ✅ Make sure this matches your file name
          alt="Page not found"
          fill
          className="object-contain"
          priority
        />
      </div>

      {/* <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
        404 – Page Not Found
      </h1>

      <p className="max-w-md text-sm text-slate-600 dark:text-slate-300">
        The page you’re looking for doesn’t exist or may have been moved.
      </p> */}

      <Link
        href="/"
        className="rounded-lg bg-green-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-green-500"
      >
        Back to Home
      </Link>
    </main>
  );
}
