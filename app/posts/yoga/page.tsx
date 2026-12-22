import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/app/components/PageHeader";
import { DisclaimerBanner } from "@/app/components/HealthDisclaimer";
import YogaChecklist from "./YogaChecklist";

export const metadata: Metadata = { title: "Yoga Sequences | Femi9 Power", description: "Curated yoga sequences as step-by-step pose checklists." };

export default function YogaGuide() {
  return (
    <div className="min-h-screen" style={{ background: "#f4f8f5" }}>
      <PageHeader title="Yoga Sequences" accent="text-emerald-400" />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-black text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Yoga Sequences</h1>
          <p className="text-sm text-gray-600">Pick a sequence and tick off each pose as you go. Move gently and stop if anything hurts.</p>
        </div>
        <DisclaimerBanner />
        <p className="text-sm rounded-xl bg-rose-50 border border-rose-200 p-3 text-rose-900">
          Pregnant or postpartum? Check with your provider first, avoid deep twists, lying flat on your back after the first trimester, and intense core work, and see the{" "}
          <Link href="/posts/hey-pregnant-mama?tab=fitness" className="underline">pregnancy fitness guide</Link>.
        </p>
        <YogaChecklist />
      </main>
    </div>
  );
}
