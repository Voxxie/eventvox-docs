---
title: Sponsoring en schermen
nav_order: 15
permalink: /sponsoring-en-schermen/
---

# Sponsoring en schermen
{: .no_toc }

Sponsoren en hun afspraken per jaar bijhouden, en schermen vullen met sponsoren en berichten.
{: .fs-6 .fw-300 }

1. TOC
{:toc}

---

## Sponsoren

{: .rechten }
**Rechten:** `sponsors:read`{: .recht } om ze te zien; `sponsors:create`{: .recht } `sponsors:update`{: .recht } `sponsors:delete`{: .recht } om ze te beheren. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Ga naar **Sponsoring → Sponsoren**. Je ziet elke sponsor met de afspraken van het gekozen jaar.

![Sponsoren]({{ '/assets/images/sponsors.png' | relative_url }})

Filter op **jaar**, **status** (ook *nog niets afgesproken*), **pakket** (Brons, Zilver, Goud, Platinum), **sponsorbrief**
en wat iemand krijgt (presentje, folder, scherm, banner, bordje). Zo maak je snel een lijst als "wie krijgt nog een
sponsorbrief" of "wie krijgt een presentje", die je kunt exporteren.

### De pagina van een sponsor

![Sponsor]({{ '/assets/images/sponsor.png' | relative_url }})

- **Gegevens**: adres, contactpersoon, telefoon, e-mail en website.
- **Logo** en **schermbestand** (een afbeelding of video voor de schermen).
- **Per jaar**: de afspraken van dat jaar (status, pakket, sponsorbrief, waarde, wat de sponsor krijgt). Kies het jaar
  in de lijst. Voor een nieuw jaar klik je **Jaar toevoegen**; het formulier kan de afspraken van een eerder jaar
  overnemen, zodat je alleen hoeft aan te passen wat anders is.

{: .tip }
De sponsorbrief verstuur je als [mailing]({{ '/communicatie/#mailings' | relative_url }}) aan *de sponsoren van een
jaar*, met het vinkje *dit is de sponsorbrief*. Dan wordt bij elke sponsor vastgelegd dat de brief verstuurd is.

{: .tip }
Heb je een WordPress-site? Met de [WordPress-plugin]({{ '/wordpress/#sponsoren' | relative_url }}) staan de actieve
sponsoren van dit jaar met hun logo en een link naar hun website vanzelf op je site.

### Facturen aan een sponsor

{: .rechten }
**Rechten:** `sponsors:read`{: .recht } om ze te zien en de PDF te openen; `sponsors:update`{: .recht } om ze te maken, te versturen, op betaald te zetten en te crediteren.

Onderaan de pagina van een sponsor staat de kaart **Facturen**. Daar maak je een factuur voor de sponsor, verstuur je hem
per mail en houd je bij of hij betaald is.

![Facturen van een sponsor]({{ '/assets/images/sponsorfacturen.png' | relative_url }})

**Een factuur maken.** Klik **Factuur maken** en vul in:

- het **sponsorjaar** (standaard het jaar dat je bekijkt);
- de **vervaldatum** (standaard vandaag plus de betaaltermijn uit de [factuurgegevens]({{ '/webshop/#factuurgegevens' | relative_url }}));
- eventueel het **btw-nummer van de sponsor**;
- de **regels**: omschrijving, aantal en prijs **exclusief btw**, met per regel een btw-tarief. De eerste regel staat al
  klaar, bijvoorbeeld *Sponsoring 2026 (Goud)*. Een korting vul je in als regel met een min-bedrag.

Onderaan zie je meteen het totaal zonder btw, de btw per tarief en het bedrag **te betalen**, precies zoals op de PDF.
Gebruikt je organisatie geen [btw]({{ '/webshop/#btw' | relative_url }}), dan zijn de regels vrijgesteld van btw.
Met **Meteen per mail versturen** gaat de factuur na het maken direct naar het e-mailadres van de sponsor.

![Factuur maken]({{ '/assets/images/sponsorfactuur-maken.png' | relative_url }})

De factuur krijgt het volgende nummer uit dezelfde reeks als de facturen van bestellingen. Op de PDF staan je
organisatie (met adres, KvK-nummer, btw-nummer en IBAN), de sponsor, de regels, de btw per tarief en de vervaldatum, met
onderaan *Graag betalen vóór … op IBAN … t.n.v. …, onder vermelding van factuurnummer …*.

**Per factuur** kun je via het pijltje naast **PDF**:

- **Per mail versturen**: de PDF gaat als bijlage mee, vanuit de mailbox van de [webshop]({{ '/webshop/' | relative_url }}).
  Je kunt een ander adres kiezen (bijvoorbeeld de boekhouding van de sponsor) en een eigen tekst toevoegen; die komt boven de
  standaardtekst met het bedrag, de vervaldatum en het IBAN. Wanneer hij verstuurd is, zie je in de kolom *Verstuurd*.
- **Betaald** zetten als het geld binnen is (of **Toch niet betaald** als je je vergiste).
- **Crediteren**: er komt een creditfactuur met een eigen nummer, die de hele factuur laat vervallen. Dat kan één keer
  per factuur. Ook een creditfactuur kun je per mail versturen.

![Factuur versturen]({{ '/assets/images/sponsorfactuur-versturen.png' | relative_url }})

De **status** van een factuur is *Open*, *Te laat* (de vervaldatum is voorbij), *Betaald* of *Gecrediteerd*. Bovenaan de
kaart staat wat de sponsor nog moet betalen. In de lijst van **Sponsoren** zie je in de kolom **Open facturen** per
sponsor het openstaande bedrag, rood als er een factuur te laat is.

{: .tip }
Alle sponsorfacturen staan ook onder [Financiën → Facturen]({{ '/deelnemers-en-bestellingen/#overzicht-van-alle-facturen' | relative_url }}).
Kies daar **Bron: Sponsoren** en **Betaling: Te laat** voor een lijst van wie je nog moet herinneren.

{: .info }
Verwijder je een sponsor, dan blijven zijn facturen bewaard; je vindt ze nog in het overzicht van alle facturen, en
de PDF opent daar gewoon.

## Schermen

{: .rechten }
**Rechten:** `screen_messages:read`{: .recht } of `sponsors:read`{: .recht } om de schermen te zien; `screen_messages:create`{: .recht } `screen_messages:update`{: .recht } `screen_messages:delete`{: .recht } voor de berichten. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Met **Sponsoring → Schermen** vul je de schermen op je evenement: een tv bij de ingang, een beamer in de zaal. Er
is geen inlog nodig op het scherm zelf: open het adres in de browser van het scherm, op volledig scherm.

![Schermen]({{ '/assets/images/screens.png' | relative_url }})

Er zijn twee soorten schermen:

- **Namenscherm**: de tekst boven de namen (bijvoorbeeld "Dit event is powered by:") met de namen van de actieve
  sponsoren van dit jaar, elke drie seconden de volgende;
- **Sponsorslideshow**: de logo's of schermbestanden van de sponsoren met *Scherm* in de afspraken van dit jaar. Hoe
  hoger het pakket, hoe langer een sponsor in beeld is. Een logo dat niet laadt (bijvoorbeeld verwijderd), slaat de
  slideshow over, zodat er nooit een kapot plaatje in beeld staat.

Kopieer of open het adres van het scherm met de knoppen.

Een scherm kan dagen blijven aanstaan. Het haalt zelf nieuwe sponsoren en berichten op en werkt zichzelf bij als er
een nieuwe versie van EventVOX is (tussen twee dia's, nooit tijdens een waarschuwing). Op een laptop of tablet vraagt
het scherm het apparaat om niet op slaapstand te gaan, als de browser dat kan.

{: .tip }
Staat er nog een adres van de oude EventVOX op een scherm (`/mediacast/slideshow` of `/mediacast/sponsorscreen`), dan
stuurt EventVOX dat vanzelf door naar de slideshow of het namenscherm. Je hoeft niets aan te passen; wil je het netjes
hebben, zet dan het adres van deze pagina op het scherm.

### Berichten

Onder **Berichten** zet je tekst op de schermen:

| Soort | Waar |
|:------|:-----|
| **Mededeling** | Een dia tussen de sponsoren in de slideshow, om de beurt. |
| **Waarschuwing** | Groot en in rood over alles heen, op elk scherm, tot je hem uitzet. Bijvoorbeeld bij onweer. |
| **Scanschermen** | Op de [terminals]({{ '/toegang-en-scannen/#terminals' | relative_url }}) die geen eigen bericht hebben. |

De tekst heeft opmaak (koppen, vet, kleur, opsommingen) en wordt op elk scherm zo groot mogelijk getoond. Elk bericht
zet je aan of uit, eventueel met een begin- en eindtijd. De schermen nemen een wijziging binnen een halve minuut over.
