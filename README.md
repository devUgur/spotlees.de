# Spotlees Facility Management: Demo-Neuaufbau

Portfolio-Demo von [Ugur Özdamar](https://uguroezdamar.com). **Kein offizieller Auftritt des Unternehmens.**
Die Seite ist für Suchmaschinen gesperrt, versendet nichts und nennt weder Telefon, E-Mail noch Adresse des Betriebs.

2024 habe ich für die Gebäudereinigung Spotlees in Dortmund die Website mit Nuxt 3 und einem eigenen
Mailserver gebaut. Dieser Stand liegt unverändert unter [`legacy/`](legacy/). 2026 habe ich sie auf dem Branch
`dev` neu aufgebaut: gleiche Inhalte, neues Konzept, neue Technik.

## Konzept

| Frage | Antwort |
| --- | --- |
| Wer sucht? | Hausverwaltungen, Büros und Praxen in Dortmund, daneben Privatkunden |
| Mit welchem Anliegen? | Ein verlässlicher Dienstleister und ein Angebot für ein konkretes Objekt |
| Was soll in zehn Sekunden passieren? | Angebot anfragen |
| Was unterscheidet den Betrieb? | Begehung vor Ort, unverbindliches Angebot, fünf benannte Werte |
| Ton | Verlässlich, konkret, per Sie |

Daraus folgt die Gestaltung: Sauberkeit zeigt sich als Ordnung und Weißraum. Petrol als ruhige Markenfarbe
(Wasser, Glas), Zitronengelb nur für die Hauptaktion, eine Serife mit Charakter für Überschriften (passend zum
Serifen-Schriftzug des Logos) und eine klare Grotesk für Text. Die Tokens stehen mit Begründung in
[`app/globals.css`](app/globals.css).

## Was sich gegenüber 2024 geändert hat

| Bereich | 2024 (`legacy/`) | 2026 |
| --- | --- | --- |
| Framework | Nuxt 3, Vue, Pinia | Next.js 16 (App Router), React 19, statischer Export |
| Gestaltung | Grau, Bilder in Graustufen, Systemschrift | Tokens für Farbe, Schrift und Radius; zwei selbst gehostete Schriften |
| Leistungen | Eine Liste mit acht Karten | Drei Bereiche nach Objektart, eine Datenquelle, eigene Seite je Leistung |
| Hauptaktion | Kontaktformular auf eigener Seite | Angebotsanfrage mit Objektart, Fläche und Turnus, von jeder Seite erreichbar |
| Formular | Ohne Beschriftungen, Rückmeldung per `alert()` | Beschriftung je Feld, Fehler am Feld, Ergebnis als Text, Honeypot |
| Animation | Drei Bibliotheken, je Komponente eigene Logik | Ein Baustein (`Reveal`), nur `transform` und `opacity`, aus bei reduzierter Bewegung |
| Bilder | KI-Bilder und Fotos ohne Lizenznachweis, bis 2,8 MB | Keine Fotos; eine eigene Illustration aus HTML und CSS |
| Barrierefreiheit | 0 von 15 Bildern mit Alt-Text, `lang` fehlt | `lang="de"`, Sprunglink, sichtbarer Fokus, Tippflächen ab 44 px |
| Tracking | Google Analytics ohne Einwilligung | Kein Tracking, keine Dienste Dritter |
| Zugangsdaten | Postfach-Passwort im Repository | Keine Zugangsdaten; der alte Wert ist entfernt und muss geändert werden |
| Tests | Keine | Inhaltstests (`pnpm test`), Typprüfung |
| Auslieferung | Jenkins und PM2 auf eigenem Server | Statische Dateien auf Cloudflare Workers über den Plattform-Workflow |

## Aufbau

```
app/                     Routing: Startseite, /leistungen/[slug], Impressum, Datenschutz, 404, robots
src/content/             Inhalte als Daten: company.ts, services.ts, process.ts
src/components/          Header, Footer, DemoBanner, Reveal, HeroVisual, SectionHeading, QuoteForm
src/lib/jsonld.ts        LocalBusiness aus denselben Daten
tests/content.test.ts    Prüft Slugs, Vollständigkeit und Gruppen der Leistungen
legacy/                  Der Stand von 2024 (Nuxt-Frontend, Express-Mailserver, Jenkinsfile)
```

Seiten, Fußzeile und strukturierte Daten lesen dieselben Inhaltsdateien. Eine neue Leistung ist ein Eintrag in
`src/content/services.ts`; Seite, Navigation und Formular folgen von selbst.

## Was bewusst fehlt

- Telefon, E-Mail, Adresse und Inhaber: Die Demo zeigt keine Kontaktdaten des Betriebs.
- Versand des Formulars: Es prüft die Eingaben und zeigt das Ergebnis, sendet aber nichts.
- Fotos: Für die Bilder von 2024 gibt es keinen Lizenznachweis.
- Texte zu Umfang und Turnus der Leistungen sind für die Demo neu geschrieben und vom Betrieb nicht bestätigt.
- Ein Menü für die Abschnitte auf dem Handy; dort führt die Kopfzeile nur zur Anfrage.

## Befehle

```bash
pnpm install
pnpm dev        # http://localhost:3200
pnpm check      # Typprüfung und Tests
pnpm build      # statischer Export nach ./out
```

Ein Push auf `dev` liefert über [`deploy.yml`](.github/workflows/deploy.yml) auf den Dev-Worker aus.
