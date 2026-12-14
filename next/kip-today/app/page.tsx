/*! Today · Next.js page · Motionmart · Kip pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put KipToday.tsx and kip-today.ts in components/kip/.
// KipToday starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import KipToday from '@/components/kip/KipToday';

export default function Page() {
  return (
    <main>
      <KipToday />
    </main>
  );
}
