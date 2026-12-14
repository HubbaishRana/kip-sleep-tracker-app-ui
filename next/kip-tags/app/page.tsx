/*! Tags · Next.js page · Motionmart · Kip pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put KipTags.tsx and kip-tags.ts in components/kip/.
// KipTags starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import KipTags from '@/components/kip/KipTags';

export default function Page() {
  return (
    <main>
      <KipTags />
    </main>
  );
}
