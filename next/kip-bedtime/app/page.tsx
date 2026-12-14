/*! Bedtime · Next.js page · Motionmart · Kip pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put KipBedtime.tsx and kip-bedtime.ts in components/kip/.
// KipBedtime starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import KipBedtime from '@/components/kip/KipBedtime';

export default function Page() {
  return (
    <main>
      <KipBedtime />
    </main>
  );
}
