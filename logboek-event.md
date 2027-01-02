---
title: Logboek event
nav_order: 13
permalink: /logboek-event/
---

# Logboek event
{: .no_toc }

Wat er tijdens het event gebeurt vastleggen: EHBO, beveiliging, storingen en klachten, met tijd en plek.
{: .fs-6 .fw-300 }

1. TOC
{:toc}

---

## Hoe het werkt

Tijdens een event gebeurt er van alles: iemand wordt onwel, er is een ruzie bij de bar, een scanner doet het niet, een
buurman belt over het geluid. Met het **logboek** schrijf je dat meteen op, met de tijd, de plek en wat er is gedaan.
Achteraf weet je precies wat er gebeurde, en bij de evaluatie of een vraag van de gemeente of de verzekeraar heb je het
zwart op wit. Ga naar **Events → Logboek event**.

De module **Logboek event** moet aan staan voor je organisatie.

{: .rechten }
**Rechten:** `incidents:read`{: .recht } om het logboek te zien; `incidents:create`{: .recht } om een melding en een notitie te maken; `incidents:update`{: .recht } om een melding te wijzigen, te sluiten en weer te openen; `incidents:delete`{: .recht } om een melding te verwijderen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

![Logboek event]({{ '/assets/images/logboek-event.png' | relative_url }})

Elke melding heeft een **soort**:

| Soort | Bijvoorbeeld |
|:------|:-------------|
| **EHBO** | Iemand onwel, een snijwond, een wesp |
| **Beveiliging** | Ruzie, een vechtpartij, iemand die de weg kwijt is |
| **Storing** | Stroom weg, een scanner of kassa die het niet doet |
| **Klacht** | Geluidsoverlast, een klacht van een bezoeker |
| **Overig** | Al het andere |

Bovenaan tel je per soort hoeveel meldingen er zijn. Filter op event, op **Open** of **Gesloten** (of **Alles**), op
soort, of zoek op een woord uit de plek of de omschrijving. De lijst ververst vanzelf elke halve minuut, zodat de
coördinator in de centrale post meteen ziet wat er binnenkomt.

## Een melding maken

1. Klik op **Nieuwe melding**.
2. Kies de **soort**, de **tijd** (standaard nu) en de **plek**, bijvoorbeeld *bij het podium*.
3. Kies het **event**. Laat je dit op *Het event dat nu bezig is*, dan kiest EventVOX het event dat op dat moment loopt.
4. Schrijf bij **Wat is er gebeurd?** kort wat er is gebeurd en klik op **Melden**.

## Notities en sluiten

Klik op een melding om hem te openen. Je ziet wie hem heeft gemeld (een gebruiker of een EHBO-terminal) en alle
notities. Zo bouw je het verhaal op: *10:42 ouders gebeld*, *10:55 opgehaald*.

- **Notitie toevoegen**: wat er daarna is gebeurd. Een notitie kan niet meer worden gewijzigd.
- **Afsluiten**: de melding is afgehandeld. Schrijf erbij hoe, bijvoorbeeld *naar huis gegaan* of *scanner vervangen*.
- **Weer openen**: als er toch nog iets moet gebeuren.
- **Wijzigen** en **Verwijderen**: verwijder alleen een melding die per vergissing is gemaakt.

## Op de EHBO-terminal

Een [EHBO-terminal]({{ '/toegang-en-scannen/#de-ehbo-terminal' | relative_url }}) heeft een knop **Logboek**. Daarmee
maakt de EHBO-post zelf een melding, zonder in te loggen: soort, plek en wat er is gebeurd. De terminal ziet alleen
zijn eigen meldingen van de laatste 24 uur, en kan er een notitie bij zetten en ze sluiten. In het logboek staat dan de
naam van de terminal als melder.

![Het logboek op de EHBO-terminal]({{ '/assets/images/scanterminal-logboek.png' | relative_url }})

### Een melding over een deelnemer

Heeft de EHBO de kaart van iemand open (gescand, polsbandje of gezocht), dan staat rechtsboven **Melding maken**. Het
formulier opent met soort *EHBO* en *Over: Anna Aanwezig*; de melding wordt aan die deelnemer gekoppeld. Alleen met
internet (het logboek werkt niet offline).

![Een melding over een deelnemer]({{ '/assets/images/scanterminal-melding-deelnemer.png' | relative_url }})

In het logboek staat bij zo'n melding **Over** met een link naar de deelnemer, maar alleen voor wie tickets en
deelnemers mag zien (`tickets:read`{: .recht }). Wie alleen het logboek mag zien, leest *een deelnemer (je mag
deelnemers niet zien)*: dat er iemand bij hoort, niet wie. De naam komt nooit in het logboek van de organisatie.

## Privacy

Een logboek met EHBO-meldingen gaat over mensen, soms over hun gezondheid. Schrijf er daarom niet meer in dan nodig:

- liever *bezoeker onwel, water gegeven* dan een naam en een diagnose;
- geen medische details als ze niet nodig zijn voor wat er daarna moet gebeuren;
- geef alleen wie het nodig heeft (de coördinator, de EHBO, de beveiliging) een rol met rechten op het logboek.

Een melding gaat wel mee in [Alles exporteren]({{ '/organisatie/#alles-exporteren' | relative_url }}). Verwijder oude
meldingen die je niet meer nodig hebt.
