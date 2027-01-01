"use client";

import { useSyncExternalStore } from "react";
import { CONSENT_COOKIE, CONSENT_LIFETIME, decodeConsent, encodeConsent, type Consent } from "@/lib/consent";

const changed = "noam:consent";
const keys = ["noam_territory", "noam_hero_index"] as const;
type Preference = typeof keys[number];
let temporary: string | undefined;

export function privacyOptOut() {
  return navigator.doNotTrack === "1" || Boolean((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl);
}

export function consentValue() {
  try {
    const prefix = CONSENT_COOKIE + "=";
    return temporary ?? document.cookie.split(/;\s*/).find(pair => pair.startsWith(prefix))?.slice(prefix.length);
  } catch {
    return temporary;
  }
}

function subscribe(notify: () => void) {
  window.addEventListener(changed, notify);
  window.addEventListener("focus", notify);
  window.addEventListener("pageshow", notify);
  document.addEventListener("visibilitychange", notify);
  return () => {
    window.removeEventListener(changed, notify);
    window.removeEventListener("focus", notify);
    window.removeEventListener("pageshow", notify);
    document.removeEventListener("visibilitychange", notify);
  };
}

export function useConsentValue() {
  return useSyncExternalStore(subscribe, consentValue, () => null);
}

export function readPreference(key: Preference) {
  if (!decodeConsent(consentValue())?.preferences) return null;
  try { return localStorage.getItem(key); } catch { return null; }
}

export function savePreference(key: Preference, value: string) {
  if (!decodeConsent(consentValue())?.preferences) return;
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  } catch { /* Private browsing may block storage. */ }
}

export function clearPreferences() {
  try { keys.forEach(key => localStorage.removeItem(key)); } catch { /* Storage unavailable. */ }
}

export function saveConsent(choice: Consent) {
  const value = encodeConsent({ ...choice, analytics: choice.analytics && !privacyOptOut() });
  if (!choice.preferences) clearPreferences();
  temporary = undefined;
  try {
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${CONSENT_COOKIE}=${value}; Path=/; SameSite=Lax; Max-Age=${CONSENT_LIFETIME}${secure}`;
  } catch { /* Keep the decision in memory if cookies are blocked. */ }
  if (consentValue() !== value) temporary = "v1-00";
  window.dispatchEvent(new Event(changed));
}
