import type { Metadata } from "next";
import PageHeader from "@/app/components/PageHeader";
import { ONE_MINUTE_QUIZ, SOURCE_DETECTIVE } from "@/lib/learn/questions";
import { STORAGE_KEYS } from "@/lib/learn/storage";
import QuizActivity from "./QuizActivity";
import PackYourBag from "./PackYourBag";

export const metadata: Metadata = {
  title: "Learn & Play — Femi9 Power",
  description: "Quick quizzes and a packing checklist built from the Femi9 Power guides.",
};

const serif = { fontFamily: "'Playfair Display', Georgia, serif" };

const ACTIVITIES = [
  { id: "one-minute-quiz", emoji: "⏱️", title: "One-Minute Quiz", blurb: "Five quick questions on planning and packing from the travel guide." },
  { id: "source-detective", emoji: "🔎", title: "Source Detective", blurb: "Practice checking sources, spotting uncertainty, and protecting your information." },
  { id: "pack-your-bag", emoji: "🎒", title: "Pack Your Bag", blurb: "Build your own packing checklist, track progress, and print it." },
];

function Card({ id, emoji, title, children }: { id: string; emoji: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 rounded-3xl bg-white border border-violet-100 shadow-sm p-5 sm:p-8 print:shadow-none">
      <h3 id={`${id}-title`} className="text-2xl font-black text-gray-900 mb-4 flex items-center gap-2" style={serif}>
        <span aria-hidden>{emoji}</span> {title}
      </h3>
      {children}
    </section>
  );
}

export default function LearnPage() {
  return (
    <div className="min-h-screen" style={{ background: "#f7f5f9" }}>
      <PageHeader title="Learn & Play" accent="text-violet-400" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3" style={serif}>Learn &amp; Play</h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Short activities built from the Femi9 Power guides. Every question and item is prepared in advance and checked
            against the guides. Nothing here is AI-generated, and your progress stays in your browser.
          </p>
        </div>

        <nav aria-label="Activities" className="grid sm:grid-cols-3 gap-3 mb-10">
          {ACTIVITIES.map((a) => (
            <a
              key={a.id}
              href={`#${a.id}`}
              className="block rounded-2xl bg-white border border-violet-100 p-4 hover:border-violet-300 hover:shadow-md transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
            >
              <span className="text-2xl" aria-hidden>{a.emoji}</span>
              <p className="font-black text-gray-900 mt-1">{a.title}</p>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">{a.blurb}</p>
            </a>
          ))}
        </nav>

        <div className="space-y-8">
          <Card id="one-minute-quiz" emoji="⏱️" title="One-Minute Quiz">
            <QuizActivity
              bank={ONE_MINUTE_QUIZ}
              storageKey={STORAGE_KEYS.oneMinute}
              intro="Pick an answer to see a short explanation and the guide it comes from."
            />
          </Card>
          <Card id="source-detective" emoji="🔎" title="Source Detective">
            <QuizActivity
              bank={SOURCE_DETECTIVE}
              storageKey={STORAGE_KEYS.sourceDetective}
              intro="All people and claims in these questions are fictional. Choose the most careful way to handle each one."
            />
          </Card>
          <Card id="pack-your-bag" emoji="🎒" title="Pack Your Bag">
            <PackYourBag />
          </Card>
        </div>

        <p className="text-xs text-gray-500 text-center mt-10 print:hidden">
          These activities are for learning and getting organized. They aren&apos;t medical advice and don&apos;t score your
          readiness as a parent or traveler.
        </p>
      </div>
    </div>
  );
}
