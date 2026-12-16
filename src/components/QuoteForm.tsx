"use client";

import { type FormEvent, useId, useState } from "react";

import { services } from "@/src/content/services";

const objectTypes = ["Büro oder Verwaltung", "Praxis", "Wohnanlage oder Treppenhaus", "Ladenlokal", "Baustelle", "Privathaushalt", "Anderes"];
const areas = ["bis 100 m²", "100 bis 500 m²", "500 bis 2.000 m²", "über 2.000 m²", "weiß ich nicht"];
const rhythms = ["einmalig", "wöchentlich", "mehrmals pro Woche", "täglich", "noch offen"];

type FieldName = "service" | "objectType" | "area" | "rhythm" | "place" | "name" | "email";
type Errors = Partial<Record<FieldName, string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const text = (name: string) => String(data.get(name) ?? "").trim();
  if (!text("objectType")) errors.objectType = "Bitte wählen Sie die Art des Objekts.";
  if (!text("place")) errors.place = "Bitte nennen Sie Ort oder Postleitzahl.";
  if (text("name").length < 2) errors.name = "Bitte nennen Sie Ihren Namen.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text("email"))) errors.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
  return errors;
}

const fieldClass =
  "mt-1 min-h-11 w-full rounded-lg border border-line bg-paper px-3 py-2 text-base text-ink aria-[invalid=true]:border-red-700";

/**
 * The quote request: few fields, a label for each, errors at the field, the result as text on the page.
 * In this demo nothing is sent; the 2024 site posted to its own mail server and answered with alert().
 */
export function QuoteForm({ preselected }: { preselected?: string }) {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    // The honeypot: people never see this field, scripts fill it.
    if (data.get("website")) return;
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="rounded-card border border-line bg-paper p-6 sm:p-8">
        <h3 className="text-2xl">Danke, Ihre Angaben sind vollständig.</h3>
        <p className="mt-3 text-muted">
          Dies ist eine Demo: Die Anfrage wurde nicht versendet und nicht gespeichert. Auf der echten Seite ginge sie
          jetzt an das Unternehmen, und Sie bekämen einen Termin für die Begehung.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 inline-flex min-h-11 items-center rounded-full border border-brand px-5 text-sm font-semibold text-brand"
        >
          Neue Anfrage
        </button>
      </div>
    );
  }

  const select = (name: FieldName, label: string, options: readonly string[], required = false, initial = "") => (
    <div>
      <label htmlFor={`${id}-${name}`} className="text-sm font-semibold">
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      <select
        id={`${id}-${name}`}
        name={name}
        defaultValue={initial}
        required={required}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${id}-${name}-error` : undefined}
        className={fieldClass}
      >
        <option value="">Bitte wählen</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      {errors[name] ? (
        <p id={`${id}-${name}-error`} className="mt-1 text-sm text-red-800">
          {errors[name]}
        </p>
      ) : null}
    </div>
  );

  const input = (name: FieldName, label: string, type: string, autoComplete: string) => (
    <div>
      <label htmlFor={`${id}-${name}`} className="text-sm font-semibold">
        {label}
        <span aria-hidden="true"> *</span>
      </label>
      <input
        id={`${id}-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${id}-${name}-error` : undefined}
        className={fieldClass}
      />
      {errors[name] ? (
        <p id={`${id}-${name}-error`} className="mt-1 text-sm text-red-800">
          {errors[name]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form method="post" noValidate onSubmit={onSubmit} className="rounded-card border border-line bg-paper p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {select("service", "Leistung", services.map((service) => service.name), false, preselected)}
        {select("objectType", "Art des Objekts", objectTypes, true)}
        {select("area", "Ungefähre Fläche", areas)}
        {select("rhythm", "Turnus", rhythms)}
        {input("place", "Ort oder Postleitzahl", "text", "postal-code")}
        {input("name", "Ihr Name", "text", "name")}
        <div className="sm:col-span-2">{input("email", "E-Mail", "email", "email")}</div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-message`} className="text-sm font-semibold">
            Was sollen wir noch wissen? (freiwillig)
          </label>
          <textarea id={`${id}-message`} name="message" rows={3} className={fieldClass} />
        </div>
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${id}-website`}>Website</label>
          <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
      <p className="mt-5 text-sm text-muted">Felder mit * sind Pflichtfelder. In dieser Demo wird nichts versendet.</p>
      <button
        type="submit"
        className="mt-5 inline-flex min-h-12 items-center rounded-full bg-action px-7 text-base font-semibold text-ink transition-colors hover:bg-action-deep"
      >
        Unverbindliches Angebot anfragen
      </button>
    </form>
  );
}
