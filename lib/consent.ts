export const CONSENT_COOKIE = "noam_consent";
export const CONSENT_LIFETIME = 180 * 24 * 60 * 60;
export type Consent = { preferences: boolean; analytics: boolean };

export function encodeConsent(choice: Consent) {
  return `v1-${Number(choice.preferences)}${Number(choice.analytics)}`;
}

export function decodeConsent(value?: string): Consent | undefined {
  if (!value || !/^v1-[01]{2}$/.test(value)) return;
  return { preferences: value[3] === "1", analytics: value[4] === "1" };
}

export function isAnalyticsAllowed(value: string | undefined, headers?: Pick<Headers, "get">) {
  return decodeConsent(value)?.analytics === true &&
    headers?.get("dnt") !== "1" && headers?.get("sec-gpc") !== "1";
}

export function isPublicPath(path: string) {
  return /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*\/?)?$/.test(path) &&
    !/^\/(admin|portal|api|buscar|contact\/thank-you|newsletter\/(?:confirm|unsubscribe|check-email))(\/|$)/.test(path);
}
