# Arbeitsregeln für spotlees.de

- Dies ist eine Portfolio-Demo, kein Auftritt des Unternehmens: keine Kontaktdaten des Betriebs, kein Versand, kein Tracking, `noindex` bleibt.
- `legacy/` ist der Stand von 2024 und wird nicht verändert.
- Inhalte stehen nur in `src/content/`; nichts erfinden (Bewertungen, Kennzahlen, Team, Zusagen).
- Nur die Tokens aus `app/globals.css`; Animation nur über `src/components/Reveal.tsx`.
- Gearbeitet wird auf `dev`; vor jedem Push `pnpm check` und `pnpm build`.
- Keine Zugangsdaten im Repository.
- Einbetten dürfen die Demo nur das Portfolio und seine Vorschauen (`frame-ancestors` in `public/_headers`).
