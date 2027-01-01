"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type { AnalyticsEventInput } from "@/types/analytics";

import { isAnalyticsAllowed, isPublicPath } from "@/lib/consent";
import { consentValue, privacyOptOut, useConsentValue } from "./browser-consent";

function sendEvent(event: AnalyticsEventInput) {
  if (privacyOptOut() || !isAnalyticsAllowed(consentValue())) return;
  const body = JSON.stringify(event);

  // The default same-origin Referer can contain form context or query strings.
  void fetch("/api/events", {
    method: "POST", body, headers: { "Content-Type": "application/json" },
    keepalive: true, referrerPolicy: "no-referrer"
  }).catch(() => { /* Navigation must work offline or with a content blocker. */ });
}

export function SiteAnalytics() {
  const pathname = usePathname();
  const value = useConsentValue();
  const enabled = isPublicPath(pathname) && isAnalyticsAllowed(value ?? undefined) && !privacyOptOut();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      lastPath.current = null;
      return;
    }
    if (lastPath.current === pathname) return;
    const first = lastPath.current === null;
    lastPath.current = pathname;

    let referrer: string | undefined;
    try {
      referrer = first && document.referrer ? new URL(document.referrer).hostname : undefined;
    } catch {
      referrer = undefined;
    }

    sendEvent({ eventName: "page_view", path: pathname, referrer });
  }, [enabled, pathname]);

  useEffect(() => {
    if (!enabled) return;
    const trackClick = (event: MouseEvent) => {
      const element = event.target as Element | null;
      const trackedElement = element?.closest("[data-analytics-event]") as HTMLElement | null;
      const link = element?.closest("a[href]") as HTMLAnchorElement | null;
      if (!trackedElement && !link) return;

      const explicitEvent = trackedElement?.dataset.analyticsEvent as AnalyticsEventInput["eventName"] | undefined;
      const explicitTarget = trackedElement?.dataset.analyticsTarget;
      if (explicitEvent && !link) {
        sendEvent({ eventName: explicitEvent, path: pathname, target: explicitTarget });
        return;
      }
      if (!link) return;

      const url = new URL(link.href, window.location.origin);
      const target = explicitTarget ?? (url.origin === window.location.origin ? url.pathname : url.hostname);

      // Keep the channel, never the message, email address or phone number.
      if (url.protocol === "mailto:" && explicitTarget !== "newsletter:request") {
        sendEvent({ eventName: "cta_click", path: pathname, target: "contact:email" });
      } else if (url.hostname === "wa.me" || url.hostname === "api.whatsapp.com") {
        sendEvent({ eventName: "cta_click", path: pathname, target: "contact:whatsapp" });
      } else if (url.origin === window.location.origin && url.pathname === "/contact") {
        sendEvent({ eventName: "cta_click", path: pathname, target: "contact:form" });
      } else if (explicitEvent) {
        sendEvent({ eventName: explicitEvent, path: pathname, target });
      } else if (url.origin === window.location.origin && url.pathname.startsWith("/downloads/")) {
        sendEvent({ eventName: "resource_download", path: pathname, target: url.pathname });
      }
    };

    // A submitted search is one action. Only its outcome travels to the event endpoint.
    const countMatches = () => sendEvent({ eventName: "cta_click", path: pathname, target: "search:matches" });
    const countEmpty = () => sendEvent({ eventName: "cta_click", path: pathname, target: "search:empty" });
    document.addEventListener("noam:search:matches", countMatches);
    document.addEventListener("noam:search:empty", countEmpty);
    document.addEventListener("click", trackClick, { capture: true });
    return () => {
      document.removeEventListener("noam:search:matches", countMatches);
      document.removeEventListener("noam:search:empty", countEmpty);
      document.removeEventListener("click", trackClick, { capture: true });
    };
  }, [enabled, pathname]);

  return null;
}
