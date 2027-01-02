---
title: Evenementen en tickets
nav_order: 4
permalink: /evenementen-en-tickets/
---

# Evenementen en tickets
{: .no_toc }

Een event aanmaken, tickettypes instellen en tickets uitgeven.
{: .fs-6 .fw-300 }

1. TOC
{:toc}

---

## Events

{: .rechten }
**Rechten:** `events:read`{: .recht } om ze te zien; `events:create`{: .recht } `events:update`{: .recht } `events:delete`{: .recht } om ze aan te maken, te wijzigen en te verwijderen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Ga naar **Evenementen → Events**. Je ziet alle events van je organisatie, met filters op startdatum en status.

![Lijst met events]({{ '/assets/images/events.png' | relative_url }})

### Een event aanmaken

1. Klik op **Nieuw event**.
2. Vul de **naam** in en kies de **status**:
   - **Concept**: nog niet zichtbaar in de webshop en niet te scannen;
   - **Gepubliceerd**: zichtbaar en in gebruik;
   - **Geannuleerd**: het event gaat niet door.
3. Vul de **beschrijving** ([met opmaak]({{ '/webshop/#opgemaakte-tekst' | relative_url }})), **start**, **einde** en **locatie** in.
4. Optioneel: een **afbeelding**. Klik op **Bestand kiezen** en kies een JPEG-, PNG- of WebP-bestand van je computer of
   telefoon; het wordt automatisch verkleind. De afbeelding komt bovenaan het event, in de webshop en op de tickets.
   Bij **Bewerken** kies je een nieuwe (die vervangt de oude) of vink je **Afbeelding verwijderen** aan.
5. **Op het dashboard tonen** staat standaard aan. Zet het uit voor een event dat het hele jaar doorloopt, bijvoorbeeld
   één event voor alle abonnementen: dan staat het niet bij de events die nu bezig zijn, de komende events en de
   verkoop op het dashboard. Het blijft gewoon in de webshop, bij het scannen en in de rapportages. Op de eventpagina
   zie je dan **Niet op het dashboard** naast de naam.
6. **Herinnering vóór het event sturen** (alleen met de webshop): staat standaard aan. Staat bij
   [Notificaties]({{ '/communicatie/#notificaties' | relative_url }}) de *Herinnering vóór het event* aan, dan krijgt
   iedereen met een ticket vooraf een mail met de tijd, de plaats en de tickets als PDF. Met **Eigen tekst in de
   herinnering** zet je er iets bij voor dit event, bijvoorbeeld waar je kunt parkeren of wat je meeneemt. Zet de
   schakelaar uit voor een event waarvoor geen herinnering hoeft, zoals een doorlopend event voor abonnementen.
7. Klik op **Event aanmaken**.

![Nieuw event]({{ '/assets/images/event-new.png' | relative_url }})

![Herinnering bij een event]({{ '/assets/images/event-reminder.png' | relative_url }})

{: .tip }
Werk je aan een event dat nog niet af is? Laat het op **Concept** staan tot alles klopt, en publiceer het dan.

### De eventpagina

Klik op de naam van een event om het te openen. Hier zie je de gegevens en, met de bijbehorende modules, de kaarten
**Tickets** (de tickettypes) en **Roosters**. Met **Bewerken** wijzig je het event.
Met **EHBO-lijst** druk je de lijst voor de EHBO-post af, voor als het internet het niet doet (zie
[De EHBO-lijst op papier]({{ '/toegang-en-scannen/#de-ehbo-lijst-op-papier' | relative_url }})).

![Eventpagina]({{ '/assets/images/event.png' | relative_url }})

{: .let_op }
Een event met tickets kun je niet verwijderen. Zet het dan op **Geannuleerd**.

### Een event kopiëren voor volgend jaar

Komt je event elk jaar terug? Open het event van dit jaar en klik op **Kopiëren**. Je kiest:

- de **naam**: het jaartal schuift vanzelf op (*Zomerfeest 2027* wordt *Zomerfeest 2028*);
- de **start**: standaard een jaar later, op dezelfde dag van de week. Alle tijden schuiven evenveel op: de eindtijd,
  de geldigheid van de tickets, de verkoopperiode, de prijsstaffels en de diensten;
- **wat er meegaat**: tickettypes (met prijzen, regels en staffels), producten (zonder barcode), roosters met diensten
  (dicht en niet gepubliceerd, zonder beschikbaarheid en zonder ingeplande vrijwilligers) en de vragenlijsten van het
  event.

![Event kopiëren]({{ '/assets/images/event-kopieren.png' | relative_url }})

De kopie is een **concept**: niemand ziet hem in de webshop tot je hem op **Actief** zet. Verkochte tickets,
bestellingen, scans, de gastenlijst, fysieke tickets, kortingscodes en foto's gaan nooit mee; een loting krijgt een
nieuwe datum.

{: .rechten }
**Rechten:** `events:create`{: .recht }.

### De tickets van een event delen

Met **Delen** op de eventpagina (met de modules Webshop en Tickets) krijg je alles om de tickets van dit event te
verspreiden:

- de **link** naar de webshop bij dit event, om te kopiëren of in een mail of bericht te zetten;
- een **QR-code** van die link voor een poster of flyer, te downloaden als PNG of SVG;
- een **knop-code**: een knop **Kaarten kopen** in de [huisstijl]({{ '/webshop/#huisstijl' | relative_url }})
  van je organisatie (accentkleur, hoeken, lettertype), om op een website of in een nieuwsbrief te plakken. Je ziet de
  knop er meteen boven; met een gekozen bron neemt de knop die mee;
- de **insluitcode** om de webshop van dit event op je eigen site te zetten (met de
  [WordPress-plugin]({{ '/wordpress/' | relative_url }}) kan het ook met een blok of shortcode).

De link opent de webshop meteen bij dit event; de koper kan daar ook naar andere events. Wie niet is ingelogd, ziet
eerst wat er voor dit event te koop is en logt pas in bij het kopen. Staat de webshop uit of is er voor dit event niets
te koop, dan zegt **Delen** dat erbij.

![Delen: link, QR-code en insluitcode]({{ '/assets/images/event-share.png' | relative_url }})

### Bronnen: waar komen de bestellingen vandaan?

Wil je weten of de poster in de supermarkt meer oplevert dan het bericht op Facebook? Maak dan voor elke plek een
**bron**. Kies bij **Delen** de bron in de keuzelijst **Bron**: de link, de QR-code en de insluitcode krijgen dan een
eigen code (bijvoorbeeld `?bron=poster-supermarkt`). Hang die QR-code op de poster en zet die link in het bericht.

- **Bron toevoegen** (met `events:update`{: .recht }): geef een naam, bijvoorbeeld "Poster supermarkt". De code maakt
  EventVOX van de naam, of je vult zelf een korte code in. Vink **Voor alle evenementen** aan voor een bron die je
  steeds gebruikt, zoals de nieuwsbrief; anders hoort hij bij dit event.
- Een bestelling onthoudt de bron waarmee de koper binnenkwam, ook als die eerst nog moet inloggen of een account
  maakt. Bestellingen zonder bron tellen als **Direct**.
- In [Rapportages → Herkomst]({{ '/rapportages/#herkomst' | relative_url }}) zie je per bron hoeveel er besteld is.
- Een bron verwijderen kan met de prullenbak naast de keuzelijst. Bestellingen die via die bron kwamen, blijven
  meetellen onder hun code, en een link of QR-code die al rondgaat, blijft werken.

EventVOX telt geen klikken of scans van de QR-code en houdt niets bij over bezoekers: alleen de bestelling krijgt de
code van de bron mee. Een code die iemand zelf achter de link zet, telt ook mee, onder die code.

## Tickettypes

{: .rechten }
**Rechten:** `ticket_types:create`{: .recht } `ticket_types:update`{: .recht } `ticket_types:delete`{: .recht }, met `events:read`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Een tickettype is een soort kaartje voor een event, bijvoorbeeld "Volwassene", "Kind" of "Passe-partout". Je beheert
ze op de eventpagina, in de kaart **Tickets**. Klik op **Nieuw tickettype**.

Bovenaan staat wat je bij bijna elk tickettype invult:

| Veld | Uitleg |
|:-----|:-------|
| **Naam** en **Beschrijving** | Zoals de koper ze in de webshop ziet. De beschrijving kan [met opmaak]({{ '/webshop/#opgemaakte-tekst' | relative_url }}). |
| **Prijs** | In euro's. Een gratis ticket heeft prijs 0. |
| **Capaciteit** | Hoeveel tickets er maximaal zijn. Leeg = onbeperkt. |
| **Max. per koper** | Hoeveel tickets één account mag kopen. |
| **Te koop** | Uit = niet meer te koop, bestaande tickets blijven geldig. |
| **Btw-tarief** | Alleen als [btw]({{ '/webshop/#btw' | relative_url }}) aan staat: 21%, 9%, 0%, vrijgesteld of **Standaardtarief** (zoals ingesteld bij de webshop). |
| **Verkoop vanaf / tot en met** | De periode waarin het type in de webshop te koop is. Leeg = vanaf nu, tot het einde. Buiten die periode staat het type niet in de webshop; is er bij een event geen enkel type te koop, dan staat het event er ook niet (ook niet in de WordPress-widget). Zodra de verkoop begint, verschijnt het vanzelf. |

De rest staat in blokken eronder. Een blok is ingeklapt en laat in één regel zien wat er is ingesteld, bijvoorbeeld
*Hele event · elk checkpoint* of *Webshopklanten · 4–12 jaar (harde eis)*. Klik erop om het open te klappen. Klopt er
bij het opslaan iets niet in een ingeklapt blok, dan klapt dat blok vanzelf open. Op een telefoon vult het formulier
het hele scherm, met **Opslaan** altijd onderin.

| Blok | Wat erin staat |
|:-----|:---------------|
| **Geldigheid en toegang** | **Geldig op**: wanneer het ticket toegang geeft, bijvoorbeeld elke avond van 17:30 tot 22:00 (geen periodes = het hele event). Zijn alle periodes voorbij, dan verdwijnt het type uit de webshop, ook als het event nog loopt (bijvoorbeeld een dagkaart voor een dag die al geweest is). Uitgeven kan nog wel. **Alleen geldig bij checkpoints**: vink checkpoints aan als het ticket alleen daar mag worden gescand, bijvoorbeeld een parkeerkaart alleen bij "Parkeren" (niets aangevinkt = overal geldig). **Niet tegelijk met andere activiteiten**: een deelnemer kan geen twee tickets met dit vinkje hebben waarvan de tijden overlappen, ook niet bij andere events; zie het voorbeeld hieronder. **Geen deelnemer kiezen (op naam van de koper)**: de koper bestelt een aantal kaarten zonder namen; zie [Kaarten op naam van de koper](#kaarten-op-naam-van-de-koper). |
| **Wie mag kopen** | **Rollen**: alleen accounts met deze rol kunnen het type kopen, bijvoorbeeld "Leden" (geen rollen = iedereen). **Leeftijd**: minimale en/of maximale leeftijd van de deelnemer op de eerste geldige dag van het ticket (zonder geldigheid: de start van het event), met wat er gebeurt als die niet klopt: een **harde eis** (niet te bestellen; de deelnemer moet dan ook een geboortedatum hebben), **alleen een waarschuwing**, of **zoals ingesteld bij de webshop**. **Vereist een ticket van**: alleen voor deelnemers die ook een ticket van een ander type hebben. Met de module Abonnementen ook **Alleen voor leden van**. |
| **Webshop** | **Groepsticket**: het type wordt per groep verkocht (bijv. een tafel voor 8); elk groepslid krijgt een eigen ticket (zie [Groepen]({{ '/webshop/#groepen' | relative_url }})). **Volgorde** in de webshop. **Over te dragen door de koper**: de koper kan het ticket doorsturen naar iemand anders; zie [Een ticket overdragen]({{ '/webshop/#een-ticket-overdragen' | relative_url }}). **Foto** (JPEG, PNG of WebP): klein bij het tickettype in de webshop, met een klik groot. Een nieuwe foto vervangt de oude; **Foto verwijderen** haalt hem weg. Foto's uit EventVOX 1 zijn overgenomen. |
| **Prijsstaffels (early bird)** | Een lagere prijs tot een datum of voor de eerste kaarten; zie [Prijsstaffels](#prijsstaffels-early-bird). |
| **Wachtlijst en loting** | **Geen**, **Wachtlijst als het uitverkocht is** of **Loting**, met hoe lang een aangeboden ticket wordt vastgehouden; zie [Wachtlijst en loting](#wachtlijst-en-loting). |
| **Op het ticket** | Een eigen **kleur** voor het e-ticket, zodat de scanners het type snel herkennen. |
| **Abonnement** | Alleen met de module Abonnementen: een *abonnementsticket* (geeft geen toegang bij de checkpoints) en *Geeft abonnement* (een geldig ticket maakt de deelnemer lid). Zie [Webshop → Abonnementen]({{ '/webshop/#abonnementen' | relative_url }}). |
| **Rol van de koper** | Alleen als je rollen mag toekennen of intrekken: **Geeft rol** (na betaling krijgt de koper deze rol) en **Neemt rol af** (na betaling gaat de koper uit deze rol). Bij **Hoe lang** kies je of de gegeven rol *permanent* is of blijft *zolang het abonnement loopt* (alleen als het type ook een abonnement geeft). De beheerdersrol kan niet. Zie het voorbeeld hieronder. |

{: .let_op }
Een tickettype waarvoor al tickets zijn verkocht, kun je niet verwijderen. Zet het dan uit (**Te koop** uitzetten).

### Voorbeeld: een avondprogramma met een keuze

Bij een zomerweek kunnen deelnemers met een weekkaart één avondprogramma kiezen: smaak A of smaak B, allebei op
dinsdag van 19:00 tot 21:00.

1. Maak de types **Smaak A** en **Smaak B**. Zet bij **Geldigheid en toegang** bij allebei de periode di 19:00–21:00 en
   zet **Niet tegelijk met andere activiteiten** aan.
2. Kies bij **Wie mag kopen → Vereist een ticket van** de **Weekkaart**, zodat alleen deelnemers met een weekkaart een
   smaak kunnen kiezen (dat mag in dezelfde bestelling).

Zit Smaak A voor een deelnemer in het mandje, of heeft die deelnemer Smaak A al, dan is die deelnemer bij Smaak B grijs,
met de reden erbij. Dat geldt voor alle types met het vinkje, ook bij andere events van je organisatie: een workshop
van 19:30 tot 20:30 botst ook. Tijden die op elkaar aansluiten (de ene eindigt om 21:00, de andere begint om 21:00)
botsen niet. Zonder geldigheid gelden de tijden van het event.

{: .info }
Geef je zelf tickets uit, of zet je een ticket op een andere deelnemer, dan mag het wel, maar krijg je een
waarschuwing. Wil een deelnemer wisselen van smaak, dan doe jij dat als beheerder: annuleer het ene ticket en geef
het andere uit.

### Kaarten op naam van de koper

Voor een gewone entreekaart hoeft niet iedereen een eigen deelnemer te hebben. Zet bij **Geldigheid en toegang**
**Geen deelnemer kiezen (op naam van de koper)** aan. Dan:

- kiest de koper in de webshop alleen een **aantal** (met min en plus), zonder deelnemers;
- komen alle kaarten op de koper zelf: in de webshop bij **Deelnemers** staat die als **Ikzelf**;
- toont het scanscherm bij elke kaart de naam van de koper, het type en welke kaart het is, bijvoorbeeld
  *Entree · kaart 2 van 4*;
- telt elke kaart in de rapportages als een eigen persoon.

![De webshop met een entreekaart zonder naam: een aantal in plaats van Kiezen]({{ '/assets/images/shop-buyer-tickets.png' | relative_url }})

Elke kaart heeft een eigen QR-code. Hoe vaak een kaart naar binnen mag, stel je in bij het checkpoint (bijvoorbeeld
één keer). Wil de koper een kaart toch op naam zetten, dan kan dat met **Ticket overzetten** in de webshop; daarna is
het een gewoon ticket voor die deelnemer.

{: .let_op }
Een kaart op naam van de koper gaat alleen met zijn eigen QR-code naar binnen, nooit met een tag (polsbandje): de
koper zou anders met één tag alle kaarten kunnen gebruiken. De EHBO-terminal toont bij zo'n kaart geen gegevens van de
koper, want wie de kaart draagt, weet je niet.

Een leeftijdsgrens, een groepsticket, een abonnement en **Niet tegelijk met andere activiteiten** gaan niet samen met
deze optie: die gaan allemaal over een bepaalde deelnemer.

### Voorbeeld: van aanmelding naar donateur

Iemand die zich aanmeldt als vrijwilliger komt in de rol "Donateur to be". Alleen die rol mag het tickettype "Donatie
nieuwe donateur" kopen (**Wie mag kopen → Rollen**). Dat type krijgt bij **Rol van de koper**: *Geeft rol* "Donateur" en
*Neemt rol af* "Donateur to be", en eventueel bij **Abonnement** *Geeft abonnement*. Zodra de donatie betaald is, is de
koper donateur en kan hij dit type niet nog eens kopen. Bestaande donateurs vernieuwen met een ander type, dat alleen
voor de rol "Donateur" is.

Kies bij **Hoe lang** *Zolang het abonnement loopt*, dan is iemand donateur zolang zijn donateurabonnement loopt. Verlengt
hij niet, dan gaat de rol Donateur er vanzelf af zodra het lidmaatschap is afgelopen. Een verlenging met een ander type of
plan van hetzelfde abonnement telt gewoon mee. "Donateur to be" komt dan niet terug.

De rol gaat naar de **koper**: het account dat bestelt, niet de deelnemer op het ticket.

{: .let_op }
Wordt het ticket of de bestelling geannuleerd, dan draait EventVOX alleen terug wat dit ticket deed: een rol die het ticket
gaf, gaat er weer af; een rol die het afnam, komt terug. Had de koper de rol al (bijvoorbeeld omdat je hem zelf gaf), dan
blijft die staan. Heeft de koper nog een ander geldig ticket dat hetzelfde doet, dan verandert er ook niets.

### Prijsstaffels (early bird)

Wil je vroege kopers belonen? Geef een tickettype in het blok **Prijsstaffels (early bird)** een of meer lagere prijzen.
Per staffel vul je in:

- een **naam**, bijvoorbeeld *Early bird* (de koper ziet die);
- de **prijs**;
- **tot** een datum en tijd, en/of **voor de eerste** zoveel kaarten.

De staffels gelden van boven naar beneden: de eerste die nog loopt, bepaalt de prijs. Is de datum voorbij of zijn de
kaarten van die staffel op, dan gaat de volgende in; na de laatste geldt de gewone **prijs** van het tickettype. Je kunt
tot 10 staffels maken, bijvoorbeeld *Early bird* € 17,50 tot 1 mei, daarna *Voorverkoop* € 20,00 tot de dag van het
event, en aan de deur de gewone prijs van € 25,00.

![Prijsstaffels bij een tickettype]({{ '/assets/images/tickettype-staffels.png' | relative_url }})

In de lijst met tickettypes staat bij zo'n type wat nu geldt, bijvoorbeeld *Early bird tot 1 mei*. In de webshop ziet
de koper de lagere prijs met een groen label: *Early bird · tot 1 mei 2027, nog 12 voor deze prijs · daarna € 20,00*.

{: .info }
De prijs telt op het moment van bestellen: wie een kaart in het mandje heeft als de staffel afloopt, betaalt bij het
afrekenen de nieuwe prijs. Een staffel *voor de eerste* kaarten kan midden in een bestelling aflopen; dan kosten de
eerste kaarten de lage prijs en de rest de volgende.

### Wachtlijst en loting

Is een event populair en het aantal tickets beperkt, dan is het snel uitverkocht, of wint wie het snelst klikt. Met
een **wachtlijst** of een **loting** gaat het eerlijker. Je stelt het in per tickettype, in het blok **Wachtlijst en
loting**. Het tickettype moet een **capaciteit** hebben, en het kan geen groepsticket zijn.

![Wachtlijst en loting bij een tickettype]({{ '/assets/images/tickettype-loting.png' | relative_url }})

**Wachtlijst als het uitverkocht is**
: Is het type uitverkocht, dan kunnen kopers zich in de webshop op de wachtlijst zetten, met hoeveel tickets ze willen.
  Komt er een plaats vrij (een ticket geannuleerd, een bestelling niet op tijd betaald, of je verhoogt de capaciteit),
  dan krijgt de eerste op de lijst een mail en houden we de tickets voor diegene vast. Koopt die niet op tijd, dan gaat
  het aanbod naar de volgende.

**Loting**
: Kopers kopen niet meteen, maar schrijven zich tijdens de verkoopperiode in, tot het moment bij **Loting op**. Dan
  loot EventVOX vanzelf een willekeurige volgorde. Wie is ingeloot, krijgt een mail en kan kopen; de rest krijgt een mail
  dat ze niet zijn ingeloot en staat op de **reservelijst**: een plaats die vrijkomt, gaat naar de volgende op die lijst.
  Wie zich na de loting aanmeldt, komt achteraan.

Bij **Ticket vasthouden** kies je hoe lang een aanbod blijft staan: 1 tot 168 uur, standaard 24 uur. Een koper kan
zich voor hoogstens 10 tickets aanmelden (of minder, als **Max. per koper** lager is).

Zolang er iemand wacht of een aanbod heeft, of de loting nog niet is geweest, kan niemand anders het type rechtstreeks
in de webshop kopen: zo gaat niemand voor. Vanuit de beheeromgeving (**Tickets uitgeven**) en op de kassa kun je nog wel
tickets uitgeven, maar alleen van de plaatsen die niet voor iemand worden vastgehouden.

In de lijst met tickettypes staat een label *wachtlijst*, *loting* met de datum, of *geloot*. Met de knop **Wachtlijst of loting** zie je wie
er op de lijst staat, op welke plek, voor hoeveel tickets, en of ze een aanbod hebben (tot wanneer), hebben gekocht of
hun aanbod hebben laten verlopen. Met **Van de lijst halen** haal je iemand eraf. Wil je eerder loten dan gepland, klik
dan op **Nu loten**. Na de loting kun je het moment van de loting niet meer wijzigen.

![De lijst van een loting]({{ '/assets/images/tickettype-loting-lijst.png' | relative_url }})

De mails staan bij **Communicatie → Notificaties** als *Wachtlijst of loting: je kunt tickets kopen* en *Loting: niet
ingeloot*; daar pas je de tekst aan. Wat de koper in de webshop ziet, staat bij
[Webshop → Wachtlijst en loting]({{ '/webshop/#wachtlijst-en-loting' | relative_url }}).

## Tickets uitgeven

{: .rechten }
**Rechten:** `orders:create`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Wil je zelf tickets maken voor iemand, bijvoorbeeld voor vrijwilligers, sponsoren of een betaling aan de kassa? Klik op
de eventpagina op **Uitgeven**.

1. Zoek de **gebruiker** voor wie de bestelling is.
2. Voeg per ticket een regel toe: kies het **tickettype** en de **deelnemer**. Een nieuwe deelnemer voeg je één keer
   toe (voornaam, tussenvoegsel, achternaam, en eventueel e-mailadres, geboortedatum en geslacht); daarna kies je hem in
   elke regel. Bij een tickettype [op naam van de koper](#kaarten-op-naam-van-de-koper) kies je geen deelnemer: er
   staat *Op naam van de gebruiker*. Voeg zoveel regels toe als je kaarten wilt.
3. Vink **Betaald** aan als er al betaald is.
4. Bevestig. Er komt één bestelling met alle tickets.

{: .info }
Bij uitgeven gelden de verkoopperiode, de rollen, de leeftijd en het maximum per gebruiker niet. De capaciteit wel.

## Gastenlijst

{: .rechten }
**Rechten:** `tickets:read`{: .recht } om de lijst te zien; `orders:create`{: .recht } om gasten toe te voegen; `orders:update`{: .recht } om te mailen en van de lijst te halen; `scans:create`{: .recht } om af te vinken. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Nodig je gasten uit, zoals de pers, sponsors of artiesten? Zet ze op de **gastenlijst**. Elke gast krijgt gratis
tickets op zijn eigen naam, en met een e-mailadres een mail met de tickets als PDF. Klik op de eventpagina op
**Gastenlijst**.

1. Kies het **tickettype**, bijvoorbeeld een type *Genodigde*. Het mag een prijs hebben: gasten betalen niets.
2. Plak of typ de gasten, **één per regel**: naam, e-mailadres (mag leeg), aantal personen (1 tot 10, anders 1) en een
   opmerking, gescheiden door een puntkomma. Uit Excel plakken kan ook. Onder het vak zie je meteen hoeveel gasten en
   personen het zijn, en welke regel niet klopt (bijvoorbeeld een naam zonder achternaam).
3. Laat **Gasten met een e-mailadres meteen hun tickets mailen** aan als ze de mail moeten krijgen.
4. Klik op **Toevoegen**.

![Gasten toevoegen]({{ '/assets/images/gastenlijst-toevoegen.png' | relative_url }})

Een gast met *2 personen* krijgt 2 tickets. Past de lijst niet meer binnen het maximum van het tickettype, dan wordt er
niets toegevoegd en zie je hoeveel plekken er nog vrij zijn.

Aan de deur scan je het ticket zoals elk ander ticket, of je zoekt de gast op naam en tikt bij **Binnen** op het
vinkje. Bij een gast met meer personen tel je zo per persoon af (*1/2*, *2/2*). Met de min zet je er een terug.

![De gastenlijst]({{ '/assets/images/gastenlijst.png' | relative_url }})

- **Mailen** stuurt de tickets nog een keer, bijvoorbeeld als de gast de mail kwijt is. Bij *Mail* zie je wanneer de
  laatste mail ging, of *Niet verstuurd* als het mislukte.
- Met de prullenbak haal je een gast **van de lijst**. Tickets die nog niet gebruikt zijn vervallen en de plek komt
  weer vrij.
- Boven de lijst staat hoeveel gasten, personen en mensen er al binnen zijn.

{: .info }
Gasten tellen mee voor het maximum van het tickettype, maar niet voor de omzet in de
[verkooprapportages]({{ '/rapportages/#verkoop' | relative_url }}). De tekst van de mail pas je aan bij
[Notificaties]({{ '/communicatie/#notificaties' | relative_url }}) (*Gastenlijst: je vrijkaart*). Een groepsticket of een abonnement kan niet voor de gastenlijst.

## Fysieke tickets

{: .rechten }
**Rechten:** `tickets:read`{: .recht } om ze te zien en te printen; `orders:create`{: .recht } om ze te maken; `tickets:update`{: .recht } om ze in te trekken. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Verkoop je ook papieren kaartjes, bijvoorbeeld via een voorverkoopadres zoals de sigarenzaak, of aan de deur? Dan maak je
vooraf een **reeks tickets zonder naam** en print je die. Klik op de eventpagina bij het tickettype op het
printer-icoon (**Fysieke tickets**).

![Fysieke tickets]({{ '/assets/images/fysieke-tickets.png' | relative_url }})

1. Vul het **aantal** in (hoogstens 2000 per keer) en eventueel een **naam** voor de reeks, bijvoorbeeld
   *Voorverkoop bakkerij*. Je ziet hoeveel plekken er nog vrij zijn. Zijn het **vrijkaarten**, bijvoorbeeld voor
   sponsors, gasten of vrijwilligers? Vink dan **Vrijkaarten** aan: op het ticket staat dan *Vrijkaart* in plaats van
   de prijs.
2. Klik **Maken**. De tickets krijgen elk een eigen QR-code en een **nummer** in de reeks (1 tot het aantal).
3. Klik **PDF** om ze te printen: standaard **8 per A4**, met snijlijnen. Via het pijltje kies je **één per pagina**.
   Op elk ticket staan het event, het tickettype, de prijs, de QR-code en de code eronder. Het nummer staat er niet op.
4. Met **Excel** download je de lijst met nummers en codes voor je eigen administratie. Daarin staat ook wat er op het
   ticket staat (de prijs of *Vrijkaart*) en of een ticket ingetrokken of al gescand is. Zo vind je bij de code op een
   ticket het nummer.
5. Laat je de kaartjes maken door een **drukker** die ze zelf ontwerpt? Kies via het pijltje naast **PDF** voor
   **QR-codes voor een drukker (zip)**. In de zip staat per ticket de QR-code als afbeelding (PNG en SVG, met het nummer
   en de code als naam), en een lijst (`tickets.csv`) met nummer, code en bestandsnaam. Daarmee zet de drukker op elk
   kaartje de juiste QR-code. Ingetrokken tickets zitten er niet in.

![8 tickets per A4]({{ '/assets/images/fysieke-tickets-pdf.png' | relative_url }})

**Op de bonprinter.** Heb je een bonprinter bij een scanterminal, bijvoorbeeld aan de deur? Kies dan via het pijltje
naast **PDF** voor **Op de bonprinter…**. Kies de printer, de nummers (hoogstens 200 per keer) en de breedte van het papier
(80 of 58 mm), en klik **Printen**. Elk ticket komt op een eigen strook: de printer snijdt tussen de tickets. Ingetrokken
tickets worden overgeslagen. Ook hier staat het nummer niet op het ticket.

![Op de bonprinter]({{ '/assets/images/fysieke-tickets-bonprinter.png' | relative_url }})

![Tickets van de bonprinter]({{ '/assets/images/fysieke-tickets-bon.png' | relative_url }}){: style="max-width: 260px" }

{: .info }
De bonprinter hangt aan een [Raspberry Pi met EventVOX-Pi]({{ '/toegang-en-scannen/#raspberry-pi-met-eventvox-pi' | relative_url }}).
Staat er geen bonprinter aan, dan zie je een melding. Een bonprinter zet je aan bij **Toegang en scannen → Terminals, kaart Bonprinters**.

Fysieke tickets zijn **meteen geldig** en scannen bij de ingang als elk ander ticket, ook offline. Ze tellen mee voor het
maximum van het tickettype, zodat je niet meer verkoopt dan er plek is. Ze staan op naam van *Losse verkoop*.

**Intrekken.** Raakt er een stapel kwijt, of blijft er iets over dat niet verkocht is? Klik **Intrekken** en vul de
nummers in (uit de Excel), bijvoorbeeld *37* tot en met *40*. Die tickets worden bij de ingang geweigerd, en hun plek komt weer vrij.
Vergist? Kies **Terugzetten**: dat kan zolang er nog plek is.

![Intrekken]({{ '/assets/images/fysieke-tickets-intrekken.png' | relative_url }})

**Intrekken door te scannen.** Heb je de stapel die over is in handen? Dan hoef je de nummers niet op te zoeken: klik bij
**Reeksen** op **Intrekken door te scannen** en scan de tickets één voor één, met een scanner of met de camera van je
telefoon of laptop (**Camera**). Je kunt de code ook typen. Elk ticket wordt meteen ingetrokken en komt bovenaan in de
lijst. Je ziet ook als een ticket al was ingetrokken, al eens bij de ingang is gescand of niet bij dit tickettype hoort. Kies **Terugzetten** om een ticket op dezelfde
manier weer geldig te maken.

![Intrekken door te scannen]({{ '/assets/images/fysieke-tickets-scannen.png' | relative_url }})

{: .info }
Het geld voor fysieke tickets komt buiten EventVOX binnen. Daarom staan ze niet in de
[verkooprapportages]({{ '/rapportages/#verkoop' | relative_url }}) en hebben ze geen btw: boek de opbrengst zelf, of sla
het totaal aan de [kassa]({{ '/deelnemers-en-bestellingen/#kassa' | relative_url }}) aan. Bij **Bestellingen** staat per reeks
één bestelling met de bron *Fysieke tickets*.

{: .info }
Een tickettype dat over een persoon gaat (met een leeftijdsgrens, een lidmaatschap, een rol of een vereist ticket), een
groepsticket of een abonnement kan niet als fysiek ticket: die hebben een naam nodig.

## Tickets bekijken

{: .rechten }
**Rechten:** `tickets:read`{: .recht } om ze te zien; `tickets:update`{: .recht } om ze te wijzigen of te annuleren. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

**Evenementen → Tickets** toont de tickets van één event (kies het event bovenaan). Je filtert op tickettype, status
(geldig, wacht op betaling, geannuleerd) en aanwezigheid. Een ticket van een ander event vind je het snelst via de zoekbalk
bovenin: typ de ticketcode of de naam.

![Tickets]({{ '/assets/images/tickets.png' | relative_url }})

Klik op een ticketcode om het ticket te openen. Daar zie je:

- de deelnemer, het event, het type, de prijs, de koper en de bestelling;
- de **aanwezigheid** (met het juiste recht kun je die met de hand zetten);
- de **PDF** om te printen of te mailen, met QR-code;
- de **scans** van het ticket;
- de **vragenlijsten** van het ticket;
- **Ticket overzetten** (knop bovenaan, naast PDF): zet het ticket op een andere deelnemer van dezelfde koper, of maak meteen een nieuwe
  deelnemer aan. Dat kan niet bij een geannuleerd ticket, een abonnementsticket, als de nieuwe deelnemer dit ticket al
  heeft of als het ticket een ander ticket vereist dat de nieuwe deelnemer niet heeft. Antwoorden op vragenlijsten van
  het ticket vervallen; een lidmaatschap dat het ticket gaf, gaat mee;
- **Annuleren**, en een link naar de geschiedenis in het logboek.
