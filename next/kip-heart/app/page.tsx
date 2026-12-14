/*! Heart · Next.js page · Motionmart · Kip pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put KipHeart.tsx and kip-heart.ts in components/kip/.
// KipHeart starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import KipHeart from '@/components/kip/KipHeart';

export default function Page() {
  return (
    <main>
      <KipHeart />
    </main>
  );
}
