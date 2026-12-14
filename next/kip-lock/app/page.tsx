/*! Lock screen · Next.js page · Motionmart · Kip pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put KipLock.tsx and kip-lock.ts in components/kip/.
// KipLock starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import KipLock from '@/components/kip/KipLock';

export default function Page() {
  return (
    <main>
      <KipLock />
    </main>
  );
}
