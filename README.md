<div align="center">

<img src="public/logo.svg" width="104" height="104" alt="Hidayah" />

# Hidayah

**هداية**

Prayer times for where you are, the Hijri calendar, the whole Quran in Arabic,
English and Urdu with tafsir and recitation, the major Hadith collections, and
step by step guides to the basics of Muslim life.

[![License: all rights reserved](https://img.shields.io/badge/License-All_rights_reserved-D4AF37?style=flat-square)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-087EA4?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Tests](https://img.shields.io/badge/tests-45%20passing-1F6B53?style=flat-square&logo=vitest&logoColor=white)](#testing)
[![Contrast](https://img.shields.io/badge/WCAG%20AA-90%20checks-1F6B53?style=flat-square)](#contrast)
[![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8?style=flat-square&logo=pwa&logoColor=white)](#the-prayer-alarm)
[![Deploy on Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/new)

`quran` &nbsp;·&nbsp; `prayer-times` &nbsp;·&nbsp; `salah` &nbsp;·&nbsp; `namaz` &nbsp;·&nbsp; `hijri-calendar` &nbsp;·&nbsp; `tafsir` &nbsp;·&nbsp; `adhan` &nbsp;·&nbsp; `qibla` &nbsp;·&nbsp; `nextjs` &nbsp;·&nbsp; `pwa` &nbsp;·&nbsp; `web-push` &nbsp;·&nbsp; `islamic-app`

</div>

## Before you rely on it

Hidayah follows the Hanafi method where the schools of law differ. It was put
together with care, but there may still be mistakes in the code or in the
content: a translation, a transliteration, a recording or a calculated time. Use it as a reference and check anything that matters with a
scholar you trust. Nothing in it is a fatwa.

If you find a mistake, please [open an issue](https://github.com/Abudora-0/Hidayah/issues).

## Contents

- [Features](#features)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [The prayer alarm](#the-prayer-alarm)
- [Accuracy](#accuracy)
- [Design](#design)
- [Data sources](#data-sources)
- [Project structure](#project-structure)
- [Scripts](#scripts)
- [Testing](#testing)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Licence](#licence)

## Features

### Prayer

| Feature | What it does |
| --- | --- |
| Prayer times | Worked out on your device from your coordinates. Twelve calculation authorities, Hanafi or Shafi Asr (Hanafi by default), and correct behaviour at high latitudes and inside the polar circle. |
| Countdown | A dial that fills as the next prayer gets closer, with the whole day's timeline beside it. |
| Prayer alarm | Tells you when a prayer begins, even with the site closed. See [the prayer alarm](#the-prayer-alarm). |
| Qibla compass | The bearing to the Kaaba. It follows your device compass where the browser allows that. |
| Hijri calendar | A month in Hijri and Gregorian together, marking Ramadan, both Eids, Ashura, Laylat al Qadr, Arafah, the white days and more. |
| Tracker and tasbih | Mark each prayer as prayed and see your streak. The dhikr counter keeps the 33/33/34 cycle, istighfar and salawat between visits. |

### Reading

| Feature | What it does |
| --- | --- |
| Quran | All 114 surahs in the IndoPak script, with ten English and eight Urdu translations and an introduction to each surah. |
| Surah or para | Read one surah, or any of the thirty paras straight across surah boundaries. Pick up where you stopped and bookmark any ayah. |
| Two reading modes | Study sets out each ayah with its translation. Mushaf runs the Arabic together as a printed copy does, with everything else behind a tap. |
| Word by word | In study mode, put the English or Urdu meaning under each word. Tap a word to hear it. The meanings and translations grow with the reading size. |
| Recitation | Seven reciters, repeat, and a highlight on the ayah being read. A para plays on from one surah into the next. |
| Save as PDF | Save a surah or a whole para through your browser's print window, in the same Arabic font, to read offline. |
| Tafsir | Commentary on each ayah in English and Urdu, including Ibn Kathir and Bayan ul Quran. |
| Hadith | Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasai, Ibn Majah, Muwatta Malik and three collections of forty, chapter by chapter. Search in Arabic, English or Urdu. |
| Search | Search the Quran translations and jump to the ayah. |

### Guide

The guide is in English and Urdu and covers the testimony of faith, the six
kalimas, wudu, ghusl, tayammum, how to pray, the short surahs recited in
prayer, the Friday, Eid, travel and funeral prayers, fasting, Zakat, Hajj and
everyday duas.

The instructions are written out, without pictures, so that no drawing can
teach a posture or a step wrongly. Surahs play verse by verse, and most duas
and kalimas have a recording so you can check your pronunciation. Where no
recording matches the words on screen, such as Dua al Qunut and the sixth
kalima, the page leaves it out rather than play different words.

The site has three themes (Emerald, Lapis and Ink), each in dark and light.
Prayer times are calculated on your device. The Quran pages are not stored for
offline reading, so save a surah or para as PDF if you want it without a
connection.

## Getting started

You need **Node 20.9 or newer**.

```bash
git clone https://github.com/Abudora-0/Hidayah.git
```

```bash
cd Hidayah && npm install && npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

You don't have to configure anything. Every environment variable is optional.
Without them the whole app runs, and the only difference is that the prayer
alarm fires only while the site is open in a tab.

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you need. All of these are
for background notifications, the one feature the browser cannot do alone.

| Variable | Required for | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | Web Push | Generate with `npm run generate-vapid`. Safe to expose. |
| `VAPID_PRIVATE_KEY` | Web Push | Keep secret. Never commit it. |
| `VAPID_SUBJECT` | Web Push | A `mailto:` address that push services can contact. |
| `UPSTASH_REDIS_REST_URL` | Storing subscriptions | From [Upstash](https://console.upstash.com). |
| `UPSTASH_REDIS_REST_TOKEN` | Storing subscriptions | From the same Upstash database. |
| `QSTASH_URL` | Scheduling notifications | The endpoint for your QStash region. Needed if you chose the US region, since the client defaults to the EU endpoint. |
| `QSTASH_TOKEN` | Scheduling notifications | From the QStash tab in the Upstash console. |
| `QSTASH_CURRENT_SIGNING_KEY` | Verifying callbacks | Required, or the delivery route rejects everything. |
| `QSTASH_NEXT_SIGNING_KEY` | Verifying callbacks | Used during Upstash key rotation. |
| `NEXT_PUBLIC_SITE_URL` | Scheduling notifications | The public origin, used to build the callback URL. |
| `CRON_SECRET` | Guarding the cron route | You create this. Vercel does not generate it, it only forwards it once it exists. Without it, `/api/cron/schedule` can be called by anyone. |

> Pick one QStash region and take all four QStash values from it. The token and
> signing keys differ per region. If you mix them, every callback fails
> signature verification and the sending side shows no error.

Generate a VAPID key pair with:

```bash
npm run generate-vapid
```

## The prayer alarm

A browser notifies you reliably in the background only if the site is installed
and push is allowed. Two platform limits shape how Hidayah does it.

- Vercel's Hobby plan allows one cron run a day, and it can drift by up to an
  hour. Checking every minute for who is due is not possible, and a more
  frequent cron expression fails at deploy time.
- QStash accepts a delayed message up to seven days ahead and delivers it at an
  exact time.

So the cron never sends a notification. It only queues them.

```
Daily cron  ->  /api/cron/schedule
                  for each subscriber:
                    work out their coming prayer times with adhan
                    hand each one to QStash, pinned to its exact instant
                             |
                QStash calls back at the exact minute
                             v
                /api/push/fire  ->  Web Push to that subscriber
                             v
                Service worker shows the notification
```

This is free, fits the Hobby plan, and is more precise than a cron every minute
would be, because the drift changes only when the work is queued, not when the
notification arrives.

- The cron covers a rolling window a little longer than a day, so nothing falls
  between two runs. Each prayer is claimed in Redis before it is queued, so the
  overlap never notifies anyone twice.
- The delivery route verifies the QStash signature. It is a public URL, and
  without that check anyone could notify any subscriber at any time.
- Times are worked out for each subscriber's own calendar day, in their time
  zone rather than the server's.
- Your coordinates leave your device only if you turn this on, because the
  server needs them when no browser is running. Turning it off deletes them.

Without the Upstash and VAPID variables, the app falls back to an alarm in the
open tab and tells you so.

### The alarm sound

No adhan recording is included. Those recordings are someone's work, their
licences vary, and the public servers for them were rate limited and
unreliable. The default is a short chime made in the browser.

To use a real adhan, put an audio file at `public/adhan.mp3`. It is picked up
automatically, and the chime remains the fallback.

## Accuracy

Prayer times are calculated on your device with
[adhan](https://github.com/batoulapps/adhan-js), so they work offline and are
never rate limited. The settings screen has a **Check against Aladhan** button
that compares today's times with the Aladhan API for the same authority and
madhab and shows the difference in minutes.

For Lahore with the Karachi authority and Hanafi Asr, the two agree within a
minute on all six times, which is rounding.

Hijri dates come from `Intl` with the Umm al Qura calendar, which ships with the
runtime. They were checked against Aladhan for the start of Ramadan, both Eids
and other dates, and all matched.

> The Umm al Qura calendar is calculated, not sighted. Your local announcement
> of Ramadan or Eid may fall a day either side, and the calendar says so on
> screen.

## Design

The mark is a girih tile, the outlined interlaced star of Islamic strapwork.
Because it is made of lines, the same geometry appears across the interface: in
the section rules, the ayah number rosettes, the quarter marks on the
countdown dial, the faint lattice behind the hero panels and the `unwan` panel
that opens each surah.

The colours come from Quran manuscript illumination.

| Theme | Dark | Accent |
| --- | --- | --- |
| Emerald (default) | `#06231C` | `#D4AF37` |
| Lapis | `#0B1A2F` | `#C9A227` |
| Ink | `#121212` | `#B08D57` |

Arabic is set in Indopak Nastaleeq, Urdu in Jameel Noori Nastaleeq with the
line height Nastaliq needs, and headings in Reem Kufi. Both Nastaleeq fonts are
served with the app, so nobody has to install them. The Urdu font is large and
downloads only when Urdu is on screen.

Every control is themed: scrollbars, inputs, the range slider, checkboxes,
radios, the focus ring, text selection, and a custom listbox in place of the
native `select`. All motion respects `prefers-reduced-motion`.

Dropdowns go through one `Popover` component that portals to the body and
positions itself from the trigger. A panel rendered in place would be trapped
by any parent with a transform and clipped by any parent with
`overflow: hidden`. It also opens upward when there is no room below.

## Data sources

Hidayah is built on other people's work.

| Source | Used for |
| --- | --- |
| [Aladhan](https://aladhan.com) | Checking prayer times and Hijri dates |
| [Quran.com](https://quran.com) | The IndoPak Arabic text, word by word meanings and word audio, and the surah introductions from Maududi's Tafhim ul Quran |
| [Al Quran Cloud](https://alquran.cloud) | The English and Urdu translations |
| [spa5k/tafsir_api](https://github.com/spa5k/tafsir_api) | Tafsir editions, over jsDelivr |
| [fawazahmed0/hadith-api](https://github.com/fawazahmed0/hadith-api) | The Hadith collections, over jsDelivr |
| [Islamic Network](https://islamic.network) | Recitation audio for each ayah |
| [Hisn al Muslim](https://www.hisnmuslim.com) | Recordings of the duas |
| [Wikimedia Commons](https://commons.wikimedia.org) | Recordings of the third to fifth kalimas by Hawk786, under CC BY 3.0 and CC BY-SA 3.0 |
| [adhan](https://github.com/batoulapps/adhan-js) | Prayer time and Qibla calculations |

## Project structure

```
src/
  app/                    routes, API handlers, manifest and icons
    quran/[surah]         the reader, in study or mushaf mode
    quran/juz/[juz]       a whole para, across surah boundaries
    quran/search          search the translations
    hadith                the collections, their chapters and search
    guide                 the step by step guides
    tasbih                the dhikr counter
    api/cron/schedule     the daily queueing run
    api/push/fire         QStash callback that sends one notification
    api/hadith/search     search across the Hadith collections
  components/
    ornament/             the girih SVG library
    prayer/               countdown, timeline, Qibla, alarm
    quran/                surah index, reader, audio, tafsir, PDF
    hadith/               book and chapter lists, reader, search
    guide/                guide pages and the passage player
    calendar/             the Hijri month grid
    settings/             preferences and the Aladhan check
    tasbih/               the dhikr counter
    ui/                   popover, themed select, toggle, counter, switcher
  data/                   editions, reciters, occasions, cities, Hadith books
    guide/                guide content, one file per subject, and its audio
  lib/                    prayer, hijri, quran, hadith, push, theme, settings
scripts/
  check-no-emdash.mjs     lint rule described below
  generate-vapid.mjs      Web Push key generation
  generate-hadith-index.mjs  rebuilds the Hadith chapter index
```

## Scripts

| Script | Does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint plus the em dash check |
| `npm run typecheck` | Route type generation and `tsc --noEmit` |
| `npm run test` | Vitest |
| `npm run check:contrast` | Check colour contrast in all six palettes |
| `npm run check` | Lint, typecheck, test and contrast together |
| `npm run generate-vapid` | Print a new VAPID key pair |

`npm run lint` includes `scripts/check-no-emdash.mjs`, which fails if an em dash
appears anywhere in the source. The house style uses a comma, colon or full
stop instead.

## Testing

```bash
npm run test
```

45 tests cover the parts most likely to break without anyone noticing:

- Arabic text helpers, so a copied ayah carries no marks that only the IndoPak
  font can draw.
- Hadith search, which matches Arabic and Urdu however they are vowelled or
  spelled.
- Hijri conversion, against dates confirmed with Aladhan, plus a round trip of
  every Hijri month across eleven years.
- The prayer schedule, including the rollover to tomorrow's Fajr after Isha,
  the window that reaches back to yesterday's Isha before dawn, and the later
  Hanafi Asr.

One of these tests found a real bug: inside the polar circle `adhan` returns
`NaN` for every prayer time unless `polarCircleResolution` is set.

### Contrast

```bash
npm run check:contrast
```

Three themes, each dark and light, make six palettes, too many to check by eye.
This script checks every colour pairing the interface uses against WCAG AA,
4.5 for text and 3.0 for the edges of controls, and fails if any pair is short.

On its first run it found hint text between 3.1 and 4.5 against its background
in every theme, and one theme whose dark gold needed light text on gold fills
while the other five needed dark. All 90 pairings pass now.

## Deployment

The app is built for Vercel.

1. Push the repository to GitHub and import it at
   [vercel.com/new](https://vercel.com/new). No build settings are needed.
2. For background notifications, add the variables above under **Settings,
   Environment Variables**, and set `NEXT_PUBLIC_SITE_URL` to the deployed
   origin.
3. The daily cron in `vercel.json` is picked up automatically. The Hobby plan
   runs it once a day, which is all this design needs.

Surah pages are rendered on first request and then cached. Building all 114 in
advance sends that many requests at once to a free API, which rate limits them
and fails the build.

## Contributing

Issues and pull requests are welcome, on the terms in
[CONTRIBUTING.md](CONTRIBUTING.md). Before you open a pull request:

```bash
npm run check
```

Please keep the two house rules: no em dashes anywhere, and every control stays
themed.

## Licence

© 2026 Muhammad Abdullah. All rights reserved. You may read the code and run it for your own use. Publishing or selling it needs written permission. See [LICENSE](LICENSE).

The Quran text, translations, tafsir, Hadith and recordings belong to their
publishers and reciters and are served from the sources listed above. The fonts
in `src/app/fonts`, Indopak Nastaleeq by QuranWBW and Jameel Noori Nastaleeq,
belong to their authors. That licence covers this application, not that
material.

<div align="center">

<sub>رَبِّ زِدْنِي عِلْمًا</sub>

</div>
