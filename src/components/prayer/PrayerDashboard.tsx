"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

import { GirihRule } from "@/components/ornament/GirihRule";
import { Wordmark } from "@/components/ornament/Wordmark";
import { CountdownRing } from "./CountdownRing";
import { LocationBar } from "./LocationBar";
import { PrayerAlarm } from "./PrayerAlarm";
import { PrayerTimeline } from "./PrayerTimeline";
import { QiblaCompass } from "./QiblaCompass";
import { useNow } from "@/lib/hooks";
import { formatHijri, formatHijriArabic, toHijriObservingSunset } from "@/lib/hijri";
import { locationStore, writeStoredLocation, type StoredLocation } from "@/lib/location";
import {
  formatTime,
  getPrayerSchedule,
  windowProgress,
  type PrayerKey,
} from "@/lib/prayer";
import { setAlarmForPrayer, useSettings } from "@/lib/settings";
import { useLanguage } from "@/lib/i18n";
import { OBLIGATORY_PRAYERS } from "@/lib/prayer";
import {
  currentStreak,
  dayKey,
  prayedOn,
  recentDays,
  togglePrayed,
  useReading,
} from "@/lib/reading";
import { ResumeCard } from "./ResumeCard";
import { PrayerStreak } from "./PrayerStreak";

export function PrayerDashboard() {
  const { t } = useLanguage();
  const settings = useSettings();
  const now = useNow();
  const location = useSyncExternalStore(
    locationStore.subscribe,
    locationStore.getSnapshot,
    locationStore.getServerSnapshot,
  );

  const handleLocationChange = useCallback((next: StoredLocation) => {
    writeStoredLocation(next);
  }, []);

  const schedule = useMemo(() => {
    if (!location || !now) return null;
    return getPrayerSchedule(
      location.latitude,
      location.longitude,
      { method: settings.prayer.method, madhab: settings.prayer.madhab },
      now,
    );
  }, [location, now, settings.prayer.method, settings.prayer.madhab]);

  const hijri = useMemo(() => {
    if (!now) return null;
    const maghrib = schedule?.entries.find((e) => e.key === "maghrib")?.time;
    return toHijriObservingSunset(now, maghrib);
  }, [now, schedule]);

  const onAlarmChange = useCallback((prayer: PrayerKey, enabled: boolean) => {
    setAlarmForPrayer(prayer, enabled);
  }, []);

  const reading = useReading();
  const today = dayKey();
  const prayed = prayedOn(reading, today);
  const streak = currentStreak(reading, OBLIGATORY_PRAYERS.length);
  const week = recentDays(reading, 7);

  if (!location) {
    return <LocationOnboarding onChange={handleLocationChange} />;
  }

  if (!schedule || !now || !hijri) {
    return <DashboardSkeleton />;
  }

  const progress = windowProgress(schedule.previousTime, schedule.next.time, now);
  const remainingMs = schedule.next.time.getTime() - now.getTime();

  const alarmOn = settings.alarm.prayers[schedule.next.key] ?? false;

  return (
    <div className="relative">
      <PrayerAlarm
        nextKey={schedule.next.key}
        nextTime={schedule.next.time}
        now={now}
        enabled={alarmOn}
        playSound={settings.alarm.playAdhan}
      />


      <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-col items-center gap-5 text-center">
          <div>
            <p className="font-kufi text-lg text-gold-ink sm:text-xl">
              {formatHijri(hijri)}
            </p>
            <p
              dir="rtl"
              lang="ar"
              className="font-quran mt-1 text-sm text-ink-faint"
            >
              {formatHijriArabic(hijri)}
            </p>
            <p className="mt-2 text-xs text-ink-faint">
              {new Intl.DateTimeFormat(undefined, {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              }).format(now)}
            </p>
          </div>

          <LocationBar location={location} onChange={handleLocationChange} />
        </div>

        <ResumeCard className="mt-8" />

        <GirihRule className="my-10" />

        <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:items-start lg:gap-14">
          <div className="hd-fade-up flex justify-center">
            <CountdownRing
              prayerKey={schedule.next.key}
              target={schedule.next.time}
              progress={progress}
              remainingMs={remainingMs}
              hour12={settings.display.hour12}
              isTomorrow={schedule.next.isTomorrow}
            />
          </div>

          <section aria-label="Prayer times for today">
            <PrayerTimeline
              prayed={prayed}
              onTogglePrayed={(prayer) => togglePrayed(prayer)}
              entries={schedule.entries}
              currentKey={schedule.currentKey}
              nextKey={schedule.next.key}
              hour12={settings.display.hour12}
              alarms={settings.alarm.prayers}
              onAlarmChange={onAlarmChange}
            />
          </section>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="hd-card flex flex-col items-center gap-4 p-6">
            <h2 className="font-kufi text-sm uppercase tracking-[0.24em] text-ink-faint">
              {t("prayer.qibla")}
            </h2>
            <QiblaCompass bearing={schedule.qibla} />
          </div>

          <div className="hd-card p-6">
            <h2 className="font-kufi text-sm uppercase tracking-[0.24em] text-ink-faint">
              {t("prayer.night")}
            </h2>
            <dl className="mt-5 flex flex-col gap-4">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-sm text-ink-dim">{t("prayer.middleOfNight")}</dt>
                <dd className="font-kufi tabular-nums text-gold-ink">
                  {formatTime(schedule.sunnah.middleOfTheNight, settings.display.hour12)}
                </dd>
              </div>
              <div className="hd-rule" />
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-sm text-ink-dim">{t("prayer.lastThird")}</dt>
                <dd className="font-kufi tabular-nums text-gold-ink">
                  {formatTime(schedule.sunnah.lastThirdOfTheNight, settings.display.hour12)}
                </dd>
              </div>
            </dl>
            <p className="mt-5 text-xs leading-relaxed text-ink-faint">
{t("prayer.tahajjudNote")}
            </p>
          </div>

          <div className="hd-card p-6">
            <h2 className="font-kufi text-sm uppercase tracking-[0.24em] text-ink-faint">
              {t("prayer.tracker")}
            </h2>
            <PrayerStreak
              streak={streak}
              week={week}
              total={OBLIGATORY_PRAYERS.length}
              todayCount={prayed.length}
            />
          </div>

          <div className="hd-card p-6 sm:col-span-2 lg:col-span-3">
            <h2 className="font-kufi text-sm uppercase tracking-[0.24em] text-ink-faint">
              {t("prayer.calculation")}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-dim">
{t("prayer.calculationNote")}
            </p>
            <div className="hd-rule my-4" />
            <p className="text-xs text-ink-faint">
{t("prayer.methodNote")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
      <div className="flex flex-col items-center gap-6">
        <div className="h-4 w-40 animate-pulse rounded-full bg-surface-2" />
        <div className="h-[260px] w-[260px] animate-pulse rounded-full bg-surface-2" />
        <div className="h-4 w-56 animate-pulse rounded-full bg-surface-2" />
      </div>
    </div>
  );
}

/* The four things the app does, shown once to someone who has not set a
   location yet. Drawn in the same line weight as the rest of the ornament. */
const OFFERINGS = [
  {
    key: "prayer",
    name: "nav.prayer",
    note: "welcome.prayerNote",
    // A mihrab arch, the niche a prayer faces.
    path: "M6 21V11a6 6 0 0 1 12 0v10M3.5 21h17",
  },
  {
    key: "quran",
    name: "nav.quran",
    note: "welcome.quranNote",
    path: "M12 6.6C10.4 5.1 8.4 4.6 6 4.6v12.8c2.4 0 4.4.5 6 2 1.6-1.5 3.6-2 6-2V4.6c-2.4 0-4.4.5-6 2zM12 6.6v12.8",
  },
  {
    key: "hadith",
    name: "nav.hadith",
    note: "welcome.hadithNote",
    // A bound book with its clasp.
    path: "M6 3.5h12v17H7.5A1.5 1.5 0 0 1 6 19zM6 18.5a1.5 1.5 0 0 1 1.5-1.5H18M9.5 8h5",
  },
  {
    key: "guide",
    name: "nav.guide",
    note: "welcome.guideNote",
    // A compass needle, for being shown the way.
    path: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM15.5 8.5l-2 5-5 2 2-5z",
  },
  {
    key: "tasbih",
    name: "nav.tasbih",
    note: "welcome.tasbihNote",
    path: "M4.5 15a7.5 7.5 0 0 1 15 0",
    beads: true,
  },
  {
    key: "calendar",
    name: "nav.calendar",
    note: "welcome.calendarNote",
    path: "M15.6 3.7a8.5 8.5 0 1 0 4.7 10.8 7 7 0 0 1-4.7-10.8z",
  },
] as const;

function LocationOnboarding({
  onChange,
}: {
  onChange: (location: StoredLocation) => void;
}) {
  const { t } = useLanguage();

  return (
    <div className="relative overflow-hidden">

      <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
        <Wordmark layout="stacked" size={40} />

        <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-dim">
          {t("welcome.tagline")}
        </p>

        <GirihRule className="my-9 w-full max-w-xs" />

        <h1 className="font-kufi text-2xl text-ink">{t("location.where")}</h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-dim">
          {t("location.whyNote")}
        </p>

        <div className="mt-8">
          <LocationBar location={null} onChange={onChange} />
        </div>

        <GirihRule className="my-11 w-full max-w-xs" compact />

        <h2 className="font-kufi text-[0.7rem] uppercase tracking-[0.24em] text-ink-faint">
          {t("welcome.inside")}
        </h2>

        <ul className="mt-7 grid w-full grid-cols-1 gap-x-8 gap-y-7 text-start sm:grid-cols-2">
          {OFFERINGS.map((item) => (
            <li key={item.key} className="flex items-start gap-3.5">
              <span
                className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-gold"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="h-[1.15rem] w-[1.15rem]" fill="none">
                  <path
                    d={item.path}
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {"beads" in item && item.beads
                    ? [5.6, 12, 18.4].map((cx, at) => (
                        <circle
                          key={cx}
                          cx={cx}
                          cy={at === 1 ? 7.9 : 14.2}
                          r="1.5"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                      ))
                    : null}
                </svg>
              </span>
              <div className="min-w-0">
                <p className="font-kufi text-sm text-ink">{t(item.name)}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-faint">
                  {t(item.note)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
