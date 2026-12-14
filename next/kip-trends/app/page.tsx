/*! Trends · Next.js page · Motionmart · Kip pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put KipTrends.tsx and kip-trends.ts in components/kip/.
// KipTrends starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import KipTrends from '@/components/kip/KipTrends';

export default function Page() {
  return (
    <main>
      <KipTrends />
    </main>
  );
}
