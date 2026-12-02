import type { Metadata } from "next";
import { isAskAiEnabled } from "@/lib/askConfig";
import YogaAiClient from "./YogaAiClient";

export const metadata: Metadata = {
  title: "Femi9 Yoga AI — Femi9 Power",
  description: "Curated yoga sequences and personalized practice ideas.",
};

// The server flag decides whether the AI generator renders; /api/yoga-ai enforces it independently.
export default function YogaAiPage() {
  return <YogaAiClient aiEnabled={isAskAiEnabled()} />;
}
