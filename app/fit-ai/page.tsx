import type { Metadata } from "next";
import { isAskAiEnabled } from "@/lib/askConfig";
import FitAiClient from "./FitAiClient";

export const metadata: Metadata = {
  title: "Femi9 Fit AI — Femi9 Power",
  description: "Personalized recipes and nutrition estimates.",
};

// The server flag decides whether the AI form renders; /api/fit-ai enforces it independently.
export default function FitAiPage() {
  return <FitAiClient aiEnabled={isAskAiEnabled()} />;
}
