---
title: Communicatie
nav_order: 15
permalink: /communicatie/
---

# Communicatie
{: .no_toc }

Mailboxen, mailings, nieuwsberichten en automatische notificaties.
{: .fs-6 .fw-300 }

1. TOC
{:toc}

---

## Mailboxen

{: .rechten }
**Rechten:** geen apart recht om ze te gebruiken: je ziet de mailboxen van je rollen; `mailboxes:read`{: .recht } om van alle mailboxen de laatste mail te zien; `mailboxes:update`{: .recht } om ze te wijzigen en ze allemaal te gebruiken; `mailboxes:create`{: .recht } `mailboxes:delete`{: .recht } om ze toe te voegen en te verwijderen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Een **mailbox** is een e-mailadres van je organisatie, bijvoorbeeld info@ of vrijwilligers@. In EventVOX zie je de
nieuwste berichten, krijg je desgewenst een melding bij nieuwe mail, en open je de mailbox met één klik in de webmail,
zonder het wachtwoord te kennen. Mailboxen gebruik je ook om mailings en notificaties te versturen.

Ga naar **Communicatie → Mailboxen**.

![Mailboxen]({{ '/assets/images/mailboxes.png' | relative_url }})

- **Openen** opent de mailbox in de webmail.
- Het **sterretje** naast Openen zet de webmail van die mailbox bij je
  [favorieten]({{ '/aan-de-slag/#favorieten' | relative_url }}). Klik je daar in het menu op, dan opent de webmail
  meteen in een nieuw tabblad.
- **Melding bij nieuwe mail**: een pushmelding als er mail binnenkomt (voor jezelf, per mailbox). Tik je op de melding,
  dan opent de webmail van die mailbox in een nieuw venster.
- Op de pagina van een mailbox: de laatste 10 berichten, **Vernieuwen**, en met het juiste recht **Instellen**:
  servers, inlog, wachtwoord, **wie de mailbox gebruiken** (rollen) en **Verbinding testen**.
- **Mailings: maximaal per uur**: houd je aan de limiet van je mailprovider; EventVOX verstuurt dan niet meer dan dat
  per uur vanaf deze mailbox, **gelijkmatig verdeeld** over het uur. Bij **60** gaat er één mail per minuut uit, bij 120
  één per halve minuut. Krijg je meldingen als *Too many mails* of *Rate limited. Slow down*, zet dit getal dan lager.
- Vraagt de mailserver toch om langzamer te versturen (*too many mails*, *slow down*, *rate limited*), dan blijft het
  bericht in de wachtrij zonder dat het als mislukte poging telt, en wacht de mailbox **10 minuten**. Daarna gaat hij
  vanzelf verder, **een dag lang op de helft van het tempo** (minstens 6 per uur). Bij **Instellen** staat tot wanneer
  de mailbox wacht en tot wanneer hij langzamer gaat; andere mailboxen versturen gewoon door. Gebeurt dit vaker, zet
  **Mailings: maximaal per uur** dan lager.
- **Mailings: verzenduren**: kies *van* en *tot* (bijvoorbeeld 08:00 tot 21:00), dan gaan mailings alleen tussen die
  uren de deur uit en komt een grote mailing niet midden in de nacht binnen. Wat overblijft gaat de volgende ochtend
  verder. Laat je beide op *altijd* staan, dan verstuurt EventVOX op elk uur. Meldingen en bestelmails gaan altijd.
- In het overzicht van **Mailboxen** toont de kolom **Mailings** per mailbox hoeveel berichten er wachten, hoeveel er
  het afgelopen uur zijn verstuurd (met het maximum), en of de mailbox pauzeert, langzamer gaat of buiten de
  verzenduren zit.

### Handtekeningen

Met **Tenanthandtekening** bovenaan de mailboxenpagina stel je de standaardhandtekening voor je organisatie in.
Mailboxen gebruiken deze standaard, tenzij je voor een mailbox een eigen handtekening instelt.

Open voor een eigen handtekening de mailbox en klik op **Instellen**. Haal het vinkje bij **Gebruik de
tenantstandaardhandtekening** weg en maak de handtekening in de editor. Laat het veld leeg om voor die mailbox geen
handtekening te gebruiken. Zet het vinkje terug om weer de standaard van je organisatie te gebruiken.

In de editor kun je tekst opmaken en de macro’s `{voornaam}`, `{achternaam}`, `{volledige_naam}`, `{tenantnaam}` en
`{mailbox}` invoegen. EventVOX vult ze in voor de gebruiker die de mailbox opent.

Voeg een afbeelding toe met het afbeeldingspictogram. Je kunt JPEG-, PNG- en WebP-afbeeldingen van maximaal 5 MB
uploaden. De afbeeldingen zijn publiek bereikbaar; upload daarom geen privéafbeeldingen. De wijzigingen zijn actief
wanneer de mailbox opnieuw via EventVOX wordt geopend.

{: .info }
Je ziet alleen de mailboxen die een van je rollen mag gebruiken.

## Mailings

{: .rechten }
**Rechten:** `mailings:read`{: .recht } voor de mailings, of alleen `mailing_sends:read`{: .recht } voor wat er verstuurd is; `mailings:create`{: .recht } `mailings:update`{: .recht } `mailings:delete`{: .recht } om ze te beheren; `mailing_sends:create`{: .recht } om te versturen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Een **mailing** is een mailtemplate dat je naar een groep stuurt. Ga naar **Communicatie → Mailings**.

![Mailings]({{ '/assets/images/mailings.png' | relative_url }})

### Een mailing maken

1. Klik op **Nieuwe mailing**.
2. Vul de naam, het **onderwerp** en de **mailbox** in waarvandaan hij verstuurd wordt.
3. Schrijf de tekst in de editor: koppen, vet, kleuren, opsommingen, links, **knoppen** en afbeeldingen.
4. Met **Invoegen** zet je **placeholders** in de tekst, zoals `{voornaam}`, `{aanhef}` of `{organisatie}`. Die
   worden per ontvanger ingevuld.
   Met **Blok** zet je een vast stuk tekst in de mail, zoals een kop met het logo of een voettekst (zie
   [Blokken](#blokken)).
5. Optioneel: een **bijlage** (uploaden, of een link naar een bestand; maximaal 10 MB). De ontvanger krijgt het bestand
   met de naam zoals je het uploadde (letters met een accent verliezen het accent: *café* wordt *cafe*).

Klik op **Test naar mij** om hem eerst zelf te ontvangen. Met **Op een telefoon** (boven de tekst) zie je hoe de mail
eruitziet op het scherm van een telefoon, ook voordat je opslaat.

### Controle

Rechts op de pagina van een mailing staat **Controle**. EventVOX kijkt de mail na op dingen waardoor hij in de spam
kan belanden of slecht leest, van de tekst zoals hij op dat moment in de editor staat. Na een wijziging klik je op
**Opnieuw**. Een waarschuwing (driehoekje) kun je beter oplossen; een tip (i) is een suggestie.

- **Onderwerp**: grotendeels in hoofdletters, meerdere uitroeptekens, of te lang om op een telefoon helemaal te zien.
- **Tekst**: bijna geen tekst, of vooral afbeeldingen met weinig tekst. Zet de belangrijkste informatie ook als tekst
  in de mail; veel mensen hebben afbeeldingen uit staan.
- **Afbeeldingen zonder omschrijving** (alt-tekst): vul die onder **HTML** in, bij `alt=""`.
- **Links**: een link met `http://` in plaats van `https://`, een verkorte link (zoals bit.ly), of een link die een
  ander adres toont dan waar hij heen gaat. Dat laatste lijkt op phishing.
- **Te groot**: vanaf ongeveer 100 kB kort Gmail de mail in, en valt onderaan (zoals de afmeldlink) weg.
- **SPF en DMARC** van het domein van de mailbox: met die instellingen kunnen ontvangende mailservers nagaan dat de mail
  echt van jullie komt. Staat er dat een record ontbreekt, vraag dan je mailprovider of wie het domein beheert om het
  toe te voegen.

### Blokken

Op het tabblad **Blokken** bij Mailings maak je stukken tekst die in veel mailings terugkomen: een kop met het logo, de
sponsoren of een voettekst met het adres. Klik op **Nieuw blok**, geef het een naam en schrijf de tekst. In de editor
van een mailing kies je het onder **Blok**; het komt dan na de alinea waar de cursor staat.

De mailing krijgt een **kopie**: wijzig je het blok later, dan blijven mailings die het al hebben zoals ze zijn. Blokken
maken, wijzigen en verwijderen gaat met dezelfde rechten als mailings.

### Versturen

Klik op **Versturen** en kies wie hem krijgen:

- iedereen met een **rol**;
- de **ticketkopers van een event**;
- **alle vrijwilligers**;
- de **vrijwilligers van een event**: wie voor dat event *Kan* of *Misschien* zei, of al in een van de roosters ervan is
  ingepland. Handig voor een bericht vlak voor het event aan iedereen die komt helpen; `{event}`, `{event_datum}` en
  `{event_locatie}` worden dan ook ingevuld;
- **één persoon**;
- wie een **vragenlijst nog niet heeft ingevuld**;
- de kopers met een **openstaande bestelling**: een bestelling in de webshop die nog betaald moet worden, van alle
  events of van één event. Handig als herinnering om te betalen. Wil je dat vanzelf, één keer per bestelling? Zet dan
  de notificatie *Betaalherinnering* aan (zie [Notificaties]({{ '/communicatie/#notificaties' | relative_url }}));
- de **kopers van een product**, bijvoorbeeld iedereen met een parkeerkaart (betaald, in de webshop of op de kassa
  met een account);
- de **leden van een abonnement**: de accounts van de deelnemers met dat abonnement. Bij *Lidmaatschap* kies je wie
  het nu heeft, of wie het had en niet verlengde;
- de **sponsoren** van een jaar (eventueel per status en pakket), met het vinkje *dit is de sponsorbrief*.

Bij de **ticketkopers van een event** kies je verder:

- **Aanwezig**: iedereen met een ticket, alleen **wie er was** (een ticket is gescand) of alleen **wie niet kwam**
  (geen van zijn tickets is gescand). Zo bedank je de bezoekers, of stuur je wie niet kwam een kortingscode voor de
  volgende keer;
- **Tickettypes**: vink een of meer types aan, bijvoorbeeld alleen de VIP's. Niets aangevinkt: alle types;
- **Nog geen ticket voor**: een ander event (het event dat je al koos staat er niet bij), bijvoorbeeld de editie van dit jaar. Kies je bij *Event* de editie van
  vorig jaar en hier die van dit jaar, dan krijgen alleen de oud-kopers die nog geen ticket hebben de mailing.

Bij elke keuze behalve *één persoon* en de *sponsoren* staat ook **Alleen wie nieuws wil ontvangen**: dan krijgen
alleen de accounts de mailing die in de webshop het vinkje *Ik wil nieuws van de organisatie ontvangen* aanzetten
(zie [Een account in de webshop]({{ '/webshop/#een-account-in-de-webshop' | relative_url }})). Gebruik dit voor
reclame, zoals een kortingscode of een nieuw event; een praktisch bericht over een event waar iemand een ticket voor
heeft, mag naar iedereen.

Met *Alleen wie nieuws wil ontvangen* komt onderaan de mail vanzelf een regel met een link **Geen nieuws meer
ontvangen**. Wie daarop klikt, zet het vinkje uit zonder in te loggen. Wil je de link zelf ergens in de tekst? Zet dan
`{afmeldlink}` in de mailing (via **Invoegen**); dan komt de regel onderaan niet. Mailprogramma's zoals Gmail tonen bij
zo'n mailing ook hun eigen knop om je af te melden; die doet hetzelfde.

![Mailing versturen aan de wandelaars van de 10 km die er waren en nog geen ticket hebben voor het Zomerfeest]({{ '/assets/images/mailing-filters.png' | relative_url }})

EventVOX telt de ontvangers vooraf en waarschuwt als een placeholder voor deze ontvangers leeg blijft (bijvoorbeeld
`{event}` in een mailing aan een rol). Met **Bekijk wie** zie je precies wie de mailing krijgt (naam en
e-mailadres, met een zoekveld), en wie hem niet krijgt omdat er geen e-mailadres bekend is. Met **Versturen vanaf** plan je de verzending voor later.

Met **Test als** naast een naam in *Bekijk wie* stuur je een test naar jezelf, ingevuld zoals die persoon hem krijgt:
met zijn naam, zijn event en de andere placeholders. Een gekozen kortingscode staat erin als de code zelf; bij unieke
codes staat er *VOORBEELDCODE*, zodat de test niemand een code kost. De test gaat altijd naar je eigen adres, nooit
naar de ontvanger.

Wordt de mailbox niet gecontroleerd op teruggekomen mail, dan waarschuwt het venster: EventVOX ziet dan niet welke
adressen niet werken (zie [Teruggekomen mail](#teruggekomen-mail)). Zet *Controleren* aan bij de
[mailbox]({{ '/communicatie/#mailboxen' | relative_url }}).

### Een kortingscode in een mailing
{: #kortingscode-in-een-mailing }

Met **Invoegen** zet je ook `{kortingscode}` en `{kortingslink}` in het onderwerp of de tekst. `{kortingslink}` is een
link naar de webshop die de code meteen in het mandje zet; die kun je ook achter een knop zetten. Dat werkt bij elke keuze
onder **Naar**: een rol, de ticketkopers van een event, de vrijwilligers, één persoon of de sponsoren. Bij **Versturen**
kies je dan welke [kortingscode]({{ '/webshop/#kortingscodes' | relative_url }}):

- een **gewone code**: iedereen krijgt dezelfde code;
- een code met **unieke codes**: iedereen krijgt een **eigen code** die één keer werkt. Zijn er te weinig, dan maakt
  EventVOX er vanzelf bij. Wie al eerder een code van deze kortingscode kreeg, krijgt dezelfde opnieuw, dus een mailing
  nog een keer sturen geeft niemand een tweede code.

![Een mailing met een kortingscode versturen]({{ '/assets/images/mailing-kortingscode.png' | relative_url }})

Bij Kortingscodes zie je in het venster *Unieke codes* wie welke code kreeg en of hij al gebruikt is.

{: .tip }
Met **Test naar mij** zie je `{kortingscode}` en `{kortingslink}` nog als tekst staan: de echte code wordt pas bij het
versturen gekozen.

### Wat er verstuurd is

Het tabblad **Verzonden** toont elke verzending met de voortgang. EventVOX verstuurt elke paar minuten een deel. Open een
verzending voor de berichten met hun status, en gebruik **Mislukte opnieuw** of **Wachtende annuleren**. Een geplande
verzending kun je naar een **ander moment** zetten of **nu versturen**.

Zolang er berichten wachten, staat bij de verzending **Ongeveer klaar** met het tijdstip, het tempo van de mailbox en
eventueel de verzenduren. Die tijd zie je ook al in het venster **Versturen**, zodra je de ontvangers kiest: zo weet je
vooraf of een grote mailing vandaag nog klaar is. Ook staat erbij of de mailbox nu pauzeert, buiten de verzenduren zit,
en hoe vaak de mailserver om langzamer versturen vroeg.

**Mislukte opnieuw** probeert alleen berichten opnieuw die **tijdelijk** mislukten (de server was even niet bereikbaar,
de mailbox van de ontvanger zat vol). Een adres dat **voorgoed geweigerd** is, bijvoorbeeld omdat het niet bestaat, staat
in de lijst met *Voorgoed geweigerd* en wordt overgeslagen; de melding zegt hoeveel.

Is een verzending klaar, dan krijg jij (wie hem verstuurde) een **pushmelding** *Mailing verstuurd* met hoeveel er zijn
verstuurd en mislukt. Die zet je aan of uit in **Mijn profiel → Meldingen**; als beheerder pas je de tekst aan bij
[Notificaties](#notificaties).

Staat bij een wachtend bericht *De mailserver vraagt om langzamer te versturen; dit bericht gaat later vanzelf*, dan
hoef je niets te doen: de mailbox wacht even en verstuurt het daarna (zie **Mailings: maximaal per uur** bij
[Mailboxen](#mailboxen)).
Zet iemand via de afmeldlink in een mailing het nieuws uit, dan telt EventVOX dat bij die verzending: *N afgemeld* in de
lijst, en op de verzending zelf hoeveel ontvangers nieuws uitzetten. Zo zie je of een mailing mensen wegjaagt.

### Teruggekomen mail

Komt een mailing niet aan, dan houdt EventVOX dat bij. Dat gebeurt op twee manieren:

- de mailserver **weigert het adres meteen**, bijvoorbeeld omdat het niet bestaat;
- er komt later een **bounce-melding** binnen in de mailbox waarvan de mailing verstuurd is ("Undelivered Mail
  Returned to Sender"). EventVOX leest die meldingen alleen als de mailbox gecontroleerd wordt (zie
  [Mailboxen]({{ '/communicatie/#mailboxen' | relative_url }})). Het bericht krijgt dan de status **Teruggekomen**.

Bestaat een adres niet, dan slaan volgende mailings het meteen over. Werkte het tijdelijk niet (bijvoorbeeld een volle
mailbox), dan pas na drie keer op verschillende dagen. Bij **Versturen** zie je hoeveel mensen daardoor worden
overgeslagen, en bij *Bekijk wie* hun namen.

Het tabblad **Teruggekomen** toont alle adressen met wat er gebeurde. Heeft iemand zijn adres hersteld of een nieuw
adres opgegeven? Klik op **Vrijgeven**, dan proberen mailings het weer. Berichten over tickets en bestellingen gaan
altijd gewoon uit.

{: .tip }
Een adres dat steeds terugkomt, schaadt de naam van je mailbox bij spamfilters. Door het over te slaan komen je andere
mails beter aan.

## Nieuws

{: .rechten }
**Rechten:** `news:read`{: .recht } om het te zien; `news:create`{: .recht } `news:update`{: .recht } `news:delete`{: .recht } om berichten te beheren. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Met **Communicatie → Nieuws** plaats je berichten in de webshop, op het Pick-Up formulier en op het dashboard.

![Nieuws]({{ '/assets/images/news.png' | relative_url }})

Per bericht kies je:

- de **titel** en de tekst (dezelfde editor als bij de mailings, met placeholders zoals `{voornaam}`);
- **Waar zichtbaar**: *Webshop (ingelogd)*, *Webshop (niet ingelogd)*, *Pick-Up aanmeldformulier* en/of *Dashboard*;
- **zichtbaar van / tot**;
- **Vast bovenaan**.

![Nieuws in de webshop]({{ '/assets/images/shop-overview.png' | relative_url }})

## Noodbericht

{: .rechten }
**Rechten:** `emergency:read`{: .recht } om het te zien; `emergency:create`{: .recht } om een bericht te versturen en te beëindigen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Moet iedereen op het terrein iets meteen weten, bijvoorbeeld bij onweer of een ontruiming? Ga naar
**Events → Noodbericht**.

1. Typ het **bericht** (hooguit 500 tekens): kort en duidelijk, wat er is en wat mensen moeten doen.
2. Kies onder **Naar wie** waar het bericht komt en wie een pushmelding krijgt. Standaard staat alles aan:

   | Vinkje | Wat er gebeurt |
   |:-------|:---------------|
   | **Scanterminals** | Het bericht staat over het hele scherm, met een piep en trilling. Met **Gelezen** wordt het een rode balk bovenaan, zodat er weer gescand kan worden; tik op de balk om het weer groot te zien. |
   | **Schermen** | Op de [sponsorschermen en schermberichten]({{ '/sponsoring-en-schermen/' | relative_url }}), vóór al het andere. |
   | **Webshop** | Een rode balk met *Belangrijk:* bovenaan de webshop (binnen een minuut, ook bij wie de webshop al open heeft). |
   | **Push naar kopers** | Een pushmelding naar iedereen met een geldig ticket voor het event. |
   | **Push naar vrijwilligers** | Een pushmelding naar de vrijwilligers die in een dienst van een rooster van het event staan, ook als het rooster nog niet is gepubliceerd. |

   Wil je alleen je eigen mensen waarschuwen, bijvoorbeeld *Vrijwilligers: verzamelen bij de EHBO-post*? Vink dan
   alleen **Scanterminals** en **Push naar vrijwilligers** aan.
3. Kies het **event**. Dat bepaalt wie een push krijgt; zonder keuze de kopers en vrijwilligers van de events en
   diensten van vandaag. De terminals, schermen en webshop tonen het bericht voor alle events.
4. Klik op **Nu versturen** en bevestig.

![Noodbericht]({{ '/assets/images/noodbericht.png' | relative_url }})

Een pushmelding komt alleen aan bij wie meldingen op de telefoon heeft aangezet. Is iemand koper én vrijwilliger, dan
krijgt die persoon er één. De meldingen gaan in porties de deur uit; op de pagina zie je hoeveel er al zijn verstuurd.

![Noodbericht in de webshop]({{ '/assets/images/shop-noodbericht.png' | relative_url }})

Er staat altijd hooguit één bericht aan: een nieuw bericht vervangt het vorige. Met **Beëindigen** haal je het overal
weg. Onder **Eerdere berichten** zie je wat wanneer, door wie en naar wie is verstuurd, en hoeveel pushmeldingen er
zijn afgeleverd. Met de module Logboek event komt het bericht ook als melding in het [logboek]({{ '/logboek-event/' | relative_url }}),
zodat het bij de rest van de dag staat.

{: .let_op }
Een noodbericht vervangt geen omroep of hulpdiensten. Een terminal zonder netwerk ziet het bericht pas als hij weer
verbinding heeft.

## Notificaties

{: .rechten }
**Rechten:** `notification_templates:read`{: .recht } om ze te zien; `notification_templates:update`{: .recht } om de teksten te wijzigen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

**Communicatie → Notificaties** zijn de berichten die EventVOX automatisch stuurt, per mail en/of push.

![Notificaties]({{ '/assets/images/notification-templates.png' | relative_url }})

| Notificatie | Wanneer |
|:------------|:--------|
| Ingepland voor een Pick-Up ronde | Een vrijwilliger is ingepland voor een ronde. |
| Ingepland voor een dienst | Een vrijwilliger is ingepland in een gepubliceerd rooster. |
| Beschikbaarheid nog niet doorgegeven | Een instelbaar aantal dagen vóór de eerste dienst van een rooster (standaard 14 dagen, om 18:00), aan vrijwilligers die voor dat rooster nog niets hebben doorgegeven. Eén keer per rooster; staat standaard uit. |
| Herinnering vlak voor je dienst | Een instelbare tijd vóór de dienst. |
| Bevestiging van een bestelling | Na het bestellen in de webshop. |
| Betaling ontvangen | Als een bestelling betaald is. |
| Betaalherinnering | Als een bestelling nog niet betaald is. |
| Herinnering vóór het event | Een instelbare tijd vóór de start van een event (standaard 1 dag, om 10:00), aan ieder account met een geldig ticket: één mail per event met de datum, de begintijd, de locatie, de tickets (ook als PDF) en de eigen tekst van het event. Niet bij een event waar je de herinnering uitzette. Staat standaard uit. |
| Gastenlijst: je vrijkaart | Als je een gast met een e-mailadres op de [gastenlijst]({{ '/evenementen-en-tickets/#gastenlijst' | relative_url }}) zet (of op **Mailen** klikt): de tickets als PDF, met de datum, de begintijd, de locatie en het aantal personen. |
| VOG aangevraagd | Jullie leggen vast dat een VOG voor iemand is **aangevraagd**: de vrijwilliger hoort dat er een mail van Justis komt om de aanvraag af te ronden. |
| VOG's aan te vragen | Aan wie VOG's aanvraagt (het recht om VOG's aan te maken, of beheerder): voor welke vrijwilligers een VOG moet worden aangevraagd (nieuw, verlopen of verloopt binnen 2 maanden). Alleen als er iemand bij is gekomen, hooguit één keer per dag. |
| Aanmelding als vrijwilliger goedgekeurd | Je keurt een aanmelding goed bij **Vrijwilligers → Vrijwilligersaanmeldingen**: de nieuwe vrijwilliger krijgt een welkomstbericht met een link om de beschikbaarheid door te geven. Staat standaard aan. |
| Uitnodiging | Iemand wordt uitgenodigd voor je organisatie. |

Bovenaan kies je de **standaard mailbox**. Zonder eigen mailbox verstuurt EventVOX de mails, met de naam van je
organisatie als afzender.

Met de schakelaar zet je een notificatie aan of uit. Klik op een notificatie om hem aan te passen:

- **mail** en/of **push**;
- **Mail versturen vanaf**: een andere mailbox voor alleen deze notificatie;
- **Wanneer**: hoeveel minuten, uren of dagen vooraf (bij dagen ook het tijdstip);
- het **onderwerp**, de **tekst van de mail** (met de editor en de placeholders van deze soort) en de **titel en tekst
  van de push**.

Een leeg veld is weer de standaardtekst. Met **Voorbeeld** zie je hoe het eruitziet, met **Test naar mij** ontvang je
hem zelf, en **Standaard terugzetten** vergeet je wijzigingen en bijlagen.

### Bijlagen

Onder het formulier staat **Bijlagen**. Met **Bijlage toevoegen** kies je een bestand dat elke mail van deze notificatie
meekrijgt, bijvoorbeeld de huisregels voor nieuwe vrijwilligers of een informatieblad bij een bestelling. Je kunt
hooguit 5 bestanden toevoegen, van hooguit 10 MB (pdf, Word, Excel, afbeeldingen en dergelijke). Met het kruisje haal
je een bijlage weer weg.

- Bij een bestelling komen de bijlagen naast de tickets.
- Bijlagen gaan alleen mee met de **mail**, niet met een pushmelding.
- Met **Test naar mij** zie je de mail met de bijlagen zelf.

{: .tip }
Iedereen kan zelf in **Mijn profiel → Meldingen** pushmeldingen per soort uitzetten, per organisatie.
