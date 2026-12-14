/*! Ring · Next.js page · Motionmart · Kip pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put KipRing.tsx and kip-ring.ts in components/kip/.
// KipRing starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import KipRing from '@/components/kip/KipRing';

export default function Page() {
  return (
    <main>
      <KipRing />
    </main>
  );
}
