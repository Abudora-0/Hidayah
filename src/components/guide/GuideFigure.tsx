"use client";

import type { FigureName } from "@/data/guide/types";
import { useLanguage } from "@/lib/i18n";
import type { Language } from "@/lib/i18n-shared";

const GOLD = "var(--gold)";

/** A rounded stroke, the building block of every figure. */
function Line({ d, width = 8, gold = false }: { d: string; width?: number; gold?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={gold ? GOLD : "currentColor"}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function Head({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={8} fill="currentColor" />;
}

function Drop({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y}c3 4.5 4.5 6.5 4.5 8.5a4.5 4.5 0 0 1-9 0c0-2 1.5-4 4.5-8.5z`}
      fill={GOLD}
    />
  );
}

const ground = <Line d="M8 95h84" width={1.5} />;

/* Prayer postures, seen from the side and facing right. */

const standingBody = (
  <>
    {ground}
    <Head x={48} y={14} />
    <Line d="M46 29v28" width={12} />
    <Line d="M46 59v31h9" />
  </>
);

const sittingBody = (
  <>
    {ground}
    <Head x={42} y={28} />
    <Line d="M40 43v28" width={12} />
    <Line d="M42 76l26 12H32l-5 2" />
  </>
);

/** A front view of the head, which the washing steps mark up. */
const face = (
  <>
    <circle cx={50} cy={46} r={27} fill="none" stroke="currentColor" strokeWidth={3} />
    <Line d="M23 40c-7 0-7 16 1 15M77 40c7 0 7 16-1 15" width={3} />
    <Line d="M40 71v17M60 71v17" width={3} />
  </>
);

const hand = (
  <>
    <Line d="M12 40v-20M19 38V13M26 38V12M33 40V17" width={5.5} gold />
    <rect x={9} y={36} width={27} height={24} rx={9} fill={GOLD} />
    <Line d="M36 52l9-11" width={5.5} gold />
  </>
);

const armShape = (
  <>
    <Line d="M32 14L20 70" width={11} />
    <Line d="M20 70l46-22" width={11} gold />
    <Line d="M66 48l17-10M68 52l20-7M65 44l13-14" width={5} gold />
    <circle cx={20} cy={70} r={8} fill={GOLD} />
  </>
);

type Figure = {
  art: (language: Language) => React.ReactNode;
  label: [string, string];
};

const FIGURES: Record<FigureName, Figure> = {
  takbir: {
    label: ["Hands raised", "ہاتھ اٹھانا"],
    art: () => (
      <>
        {standingBody}
        <Line d="M48 32l16 8-4-24" width={6} gold />
      </>
    ),
  },
  qiyam: {
    label: ["Standing, hands folded", "ہاتھ باندھ کر قیام"],
    art: () => (
      <>
        {standingBody}
        <Line d="M47 32l-2 24h15" width={6} gold />
      </>
    ),
  },
  qawmah: {
    label: ["Upright after bowing", "رکوع کے بعد سیدھا کھڑا ہونا"],
    art: () => (
      <>
        {standingBody}
        <Line d="M50 33l3 27" width={6} gold />
      </>
    ),
  },
  ruku: {
    label: ["Bowing, back level, hands on knees", "رکوع: کمر سیدھی، ہاتھ گھٹنوں پر"],
    art: () => (
      <>
        {ground}
        <Line d="M36 52l3 38h9" />
        <Line d="M38 50h32" width={12} />
        <Head x={83} y={50} />
        <Line d="M66 52L42 70" width={6} gold />
      </>
    ),
  },
  sajdah: {
    label: ["Prostration", "سجدہ"],
    art: () => (
      <>
        {ground}
        <Line d="M34 68l16 21H24l-4 3" />
        <Line d="M36 66l30 11" width={12} />
        <Head x={80} y={85} />
        <Line d="M64 77l-6 8 14 6" width={6} gold />
      </>
    ),
  },
  sitting: {
    label: ["Sitting", "بیٹھنا"],
    art: () => (
      <>
        {sittingBody}
        <Line d="M42 46l8 20 14 14" width={6} gold />
      </>
    ),
  },
  tashahhud: {
    label: ["Raising the index finger", "شہادت کی انگلی اٹھانا"],
    art: () => (
      <>
        {sittingBody}
        <Line d="M42 46l8 20 14 12" width={6} />
        <Line d="M65 76l9-9" width={4} gold />
      </>
    ),
  },
  salam: {
    label: ["Seen from behind: turn right, then left", "پیچھے سے منظر: پہلے دائیں، پھر بائیں"],
    art: () => (
      <>
        <Head x={50} y={32} />
        <Line d="M50 48v24" width={18} />
        <Line d="M28 84h44" width={12} />
        <Line d="M62 18c12 2 18 10 18 18m-6-5l6 6 5-7" width={3.5} gold />
        <Line d="M38 18c-12 2-18 10-18 18m6-5l-6 6-5-7" width={3.5} />
      </>
    ),
  },
  hands: {
    label: ["Hands to the wrists", "کلائیوں تک ہاتھ"],
    art: () => (
      <>
        <g transform="translate(2 30)">{hand}</g>
        <g transform="translate(98 30) scale(-1 1)">{hand}</g>
        <Drop x={42} y={6} />
        <Drop x={58} y={14} />
      </>
    ),
  },
  mouth: {
    label: ["Mouth", "کلی"],
    art: () => (
      <>
        {face}
        <Line d="M40 57q10 8 20 0" width={6} gold />
        <Drop x={87} y={54} />
      </>
    ),
  },
  nose: {
    label: ["Nose", "ناک"],
    art: () => (
      <>
        {face}
        <Line d="M50 38l-5 16h9" width={6} gold />
        <Drop x={87} y={46} />
      </>
    ),
  },
  face: {
    label: ["The whole face", "پورا چہرہ"],
    art: () => (
      <>
        <circle cx={50} cy={46} r={25} fill={GOLD} opacity={0.75} />
        {face}
        <Drop x={14} y={12} />
        <Drop x={86} y={12} />
      </>
    ),
  },
  arms: {
    label: ["Up to and including the elbow", "کہنی سمیت"],
    art: () => (
      <>
        {armShape}
        <Drop x={50} y={20} />
      </>
    ),
  },
  "head-wipe": {
    label: ["Wipe the head and ears", "سر اور کانوں کا مسح"],
    art: () => (
      <>
        <path d="M26 36a27 27 0 0 1 48 0q-24-9-48 0z" fill={GOLD} />
        {face}
        <Line d="M23 40c-7 0-7 16 1 15M77 40c7 0 7 16-1 15" width={5} gold />
        <Line d="M36 10q14-8 28 0m-8-1l8 1-3-8" width={3} gold />
      </>
    ),
  },
  feet: {
    label: ["Up to and including the ankle", "ٹخنوں سمیت"],
    art: () => (
      <>
        {ground}
        <Line d="M42 10v32" width={14} />
        <path d="M34 46h16v14q0 12 14 18l6 4v11H42q-10 0-9-12 2-9 1-35z" fill={GOLD} />
        <circle cx={76} cy={88} r={5} fill={GOLD} />
        <circle cx={84.5} cy={89} r={3.8} fill={GOLD} />
        <circle cx={91} cy={90} r={2.8} fill={GOLD} />
        <circle cx={43} cy={62} r={4} fill="currentColor" />
        <Drop x={68} y={36} />
        <Drop x={82} y={52} />
      </>
    ),
  },
  pour: {
    label: ["Water over the head", "سر پر پانی"],
    art: () => (
      <>
        <g transform="translate(10 24) scale(0.8)">{face}</g>
        <Drop x={36} y={6} />
        <Drop x={50} y={2} />
        <Drop x={64} y={6} />
      </>
    ),
  },
  body: {
    label: ["Seen from behind: right side first, then left", "پیچھے سے منظر: پہلے دایاں، پھر بایاں"],
    art: () => (
      <>
        <circle cx={50} cy={16} r={10} fill="currentColor" />
        <path d="M50 29H37q-6 0-6 8v25h8v32h10V66h1z" fill="currentColor" />
        <path d="M50 29h13q6 0 6 8v25h-8v32H51V66h-1z" fill={GOLD} />
        <text x={82} y={48} fontSize={17} textAnchor="middle" fill={GOLD}>1</text>
        <text x={18} y={48} fontSize={17} textAnchor="middle" fill="currentColor">2</text>
      </>
    ),
  },
  strike: {
    label: ["Palms on clean earth", "پاک مٹی پر ہتھیلیاں"],
    art: () => (
      <>
        <g transform="translate(2 82) scale(1 -1)">{hand}</g>
        <g transform="translate(98 82) scale(-1 -1)">{hand}</g>
        <Line d="M6 90h88" width={3} />
        <Line d="M14 96h1M32 97h1M50 95h1M70 97h1M86 96h1" width={3.5} />
      </>
    ),
  },
  "wipe-arms": {
    label: ["Wipe both arms to the elbows", "کہنیوں سمیت بازوؤں کا مسح"],
    art: () => (
      <>
        {armShape}
        <Line d="M62 70L40 80m4-8l-4 8 9 3" width={3.5} gold />
      </>
    ),
  },
  tawaf: {
    label: [
      "Seen from above. Keep the Kaaba on your left. Start at the Black Stone, the gold dot.",
      "اوپر سے منظر۔ کعبہ آپ کے بائیں ہاتھ رہے۔ سنہرے نقطے یعنی حجر اسود سے شروع کریں۔",
    ],
    art: () => (
      <>
        <rect x={34} y={34} width={32} height={32} rx={2} fill="currentColor" />
        <circle cx={66} cy={66} r={5.5} fill={GOLD} />
        <path
          d="M72 80a37 37 0 1 0-27 7"
          fill="none"
          stroke={GOLD}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray="1 7"
        />
        <Line d="M81 56l6-8 5 9M39 81l8 6-9 5" width={3} gold />
      </>
    ),
  },
  sai: {
    label: [
      "Seven walks: the first starts at Safa, the seventh ends at Marwah.",
      "سات چکر: پہلا صفا سے شروع، ساتواں مروہ پر ختم۔",
    ],
    art: (language) => (
      <>
        {[0, 1, 2, 3, 4, 5, 6].map((walk) => {
          const y = 8 + walk * 12;
          const forward = walk % 2 === 0;
          return (
            <g key={walk}>
              <Line
                d={forward ? `M24 ${y}h52m-6-4l6 4-6 4` : `M76 ${y}H24m6-4l-6 4 6 4`}
                width={2}
                gold={walk === 6}
              />
              <text x={50} y={y - 2} fontSize={8} textAnchor="middle" fill="currentColor">
                {walk + 1}
              </text>
            </g>
          );
        })}
        <text x={14} y={97} fontSize={9} textAnchor="middle" fill={GOLD}>
          {language === "ur" ? "صفا" : "Safa"}
        </text>
        <text x={85} y={97} fontSize={9} textAnchor="middle" fill={GOLD}>
          {language === "ur" ? "مروہ" : "Marwah"}
        </text>
      </>
    ),
  },
};

export function GuideFigure({ name }: { name: FigureName }) {
  const { language } = useLanguage();
  const figure = FIGURES[name];
  const label = figure.label[language === "ur" ? 1 : 0];

  return (
    <figure className="flex flex-col items-center gap-2 rounded-[14px] border border-line bg-surface-1/50 px-4 py-4">
      <svg viewBox="0 0 100 100" className="h-32 w-32 text-ink-dim" role="img" aria-label={label}>
        {figure.art(language)}
      </svg>
      <figcaption className="max-w-60 text-center text-[0.7rem] text-ink-faint">
        {label}
      </figcaption>
    </figure>
  );
}
