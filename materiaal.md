---
title: Materiaal
nav_order: 12
permalink: /materiaal/
---

# Materiaal
{: .no_toc }

Portofoons, hesjes, kassa's en scanners uitlenen: wie heeft wat, en wanneer moet het terug.
{: .fs-6 .fw-300 }

1. TOC
{:toc}

---

## Hoe het werkt

Op een event gaat er veel materiaal van hand tot hand: portofoons voor de ploegleiders, hesjes voor de verkeersregelaars,
een kassa voor de bar. Met **Materiaal** houd je bij wie wat heeft. Elk item heeft een eigen **code**, die je als
sticker (QR-code) op het item plakt. Aan de balie scan je die code bij uitgeven en bij innemen. Ga naar **Logistiek → Materiaal**.

Er zijn drie tabbladen:

| Tabblad | Wat je er doet |
|:--------|:---------------|
| **Balie** | Uitgeven en innemen door te scannen. |
| **Materiaal** | De lijst met items: wie heeft wat, toevoegen, wijzigen en stickers printen. |
| **Uitgeleend** | Wat er nu uit is, wat te laat is en wat al terug is. |

{: .rechten }
**Rechten:** `equipment:read`{: .recht } om de lijst te zien; `equipment:create`{: .recht } voor de balie (uitgeven en innemen); `equipment:update`{: .recht } om materiaal toe te voegen en te wijzigen; `equipment:delete`{: .recht } om het te verwijderen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

{: .tip }
Geef de vrijwilligers aan de balie een rol met alleen *Materiaal: aanmaken* en *lezen*. Dan kunnen ze uitgeven en
innemen, maar geen items wijzigen of verwijderen.

## Materiaal toevoegen

Ga naar het tabblad **Materiaal** en klik **Toevoegen**:

- **Naam**: bijvoorbeeld *Portofoon*.
- **Soort**: om te groeperen en te filteren, bijvoorbeeld *Portofoons* of *Hesjes*. Eerder gebruikte soorten staan in
  de keuzelijst.
- **Code**: leeg laten en EventVOX maakt voor elk item een eigen code (zoals `EVX-7KQ2M9XA`). Heeft het item al een
  barcode of een nummer, scan of typ die dan hier.
- **Aantal**: heb je er meer, zet het aantal dan hoger (tot 200). De items krijgen een nummer: *Portofoon 1*,
  *Portofoon 2*, … Met een eigen code krijgt de code ook een nummer: `PF-1`, `PF-2`, …

![Materiaal]({{ '/assets/images/materiaal-lijst.png' | relative_url }})

Bovenaan zie je hoeveel items er zijn, hoeveel beschikbaar, uitgeleend en te laat. In de lijst staat bij een uitgeleend
item bij wie het is en tot wanneer; te laat is rood. Zoek op naam, code of op wie het heeft, of filter op soort en status.

### Stickers printen

Klik **Stickers printen**: alle items die je ziet komen met hun QR-code, naam en code op een A4. Filter eerst als je
alleen een deel wilt, bijvoorbeeld de soort *Hesjes*. Print op stickervellen, of knip uit en plak af met tape.

### Wijzigen, uitzetten en verwijderen

Met **Wijzigen** pas je de naam, soort, code of notitie aan. Is een item stuk of in reparatie, zet dan *In gebruik*
uit: het staat dan op **Uit** en kan niet worden uitgeleend. Een item dat nog uitgeleend is, kun je pas uitzetten als
het terug is.

**Verwijderen** kan alleen bij een item dat nog nooit is uitgeleend (bijvoorbeeld een vergissing). Is het wel eens
uitgeleend, zet het dan uit: zo blijft de geschiedenis bewaard. Met de knop met het klokje zie je de **geschiedenis**
van een item: wie het wanneer had en in welke staat het terugkwam.

## Uitgeven

Ga naar het tabblad **Balie** en kies **Uitgeven**.

1. Vul bij **Naam** in aan wie je het geeft, bijvoorbeeld *Bea Bakker (barploeg)*. Een **telefoonnummer** is handig
   als iets niet terugkomt.
2. **Terug vóór** staat op vanavond 23:00; pas het aan als het item langer mee mag.
3. Scan de items één voor één in het veld **Code**. Een handscanner typt de code en drukt zelf op Enter. Op een
   telefoon of tablet tik je op **Camera** en houd je de QR-codes een voor een voor de camera.
4. Klik **Uitgeven**. Alles in het lijstje gaat in één keer naar deze persoon.

![Uitgeven aan de balie]({{ '/assets/images/materiaal-uitgeven.png' | relative_url }})

EventVOX zegt het meteen als een item niet kan: een **onbekende code**, een item dat **al uitgeleend** is (met aan wie:
neem het dan eerst in), een item dat **uit** staat, of een item dat al in het lijstje staat. Met het kruisje haal je
een item weer uit het lijstje.

## Innemen

Ga naar het tabblad **Balie** en kies **Innemen**. Kies eerst de **staat** (Goed, Beschadigd of Niet compleet) en typ
eventueel een opmerking, bijvoorbeeld *antenne krom*. Scan dan het item: het is meteen terug. De staat springt daarna
weer op *Goed*, klaar voor het volgende item.

![Innemen aan de balie]({{ '/assets/images/materiaal-innemen.png' | relative_url }})

Rechts zie je wat er aan deze balie is teruggekomen, van wie, en of het te laat was. Bij het tabblad **Uitgeleend** kun
je ook vanuit de lijst een item innemen met **Innemen**, bijvoorbeeld als de sticker eraf is.

## Wat is er nog uit?

Het tabblad **Uitgeleend** laat zien wat er nu uit is, met bij wie, het telefoonnummer, wanneer het is uitgegeven en door
wie, en tot wanneer. Met de knoppen kies je **Te laat** (alleen wat over de tijd is), **Terug** (wat al is ingenomen, met
de staat) of **Alles**. Zoek op naam om te zien wat één persoon nog heeft.

{: .tip }
Bel na het event iedereen in *Te laat* even na: het telefoonnummer staat erbij.

## Privacy

Bij een uitlening bewaart EventVOX alleen de naam en het telefoonnummer die je invult; er hoeft geen account te zijn.
Heeft je organisatie een [bewaartermijn]({{ '/organisatie/#bewaartermijn' | relative_url }}), dan worden naam,
telefoonnummer en notitie van teruggebrachte uitleningen na die termijn gewist. Het item en de geschiedenis blijven staan.
