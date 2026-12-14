/*! You · Next.js page · Motionmart · Kip pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put KipYou.tsx and kip-you.ts in components/kip/.
// KipYou starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import KipYou from '@/components/kip/KipYou';

export default function Page() {
  return (
    <main>
      <KipYou />
    </main>
  );
}
