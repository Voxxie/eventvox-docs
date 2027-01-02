---
title: Webshop
nav_order: 7
permalink: /webshop/
---

# Webshop
{: .no_toc }

Je eigen webshop voor tickets, producten en abonnementen.
{: .fs-6 .fw-300 }

1. TOC
{:toc}

---

## Hoe de webshop werkt

Elke organisatie heeft een eigen webshop. Bezoekers maken daar een account aan (met hun e-mailadres), voegen de
deelnemers toe voor wie ze kopen (zichzelf, kinderen, …) en bestellen tickets, producten en abonnementen in één
mandje. Na het bestellen krijgen ze een bevestiging per mail, en de tickets als PDF zodra er betaald is. In de webshop
vinden ze ook hun tickets met QR-code, hun bestellingen en de vragenlijsten die ze nog moeten invullen. Gaat iemand
anders dan gepland, dan zetten ze het ticket zelf op een andere deelnemer: in **Mijn tickets** het ticket openen en op **Ticket overzetten** klikken (naast PDF), zolang het
ticket niet gescand of verlopen is.

Bij een tickettype [op naam van de koper]({{ '/evenementen-en-tickets/#kaarten-op-naam-van-de-koper' | relative_url }})
staat in de webshop geen **Kiezen**, maar een aantal met min en plus: *op jouw naam, geen deelnemer kiezen*. In het
mandje staat dan bijvoorbeeld *2 × Entree, Op jouw naam*. De kaarten komen op de koper zelf, die bij **Deelnemers** als
**Ikzelf** staat.

![De webshop voor bezoekers]({{ '/assets/images/shop-buy.png' | relative_url }})

Zo ziet de webshop eruit:

- Bovenin staat het **logo** van je organisatie, of de naam als je geen logo hebt (zie
  [logo]({{ '/webshop/#huisstijl' | relative_url }})). Daarnaast het menu: **Overzicht**, **Tickets kopen**, **Mijn tickets**
  en wat er verder aanstaat, met rechts **Mijn account** (gegevens, bestellingen, uitloggen). De pagina waar je bent, is gemarkeerd.
- Op een telefoon zit het menu achter de knop **Menu**. Wie ingelogd is, heeft onderin ook een vaste balk met
  **Overzicht**, **Kopen**, **Tickets** en **Account**.
- Onderaan staat klein *Mogelijk gemaakt door EventVOX*.
- Knoppen, links en letters volgen de [huisstijl](#huisstijl) van je organisatie: accentkleur, lettertype en hoeken.
- Staat de webshop op je eigen site (de [WordPress-plugin]({{ '/wordpress/' | relative_url }}) of de insluitcode), dan
  laat hij logo en naam weg: je site heeft die al. Er staat dan alleen een smalle balk met het menu, zonder de balk onderin.

Bij het kopen:

- Elk evenement staat in een eigen blok: bovenaan de naam, de datum en tijd (bijvoorbeeld *do 24 dec 2026 · 10:00 –
  22:00*) en de plaats, daaronder de tickets. Heeft een tickettype een eigen **kleur**, dan staat die als balk links.
- Heeft een tickettype of product een **foto**, dan staat die er klein bij; met een klik wordt hij groot. Hebben andere
  tickets in dezelfde lijst wel een foto, dan staat er bij een ticket zonder foto een grijs vlak, zodat de lijst in lijn
  blijft. Heeft geen enkel ticket een foto, dan staat er niets.
- Uitverkochte tickets en tickets die nog niet te koop zijn, zijn grijs. Wat de koper al gekozen heeft, staat onder het
  ticket bij *In je mandje*.
- Heeft een tickettype een **leeftijdsgrens**, dan staat die erbij ("12–17 jaar"). Bij het kiezen van de deelnemers
  rekent de webshop de leeftijd uit. Is de leeftijd een harde eis, dan kan een deelnemer die te jong of te oud is (of
  geen geboortedatum heeft) niet gekozen worden; met **Geboortedatum invullen** vult de koper die meteen in. Is het
  alleen een waarschuwing, dan kan het wel, met een melding erbij.
- Onder elk ticket en product staan losse labels met wat er geldt: de dagen, groepsticket, leeftijd en hooguit … per
  account bij een ticket; *af te halen* en hooguit … per bestelling bij een product. Daar staat ook **Nog … beschikbaar** als er weinig over zijn, of waarom iets niet te koop is (bijv.
  *Uitverkocht*). Is iets inmiddels uitverkocht als de koper op
  **Bestellen** klikt, dan haalt de webshop het uit het mandje (bij een product: het aantal gaat omlaag naar wat er nog
  is), zegt welk ticket of product het was en laat de rest staan.
- Een **abonnementsticket** is geen toegangsbewijs: het staat niet bij **Mijn tickets** en heeft geen QR-code of PDF.
  Het abonnement zelf staat bij de abonnementen van de koper, en op de bestelling als *Abonnement*.
- Moet de koper iets **afhalen** (of betalen bij afhalen), dan staat er op de bestelling een **QR-code**. Die laat de
  koper zien bij de [productuitgifte](#productuitgifte).
- Heeft de koper een bestelling die **nog niet betaald** is, dan staat die bovenaan het overzicht van de webshop: met
  het bedrag, tot wanneer hij kan betalen en een knop **Betalen**. Een bestelling met *betalen bij afhalen* staat er
  ook, zonder betaalknop.
- Bij het kiezen van de deelnemers voor een tickettype ziet de koper wie dat ticket al heeft (**Heeft dit ticket al**)
  of het al besteld maar nog niet betaald heeft. Een tweede ticket kiezen kan nog steeds.
- Na **Bestellen** controleert de koper zijn **adres en telefoonnummers**. Wat hij wijzigt, komt ook op zijn account.
  Straat en plaats vullen zich na postcode en huisnummer vanzelf in (zie [Adressen invullen]({{ '/aan-de-slag/#adressen-invullen' | relative_url }})).
  De bestelling bewaart de gegevens zoals ze op dat moment zijn; wijzigt de koper ze later, dan blijft de bestelling
  ze houden. Wat verplicht is, stel je in bij **Gegevens van de koper** (zie hieronder).

Je opent de webshop zoals bezoekers hem zien via **Webshop → Bezoekersgedeelte**, of met de knop **Bezoekersgedeelte**
bovenaan de webshopinstellingen. Die opent in een nieuw tabblad.

Op het **overzicht** staat het blok **Mijn tickets**: de tickets voor evenementen die nu bezig zijn of nog komen, met
de knop **Tickets kopen**. Alle tickets, de bestellingen en de groepen vindt de koper in het menu: **Mijn tickets**, en
onder **Mijn account** de **Bestellingen** en **Groepen**. Heeft de koper niets voor komende evenementen, dan staat er een knop **Tickets kopen** en, als er eerdere
tickets zijn, de link **Eerdere tickets bekijken**.

Onder **Mijn tickets** (in het menu) staan standaard de tickets die nog komen, nu geldig zijn of in de afgelopen maand geldig
waren. Met de schakelaar **Ook oudere en geannuleerde tonen** ziet de koper alles.

**Bij de ingang met meer tickets:** heeft de koper meer tickets voor hetzelfde evenement (bijvoorbeeld voor het hele
gezin), dan bladert de koper op de ticketpagina met **Vorige** en **Volgende** (of door over het ticket te vegen) van ticket
naar ticket; bovenaan staat bijvoorbeeld "2 van 4" met de naam van de deelnemer.

**Zonder netwerk:** de tickets van evenementen die bezig zijn of binnen een week beginnen, worden op het toestel
bewaard zodra de koper de webshop met verbinding opent. Is er bij de ingang geen bereik, dan opent de webshop toch met
die tickets en hun QR-code, met de melding wanneer ze voor het laatst zijn bijgewerkt. Bewaard wordt alleen wat bij de
ingang nodig is (QR-code, evenement, tickettype en de voornaam). Bij **Uitloggen** en een dag na het evenement worden
ze weer verwijderd.

### Een account in de webshop

Een bezoeker klikt op **Account aanmaken** en vult zijn naam, geboortedatum en e-mailadres in, nog zonder wachtwoord.
Hij krijgt een mail met een link. Die link opent **Je account afmaken**: daar kiest hij zijn wachtwoord (twee keer) en
klikt op **Account aanmaken**. Staat inloggen met een link per e-mail aan, dan kan hij ook **Zonder wachtwoord
verder**. Zo kiest alleen wie de mail op dat adres leest het wachtwoord: niemand maakt een account met andermans
e-mailadres en een wachtwoord dat hij zelf kent. Neemt de webshop intussen geen nieuwe accounts meer aan, dan werkt de
link niet meer.

- **Ander e-mailadres**: de koper wijzigt het zelf in de webshop. De link in de mail naar het nieuwe adres werkt alleen
  als hij is ingelogd met zijn eigen account; anders vraagt de pagina eerst in te loggen (met het huidige adres) en
  bevestigt daarna. Met een ander account of een verlopen link verandert er niets.
- **Inloggen met een link per e-mail** (als dat aanstaat): de link opent de webshop met *Je logt in als …*; pas met
  **Doorgaan** is de koper ingelogd.
- **Een account dat ook in de beheeromgeving werkt** (een medewerker of vrijwilliger met een rol) logt in de webshop
  in zonder goedkeuring op zijn telefoon. Daarom wijzigt hij zijn e-mailadres, wachtwoord en een adres of
  telefoonnummer dat al is ingevuld niet in de webshop, maar in EventVOX onder **Mijn profiel**; de webshop zegt dat
  ook. Een leeg veld invullen, zoals een telefoonnummer dat de webshop vraagt voor de bestelling, kan wel.
- **Wachtwoord vergeten** of een nieuwe bevestigingsmail: hoogstens 3 mails per adres per kwartier.
- Een account heeft hoogstens **200 deelnemers**.
- **Nieuws ontvangen**: bij **Account aanmaken** en bij het afrekenen staat een vinkje *Ik wil nieuws van de
  organisatie ontvangen* (bij het afrekenen alleen zolang de koper nog geen ja zei). Op **Mijn gegevens** zet hij het
  zelf aan of uit, en met de link *Geen nieuws meer ontvangen* onderaan zo'n mailing ook zonder in te loggen. Een
  [mailing]({{ '/communicatie/#versturen' | relative_url }}) kan dan alleen naar wie ja zei, bijvoorbeeld een mailing met
  een kortingscode of een nieuw event. Berichten over zijn eigen tickets en bestellingen krijgt hij hoe dan ook.

### Een ticket overdragen

Kan een koper zelf niet, en wil hij zijn ticket aan iemand anders geven (een vriend, of iemand die het overkoopt)? Dat
kan bij een tickettype waarbij je **Over te dragen door de koper** hebt aangezet (bij **Webshop** in het tickettype).

1. De koper opent het ticket in de webshop en klikt op **Overdragen**.
2. Hij vult het e-mailadres in (en eventueel de naam) en klikt op **Versturen**.
3. De ander krijgt een mail met de knop **Ticket overnemen**. De link werkt 14 dagen en één keer.
4. De ander logt in of maakt een account aan en klikt op **Ticket overnemen**. Het ticket staat dan op zijn naam, met
   een **nieuwe QR-code**. De oude QR-code werkt niet meer.

![Ticket overnemen]({{ '/assets/images/shop-transfer-claim.png' | relative_url }})

Zolang de ander het ticket niet heeft overgenomen, blijft het van de koper; bij het ticket staat dan *Doorgestuurd naar …*
met **Link intrekken**. In de bestelling van de koper staat een overgedragen ticket als *Overgedragen*. De betaling
blijft bij de oorspronkelijke bestelling: over geld spreken koper en ontvanger zelf iets af.

{: .let_op }
Overdragen kan niet bij een ticket dat al gescand is, niet meer geldig is, een abonnement, een ticket dat een rol geeft
of afneemt, een groepsticket of een fysiek ticket. Een koper kan hoogstens 5 keer per kwartier een ticket doorsturen.

### Wachtlijst en loting

Bij een tickettype met een [wachtlijst of loting]({{ '/evenementen-en-tickets/#wachtlijst-en-loting' | relative_url }})
ziet de koper onder het tickettype wat hij kan doen:

- **Uitverkocht**: de knop **Op de wachtlijst**. Hij kiest hoeveel tickets hij wil en ziet daarna op welke plek hij staat.
- **Loting**: wanneer er wordt geloot, en de knop **Inschrijven voor de loting**.
- Staat hij al op de lijst, dan kan hij het **aantal wijzigen** of zich **van de lijst af** halen.

![Wachtlijst en loting in de webshop]({{ '/assets/images/shop-wachtlijst-loting.png' | relative_url }})

Komt er plaats, of is hij ingeloot, dan krijgt hij een mail. In de webshop staat dan *Er is plaats voor je* met tot
wanneer de tickets voor hem worden vastgehouden, en kan hij ze gewoon kopen, ook als de verkoopperiode al voorbij is.
Wil hij ze niet meer, dan klikt hij op **Ik hoef niet meer** en gaan ze naar de volgende. Aanmelden kost niets en verplicht
tot niets.

![Er is plaats voor je]({{ '/assets/images/shop-wachtlijst-aanbod.png' | relative_url }})

### Talen

Heb je ook bezoekers die geen Nederlands lezen? Zet bij **Webshop → Webshop**, tabblad **Algemeen**, onder **Talen van
de webshop** ook *English* aan. Dan:

- staat bovenin de webshop een taalkeuze (*NL* / *EN*); de keuze wordt onthouden op dat toestel;
- kiest de webshop zonder keuze de taal van de browser: een Engelse browser krijgt Engels, de rest Nederlands;
- zijn de vaste teksten Engels: het menu, de knoppen, de meldingen, het afrekenen, de tickets en de datums
  (*Tue 5 Jan*) en bedragen (*€17.95*).

![De webshop in het Engels]({{ '/assets/images/shop-english.png' | relative_url }})

{: .let_op }
Je eigen teksten worden **niet** vertaald: de welkomsttekst, de nieuwsberichten, en de namen en omschrijvingen van je
events, tickets en producten blijven zoals je ze schrijft. Schrijf die in beide talen (bijvoorbeeld *Dagkaart / Day
ticket*) als je veel Engelstalige kopers hebt. Ook de mails zijn nog Nederlands.

Wil je een link naar de Engelse webshop delen, zet dan `&lang=en` achter het adres.

### Aanbod zonder inloggen

Bezoekers zonder account zien in het menu **Aanbod**: per evenement de tickets die iedereen mag kopen, met de prijs,
de geldigheid en wat er nog is (*Nog 12 beschikbaar* of *Uitverkocht*), en de producten. Tickets die alleen voor leden
of een bepaalde rol zijn, staan er niet bij; zijn die er, dan staat bovenaan *Log in om ook de tickets voor leden te
zien*. Met **Kopen** bij een evenement logt de bezoeker in (of maakt een account aan) en komt daarna meteen bij de
tickets van dat evenement. Een link naar **Tickets kopen** (bijvoorbeeld vanaf je eigen site) opent voor wie niet
ingelogd is ook het aanbod. Op je eigen WordPress-site kan hetzelfde met het blok
[Aanbod]({{ '/wordpress/#aanbod' | relative_url }}).

![Het aanbod voor bezoekers zonder account]({{ '/assets/images/shop-offer.png' | relative_url }})

### Groepen

Wie een **groepsticket** koopt (zie het tickettype, onder **Webshop**), krijgt een groep met een **koppelcode**. Onder
**Groepen** in de webshop ziet de koper:

- Eerst de **actieve groepen**, met bovenaan een label wanneer het is: *Nu bezig*, *Over 12 dagen* of *Morgen*. Daaronder
  wie de groep kocht (*Jij hebt deze groep gekocht* of *Je doet mee met …*), de leden en hoeveel plekken er nog vrij
  zijn. Met **Uit groep** haalt de koper een lid eruit (niet het eerste, betaalde ticket en niet iemand die al
  gescand is). Met **Eigen deelnemer toevoegen** zet de koper een eigen deelnemer erbij.
- **Iemand uitnodigen**: met **Link delen** stuurt de koper een link (op een telefoon via WhatsApp, mail en zo; op een
  computer wordt de link gekopieerd), met **Code kopiëren** alleen de code. Is de groep vol of afgelopen, dan staat
  dit blok er niet.
- Groepen waarvan het evenement voorbij is, staan ingeklapt onder **Afgelopen groepen**: grijs, met het label
  *Afgelopen*, met de leden maar zonder code of knoppen. Aansluiten bij zo'n groep kan niet meer. Zijn er alleen oude
  groepen, dan staat er *Je zit nu niet in een groep voor een komend evenement*.
- Aansluiten gaat met de knop **Aansluiten met een koppelcode** (of de gedeelde link, die deze meteen opent). De
  webshop laat eerst zien welke groep het is: de naam, het evenement, de voornamen van de leden en hoeveel plekken er
  vrij zijn. Daarna kiest de bezoeker welke deelnemer meedoet. Een deelnemer die al in de groep zit, kan niet
  gekozen worden. Is de groep vol, geannuleerd of afgelopen, dan staat dat erbij en kan aansluiten niet.

### Opgemaakte tekst

Een aantal teksten die kopers en vrijwilligers lezen, maak je op zoals een mailing: kopjes, **vet**, *schuin*,
opsommingen, links en afbeeldingen. Je typt ze in dezelfde editor (met **Opmaak** en **HTML**), alleen zonder knoppen.
Het gaat om:

- de beschrijving van een **event** en van een **tickettype**;
- de omschrijving van een **product** en van een **abonnement**;
- de **introtekst** van een vragenlijst;
- de omschrijving van een **dienst** (die zien vrijwilligers bij Mijn rooster);
- de **uitleg voor de koper** bij een betaalmethode, zoals Overboeken;
- de tekst bij **Aanmelden als vrijwilliger**.

![Een omschrijving met opmaak]({{ '/assets/images/opgemaakte-tekst-product.png' | relative_url }})

In de webshop staat de tekst met zijn opmaak. Op plekken waar geen opmaak kan, zoals de agenda in je telefoon, staat
dezelfde tekst zonder opmaak. Een tekst die je eerder zonder opmaak had getypt, blijft gewoon staan; witregels worden
alinea's.

{: .info }
EventVOX schoont de tekst bij het opslaan op, net als bij een mailing. Scripts en andere verborgen code gaan eruit,
en links en afbeeldingen werken alleen met een adres dat met `https://` begint.

## De webshop instellen

{: .rechten }
**Rechten:** `webshop:read`{: .recht } om de instellingen te zien (`payment_settings:read`{: .recht } voor alleen de betaalmethodes); `webshop:update`{: .recht } om ze te wijzigen; `payment_settings:update`{: .recht } voor de betaalmethodes en koppelingen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Ga naar **Webshop → Webshop**. De instellingen staan in tabbladen:

- **Algemeen**: aan/uit, titel, welkomsttekst, mailbox en registreren;
- **Betalen**: de betaalmethodes en de koppelingen met online betaalproviders;
- **Bestellen**: hoe lang bestellingen tickets vasthouden, administratiekosten, [btw](#btw), gegevens van de koper en leeftijd;
- **Extra**: vrijwilligers en abonnementen (alleen met die modules);
- **Huisstijl**: het logo, de accentkleur, het lettertype en de hoeken, met een voorbeeld (zie [Huisstijl](#huisstijl));
- **Delen**: het adres van de webshop en de code om hem in te sluiten; met de module Vrijwilligers ook die van de aanmeldpagina voor vrijwilligers.

Met **Opslaan** onderin bewaar je alle tabbladen in één keer; je kunt dus rustig tussen de tabbladen wisselen. Staat
er nog iets niet opgeslagen, dan zie je dat naast de knop. Klopt er iets niet, dan krijgt het tabblad een rood
bolletje en springt de pagina ernaartoe. De koppelingen met betaalproviders worden wel meteen opgeslagen.

![Webshop-instellingen]({{ '/assets/images/webshop.png' | relative_url }})

| Tabblad | Instelling | Uitleg |
|:--------|:-----------|:-------|
| Algemeen | **Webshop staat aan** | Uit = bezoekers zien een melding dat de webshop gesloten is. |
| Algemeen | **Titel** | Bovenaan de webshop. |
| Algemeen | **Tekst voor Tickets kopen** en **Kort, voor de menubalk** | Hoe de knop en het menu-item *Tickets kopen* in de webshop heten, bijvoorbeeld "Inschrijven" of "Kaarten bestellen". De korte tekst (hooguit 12 tekens) staat in de menubalk onderaan op een telefoon. Leeg: *Tickets kopen* en *Kopen*, of de lange tekst als die kort genoeg is. |
| Algemeen | **Welkomsttekst voor bezoekers** en **Welkomsttekst na het inloggen** | Op de startpagina: de eerste voor wie nog niet is ingelogd, de tweede voor ingelogde kopers. Met de editor maak je opmaak, koppen, lijsten, links en afbeeldingen (zoals bij Nieuws). Is de tekst voor bezoekers leeg, dan zien zij de andere. De teksten uit EventVOX 1 zijn overgenomen. |
| Algemeen | **Talen van de webshop** | Nederlands staat altijd aan; vink *English* aan voor een Engelse webshop. Zie [Talen](#talen). |
| Algemeen | **Mails versturen vanaf** | De mailbox waarvandaan bevestigingen en tickets verstuurd worden. Geen eigen mailbox: de mails komen van EventVOX, met de naam van je organisatie als afzender. |
| Algemeen | **Nieuwe kopers kunnen zelf een account aanmaken** | Uit = alleen bestaande accounts kunnen kopen. |
| Bestellen | **Tickets vasthouden** | Hoe lang een onbetaalde bestelling de tickets (en producten) vasthoudt, en apart bij *betalen bij afhalen*. Daarna vervalt de bestelling en komen ze weer vrij. |
| Bestellen | **Bij online betalen** | Hoe lang (in minuten, standaard 30) een bestelling vastgehouden wordt vanaf het moment dat de koper online gaat betalen; nooit langer dan *Tickets vasthouden*. Wie bij de betaalpagina afhaakt, geeft de tickets zo snel weer vrij voor anderen. Alleen als online betalen kan. |
| Bestellen | **Leeftijd** | Wat er gebeurt als de leeftijd van een deelnemer niet past bij een tickettype met een leeftijdsgrens: een **harde eis** (niet te bestellen, ook niet zonder geboortedatum) of **alleen een waarschuwing**. Per tickettype kun je hiervan afwijken. |
| Bestellen | **Gegevens van de koper** | Wat een koper ingevuld moet hebben om te bestellen: **niets**, een **telefoonnummer** (standaard) of **adres en telefoonnummer**. De koper controleert zijn gegevens altijd bij het bestellen. |
| Bestellen | **Administratiekosten** | Een vast bedrag per bestelling (maximaal € 25), alleen als er een ticket in zit dat geld kost. Niet bij gratis bestellingen, bestellingen met alleen producten of verkoop aan de [kassa]({{ '/deelnemers-en-bestellingen/#kassa' | relative_url }}). 0: geen kosten. |
| Bestellen | **Btw gebruiken** | Zet aan als je organisatie btw afdraagt. Standaard uit; zie [Btw](#btw). |
| Bestellen | **Verkoop binnenkort** | Zet aan en kies hoeveel **dagen vooraf**: tickets waarvan de verkoop binnen die dagen begint, staan dan al in de webshop en bij **Aanbod** met *Te koop vanaf …* (datum en tijd). Bestellen kan pas als de verkoop begint. Uit: alleen wat nu te koop is. |
| Extra | **Aanmelden als vrijwilliger via de webshop** | Bezoekers kunnen zich aanmelden als vrijwilliger, met een eigen tekst. Die tekst maak je op zoals een mailing: kopjes, vet, opsommingen, links en afbeeldingen. Je keurt ze goed bij [Aanmeldingen]({{ '/vrijwilligers/#aanmeldingen' | relative_url }}). |
| Extra | **Woord (enkelvoud)** en **Woord (meervoud)** | Een eigen woord voor "vrijwilliger", bijvoorbeeld *donateur*. Bezoekers zien het in de webshop (*Donateur worden*) en in de mail bij goedkeuring. EventVOX zelf blijft "vrijwilliger" zeggen. Leeg: vrijwilliger; laat je het meervoud leeg, dan wordt het het enkelvoud met een s. |
| Extra | **Abonnementen in de webshop** | Alleen met de module Abonnementen; staat standaard aan. Uit: kopers zien geen pagina **Abonnementen** en geen lidmaatschappen, en abonnementen zijn niet te koop in de webshop. Aan de kassa en in het beheer blijven ze werken. Zonder de module Abonnementen staat het altijd uit. |
| Extra | **Naam (enkelvoud / meervoud)** | Hoe abonnementen in de webshop heten, bijvoorbeeld "Donateurschap" / "Donateurschappen". |

Op het tabblad **Delen** staan het **adres van de webshop**, een **knop-code** (een knop **Naar de webshop** in de
[huisstijl](#huisstijl) van je organisatie, om op een site of in
een nieuwsbrief te plakken) en de code om hem **in te sluiten op je eigen site** (een iframe met een klein script). Plak de hele code op je site: dan wordt de webshop precies zo hoog als nodig, zonder eigen
scrollbalk, en scrolt je pagina naar het begin van de webshop als een bezoeker naar een andere pagina gaat.

{: .let_op }
Heb je de webshop al eerder ingesloten? Plak dan de nieuwe code, anders blijft hij een vaste hoogte houden. Staat je
website geen scripts toe, dan werkt de webshop ook, maar met een vaste hoogte en een eigen scrollbalk.
Met de module Vrijwilligers staan daar ook het adres en de insluitcode van de **aanmeldpagina voor vrijwilligers**; zie
[De aanmeldpagina delen]({{ '/vrijwilligers/#de-aanmeldpagina-delen' | relative_url }}).

{: .info }
De koper ziet de administratiekosten in het winkelmandje ("incl. € … administratiekosten"), bij de bestelling en in de
bevestigingsmail. Ze tellen mee in het bedrag dat online betaald wordt.

### Btw

Draagt je organisatie btw af, zet dan bij **Webshop → Webshop**, tabblad **Bestellen**, **Btw gebruiken** aan. Het geldt
voor de webshop én de [kassa]({{ '/deelnemers-en-bestellingen/#kassa' | relative_url }}). Daarna vul je in:

| Instelling | Uitleg |
|:-----------|:-------|
| **Btw-nummer** | Het btw-identificatienummer van je organisatie, bijvoorbeeld NL123456789B01. Het staat op de kassabon en in de bevestigingsmail. Spaties en punten mogen, EventVOX haalt ze weg. |
| **Standaardtarief** | Voor tickettypes en producten zonder eigen tarief: **21% (hoog)**, **9% (laag)**, **0%** of **Vrijgesteld**. |
| **Administratiekosten** | Het tarief van de [administratiekosten](#de-webshop-instellen), of **Standaardtarief**. |

Met btw aan krijgen [tickettypes]({{ '/evenementen-en-tickets/#tickettypes' | relative_url }}) en [producten](#producten)
een veld **Btw-tarief**. Staat daar **Standaardtarief** (zo begint het), dan geldt het standaardtarief. Zo kan een ticket 9% hebben en een tas 21%.

Prijzen blijven **inclusief btw**: een ticket van € 10,90 kost de koper € 10,90, en daarvan is € 0,90 btw (9%). EventVOX
rekent de btw per tarief uit over het totaal van de bestelling.

Elke verkoop **bewaart het tarief van dat moment**. Verander je later een tarief, dan geldt dat alleen voor nieuwe
verkopen: wat al verkocht is, houdt het tarief van toen. Wat verkocht is voordat je btw aanzette, heeft geen tarief en
staat in de rapportage als *Geen btw vastgelegd*.

De btw per tarief zie je:

- op de **kassabon** en in de **bevestigingsmail**, onder het totaal, met het btw-nummer;
- bij de **bestelling** in EventVOX en in de webshop;
- bij [Rapportages → Verkoop]({{ '/rapportages/#verkoop' | relative_url }}), in de tabel **Btw per tarief**.

Bij een betaalde bestelling kun je een [factuur]({{ '/deelnemers-en-bestellingen/#factuur' | relative_url }}) als PDF
downloaden, en de koper kan dat ook in de webshop, desgewenst op naam van een bedrijf. Wordt er daarna iets geannuleerd of
terugbetaald, dan komt er vanzelf een creditfactuur. Alle facturen staan onder
[Financiën → Facturen]({{ '/deelnemers-en-bestellingen/#overzicht-van-alle-facturen' | relative_url }}), met een Excel voor
je boekhouding.

Zet je btw weer uit, dan verdwijnt de btw van nieuwe bestellingen en bonnen. Wat al verkocht is met een tarief, blijft in
de rapportage staan.

{: .let_op }
Welk tarief bij wat hoort, bepaalt je boekhouder of de Belastingdienst, niet EventVOX. Vraag het na voor je begint,
bijvoorbeeld of de toegang tot je evenement onder 9% valt, of je organisatie (deels) is vrijgesteld, en welk tarief bij
de administratiekosten hoort. Met [Annuleren en terugbetalen]({{ '/deelnemers-en-bestellingen/#annuleren-en-terugbetalen' | relative_url }})
gaat precies de btw van de geannuleerde tickets en producten eraf. Is er buiten EventVOX om geld terugbetaald (in het
Mollie-dashboard, of de koper heeft de betaling teruggeboekt), dan weet EventVOX niet waarvoor: dan gaat dat bedrag
naar verhouding van de tarieven van de btw af. Bij de bestelling en in de rapportage staat dat erbij.


### Factuurgegevens

Onder **Factuurgegevens** (tabblad **Bestellen**) staat wat op je facturen komt: op de
[facturen van bestellingen]({{ '/deelnemers-en-bestellingen/#factuur' | relative_url }}) en op de
[facturen aan sponsoren]({{ '/sponsoring-en-schermen/#facturen-aan-een-sponsor' | relative_url }}). Dit blok staat er ook als
btw uit staat.

| Instelling | Uitleg |
|:-----------|:-------|
| **Adres op de factuur** | Het adres van je organisatie, hoogstens 5 regels. Leeg: geen adres. |
| **KvK-nummer** | Het KvK-nummer (8 cijfers). Leeg: geen KvK-nummer. |
| **IBAN** | Het rekeningnummer waarop een sponsor betaalt. Het staat op de sponsorfactuur en in de mail, met de naam van je organisatie. EventVOX controleert of het nummer klopt. |
| **Betaaltermijn** | Hoeveel dagen een sponsor heeft om te betalen (standaard 30). Bij het maken van een factuur kun je een andere vervaldatum kiezen. |

![Factuurgegevens]({{ '/assets/images/factuurgegevens.png' | relative_url }})

### Huisstijl

Op het tabblad **Huisstijl** geef je de webshop het uiterlijk van je organisatie. Rechts zie je een stukje webshop dat
meteen meeverandert. Met **Opslaan** onderin bewaar je het, samen met de rest.

![Het tabblad Huisstijl met het voorbeeld]({{ '/assets/images/webshop-huisstijl.png' | relative_url }})

| Instelling | Wat |
|:-----------|:----|
| **Logo** | Bovenin de webshop (in plaats van de naam), rechtsboven op de tickets en in de beheeromgeving bij de keuze van de organisatie. PNG (het liefst met een doorzichtige achtergrond), JPEG of WebP, maximaal 2 MB. Een nieuw logo vervangt het oude; met **Logo verwijderen** haal je het weg. |
| **Accentkleur** | Zet **Eigen kleur in de huisstijl** aan en kies een kleur: knoppen, links, vinkjes en het gemarkeerde menu-item krijgen die kleur. Op de tickets krijgt de kop die kleur als het tickettype geen eigen kleur heeft. Uit: de kleuren van EventVOX. |
| **Lettertype** | De gewone lettertypen van elke computer (Arial, Verdana, Trebuchet, Georgia, Times) of een lettertype dat EventVOX zelf meelevert (onder meer Inter, Roboto, Open Sans, Lato, Montserrat, Poppins, Merriweather en Playfair Display). Bezoekers worden daarvoor niet naar Google gestuurd. |
| **Hoeken** | Van knoppen en vakken: **Recht**, **Licht afgerond** of **Rond**. |
| **Logo op de kassabon** | Alleen met de [kassa]({{ '/deelnemers-en-bestellingen/#bon-van-de-organisatie' | relative_url }}): een eigen logo voor de bon, bijvoorbeeld een zwart-witversie. Leeg: het logo hierboven komt op de bon. Je ziet het zoals het geprint wordt: grijs en hoogstens 384 × 160 pixels. Het origineel blijft bewaard (**Origineel bekijken**). Met **Eigen bonlogo verwijderen** en Opslaan komt het gewone logo weer op de bon. |

- Een bonprinter print alleen zwart. Een logo met kleurvlakken of dunne lijnen wordt op de bon snel grauw of vaag. Een
  eigen bonlogo in zwart op wit, met dikke lijnen en weinig kleine tekst, wordt het scherpst.
- Het **Pick-Up-formulier** gebruikt dezelfde huisstijl, en de **knop-code** bij Delen ook.
- Zet je de webshop met de [WordPress-plugin]({{ '/wordpress/#in-de-stijl-van-je-site' | relative_url }}) op je site, dan
  gaat de stijl van je site voor.
- Een lichte kleur, zoals geel of lichtoranje, kan ook: knoppen krijgen dan vanzelf donkere tekst en links een donkerder
  tint, zodat alles leesbaar blijft. De beheeromgeving zelf houdt de kleur die je in je profiel kiest.

{: .info }
De huisstijl hoort bij je organisatie. Heeft je organisatie de webshop niet aan (bijvoorbeeld alleen Pick-Up), dan stel
je hem in bij **Tenants**: klik bij je organisatie op **Bewerken**.

### Betaalmethodes

In de kaart **Betaalmethodes** zie je welke methodes je organisatie mag aanbieden:

- **Overboeken**: de koper krijgt jouw uitleg (rekeningnummer, omschrijving; [met opmaak]({{ '/webshop/#opgemaakte-tekst' | relative_url }})). Zodra het geld binnen is, zet je de
  bestelling op betaald;
- **Betalen bij afhalen**: de koper betaalt ter plekke;
- **Online betalen** (via Mollie of Rabo Smart Pay, de webkassa van de Rabobank): de koper betaalt meteen met iDEAL,
  creditcard, enz. In het dashboard van Mollie of Rabo Smart Pay zie je bij elke betaling wat er gekocht is: de
  tickets, producten en administratiekosten, met aantal, prijs en btw.

Per methode zet je hem aan of uit en geef je hem een eigen naam en uitleg. Met de pijltjes bepaal je de volgorde. Biedt
de webshop meer methodes aan, dan kiest de koper er een bij het bestellen. Kost de bestelling niets (alleen gratis
tickets of producten), dan hoeft de koper niets te kiezen: de bestelling is meteen betaald.

**Online betalen koppelen:** op het tabblad **Betalen** staat onder de betaalmethodes per provider een regel met de
status (*Niet gekoppeld*, *Testmodus*, *Gekoppeld*). Klik op **Koppelen met Mollie** en log in bij Mollie om toestemming te geven (alleen met het recht om de
betaalmethodes te wijzigen). Mollie vraagt die toestemming elke keer. Daarna kom je terug in EventVOX en rondt de pagina
de koppeling af. Dat lukt alleen in dezelfde browser en met hetzelfde account waarmee je op **Koppelen met Mollie**
klikte; opent iemand anders de link van Mollie, dan wordt er niets gekoppeld. Daarna kies je via
**Beheren** het **websiteprofiel**; daar zet je ook de testmodus en ontkoppel je. Een nieuwe koppeling begint in **testmodus**: dan zien alleen beheerders de methode in de
webshop. Zet de testmodus uit als je echt geld wilt ontvangen.

{: .info }
**Nog geen Mollie-account?** Klik gewoon op **Koppelen met Mollie** en kies op de inlogpagina van Mollie voor een nieuw
account. Vul de gegevens van je organisatie in (naam, KvK-nummer, adres); na het aanmelden geef je meteen toestemming
en kom je terug in EventVOX, gekoppeld. Mollie controleert daarna je organisatie en bankrekening. Tot die controle klaar is,
kun je alleen in testmodus betalen: begin er dus ruim voor je eerste verkoop aan.

**Rabo Smart Pay koppelen:** heb je een webkassa bij de Rabobank (Rabo Smart Pay, vroeger Rabo OmniKassa), dan koppel je
die met twee sleutels uit het Rabo Smart Pay-dashboard. Het geld komt rechtstreeks op je eigen rekening. Elke
organisatie heeft een eigen webkassa nodig: een webkassa die al aan een andere organisatie in EventVOX gekoppeld is,
wordt geweigerd.

1. Log in op het Rabo Smart Pay-dashboard en zoek bij je webkassa de **Refresh token** en de **Signing key**.
2. Klik in EventVOX op het tabblad **Betalen** op **Koppelen met Rabo Smart Pay**.
3. Wil je eerst testen? Zet **Testomgeving (sandbox)** aan en gebruik de sleutels van de testomgeving van Rabo.
4. Plak de **Refresh token** en de **Signing key** en klik op **Koppelen**. EventVOX controleert de sleutels meteen bij
   Rabo. Kloppen ze niet, dan zie je dat direct; kopieer ze dan opnieuw uit het dashboard.
5. Kopieer het **webhook-adres** uit hetzelfde venster en zet het in het Rabo Smart Pay-dashboard als webhook. Dan is
   een bestelling meteen betaald zodra de koper betaald heeft. Zonder webhook werkt het ook, maar ziet EventVOX de
   betaling pas na een paar minuten. Het adres eindigt op de code van jouw organisatie. Heb je Rabo al eerder gekoppeld
   met een adres zonder die code? Dat blijft werken; met het nieuwe adres is het wel duidelijker van wie de melding is.

Zolang je met de testomgeving gekoppeld bent, zien alleen beheerders Rabo Smart Pay in de webshop. Er is geen schakelaar
voor de testmodus: klaar met testen? Kies via **Beheren** de knop **Opnieuw koppelen**, zet *Testomgeving* uit en plak de
echte sleutels. Terugbetalen kan vanuit EventVOX met [Annuleren en terugbetalen]({{ '/deelnemers-en-bestellingen/#annuleren-en-terugbetalen' | relative_url }}):
Rabo Smart Pay stort het bedrag terug. Betaal je terug in het Rabo Smart Pay-dashboard, dan ziet EventVOX dat daarna
bij de bestelling.

**Werkt de koppeling?** Kies bij Mollie of Rabo Smart Pay **Beheren**. Bij **Laatste melding (webhook)** zie je wanneer
de provider het laatst een betaling aan EventVOX meldde. Staat daar *Nog geen*, dan is er nog niet betaald sinds de
koppeling, of staat bij Rabo het webhook-adres nog niet in het dashboard. Kwam de melding van Rabo op het oude adres
(zonder de code van je organisatie), dan zie je een waarschuwing: zet dan het adres uit het venster in het dashboard.

Klik op **Test de koppeling** om het meteen na te gaan. EventVOX vraagt de provider dan of de koppeling werkt, en laat
per punt zien wat goed is (groen), wat aandacht vraagt (oranje) en wat niet werkt (rood):

| Punt | Wat het zegt |
|---|---|
| Koppeling | De provider antwoordt. Weigert hij, koppel dan opnieuw. |
| Websiteprofiel (Mollie) | Er is een profiel gekozen dat bij Mollie bestaat en is goedgekeurd. |
| Testmodus | Of betalingen echt zijn, of dat alleen beheerders de methode zien. |
| Terugbetalen (Mollie) | Of je vanuit EventVOX mag terugbetalen; anders opnieuw koppelen. |
| Webhook | Wanneer de laatste melding kwam, en of dat op het goede adres was. |

EventVOX doet deze controle ook **elke dag zelf**. Ziet EventVOX een probleem, dan krijgt het beheer van EventVOX een
mail: als de provider de koppeling weigert, als het websiteprofiel ontbreekt, geblokkeerd is of nog niet is goedgekeurd,
of als er betalingen binnenkwamen zonder melding (webhook). Het beheer neemt dan contact met je op, zodat het opgelost is
voordat kopers niet meer kunnen betalen.

{: .info }
Rabo Smart Pay is alleen voor de webshop. Pinnen op een terminal in de kassa kan alleen met Mollie.

{: .let_op }
Zet bij Mollie geen trage betaalmethodes aan, zoals **bankoverschrijving**. Zo'n betaling komt pas na dagen binnen,
terwijl de bestelling na de tijd bij *Bij online betalen* al vervallen is. Dat geld moet je dan terugbetalen.

{: .let_op }
Betaalmethodes wijzigen vraagt naast het recht op de webshop ook het recht **Betaalinstellingen**. Iedereen met dat
recht krijgt een mail bij elke wijziging.

## Kortingscodes

{: .rechten }
**Rechten:** `discount_codes:read`{: .recht } om ze te zien; `discount_codes:create`{: .recht } `discount_codes:update`{: .recht } `discount_codes:delete`{: .recht } om ze te beheren. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Met een **kortingscode** geef je kopers in de webshop korting, bijvoorbeeld *VRIENDEN10* voor de vrienden van je
vereniging of een vroegboekkorting voor één evenement. Ga naar **Webshop → Kortingscodes**.

![Kortingscodes]({{ '/assets/images/kortingscodes.png' | relative_url }})

De lijst toont per code de korting, waarvoor hij geldt, hoe lang, hoe vaak hij is gebruikt en hoeveel korting dat bij
betaalde bestellingen heeft gegeven. Met het mandje-knopje zie je de bestellingen met die code.

### Een kortingscode maken

1. Klik op **Nieuwe code**.
2. Vul de **Code** in die kopers intypen: letters, cijfers, `-` en `_`. Hoofdletters maken niet uit.
3. Vul eventueel een **Omschrijving** in. De koper ziet die in het mandje.
4. Kies bij **Korting** een **Percentage** (bijvoorbeeld *10*) of een **Bedrag** (bijvoorbeeld *5,00*). Een bedrag gaat
   één keer van de hele bestelling af, niet per ticket.
5. Kies bij **Geldt voor** of de code geldt voor **Tickets** en/of **Producten**. Bij tickets kies je alle evenementen
   of één evenement; haal daar de vinkjes weg bij tickettypes die geen korting krijgen.
6. Vul eventueel **Geldig vanaf** en **Geldig tot en met** in, en hoe vaak de code mag worden gebruikt: **Hoogstens zo
   vaak** (in totaal) en **Per account**. Leeg is onbeperkt.
7. Vul eventueel **Voorwaarden** in (zie hieronder) en zet **Unieke codes** aan als elke koper een eigen code krijgt.
8. Klik op **Maken**.

![Een kortingscode maken]({{ '/assets/images/kortingscode-nieuw.png' | relative_url }})

### Voorwaarden

Met **Vanaf bedrag** en **Vanaf aantal tickets** geeft een code alleen korting als de bestelling groot genoeg is,
bijvoorbeeld *10% vanaf € 25* of *20% vanaf 4 tickets*. Alleen wat onder de code valt telt mee: geldt de code alleen voor
de tickets van de Kerstmarkt, dan tellen andere tickets en de administratiekosten niet. Vul je beide in, dan moet de
bestelling aan allebei voldoen.

![Voorwaarden en unieke codes]({{ '/assets/images/kortingscode-voorwaarden.png' | relative_url }})

Is de bestelling nog te klein, dan staat de code wel in het mandje, met *Geldt vanaf € 25,00.* en zonder korting. Komt
er genoeg bij, dan gaat de korting er vanzelf af. In de lijst staat onder de korting *Vanaf …*.

### Unieke codes

Wil je dat elke code maar **één keer** werkt, bijvoorbeeld een kaart voor elke sponsor of vrijwilliger, zet dan
**Unieke codes** aan. De code zelf (bijvoorbeeld *SPONSOR*) is dan alleen de naam en werkt niet in de webshop.

1. Maak de code met **Unieke codes** aan en klik op **Maken**. Het venster *Unieke codes* gaat meteen open.
2. Vul bij **Erbij maken** in hoeveel codes je nodig hebt (1 tot 1000 per keer) en klik op **Maken**. Elke code is de
   naam, een streepje en 8 tekens, zoals *SPONSOR-K7M3QX9P*. Letters en cijfers die op elkaar lijken (0 en O, 1 en I
   en L) zitten er niet in.
3. Klik op **Excel** voor een lijst met per code de link naar de webshop. Die kun je doorsturen of laten drukken.

![Unieke codes]({{ '/assets/images/kortingscode-unieke-codes.png' | relative_url }})

Later open je dit venster met het lijstje-knopje in de lijst. Je ziet welke codes gebruikt zijn, wanneer, en met een
link naar de bestelling. Een gebruikte code werkt niet nog een keer; verloopt of annuleer je de bestelling, dan werkt hij
weer. **Unieke codes** aan- of uitzetten kan alleen zolang de code nog niet gebruikt is; uitzetten gooit de gemaakte
codes weg.

### Kortingscodes mailen

Een kortingscode mail je met een gewone **mailing** (Communicatie → Mailings). Zet `{kortingscode}` of `{kortingslink}`
in de tekst en kies bij **Versturen** welke kortingscode. Bij een code met **unieke codes** krijgt iedereen een eigen
code, die maar één keer werkt. Zo stuur je bijvoorbeeld al je sponsors in één keer hun eigen kaartkorting. Hoe dat
precies gaat, staat bij [Een kortingscode in een mailing]({{ '/communicatie/#kortingscode-in-een-mailing' | relative_url }}).

In het venster *Unieke codes* (het lijstje-knopje) en in de Excel staat daarna per code aan wie hij gemaild is.

### Automatische korting

Een korting zonder code: zet **Automatisch, zonder code** aan. De korting gaat er dan vanzelf af zodra de bestelling aan
de voorwaarden voldoet, in de webshop én op de kassa. Bijvoorbeeld *10% vanaf 4 tickets* of *€ 5 korting vanaf € 50*.
De code die je invult is dan alleen de naam; niemand hoeft hem te typen.

![Een automatische korting maken]({{ '/assets/images/kortingscode-automatisch.png' | relative_url }})

In het mandje staat de korting met de omschrijving als eigen regel. Zit het mandje er nog net onder, dan staat er wat er
nodig is (*Geldt vanaf 4 tickets*), zodat de koper weet dat er korting te halen valt.

![Automatische korting in het mandje]({{ '/assets/images/shop-automatisch.png' | relative_url }})

Een bestelling krijgt maar **één korting**: typt de koper ook een code, dan telt de hoogste van de twee. Een
automatische korting heeft geen unieke codes en geen link. Hij telt mee voor *Hoogstens zo vaak* en *Per account*, en in
de lijst staat hij met het label *automatisch*.

### De code in een link

Met het link-knopje (**Link kopiëren**) in de lijst krijg je een link naar de webshop met de code erin, bijvoorbeeld
`…/shop/?t=…&code=VRIENDEN10`. Wie die link opent, heeft de code meteen in het mandje en hoeft niets over te typen. Zet
de link in een nieuwsbrief, op een flyer (als QR-code) of in een mail aan je vrienden. In de Excel van de unieke codes
staat zo'n link bij elke code.

De webshop onthoudt de code tot de koper hem gebruikt in een bestelling of uit het mandje haalt. Werkt de code niet
(meer), dan staat hij in het veld met de reden.

### Wat de koper ziet

Staat er minstens één code aan, dan staat in het mandje van de webshop **Heb je een kortingscode?**. De koper typt de
code in en tikt op **Toepassen**. De korting staat dan meteen in het mandje, en het totaal is lager.

![Een kortingscode in het mandje]({{ '/assets/images/shop-kortingscode.png' | relative_url }})

Klopt de code niet, dan zegt de webshop waarom: de code bestaat niet, is nog niet geldig, is verlopen, is op, de
bestelling is te klein, of de koper heeft hem (of die unieke code) al gebruikt. Geldt de code niet voor wat in het mandje zit, dan staat dat er ook. Wie vaak een
verkeerde code probeert, moet een uur wachten.

### Goed om te weten

- De korting gaat af van de tickets en producten waarvoor de code geldt, **nooit van de administratiekosten**.
- Op de bestelling staat de code met de korting. De prijzen van de tickets en producten zijn na korting, dus de btw,
  de factuur en terugbetalen kloppen vanzelf.
- **Hoe vaak** telt bestellingen die wachten op betaling en betaalde bestellingen. Verloopt een bestelling of wordt hij
  geannuleerd, dan telt hij niet meer mee.
- Een code die al is gebruikt, kun je niet weggooien en de code zelf niet meer wijzigen. Zet hem uit met **Aan** als hij
  niet meer mag; de korting en de geldigheid kun je wel aanpassen.
- Dezelfde codes werken ook op de [kassa]({{ '/deelnemers-en-bestellingen/#kortingscode-op-de-kassa' | relative_url }}),
  met dezelfde regels; ze tellen samen. Bij [Rapportages → Verkoop]({{ '/rapportages/#verkoop' | relative_url }}) zie je
  per code hoeveel bestellingen en korting.

{: .tip }
Een kortingscode werkt voor iedereen die hem kent. Wil je dat alleen leden korting krijgen? Gebruik dan een tickettype
*Alleen voor leden van* (zie [Abonnementen](#abonnementen)).

## Producten

{: .rechten }
**Rechten:** `products:read`{: .recht } om ze te zien; `products:create`{: .recht } `products:update`{: .recht } `products:delete`{: .recht } om ze te beheren; `products:update`{: .recht } ook om producten uit te geven. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Naast tickets kun je **producten** verkopen: een T-shirt, een medaille, een parkeerkaart. Ga naar **Verkoop →
Producten**.

![Producten]({{ '/assets/images/products.png' | relative_url }})

Per product stel je de naam, omschrijving ([met opmaak]({{ '/webshop/#opgemaakte-tekst' | relative_url }})), prijs, **voorraad**, **max. per bestelling** en de verkoopperiode in, en of
het **te koop in de webshop** is. Vink **Af te halen** aan als de koper het product ergens ophaalt. Met [btw](#btw) aan
kies je ook het **Btw-tarief** (of **Standaardtarief**).

Hoort een product bij één evenement (bijvoorbeeld muntjes voor de markt), kies dan dat **Evenement**. In de webshop staat
het dan bij dat evenement: kiest de koper een evenement, dan ziet die de producten van dat evenement en de algemene. Laat
je het leeg (**Algemeen**), dan hoort het bij elk evenement, zoals een tas of een lidmaatschapspas.

Met **Categorie** deel je de producten in, bijvoorbeeld *Drinken*, *Eten* of *Bonnen*. In de kassa staat dan boven
de producten een knop per categorie, zodat een lange lijst overzichtelijk blijft (zie
[Productcategorieën]({{ '/deelnemers-en-bestellingen/#productcategorieen' | relative_url }})). Ook in de webshop staan de
producten dan onder een kopje per categorie, en die zonder categorie onder *Overig*. In de lijst met producten staat de
categorie bij de naam, en met zoeken vind je alle producten van een categorie.

Een product kan in meer dan één categorie staan, bijvoorbeeld *Bier* onder *Drinken* en onder *Actie*: vink ze allebei
aan. Het staat dan in de kassa onder beide knoppen en in de webshop onder beide kopjes.

Je kiest de categorieën uit een vaste lijst die je zelf beheert. Klik bovenaan bij Producten op **Categorieën**:

- **Toevoegen**: typ de naam en klik op *Toevoegen*. Elke naam kan maar één keer.
- **Volgorde**: met de pijltjes omhoog en omlaag. In deze volgorde staan de knoppen in de kassa en de kopjes in de webshop.
- **Hernoemen**: met het potlood. De producten houden hun categorie.
- **Verwijderen**: met de prullenbak, en nog een keer klikken om het te bevestigen. De producten staan er daarna niet
  meer in; hebben ze geen andere categorie, dan staan ze onder *Overig*.

Bij elke categorie zie je hoeveel producten erin zitten.

Met **Barcode** geef je een product een barcode, zodat je het in de kassa kunt scannen (zie
[Producten scannen]({{ '/deelnemers-en-bestellingen/#producten-scannen' | relative_url }})):

1. Open het product bij **Webshop → Producten** (of klik op **Nieuw product**).
2. Klik in het veld **Barcode** en scan de barcode op het product. Typen mag ook.
3. Klik op **Opslaan**.

De Enter die de scanner na de code geeft, slaat het formulier nog niet op. Een barcode heeft geen spaties en is
hoogstens 64 tekens. Heeft een ander product dezelfde barcode al, dan zie je welk (*Cola heeft deze barcode al.*).

Met **Foto in de webshop** kies je een foto (JPEG, PNG of WebP). Die staat klein bij het product in de webshop en wordt
met een klik groot. Een nieuwe foto vervangt de oude; **Foto verwijderen** haalt hem weg. Foto's uit EventVOX 1 zijn
overgenomen.

### Productuitgifte

**Webshop → Productuitgifte** toont de betaalde bestellingen met producten die nog opgehaald moeten worden, met het
bestelnummer. Zoek de koper op naam of e-mailadres en klik **Afgeven**. Je kiest dan per product hoeveel je nu afgeeft
(standaard alles); de rest blijft openstaan voor later.

![Productuitgifte]({{ '/assets/images/product-pickups.png' | relative_url }})

**Scannen:** de koper laat de **QR-code** van de bestelling zien (in de webshop, bij de bestelling). Scan die met een
handscanner in de **zoekbalk bovenin**: je komt meteen op de bestelpagina.

Op de **bestelpagina** zie je per product hoeveel er is afgegeven ("2 van 3 afgegeven"), met de knoppen **1 afgeven** en
**Alle … afgeven** (bij meer producten ook **Alles afgeven**). Onder elk product staat wanneer en door wie het is
afgegeven, met **Terugdraaien** als het per ongeluk was.

{: .info }
Een bestelling met *betalen bij afhalen* zet je eerst op betaald (**Markeer als betaald**); daarna kun je de producten
afgeven.

**Bij het koppelen van een tag:** heeft de deelnemer nog producten op te halen (uit een betaalde bestelling), dan zie je
na het koppelen het blok **Nog ophalen** met wat er nog openstaat. Dat werkt bij
[Tags uitgeven]({{ '/toegang-en-scannen/#tags-uitgeven' | relative_url }}) en bij
[Tags koppelen op een terminal]({{ '/toegang-en-scannen/#tags-koppelen-op-een-terminal' | relative_url }}). Geef ze
meteen mee met **Afgeven**:
- bij **Scannen** kies je, net als hierboven, per product hoeveel je nu afgeeft (alleen met het recht om producten te
  wijzigen);
- op een **terminal** geef je alles in één keer af. Na de eerste tik vraagt de terminal **Ja, 3 producten afgeven** of
  **Annuleren**; tik je niet binnen 5 seconden, dan gebeurt er niets. In het logboek staat de naam van de terminal.

Bij een gewone scan bij een ingang of checkpoint verschijnt *Nog ophalen* niet: dat houdt de rij niet op.

## Abonnementen

{: .rechten }
**Rechten:** `subscriptions:read`{: .recht } om ze te zien; `subscriptions:create`{: .recht } `subscriptions:update`{: .recht } `subscriptions:delete`{: .recht } om ze te beheren. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Met de module Abonnementen verkoop je lidmaatschappen, donateurschappen of seizoenskaarten. Ga naar **Verkoop →
Abonnementen** en maak een abonnement aan (bijvoorbeeld "Vrienden van de stichting"). De omschrijving ([met opmaak]({{ '/webshop/#opgemaakte-tekst' | relative_url }}))
zien leden in de webshop op de pagina **Abonnementen**, onder *Over je abonnement*.

![Abonnement]({{ '/assets/images/subscription.png' | relative_url }})

- **Plannen**: de varianten met hun **geldigheid**: onbeperkt, tot een datum, een aantal dagen of tot het einde van het
  jaar.
- **Leden**: wie er lid is. Met **Lid toevoegen** zoek je een deelnemer en kies je het plan; de datums volgen het plan.
  Per lid kun je de datums wijzigen of het lidmaatschap beëindigen.
- **Rol zonder geldig abonnement**: een rol die automatisch geldt voor wie géén geldig abonnement heeft, zodat je
  tickettypes alleen voor leden (of juist niet-leden) kunt maken.

Een abonnement verkopen in de webshop doe je met een tickettype: maak bij een event een tickettype en zet bij
**Abonnement** *Abonnementsticket* aan, met bij *Geeft abonnement* het plan. Een betaald ticket maakt de deelnemer dan
lid. In de webshop is zo'n ticket geen toegangsbewijs: de koper ziet het abonnement, geen ticket met QR-code of PDF.

{: .tip }
Korting voor leden? Maak twee tickettypes: een normale en een met *Alleen voor leden van*. Leden zien dan het
voordelige type, anderen niet.
