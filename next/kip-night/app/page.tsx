/*! Last night · Next.js page · Motionmart · Kip pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put KipNight.tsx and kip-night.ts in components/kip/.
// KipNight starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import KipNight from '@/components/kip/KipNight';

export default function Page() {
  return (
    <main>
      <KipNight />
    </main>
  );
}
