"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { decodeConsent, type Consent } from "@/lib/consent";
import { clearPreferences, privacyOptOut, saveConsent, useConsentValue } from "./browser-consent";

const copy = {
  es: {
    label: "Cookies", settings: "Preferencias de cookies", accept: "Aceptar todas", reject: "Solo necesarias",
    customize: "Personalizar", save: "Guardar preferencias", close: "Cerrar sin guardar", privacy: "Privacidad",
    intro: "Con tu permiso, recordamos tu departamento y medimos cómo usas la web.",
    simple: "Con tu permiso, recordamos tu departamento en este navegador.",
    life: "Guardamos tu elección durante 180 días.",
    necessary: "Necesarias", always: "Siempre activas", preference: "Preferencias", prefs: "Recordar el departamento que elijas en este navegador.",
    analytics: "Medición", detail: "Contar visitas, clics, descargas y solicitudes de contacto y suscripción. Registramos el dominio de origen, sin incluir tu correo ni tus mensajes.",
    note: "Puedes cambiar tu elección al pie de la página. La suscripción al newsletter se autoriza por separado.",
    optOut: "Tu navegador ha solicitado que no midamos tus visitas."
  },
  en: {
    label: "Cookies", settings: "Cookie settings", accept: "Accept all", reject: "Necessary only",
    customize: "Customize", save: "Save settings", close: "Close without saving", privacy: "Privacy (Spanish)",
    intro: "With your permission, we remember your region and measure how you use the site.",
    simple: "With your permission, we remember your region in this browser.",
    life: "We save your choice for 180 days.",
    necessary: "Necessary", always: "Always on", preference: "Preferences", prefs: "Remember the region you choose in this browser.",
    analytics: "Measurement", detail: "Count visits, clicks, downloads, enquiries and newsletter requests. We record the referring domain, without your email or messages.",
    note: "You can change your choice in the footer. Newsletter signup is separate.",
    optOut: "Your browser has requested that we do not track your visits."
  }
};

const pill = "inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-ink/60 bg-white px-2 py-2 text-center text-[13px] font-medium leading-tight text-ink hover:bg-panel sm:min-w-[9rem] sm:px-4 sm:text-sm";
const none = { preferences: false, analytics: false };

export function CookieSettings({ measurement }: { measurement: boolean }) {
  const pathname = usePathname();
  const t = pathname === "/en" ? copy.en : copy.es;
  const value = useConsentValue();
  const current = decodeConsent(value ?? undefined);
  const dialog = useRef<HTMLDialogElement>(null);
  const notice = useRef<HTMLElement>(null);
  const [draft, setDraft] = useState<Consent>(none);
  const canMeasure = measurement && value !== null && !privacyOptOut();
  const internal = /^\/(admin|portal)(\/|$)/.test(pathname);
  const id = useId();

  useEffect(() => {
    if (value !== null && !current?.preferences) clearPreferences();
  }, [value, current?.preferences]);

  useEffect(() => {
    const bar = notice.current;
    const footer = bar?.closest("footer");
    if (!bar || !footer) return;
    // Keep the last links reachable even when the visitor hasn't chosen yet.
    const observer = new ResizeObserver(() => {
      footer.style.setProperty("--notice-height", bar.offsetHeight + "px");
    });
    observer.observe(bar);
    return () => {
      observer.disconnect();
      footer.style.removeProperty("--notice-height");
    };
  }, [value, internal]);

  if (internal) return null;
  function customize() {
    setDraft(current ?? none);
    dialog.current?.showModal();
  }
  function apply(choice: Consent) {
    saveConsent({ ...choice, analytics: canMeasure && choice.analytics });
    dialog.current?.close();
  }
  const privacy = <a className="font-medium underline underline-offset-4" href="/privacy" hrefLang="es">{t.privacy}</a>;
  return (
    <>
      <button type="button" onClick={customize} aria-haspopup="dialog" className="min-h-11 hover:text-white">{t.settings}</button>
      {value !== null && !current && (
        <aside ref={notice} aria-label={t.label} data-cookie-notice
          className="fixed inset-x-0 bottom-0 z-[55] max-h-[64dvh] overflow-auto border-t border-border bg-white pb-[env(safe-area-inset-bottom)] text-left text-ink shadow-[0_-4px_24px_#14211d0a]">
          <div className="noam-cover-width flex flex-col gap-x-7 gap-y-2 py-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[67ch] text-sm leading-[1.55]">
              <strong className="mr-1 font-semibold">{t.label}.</strong> {canMeasure ? t.intro : t.simple} {t.life} {privacy}
            </p>
            <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
              <button type="button" onClick={customize} aria-haspopup="dialog" className="min-h-11 text-[13px] font-medium underline underline-offset-4 max-[479px]:basis-full max-[479px]:text-left sm:mr-3 sm:text-sm">{t.customize}</button>
              <button type="button" className={pill} onClick={() => apply(none)}>{t.reject}</button>
              <button type="button" className={pill} onClick={() => apply({ preferences: true, analytics: true })}>{t.accept}</button>
            </div>
          </div>
        </aside>
      )}
      <dialog ref={dialog} data-cookie-settings aria-labelledby={id}
        className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[92dvh] w-full max-w-none overflow-auto overscroll-contain rounded-t-3xl bg-white p-0 text-left text-ink shadow-visual backdrop:bg-ink/35 sm:inset-0 sm:m-auto sm:max-w-lg sm:rounded-3xl">
        <div className="px-6 pt-5 sm:px-8">
          <div className="flex items-center justify-between gap-2">
            <h2 id={id} className="text-2xl font-semibold tracking-tight">{t.settings}</h2>
            <button type="button" aria-label={t.close} onClick={() => dialog.current?.close()} className="-mr-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-panel"><X size={19} aria-hidden /></button>
          </div>
          <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">{t.note} {privacy}</p>
          <div className="border-t border-border py-4 text-sm">
            <div className="flex flex-wrap justify-between gap-2"><strong className="text-base font-semibold">{t.necessary}</strong><span className="text-muted">{t.always}</span></div>
            <p className="mt-1 text-muted">{t.life}</p>
          </div>
          {(["preferences","analytics"] as const).map(key => {
            if (key === "analytics" && !measurement) return null;
            if (key === "analytics" && !canMeasure) return <p key={key} className="border-t border-border py-4 text-sm text-muted">{t.optOut}</p>;
            return <label key={key} className="flex cursor-pointer items-center justify-between gap-5 border-t border-border py-4">
              <span><strong className="text-base font-semibold">{key === "analytics" ? t.analytics : t.preference}</strong>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{key === "analytics" ? t.detail : t.prefs}</span>
              </span>
              <input type="checkbox" className="h-5 w-5 shrink-0 accent-ink" checked={draft[key]}
                onChange={event => setDraft({ ...draft, [key]: event.target.checked })} />
            </label>;
          })}
        </div>
        <div className="sticky bottom-0 flex flex-col gap-2 border-t border-border bg-white px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:flex-row sm:px-8">
          <button type="button" className={pill} onClick={() => apply(none)}>{t.reject}</button>
          <button type="button" className="min-h-11 flex-1 rounded-full bg-ink px-3 text-sm font-medium text-white hover:bg-[#2b4138]" onClick={() => apply(draft)}>{t.save}</button>
        </div>
      </dialog>
    </>
  );
}
