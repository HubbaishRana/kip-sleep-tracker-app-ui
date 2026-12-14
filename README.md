# Kip: A sleep and recovery app for a smart ring, where every number comes from one real night

[![Kip demo: Today](media/kip.jpg)](https://motionmart.store/p/kip/kip-today)

Twelve screens for a sleep and recovery app that pairs with a smart ring, dark first (it is read at night and first thing in the morning, and stays amber so no blue reaches you before bed) with a designed light theme. One sleeper in London, one night minute by minute and 14 nights of history feed every screen, so the readiness score, the sleep score, the ribbon, the heart charts, the trends, the insights and the lock screen all agree. Today puts readiness on an instrument scale with the contributor that moved it most, and last night as a ribbon of sleep stages (rounded blocks on four rows joined by hairlines). Last night stacks the stages with heart rate, HRV and skin temperature on one time axis: drag anywhere and every chart and the readout show that minute, from 03:38 in deep sleep at 46 bpm to waking. Readiness lists its seven contributors against your two-week baseline and is their mean, so it adds up. Heart shows the overnight curve with its lowest point and 14 nights against your average. Trends draws two weeks as a sleep log, each night a bar from bed to getting up on one axis, and says plainly when a month has too few nights. Bedtime is a 24-hour dial with two handles on 5-minute detents; time in bed, likely sleep, debt and wind-down update together. Also: wind-down with a live countdown and steps whose reasons come from your nights, a lock screen Live Activity and widgets, tags with their measured effect on HRV, sleep and resting heart, the ring with battery days and sync, insights with swipe to dismiss and Undo, and profile and settings. No splash. Keyboard and screen reader ready, reduced motion, no dependencies.

Live demos of every component, with a colour picker: **[motionmart.store/p/kip](https://motionmart.store/p/kip)**

Comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS, Motion. Zero dependencies. MIT licensed.

## Screens

| Screen | What it does |
|---|---|
| [Today](https://motionmart.store/p/kip/kip-today) | Readiness on an instrument scale, the contributor that moved it most, and last night as a ribbon of sleep stages, all from one night of data. |
| [Last night](https://motionmart.store/p/kip/kip-night) | Scrub across the night and the stages, heart rate, HRV and skin temperature all show that minute. |
| [Readiness](https://motionmart.store/p/kip/kip-readiness) | Seven contributors with their values, scores and change against your two-week average; readiness is their mean, so it adds up. |
| [Heart](https://motionmart.store/p/kip/kip-heart) | Overnight heart rate with its lowest point, HRV with its peak, and 14 nights against your average. |
| [Trends](https://motionmart.store/p/kip/kip-trends) | Two weeks as a sleep log, each night a bar from bed to getting up on one axis, with averages and an honest empty state for longer ranges. |
| [Bedtime](https://motionmart.store/p/kip/kip-bedtime) | Drag bed and wake round a 24-hour dial with 5-minute detents; time in bed, likely sleep, debt and wind-down update together. |
| [Wind down](https://motionmart.store/p/kip/kip-winddown) | A countdown to lights out and four steps to tick off, each with the reason from your own nights. |
| [Lock screen](https://motionmart.store/p/kip/kip-lock) | Wind-down as a Live Activity counting to lights out, with tonight and readiness widgets in warm amber. |
| [Tags](https://motionmart.store/p/kip/kip-tags) | Tag the evening and see what each tag really did to your HRV, sleep and resting heart over 14 nights. |
| [Ring](https://motionmart.store/p/kip/kip-ring) | Battery with days left, sync with progress, find my ring, finger, size and firmware. |
| [Insights](https://motionmart.store/p/kip/kip-inbox) | What Kip noticed, worked out from your nights, newest first, with swipe to dismiss and Undo. |
| [You](https://motionmart.store/p/kip/kip-you) | Ring, sleep goal, reminders, units, health sharing, privacy, export and delete as a grouped list. |

Each one has its own live demo on the store; click its name.

## Use it

Every component is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the component folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder. No packages to install. |
| `next/` Next.js (App Router) | Put both component files in components/. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder. No packages to install. |
| `html/` HTML/CSS/JS | Save both files side by side and open index.html. No build step. |
| `tailwind/` Tailwind CSS v4 | Copy the files, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion. |

With the shadcn CLI:

```bash
npx shadcn@latest add https://motionmart.store/r/kip-today.json
```

## Colour

The default accent is `#e8a15a`. Set `--kip-accent` (and `--kip-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --kip-accent: #c9c3f0;
}
```

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Kip is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.
