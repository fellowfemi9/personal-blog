import Link from "next/link";

// Site-wide non-medical disclaimer (governance audit: explicit disclaimers on the
// landing screen and every page). Server component; no client JS.

export function DisclaimerBanner() {
  return (
    <div
      role="note"
      aria-label="Medical disclaimer"
      className="text-center text-xs sm:text-[13px] px-4 py-2.5 leading-snug"
      style={{ background: "#FFF7E6", color: "#7A4B00", borderBottom: "1px solid #F5D9A6" }}
    >
      <strong>Educational wellness content, not medical advice.</strong>{" "}
      Femi9 Power doesn&apos;t diagnose or treat. In an emergency, call <strong>911</strong> or your doctor right away.
    </div>
  );
}

export function DisclaimerFooter() {
  return (
    <footer className="px-6 pt-8 pb-28 md:pb-10 text-center" style={{ background: "#0a0414" }}>
      <p className="max-w-3xl mx-auto text-white/55 text-xs leading-relaxed">
        <strong className="text-white/80">Medical disclaimer:</strong> Femi9 Power provides educational wellness
        information based on personal experience and published sources. It is not medical advice, diagnosis, or
        treatment, and it is not for emergencies. Always consult a qualified healthcare provider about your health or
        your baby&apos;s health. If you think you or your baby may have a medical emergency, call 911 immediately.
      </p>
      <p className="mt-3 text-xs">
        <Link href="/security" className="text-amber-400/80 hover:text-amber-400 underline underline-offset-2">
          Security, privacy &amp; how our AI works
        </Link>
        <span className="text-white/25"> · </span>
        <Link href="/contact" className="text-white/45 hover:text-white underline underline-offset-2">
          Contact
        </Link>
      </p>
    </footer>
  );
}
