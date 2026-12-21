# Project Memory — Badkamer Lekkage Rotterdam

## Merkidentiteit (actueel, overschrijft eerdere merkinformatie)

- Bedrijfsnaam: **Badkamer Lekkage Rotterdam**
- Productiedomein: **https://www.badkamer-lekkage-rotterdam.nl**
- Client ID: **badkamer-lekkage-rotterdam**
- Publiek e-mailadres (alleen zichtbaar contactlabel voor de berichtenpopup): info@badkamer-lekkage-rotterdam.nl
- `leadEmail` blijft `''` (e-mailnotificaties uitgeschakeld)

## Vaste blueprintregels (hoogste prioriteit)

- De oorspronkelijke conversiearchitectuur en de **interactieve woningconfigurator** zijn vaste onderdelen van deze website.
- **LeadForm.astro, lead.ts, photo.ts, contact-storage.ts, ContactMessageModal.astro, WhatsAppModal.astro, MobileCallBar.astro en ChatWidget.astro** blijven byte voor byte intact.
- De map **public/triage/** met alle acht WebP-afbeeldingen blijft volledig intact (huis-isometrisch, huis-doorsnede, badkamer, cv-ketel, dak, kelder, keuken, plafond).
- Alle **tien hotspots** blijven behouden: Dak, Cv-ketel, Slaapkamer, Muur, Badkamer, Plafond, Woonkamer, Keuken, Vloer, Kruipruimte — inclusief alle SVG-polygonen, coördinaten, schaalberekeningen en labels.
- Formulierflow blijft: Probleem → Pand → Urgentie → Contact, met preselectMap en `preselect={service.slug}` op dienstenpagina's.

## Commerciële positionering

- Primair: **badkamerlekkage** in Rotterdam (zoekintentie: badkamerlekkage opsporen, lekkende douche, vocht achter tegels, schade bij benedenburen).
- Breed: volledige lekdetectiedienstverlening — 24 dienstenpagina's in 4 categorieën, 15 locatiepagina's.
- Badkamer staat vooraan in de specialisaties; de volledige woning blijft het centrale aanvraagmechanisme.
- Extra homepagesectie: "Wanneer wordt de plek nat?" (drie interactieve details-elementen, CTA naar `#woningcheck`).

## Kleurconfiguratie (tailwind.config.mjs)

- brand.primary `#09394B`, brand.primary-dark `#062B3A`, brand.dark `#041F2A`, brand.deep `#072D3B`, brand.tint `#E9F7FA`
- Helderturquoise accent op donker: `#54E5D2` (accent.DEFAULT)
- Donkerturquoise knopkleur: `#006D70` (accent.button), hover `#005A60` (accent.dark)
- Lichte accentvlakken: `#E2FAF6` (accent.tint), bodytekst `#142F3A` (ink), secundair `#526A75` (ink.muted)
- WhatsApp-, spoed-, succes- en foutkleuren ongewijzigd

## Centrale configuratie

- `src/config/site.mjs`: domain, clientId, companyName, publicEmail, portalUrl, portalUrls
- Dashboardbestemming: `https://lekdetectie.leadswebdashagency.nl/api/leads`
- Bestaande Worker-integratie (webdash-lead-router), Telegram-koppeling, WhatsApp-integratie en berichtenpopup ongewijzigd
- E-mailnotificaties uitgeschakeld; leadvelden bron_site/site_domain/source_url blijven window-gebaseerd

## SEO-architectuur

- Dynamische canonical via `Astro.site || Astro.url`; sitemap en robots.txt genereren met het nieuwe domein
- Per slug unieke `seoTitle` en `seoDescription` in `serviceSeo` / `locationSeo` (src/lib/data.ts)
- 47 sitemap-URL's: 7 vaste pagina's, 24 diensten, 15 locaties, 1 blogartikel
- Huisstijl in Logo.astro en favicon.svg: donker oceaanblauw `#09394B` met turquoisedruppel `#54E5D2`
