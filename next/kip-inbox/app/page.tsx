/*! Insights · Next.js page · Motionmart · Kip pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put KipInbox.tsx and kip-inbox.ts in components/kip/.
// KipInbox starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import KipInbox from '@/components/kip/KipInbox';

export default function Page() {
  return (
    <main>
      <KipInbox />
    </main>
  );
}
