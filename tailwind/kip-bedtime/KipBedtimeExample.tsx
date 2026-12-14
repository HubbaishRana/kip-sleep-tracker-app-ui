/*! Bedtime · Tailwind CSS example · Motionmart · Kip pack · © 2026 Motionmart. MIT License. */
// Place and size it with utility classes; its own styles are scoped, so Tailwind's reset leaves it alone.
// The pack colours from kip.css work on your own markup too, so the rest of the page matches.
import KipBedtime from './KipBedtime';

export default function KipBedtimeExample() {
  return (
    <section className="w-full">
      <KipBedtime className="block w-full" />
      <p className="mx-auto mt-6 max-w-prose px-4 text-sm text-neutral-500">
        Same colour as the component: <span className="rounded-md bg-kip-accent px-2 py-0.5 text-kip-ink">Kip</span>
      </p>
    </section>
  );
}
