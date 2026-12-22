import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/app/components/PageHeader";
import { DisclaimerBanner } from "@/app/components/HealthDisclaimer";
import YogaChecklist from "./YogaChecklist";
import PoseLibrary from "./PoseLibrary";
import Image from "next/image";
import { PRENATAL_POSES, PRENATAL_SAFETY } from "@/lib/prenatalPoses";

export const metadata: Metadata = { title: "Personal Yoga Guide | Femi9 Power", description: "Your personal yoga guide: curated sequences for every level, as step-by-step pose checklists." };

export default function YogaGuide() {
  return (
    <div className="min-h-screen" style={{ background: "#f4f8f5" }}>
      <PageHeader title="Personal Yoga Guide" accent="text-emerald-400" />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-black text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Your Personal Yoga Guide</h1>
          <p className="text-sm text-gray-600">Eight curated sequences for every level: energy, stress relief, hips, back, sleep, strength, and balance. Choose your level, pick a sequence, and tick off each pose as you go.</p>
        </div>
        <DisclaimerBanner />
        <p className="text-sm rounded-xl bg-rose-50 border border-rose-200 p-3 text-rose-900">
          Pregnant or postpartum? Check with your provider first, avoid deep twists, lying flat on your back after the first trimester, and intense core work, and see the{" "}
          <Link href="/posts/hey-pregnant-mama?tab=fitness" className="underline">pregnancy fitness guide</Link>.
        </p>
        <section className="rounded-2xl bg-white border border-emerald-100 p-5">
          <h2 className="font-bold text-gray-900 mb-2">Before you start</h2>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-700 list-disc pl-5">
            <li>A mat or soft rug, and a quiet corner</li>
            <li>Comfortable clothes you can stretch in</li>
            <li>A cushion or folded blanket for support</li>
            <li>Practice before meals or 2 hours after</li>
            <li>Breathe through your nose; never force a pose</li>
            <li>Stop if you feel pain, dizziness, or strain</li>
          </ul>
        </section>
        <h2 className="text-xl font-black text-gray-900 pt-2">🧘 Curated sequences</h2>
        <YogaChecklist />
        <section id="prenatal" className="scroll-mt-20 space-y-3 pt-4">
          <h2 className="text-xl font-black text-gray-900">🤰 Prenatal yoga</h2>
          <ul className="rounded-xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-900 list-disc pl-8 space-y-1">{PRENATAL_SAFETY.map((t) => <li key={t}>{t}</li>)}</ul>
          <ul className="grid sm:grid-cols-2 gap-4">
            {PRENATAL_POSES.map((p) => (
              <li key={p.id} className="rounded-2xl bg-white border border-rose-100 overflow-hidden">
                <div className="relative aspect-[4/3] bg-rose-50"><Image src={p.image} alt={`Prenatal ${p.name} demonstrated`} fill sizes="(min-width: 640px) 360px, 100vw" className="object-cover" /></div>
                <div className="p-4 text-sm">
                  <p className="font-bold text-gray-900">{p.name} <span className="font-normal text-gray-500">· {p.hold}</span></p>
                  <p className="text-gray-700 mt-1">{p.cue}</p>
                  <p className="text-gray-500 text-xs mt-1">✨ {p.why}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section id="poses" className="scroll-mt-20 space-y-3 pt-4">
          <h2 className="text-xl font-black text-gray-900">📸 Pose library</h2>
          <p className="text-sm text-gray-600">Femi9&apos;s own poses, from beginner to advanced, with alignment cues, breath, and when to skip. Tick off the ones you practice.</p>
          <PoseLibrary />
        </section>
      </main>
    </div>
  );
}
