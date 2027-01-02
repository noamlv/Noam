"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { siteLanguage } from "@/lib/site-languages";
import { ArrowUpRight, Minus, Plus, SlidersHorizontal, X } from "lucide-react";
import { decodeConsent, type Consent } from "@/lib/consent";
import { clearPreferences, privacyOptOut, saveConsent, useConsentValue } from "./browser-consent";

const copy = {
  es: {
    label: "Cookies", settings: "Preferencias de cookies", accept: "Aceptar todas", reject: "Solo necesarias",
    more: "Más información y opciones", save: "Guardar cambios", close: "Cerrar sin guardar", privacy: "Política de privacidad",
    simple: "Si aceptas, recordaremos tus preferencias para la próxima visita.",
    intro: "Si aceptas, recordaremos tus preferencias y mediremos qué contenidos se consultan más.",
    note: "Tú eliges qué permitir. Puedes cambiarlo al pie de la página.",
    optOut: "La medición está desactivada por la configuración de tu navegador.",
    always: "Siempre activas",
    necessary: {
      title: "Necesarias",
      summary: "Guardan tu elección durante 180 días.",
      detail: "Al elegir, Noam guarda tus permisos en la cookie noam_consent de este navegador. Así evitamos preguntarte en cada visita, incluso si rechazas las opciones adicionales."
    },
    preferences: {
      title: "Personalización",
      summary: "Recuerda el departamento que elijas en DataPerú o en el orientador.",
      detail: "Guardamos el código que seleccionas en el almacenamiento local de este navegador (noam_territory). No usamos el GPS. Borramos esta preferencia si la desactivas o si vuelves al sitio sin un permiso vigente."
    },
    analytics: {
      title: "Medición",
      summary: "Nos ayuda a mejorar el menú, el buscador y las herramientas que más se usan.",
      detail: "Noam registra la página, la fecha y el dominio de origen. Contamos clics, búsquedas con y sin resultados, descargas y solicitudes de contacto o suscripción. Los informes de uso excluyen lo que escribes en el buscador, tu correo y tus mensajes. No creamos perfiles publicitarios."
    }
  },
  en: {
    label: "Cookies", settings: "Cookie settings", accept: "Accept all", reject: "Necessary only",
    more: "More information and options", save: "Save changes", close: "Close without saving", privacy: "Privacy policy (Spanish)",
    simple: "If you accept, we’ll remember your preferences for your next visit.",
    intro: "If you accept, we’ll remember your preferences and measure which content is most popular.",
    note: "Choose what to allow. You can change your choices in the footer.",
    optOut: "Your browser settings have disabled measurement.",
    always: "Always on",
    necessary: {
      title: "Necessary",
      summary: "Save your choice for 180 days.",
      detail: "When you choose, Noam saves your permissions in the noam_consent cookie in this browser. This keeps us from asking on every visit, even if you decline optional features."
    },
    preferences: {
      title: "Personalization",
      summary: "Remembers the region you select in DataPerú or in the site guide.",
      detail: "We store the code you select in this browser’s local storage (noam_territory). We don’t use GPS. We clear this setting if you turn it off or return without valid permission."
    },
    analytics: {
      title: "Measurement",
      summary: "Helps us improve navigation, search and the most frequently used tools.",
      detail: "Noam records the page, time and referring domain. We count clicks, searches with and without results, downloads, enquiries and newsletter requests. Usage reports exclude search terms, email addresses and messages. We don’t create advertising profiles."
    }
  }
};

const pill = "inline-flex min-h-11 min-w-0 flex-1 items-center justify-center rounded-full border border-[#77817b] bg-white px-2 py-2 text-center text-[13px] font-medium leading-tight text-ink hover:bg-panel sm:px-3 sm:text-sm";
const none = { preferences: false, analytics: false };

export function CookieSettings({ measurement }: { measurement: boolean }) {
  const pathname = usePathname();
  const t = siteLanguage(pathname).id === "en" ? copy.en : copy.es;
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
    const panel = dialog.current;
    if (!panel) return;
    panel.querySelectorAll("details").forEach(row => { row.open = false; });
    panel.showModal();
    panel.scrollTop = 0;
  }
  function apply(choice: Consent) {
    saveConsent({ ...choice, analytics: canMeasure && choice.analytics });
    dialog.current?.close();
  }
  return (
    <>
      <button type="button" onClick={customize} aria-haspopup="dialog" className="min-h-11 hover:text-white">{t.settings}</button>
      {value !== null && !current && (
        <aside ref={notice} aria-label={t.label} data-cookie-notice
          className="fixed inset-x-0 bottom-0 z-[55] max-h-[65dvh] overflow-auto border-t border-border bg-white pb-[env(safe-area-inset-bottom)] text-left text-ink shadow-[0_-4px_24px_#14211d08] [&:has(+dialog[open])]:opacity-0">
          <div className="noam-cover-width flex flex-col gap-x-7 gap-y-2 py-3.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="text-sm leading-[1.55]">
              <strong className="mr-1 font-semibold">{t.label}.</strong> {canMeasure ? t.intro : t.simple}{" "}
              <button type="button" onClick={customize} aria-haspopup="dialog"
                className="inline-flex min-h-8 items-center gap-1.5 font-medium underline underline-offset-4 hover:text-rust sm:ml-1">
                <SlidersHorizontal size={15} strokeWidth={1.7} aria-hidden />{t.more}
              </button>
            </div>
            <div className="flex gap-2 lg:min-w-[19rem] lg:shrink-0">
              <button type="button" className={pill} onClick={() => apply(none)}>{t.reject}</button>
              <button type="button" className={pill} onClick={() => apply({ preferences: true, analytics: true })}>{t.accept}</button>
            </div>
          </div>
        </aside>
      )}
      <dialog ref={dialog} data-cookie-settings aria-labelledby={id}
        className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[94dvh] w-full max-w-none overflow-auto overscroll-contain rounded-t-3xl bg-white p-0 text-left text-ink shadow-visual backdrop:bg-[#09171266] sm:inset-0 sm:m-auto sm:max-w-[35rem] sm:rounded-3xl">
        <div className="px-5 pt-4 sm:px-8 sm:pt-6">
          <div className="flex items-center justify-between gap-2">
            <h2 id={id} className="text-[1.35rem] font-semibold leading-tight tracking-[-.04em] sm:text-[1.625rem]">{t.settings}</h2>
            <button type="button" aria-label={t.close} onClick={() => dialog.current?.close()} className="-mr-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-panel"><X size={20} aria-hidden /></button>
          </div>
          <p className="mb-4 mt-1 text-sm leading-relaxed text-muted">{t.note}</p>
          {(["necessary", "preferences", "analytics"] as const).map(key => {
            if (key === "analytics" && !measurement) return null;
            if (key === "analytics" && !canMeasure) return <p key={key} className="border-t border-border pt-4 text-sm leading-relaxed text-muted">{t.optOut}</p>;
            const item = t[key];
            return (
              <div key={key} className="relative border-t border-border py-3.5">
                <details className="group">
                  <summary className="cursor-pointer list-none rounded-sm [&::-webkit-details-marker]:hidden">
                    <span className="flex min-h-7 items-center gap-2 pr-16 text-base font-semibold tracking-[-.02em]">
                      {item.title}
                      <Plus size={15} aria-hidden className="group-open:hidden" />
                      <Minus size={15} aria-hidden className="hidden group-open:block" />
                    </span>
                    <span id={id + key} className="mt-0.5 block text-sm leading-relaxed text-muted">{item.summary}</span>
                  </summary>
                  <p className="mt-3 rounded-xl bg-panel p-4 text-sm leading-relaxed text-ink">{item.detail}</p>
                </details>
                {key === "necessary"
                  ? <span className="absolute right-0 top-[1.15rem] text-xs font-medium text-muted">{t.always}</span>
                  : <label className="absolute -right-1 top-1.5 flex h-11 w-12 cursor-pointer items-center justify-center">
                      <input type="checkbox" role="switch" aria-label={item.title} aria-describedby={id + key}
                        className="peer sr-only" checked={draft[key]}
                        onChange={event => setDraft({ ...draft, [key]: event.target.checked })} />
                      <span aria-hidden className="h-[23px] w-10 rounded-full border border-[#717c75] bg-white after:ml-[3px] after:mt-[3px] after:block after:h-[15px] after:w-[15px] after:rounded-full after:bg-muted peer-checked:bg-ink peer-checked:after:translate-x-[17px] peer-checked:after:bg-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-rust" />
                    </label>}
              </div>
            );
          })}
          <a className="mb-3 inline-flex min-h-10 items-center gap-1 text-sm font-medium underline underline-offset-4 hover:text-rust"
            href="/privacy#cookies" hrefLang="es" target="_blank" rel="noreferrer">{t.privacy}<ArrowUpRight size={15} aria-hidden /></a>
        </div>
        <div className="sticky bottom-0 flex gap-2 border-t border-border bg-white px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-8">
          <button type="button" className={pill} onClick={() => apply(none)}>{t.reject}</button>
          <button type="button" className="min-h-11 min-w-0 flex-1 rounded-full bg-ink px-2 py-2 text-[13px] font-medium leading-tight text-white hover:bg-[#2b4138] sm:text-sm" onClick={() => apply(draft)}>{t.save}</button>
        </div>
      </dialog>
    </>
  );
}
