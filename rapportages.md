---
title: Rapportages
nav_order: 16
permalink: /rapportages/
---

# Rapportages
{: .no_toc }

Cijfers over verkoop, herkomst, activiteit, scans, leden en vrijwilligers, met een Excel-download bij elke tabel.
{: .fs-6 .fw-300 }

1. TOC
{:toc}

---

## Algemeen

Alle rapportages staan in het menu onder **Rapportages**. Je ziet alleen de rapportages waarvoor je de rechten hebt;
bij elke rapportage hieronder staat welke.

- Beweeg over een staaf in een grafiek voor het precieze getal; de tabel eronder geeft dezelfde cijfers.
- Met de knop **Excel** bij een tabel download je precies die rijen.
- Een **periode** kies je met een begin- en einddatum (**Vanaf** en **Tot en met**), of met een snelknop: **30 dagen**,
  **90 dagen** of **1 jaar**, steeds tot en met vandaag. De snelknop vult beide data in; daarna kun je ze nog aanpassen.
- Zet een rapportage die je vaak gebruikt bij je [favorieten]({{ '/aan-de-slag/#favorieten' | relative_url }}); de
  gekozen filters gaan mee.

## Verkoop

{: .rechten }
**Rechten:** `orders:read`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Wat er betaald is: tickets, producten, administratiekosten (als je die rekent) en het totaal, per event en per tickettype. Een bestelling telt op de dag dat
hij betaald is. De pagina opent op het **laatste event**: het event dat het laatst begonnen is of nu loopt. Kies een
ander event, **Alle events**, of een **periode**. Onderaan staan de bestellingen per betaalwijze en per **kanaal**
(webshop, beheer of kassa); waar de webshopbestellingen vandaan kwamen, zie je bij [Herkomst](#herkomst).

Met [btw]({{ '/webshop/#btw' | relative_url }}) aan staat er ook een tabel **Btw per tarief**: per tarief het bedrag
zonder btw, de btw en het bedrag met btw, voor tickets, producten en administratiekosten samen. Wat verkocht is voordat
btw aan stond, staat apart als *Geen btw vastgelegd*. Geef deze tabel (met **Excel**) aan je boekhouder voor de
btw-aangifte.

![Verkoop]({{ '/assets/images/report-sales.png' | relative_url }})

Kies je **Alle events** en een periode (bijvoorbeeld met **Dit jaar** of **30 dagen**), dan staat onder elke tegel wat
er **vorig jaar** in dezelfde dagen verkocht werd, met het verschil in procenten. Bij één event vergelijk je met
[Verkoop vergelijken](#verkoop-vergelijken) tegen de andere edities.

Zijn er [kortingscodes]({{ '/webshop/#kortingscodes' | relative_url }}) gebruikt, of is er op de kassa korting met de
hand gegeven, dan staat onderaan het blok **Korting**: per kortingscode het aantal bestellingen, de korting en wat die
bestellingen betaalden. Unieke codes tellen mee bij hun kortingscode. Met een klik op de code zie je de bestellingen.
De korting zit al in de bedragen erboven: er gaat niets meer af.

![Korting per kortingscode]({{ '/assets/images/report-sales-korting.png' | relative_url }})

## Herkomst

{: .rechten }
**Rechten:** `orders:read`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Waar de webshopbestellingen vandaan kwamen: per [bron]({{ '/evenementen-en-tickets/#bronnen-waar-komen-de-bestellingen-vandaan' | relative_url }})
(de link of QR-code die je bij **Delen** op de eventpagina maakt) het aantal bestellingen, tickets en de omzet.
Bronnen zonder bestellingen staan er met 0 bij, zodat je ziet wat niets opleverde. Onderaan staat **Direct**: de
bestellingen zonder bron. Een code zonder bron (zelf getypt, of de bron is verwijderd) staat onder de code zelf.

Alleen betaalde webshopbestellingen tellen, op de dag dat ze betaald zijn. Filter op **event** en **periode**, zoals
bij Verkoop. Met een event tellen de bestellingen met een ticket van dat event, en alleen die tickets.

**Over de tijd**: een grafiek laat per dag, week of maand zien hoeveel er via de drukste bronnen en direct besteld
is. Zo zie je wanneer een poster of bericht effect had. Per dag bij een korte periode (tot twee maanden), per week tot
twee jaar, daarboven per maand. De tabel **Per periode** eronder heeft de precieze aantallen (ook naar Excel). Klik op
een bron in de tabel **Per bron** voor de bestellingen die via die bron kwamen.

![Herkomst]({{ '/assets/images/report-referrals.png' | relative_url }})

## Activiteit

{: .rechten }
**Rechten:** `logs:read`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Wat er per dag gebeurde in je organisatie: tickets gemaakt, bestellingen betaald, omzet, nieuwe accounts, actieve
gebruikers en acties in het logboek. Kies een periode van hooguit twee jaar; zonder keuze zie je de laatste 30 dagen.

![Activiteit]({{ '/assets/images/report-activity.png' | relative_url }})

## Scans

{: .rechten }
**Rechten:** `scans:read`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

De doorgangen bij de checkpoints: hoeveel er zijn toegelaten, met een waarschuwing toegelaten of geweigerd, per
checkpoint per dag, en hoeveel **deelnemers** dat waren: mensen in plaats van scans. Een tweede tabel geeft per checkpoint
het aantal verschillende deelnemers over de hele periode; wie op twee dagen kwam, telt daar één keer. De grafiek laat
zien op welk **uur van de dag** het druk is, handig om de bezetting bij de ingang te
plannen. Filter op **event**, **checkpoint** en **periode**; zonder event of periode zie je de laatste 30 dagen.

![Scans]({{ '/assets/images/report-scans.png' | relative_url }})

## Binnenkomst

{: .rechten }
**Rechten:** `scans:read`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Tijdens het event zelf: wie is er al binnen en wie nog niet? **Rapportages → Binnenkomst** toont voor één dag van een
event:

- hoeveel **tickets** er voor die dag zijn, hoeveel mensen **binnen** zijn en hoeveel **nog niet gekomen**, met een balk;
- hoeveel er in de **laatste 15 minuten** binnenkwamen;
- de binnenkomst **per kwartier**, zodat je ziet wanneer het druk was;
- **per ingang** (checkpoint) en per terminal: hoeveel er binnen zijn, in de laatste 15 minuten, hoeveel er zijn
  **geweigerd** of **dubbel** gescand, en de tijd van de laatste scan. Scans in de app zonder terminal staan als
  *Gescand in de app*.

De pagina ververst vanzelf elke 30 seconden zolang hij open staat. Zo zie je bijvoorbeeld dat het bij de zij-ingang
stil is en bij de hoofdingang druk, en kun je mensen verschuiven. Kies bovenaan het event en de dag (standaard vandaag).

## Verkoop vergelijken

{: .rechten }
**Rechten:** `orders:read`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Hoe loopt de kaartverkoop ten opzichte van vorig jaar? Kies 1 tot 6 events (standaard het eerstvolgende event en de
andere edities met dezelfde naam zonder jaartal) en kies **Week** of **Dag**. Je ziet per week of dag **voor de
startdatum** hoeveel tickets er verkocht (betaald) zijn, dus ook edities op andere data liggen gelijk.

- Bovenaan, als een van de events nog moet beginnen: hoeveel er nu verkocht is, en hoeveel de andere edities
  hadden op hetzelfde aantal dagen voor hun start, met hoeveel procent meer of minder het nu is.
- Een staafgrafiek met per editie een eigen kleur, en een tabel met per week of dag het aantal en het opgetelde
  totaal. Verkoop op de dag zelf of later staat apart onder **Tijdens**, verkoop van langer geleden onder **Eerder**.
- De tabel kun je downloaden als Excel.

Bestellingen uit EventVOX 1 tellen mee op hun besteldatum (EventVOX 1 bewaarde niet wanneer er betaald is). Had een
bestelling daar geen datum, dan telt hij alleen mee in het totaal, met de melding **zonder betaaldatum**.

## Scans vergelijken

{: .rechten }
**Rechten:** `scans:read`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Organiseer je een evenement ieder jaar, dan zet je hier de edities naast elkaar. Kies 2 tot 6 events (standaard het
laatst gestarte event en de andere edities met dezelfde naam zonder jaartal) en eventueel één checkpoint. Je ziet de
doorgangen per **dag van het evenement** (dag 1 is de startdatum, dus ook edities op andere data liggen gelijk) en per
**uur van de dag**, met het aantal verschillende tickets erbij.

## Rol en abonnement

{: .rechten }
**Rechten:** `roles:read`{: .recht } en `subscriptions:read`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Kies een **rol** en een **abonnement**. Je ziet iedereen met die rol, en of een van zijn deelnemers een actief
abonnement heeft (en tot wanneer). Zo vind je bijvoorbeeld snel de leden die hun contributie nog niet betaald hebben.
Deze rapportage is er alleen met de module Abonnementen.

## Vrijwilligers

{: .rechten }
**Rechten:** `employees:read`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Hoeveel vrijwilligers er per jaar meehielpen, hoeveel daarvan **nieuw** waren en hoeveel **terugkwamen** van een eerder
jaar. Daaronder staat wie dit jaar meehelpt.

Onder **Per vrijwilliger** staat elke actieve vrijwilliger met het aantal diensten dit jaar en in totaal, de laatste en
de volgende dienst en hoeveel jaar iemand al meehelpt. Zet **Alleen wie dit jaar nog niet heeft geholpen** aan om te zien
wie je nog kunt vragen: wie dit jaar nog geen dienst had en ook niet is ingepland. Met **Excel** download je de tabel.
Beide aantallen tellen alleen diensten die al zijn begonnen; een ingeplande dienst staat bij **Volgende dienst**.

![Per vrijwilliger]({{ '/assets/images/report-volunteers-people.png' | relative_url }})

![Vrijwilligers]({{ '/assets/images/report-volunteers.png' | relative_url }})

## Pick-Up statistieken

{: .rechten }
**Rechten:** `pickups:read`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Hoe de ophaalrondes gingen. Je vindt het bij **Rapportages → Pick-Up statistieken**, of via de knop **Statistieken**
op de pagina Pick-Up. Kies een **jaar** (of *Alle jaren*) en eventueel één **event**.

- Bovenaan de totalen: het aantal rondes en adressen, hoeveel er **afgerond** zijn, **niemand thuis** of
  **overgeslagen**, en hoeveel er nog open staan. Ook hoeveel adressen zich via het **formulier** aanmeldden en hoeveel
  verschillende **vrijwilligers** meereden.
- **Adressen per jaar**: alle jaren naast elkaar, om te vergelijken.
- **Per maand**, **per ronde** en **per plaats**: zo zie je welke rondes en welke plaatsen het drukst waren.
- **Vrijwilligers met de meeste rondes**.

Elke tabel kun je als Excel downloaden.

![Pick-Up statistieken]({{ '/assets/images/report-pickups.png' | relative_url }})
