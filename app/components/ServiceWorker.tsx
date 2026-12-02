"use client";

import { useEffect } from "react";

// Registers /sw.js and keeps installed apps current: checks for a new worker on every launch
// and whenever the app comes back to the foreground, then reloads once when it takes over.
export default function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;

    const hadController = Boolean(navigator.serviceWorker.controller);
    let refreshing = false;
    const onControllerChange = () => {
      // Only reload when an existing worker was replaced, not on the very first install.
      if (!hadController || refreshing) return;
      refreshing = true;
      window.location.reload();
    };
    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);

    let registration: ServiceWorkerRegistration | undefined;
    const check = () => {
      if (document.visibilityState === "visible") registration?.update().catch(() => {});
    };
    navigator.serviceWorker
      .register("/sw.js", { updateViaCache: "none" })
      .then((reg) => { registration = reg; reg.update().catch(() => {}); })
      .catch(() => {});
    document.addEventListener("visibilitychange", check);

    return () => {
      navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);

  return null;
}
