---
title: WordPress-plugin
nav_order: 19
permalink: /wordpress/
---

# WordPress-plugin
{: .no_toc }

De webshop, de aanmeldpagina voor vrijwilligers en het Pick-Up formulier op je eigen WordPress-site, met widgets voor
komende events, Pick-Up rondes en vrijwilligers, en een pagina met je sponsoren.
{: .fs-6 .fw-300 }

1. TOC
{:toc}

---

## Installeren

1. Download `eventvox.zip` bij de nieuwste versie op
   [github.com/Voxxie/eventvox-wordpress/releases](https://github.com/Voxxie/eventvox-wordpress/releases) (onder
   **Assets**).
2. In WordPress: **Plugins → Nieuwe plugin → Plugin uploaden**, kies het zip-bestand en klik op **Nu installeren** en
   daarna **Activeren**.
3. Ga naar **Instellingen → EventVOX** en vul het **organisatie-ID** in. Dat vind je in EventVOX bij **Webshop →
   Delen**, onder WordPress-plugin (met een knop om het te kopiëren).
4. Na het opslaan staat bovenaan met welke organisatie de plugin verbonden is, en welke onderdelen aan staan
   (webshop, vrijwilligers, Pick-Up).

![Instellingen → EventVOX: verbonden, met de pagina's van je site gekozen]({{ '/assets/images/wordpress-instellingen.png' | relative_url }})

## De pagina's van EventVOX op je site

De webshop, de aanmeldpagina voor vrijwilligers en het Pick-Up formulier blijven pagina's van EventVOX: inloggen,
betalen en aanmelden gebeuren daar. De plugin zet ze in een kader (iframe) op je eigen pagina, dat meegroeit met de
inhoud, zodat er geen tweede scrollbalk komt.

Maak voor elk een pagina en zet er een blok (zoek op **EventVOX**) of een shortcode op:

| Wat | Blok | Shortcode |
|-----|------|-----------|
| Webshop | EventVOX webshop | `[eventvox_webshop]` |
| Vrijwilliger worden | EventVOX vrijwilligers | `[eventvox_vrijwilligers]` |
| Pick-Up formulier | EventVOX Pick-Up formulier | `[eventvox_pickup]` |

Kies die pagina's daarna bij **Instellingen → EventVOX**. De widgets hieronder linken dan naar je eigen pagina's in
plaats van naar EventVOX zelf. Een event in de widget opent de webshop-pagina meteen bij dat event.

![De webshop op een pagina van je eigen site]({{ '/assets/images/wordpress-site-webshop.png' | relative_url }})

**De webshop van één evenement**, bijvoorbeeld op de pagina over dat evenement: kies in het blok **EventVOX webshop**
bij **Evenement** het evenement uit de lijst, of gebruik de shortcode `[eventvox_webshop event="..."]`. Die shortcode
staat kant-en-klaar in EventVOX op de eventpagina bij **Delen**.

In de lijst staan de evenementen die nu te koop zijn. Een evenement dat je eerder koos en dat niet meer te koop is
(uitverkocht of voorbij), blijft gekozen als *Eerder gekozen evenement*.

![Het blok EventVOX webshop in de editor: het evenement uit de lijst, en de bron]({{ '/assets/images/wordpress-blok-webshop.png' | relative_url }})

**Bron** (herkomst): wil je in EventVOX bij [Rapportages → Herkomst]({{ '/rapportages/#herkomst' | relative_url }}) zien
hoeveel er via je eigen site besteld is, vul dan bij het blok **Bron** de code van een bron in (die maak je in EventVOX
bij **Delen** op de eventpagina), of gebruik `bron="..."` in de shortcode: `[eventvox_webshop bron="website"]`. Dat
kan ook bij `[eventvox_aanbod]` en `[eventvox_events]`: hun knoppen nemen de bron dan mee. Komt iemand op je pagina
via een link met `?bron=...` (bijvoorbeeld een QR-code op een poster die naar je eigen site wijst), dan gaat die bron
voor.

**Inloggen met Google of Apple**: Google en Apple werken niet in een kader op een andere site. Kiest een bezoeker
in de webshop op je site **Inloggen met Google**, dan opent de webshop los, in het hele venster, en gaat meteen door
naar Google. Na het inloggen bestelt de bezoeker verder in die losse webshop. Bovenaan staat dan
**Terug naar** *je site*, naar de pagina waar de webshop op stond. Inloggen met e-mailadres en wachtwoord, of met
een link per e-mail, gebeurt gewoon in het kader.

## In de stijl van je site

De webshop, de vrijwilligerspagina en het Pick-Up formulier nemen de stijl van je site over: de kleur van de knoppen
en links, de tekstkleur, het lettertype, de tekstgrootte en de hoeken. In het kader schijnt de achtergrond van je site door, zodat de
webshop geen grijs blok op je pagina is.

![Links de webshop zonder, rechts met de stijl van de site]({{ '/assets/images/wordpress-stijl-voor-na.png' | relative_url }})

Je kiest het bij **Instellingen → EventVOX → Uiterlijk**:

| Stijl | Wat |
|-------|-----|
| **Automatisch uit het thema** (standaard) | De plugin leest de kleuren, het lettertype en de hoeken uit je thema. Wat je eronder zelf invult, gaat voor. Onder de keuze staat wat er in het thema gevonden is. |
| **Alleen wat ik hieronder invul** | Alleen je eigen accentkleur, tekstkleur, lettertype en hoeken. |
| **Uit** | De stijl van EventVOX, zoals voorheen. |

- **De tekstgrootte**: de webshop krijgt dezelfde tekstgrootte als je site; knoppen, velden en kopjes groeien mee. Groeit
  de tekst van je thema mee met het scherm, dan neemt de plugin het midden. Wil je het anders, vul dan bij
  **Tekstgrootte** zelf een aantal pixels in (bijvoorbeeld 16 of 18).
- **Een klassiek thema** (zonder blokken) geeft geen stijl door; vul dan zelf de kleuren en het lettertype in.
- **De knoppen van de lijsten** (Komende events, Aanbod, Pick-Up rondes, Vrijwilliger worden) krijgen de accentkleur en
  de hoeken van hier, met witte tekst of donkere tekst op een lichte kleur. Zonder kleur zijn ze donker met witte tekst.
  Wil je ze in de kleur van de knoppen op je site (bijvoorbeeld geel), vul die kleur dan in bij **Accentkleur**.
- **Het lettertype van je thema** levert de plugin zelf aan EventVOX. Een lettertype van een andere plek (een adres
  dat je zelf invult) laadt alleen als die site dat toestaat.
- **Een donkere site**: vul bij **Achtergrond van de site** de kleur in (of het thema geeft die door). Is die donker,
  dan houdt de webshop zijn eigen lichte achtergrond, zodat de tekst leesbaar blijft.
- **Per blok** kun je de stijl uitzetten: zet **Stijl van de site toepassen** uit, of gebruik `stijl="nee"` in de
  shortcode, bijvoorbeeld `[eventvox_webshop stijl="nee"]`.

Opent de webshop los (na inloggen met Google of Apple), dan houdt hij de stijl van je site.

**Links naar EventVOX**: heb je geen eigen pagina met de webshop gekozen, dan gaan de knoppen van Aanbod, Komende events,
Pick-Up rondes, Vrijwilliger worden en de [EventVOX knop](#eventvox-knop) rechtstreeks naar EventVOX. Die pagina's
openen dan ook in de stijl van je site, en de webshop toont bovenaan **Terug naar** *je site*. Uitzetten kan per blok
(**Stijl van de site meegeven**) of met `stijl="nee"`.

## EventVOX knop

Eén knop naar de webshop, in de knopstijl van je thema: het is een gewone WordPress-knop, dus hij krijgt dezelfde
kleur, hoeken en hetzelfde lettertype als de andere knoppen op je site. Zoek in de editor het blok **EventVOX knop**, of
gebruik de shortcode:

```
[eventvox_knop tekst="Kaarten kopen" event="<ID van het event>" bron="website"]
```

- **Tekst**: wat er op de knop staat (leeg: *Kaarten kopen*).
- **Evenement**: de knop gaat naar dat evenement; leeg naar de hele webshop. In het blok kies je het uit een lijst; in de
  shortcode zet je het [ID van het event](#het-id-van-een-event).
- **Bron**: bestellingen via deze knop tellen bij die [bron]({{ '/rapportages/#herkomst' | relative_url }}).

De knop gaat naar je eigen pagina met de webshop (Instellingen → EventVOX), of anders naar EventVOX zelf, in de stijl
van je site. Zonder WordPress: de knop-code bij **Delen** in EventVOX.

### Een event op naam kiezen

Een ID moet je elk jaar opnieuw invullen, omdat een nieuw event een nieuw ID krijgt. Kies het event daarom liever op
naam:

```
[eventvox_knop tekst="Tickets kopen" event_naam="Creatieve"]
```

- De knop gaat naar het **eerstvolgende** event waarvan de naam begint met "Creatieve". Hoofdletters maken niet uit.
  Het event moet te koop zijn, of binnenkort in de verkoop komen (Verkoop binnenkort bij de webshop-instellingen).
- Volgend jaar pakt de knop vanzelf het nieuwe event, zodra dat in de webshop staat.
- Vindt hij niets, dan gaat de knop naar de hele webshop. Bezoekers zien geen melding; ben je ingelogd als beheerder,
  dan wel.
- Het werkt ook bij de webshop, Aanbod en Komende events. Bij Komende events toont
  `[eventvox_events event_naam="Mini-Gestel"]` alle events die zo beginnen, handig voor een eigen lijstje op de pagina
  van dat event.
- In de blokken heet het **Of op naam**. Kies je ook een event uit de lijst (of vul je `event="..."` in), dan gaat dat
  voor.

### Het ID van een event

Bij `event="..."` (de knop, de webshop, Aanbod en Komende events) hoort het ID van het event: een lange code zoals
`3f2a1b4c-5d6e-4f70-8a9b-0c1d2e3f4a5b`. Je vindt het in EventVOX op de eventpagina bij **Delen**, in de regel over de
WordPress-plugin. Je mag ook de link naar de webshop van dat event plakken (die staat ook bij Delen).

Iets anders, zoals de naam van het event of een voorbeeld als `event="…"`, werkt niet: dan toont de plugin alle events
(of gaat de knop naar de hele webshop). Ben je ingelogd als beheerder, dan zie je op de pagina een melding.

## Widgets

Kleine blokken voor een pagina of de zijbalk, als blok, als shortcode of als widget (**Weergave → Widgets**):

| Wat | Shortcode | Toont |
|-----|-----------|-------|
| Aanbod | `[eventvox_aanbod]` | Wat er nog te koop is: per event de tickets met prijs en *Nog 12* of *Uitverkocht*, een knop **Kopen**, en de producten. Zie [Aanbod](#aanbod) |
| Komende events | `[eventvox_events aantal="5"]` | De events die in de webshop te koop zijn, met datum, plaats en *vanaf € 3,50* (of *Uitverkocht*), en een knop naar de webshop. Met `leeg="Kaartverkoop start 1 juli"` je eigen tekst als er niets te koop is; met `event="..."` alleen dat event (meer kan met komma's). Als lijst, kaarten, compact of in een zijbalk, en events weglaten kan ook: zie [Komende events](#komende-events) |
| Aftellen | `[eventvox_aftellen]` | Aftellen tot het volgende event of tot de start van de kaartverkoop, met een knop. Zie [Aftellen](#aftellen) |
| Pick-Up rondes | `[eventvox_pickup_rondes aantal="5"]` | De ophaalrondes die nog plaats hebben, met een knop **Aanmelden** |
| Vrijwilliger worden | `[eventvox_vrijwilliger_worden]` | Je tekst voor nieuwe vrijwilligers (Webshop > Extra) met een knop **Word vrijwilliger**. Met `intro="nee"` alleen de knop (in het blok: **Tekst tonen** uit) |

De tekst op de knop kies je zelf (`knop="..."`); bij Vrijwilliger worden ook een eigen tekst (`tekst="..."`).

{: .tip }
Liever klikken dan typen? Onderaan **Instellingen → EventVOX** staat **Shortcode maken**. Kies bij *Wat wil je maken?*
een van de shortcodes op deze pagina (ook de webshop en de andere EventVOX-pagina's), zet de opties aan, zie meteen een
voorbeeld met je eigen events en kopieer de shortcode met **Kopiëren** naar je pagina (in een blok *Shortcode*). Alleen
beheerders van de site zien dit. Het voorbeeld werkt net als op de site: het aftellen loopt, je bladert door de kalender
en je kunt zoeken en filteren. Dat geldt ook voor het voorbeeld van een blok in de blokeditor.

![Shortcode maken bij Instellingen → EventVOX, met Aftellen gekozen]({{ '/assets/images/wordpress-shortcode-maken.png' | relative_url }})

**Niets te tonen?** Pick-Up rondes, Komende events, Aanbod en Sponsoren tonen dan een korte melding. Met `leeg="..."`
zet je daar je eigen tekst neer, bijvoorbeeld `[eventvox_pickup_rondes leeg="De rondes voor 2027 komen in januari"]`.
Met `leeg=""` toont het blok helemaal niets, zodat je het ook op de homepage of in een zijbalk kunt zetten zonder dat er
een lege melding staat. In het blok heet dat **Niets tonen als het leeg is**.
Bezoekers zien niets als er niets te tonen is (bijvoorbeeld als aanmelden als vrijwilliger uit staat). Ben je als
beheerder ingelogd, dan zie je een korte melding waarom.

![Een pagina met Komende events, Vrijwilliger worden en de sponsoren]({{ '/assets/images/wordpress-site-widgets.png' | relative_url }})

De gegevens worden een paar minuten bewaard; een nieuwe ronde of een nieuw event staat er dus binnen vijf minuten.
Prijzen en beschikbaarheid (Aanbod, *vanaf € …* bij Komende events) worden elke minuut opnieuw opgehaald.

### Komende events

Het blok **EventVOX komende events**, de widget en `[eventvox_events]` tonen de events die in de webshop te koop zijn.
Alle opties hieronder kun je ook aanklikken bij [Shortcode maken](#widgets).

Hoe ze eruitzien kies je met **Weergave** (in de shortcode `weergave="..."`):

| Weergave | Wat |
|----------|-----|
| `lijst` (standaard) | Onder elkaar, met de afbeelding links |
| `kaarten` | Naast elkaar als kaarten, met de afbeelding boven en per event een knop. Op een telefoon onder elkaar (zie ook `kolommen`) |
| `compact` | Eén regel per event: de datum, de naam en de prijs, zonder afbeelding |
| `zijbalk` | Smal, voor een zijbalk of footer: een klein datumvlak, de naam, de dag en de tijd. Zonder prijs, afbeelding of knop per event; in de shortcode zonder `aantal` de eerstvolgende 3 |
| `kalender` | Een maand als kalender, met de events op hun dag. Zie [Als kalender](#als-kalender) |

![Komende events als kaarten]({{ '/assets/images/wordpress-events-kaarten.png' | relative_url }})

![Komende events compact]({{ '/assets/images/wordpress-events-compact.png' | relative_url }})

![Komende events in de zijbalk]({{ '/assets/images/wordpress-events-zijbalk.png' | relative_url }}){: style="max-width: 300px" }

Bij de kaarten staat op de knop **Kopen**, en bij een uitverkocht event **Bekijken**. Beide teksten kies je zelf:
`kooptekst="Tickets"` en `uitverkocht_tekst="Wachtlijst"` (in het blok en de widget: de velden voor de knoptekst).

Een event zonder afbeelding krijgt een vlak met de datum in de kleur van je knoppen, zodat de kaart niet leeg oogt. Zijn
er nog 20 of minder tickets te koop, dan staat er een label *Nog 12 tickets* bij. Sluit de verkoop binnen 48 uur (de
einddatum van de verkoop bij het tickettype in EventVOX), dan staat er *Laatste kans*. Heeft een van de tickettypes
die te koop zijn geen einddatum, dan komt dat label er niet. Een event dat vandaag of morgen begint krijgt een label
*Vandaag* of *Morgen*, en een event dat al begonnen en nog niet voorbij is *Nu bezig*. De labels staan in alle
weergaven. Gebruikt je site een cache-plugin, dan is een label zo vers als de pagina in de cache.

Elk label en het datumvlak staan standaard aan en zijn apart uit te zetten:

| Shortcode | Blok | Widget | Zet uit |
|-----------|------|--------|---------|
| `label_tickets="nee"` | *Label Nog 12 tickets* | *Geen label Nog 12 tickets* | *Nog 12 tickets* |
| `label_laatste_kans="nee"` | *Label Laatste kans* | *Geen label Laatste kans* | *Laatste kans* |
| `label_dag="nee"` | *Label Nu bezig / Vandaag / Morgen* | *Geen label Nu bezig / Vandaag / Morgen* | *Nu bezig*, *Vandaag* en *Morgen* |
| `datumvlak="nee"` | *Datumvlak bij een event zonder afbeelding* | *Geen datumvlak bij een event zonder afbeelding* | Het datumvlak (de kaart begint dan met de naam) |

In het blok zet je de schakelaar uit, in de widget zet je het vinkje *Geen ...* aan.

**Meer instellingen** (in het blok en de widget staan ze als keuzelijst):

| Shortcode | Blok en widget | Wat |
|-----------|----------------|-----|
| `kolommen="3"` | Kaarten naast elkaar | Zoveel kaarten naast elkaar (1 tot 4). Op een tablet hoogstens 2, op een telefoon 1. Zonder deze instelling zoveel als er passen |
| `knop_uitlijning="midden"` | Plaats van de knop naar de webshop | De knop *Naar de webshop* onder de lijst links (standaard), in het `midden` of `rechts` |
| `zoekmachines="nee"` | Gegevens voor zoekmachines (Google) | Zie hieronder; standaard aan |
| `alle="ja"` | Ook events zonder tickets (als agenda) | Ook de events zonder tickets in de verkoop, zie hieronder |
| `zonder_tickets_tekst="Vrij toegankelijk"` | Tekst bij een event zonder tickets | Met `alle="ja"`: deze tekst op de plek van de prijs, bijvoorbeeld *Vrij toegankelijk* of *Alleen voor leden* |
| `uitverkocht="nee"` | Uitverkochte events niet tonen | Laat uitverkochte events weg; je krijgt toch het aantal events dat je vraagt |

```
[eventvox_events weergave="kaarten" kolommen="3" knop_uitlijning="midden"]
```

**Gevonden worden in Google**: de lijst geeft zoekmachines de gegevens van de events mee (naam, datum, plaats, afbeelding,
laagste prijs en of er nog tickets zijn), op de manier die Google kent (schema.org). Bezoekers zien daar niets van, maar
Google kan je events dan met datum en prijs in de zoekresultaten tonen. Of en wanneer Google dat doet, bepaalt Google zelf;
controleren kan met de [Rich Results Test](https://search.google.com/test/rich-results) van Google. Staat er een event
twee keer op een pagina, dan gaat het maar één keer mee.

**Als agenda**: met `alle="ja"` (in het blok en de widget: *Ook events zonder tickets*) staan ook de gepubliceerde
events zonder tickets in de lijst, bijvoorbeeld een jaarvergadering of een open dag. Die hebben geen link, prijs of knop,
alleen de datum, de plaats en (als die er is) de afbeelding. Heeft zo'n event in EventVOX een beschrijving, dan staat er
**Meer informatie** onder: een tik klapt de beschrijving open, met de opmaak (vet, alinea's, lijstjes). Zonder
beschrijving staat er geen *Meer informatie*.

```
[eventvox_events weergave="kaarten" alle="ja" zonder_tickets_tekst="Vrij toegankelijk"]
```

![Komende events als agenda, met Nu bezig, Morgen en Meer informatie opengeklapt]({{ '/assets/images/wordpress-events-agenda.png' | relative_url }})

{: .note }
Welke events er in de lijst staan: dezelfde als in de webshop. Een event is gepubliceerd, nog niet voorbij en heeft een
tickettype dat te koop is. Uitverkochte events blijven staan (met *Uitverkocht*), behalve met `uitverkocht="nee"`. Staat bij Webshop *Verkoop binnenkort*
aan, dan staan ook events waarvan de verkoop binnenkort begint erin, met *Te koop vanaf ...*. Een event zonder tickets
(bijvoorbeeld alleen voor vrijwilligers) staat er niet in, behalve met `alle="ja"`. Een concept, een geannuleerd of een
voorbij event staat er nooit in.

**Events weglaten**: met **Niet tonen** (in de shortcode `niet="..."`) laat je events weg die je niet op de site wilt,
bijvoorbeeld een besloten avond. Zet per komma het begin van de naam (hoofdletters maken niet uit) of het
[ID van het event](#het-id-van-een-event):

```
[eventvox_events weergave="kaarten" aantal="6" niet="Besloten, Bestuursvergadering"]
```

Ook dan komen er zoveel events als bij `aantal` staat: de weggelaten events tellen niet mee.

{: .tip }
Wil je juist alleen bepaalde events tonen, gebruik dan `event="..."` (met de ID's) of `event_naam="..."` (het begin van
de naam). Zie [Een event op naam kiezen](#een-event-op-naam-kiezen).

**Alleen op een plaats of met een woord**: met `plaats="..."` toon je alleen de events waarvan de plaats dat bevat, en met
`zoek="..."` alleen de events met die woorden in de naam of de plaats. Zo maak je bijvoorbeeld een agenda per zaal of
een pagina met alleen de concerten. Meer plaatsen zet je per komma; hoofdletters en accenten maken niet uit. In het blok
en bij **Shortcode maken** heet dat *Alleen deze events*. Het werkt ook bij de kalender en de terugblik.

```
[eventvox_events weergave="kaarten" alle="ja" plaats="Dorpshuis, Kerk"]
[eventvox_events weergave="kalender" alle="ja" zoek="concert"]
```

Dit is een vaste keuze van jou; met `filter="ja"` kiezen bezoekers zelf.

**Zoeken en filteren**: met `filter="ja"` (in het blok **Zoeken en filteren**) staat boven de lijst een zoekveld, en als
er meer dan één is een keuze van plaats en van maand. Bezoekers zien meteen alleen de events die passen; hoofdletters en
accenten maken niet uit (*cafe* vindt *Café Het Anker*). Zonder `aantal` komen er dan 20 events, zodat er iets te zoeken
valt. Handig op een agendapagina:

```
[eventvox_events weergave="kaarten" alle="ja" filter="ja" kolommen="3"]
```

![Komende events met zoeken en filteren, februari gekozen]({{ '/assets/images/wordpress-events-filter.png' | relative_url }})

#### Als kalender

Met `weergave="kalender"` (in het blok bij **Weergave**: *Kalender (per maand)*) staan de komende events in een
maandkalender, maandag eerst, met de tijd en de naam op hun dag. De naam klikt door naar de
[pagina van het event](#een-pagina-per-event) of naar de webshop. Met de pijltjes bovenaan blader je naar de vorige of
volgende maand, zolang er events zijn (hoogstens twee jaar vooruit); dat gaat meteen, zonder de pagina opnieuw te laden.
Het adres van de pagina gaat mee, zodat je een link naar een bepaalde maand kunt delen. De kalender begint bij de eerste
maand waarin iets staat.

```
[eventvox_events weergave="kalender" alle="ja"]
```

Een event van meer dagen staat op elke dag; een feest dat tot na middernacht duurt (tot 6 uur 's ochtends) alleen op de
eerste. Op een telefoon staan alleen de dagen met een event onder elkaar.

![Komende events als kalender]({{ '/assets/images/wordpress-kalender.png' | relative_url }})

![De kalender op een telefoon]({{ '/assets/images/wordpress-kalender-mobiel.png' | relative_url }}){: style="max-width: 360px" }

#### Terugblik

Laat zien wat je al georganiseerd hebt: met `voorbij="ja"` (in het blok **Voorbije events (terugblik)**) staan de events
die voorbij zijn erin, de laatste eerst, in elke weergave behalve de kalender. Met `jaar="2026"` alleen de events van dat
jaar, bijvoorbeeld voor een pagina per jaar.

```
[eventvox_events weergave="kaarten" voorbij="ja" kolommen="3" aantal="12"]
```

Er staan geen prijzen, labels of knoppen bij, en de namen linken niet naar de webshop. Heeft een event een beschrijving,
dan kan de bezoeker die openklappen met **Meer informatie**. Concepten en geannuleerde events staan er nooit in.

![Een terugblik met de voorbije events als kaarten]({{ '/assets/images/wordpress-terugblik.png' | relative_url }})

### Aanbod

Laat bezoekers op je eigen site zien welke tickets er nog zijn, zonder dat ze hoeven in te loggen. Zet het blok
**EventVOX aanbod** op een pagina, of de shortcode:

| Shortcode | Wat |
|-----------|-----|
| `[eventvox_aanbod]` | Alle events die te koop zijn (de eerste 5), met de producten |
| `[eventvox_aanbod event="..."]` | Alleen dit event, bijvoorbeeld op de pagina over dat evenement. In het blok kies je het event uit een lijst; voor de shortcode staat het ID in EventVOX in het adres van de eventpagina (`event?uuid=...`) |
| `[eventvox_aanbod producten="nee"]` | Zonder de producten |
| `[eventvox_aanbod knop="Kaarten kopen"]` | Een eigen tekst op de knop |

Per event staan de tickets die iedereen mag kopen, met de prijs en *Nog 12* (als er nog 20 of minder zijn) of
*Uitverkocht*. Tickets die alleen voor leden of een bepaalde rol zijn, staan er niet; zijn die er wel, dan staat
eronder *Leden zien na inloggen nog meer tickets*. **Kopen** gaat naar je pagina met de webshop (met dat event), of
anders naar de webshop van EventVOX. Daar logt de bezoeker in of maakt een account aan, en bestelt.

Producten die in EventVOX bij een evenement horen, staan bij dat evenement; de algemene onderaan.

Op de pagina over een evenement kun je het aanbod en de webshop van dat evenement samen zetten: eerst wat er te koop
is, daaronder de webshop om meteen te bestellen.

![Het blok EventVOX aanbod in de editor]({{ '/assets/images/wordpress-blok-aanbod.png' | relative_url }})

![De pagina van een evenement: het aanbod en daaronder de webshop van dat evenement]({{ '/assets/images/wordpress-site-evenement.png' | relative_url }})

De widget **EventVOX: Aanbod** is dezelfde lijst voor een zijbalk, zonder de producten. Ook daar kun je één evenement
kiezen.

### Aftellen

Maak bezoekers nieuwsgierig met een klok die aftelt: het blok **EventVOX aftellen**, de widget **EventVOX: Aftellen** of
de shortcode. Er staan de naam van het event, de dagen, uren, minuten en seconden, de datum en plaats, en een knop
**Kaarten kopen**. De klok loopt in de browser door, ook als je site met een cache werkt.

| Shortcode | Wat |
|-----------|-----|
| `[eventvox_aftellen]` | Tot het eerstvolgende event dat in de webshop te koop is |
| `[eventvox_aftellen event_naam="Nieuwjaarsconcert"]` | Tot het eerstvolgende event waarvan de naam zo begint (of `event="..."` met het ID). Ook een event zonder tickets |
| `[eventvox_aftellen tot="verkoop"]` | Tot de start van de kaartverkoop (het eerstvolgende event waarvan de verkoop nog moet beginnen, of het gekozen event). De knop verschijnt pas als de verkoop begint |
| `seconden="nee"` | Zonder de seconden |
| `knop="Naar de quiz"` | Een eigen tekst op de knop |
| `klaar="We zijn begonnen!"` | De tekst als het zover is |

Is het zover, dan verdwijnt de klok. Tot het einde van het event staat er dan *Nu bezig*, of bij de kaartverkoop
*De kaartverkoop is begonnen!* met de knop. Is het event voorbij, dan staat er *Dit event is voorbij* (of je eigen tekst
met `leeg="..."`, of niets met `leeg=""`).

![Aftellen tot het Nieuwjaarsconcert]({{ '/assets/images/wordpress-aftellen.png' | relative_url }})

## Kant-en-klare indelingen

Wil je snel een pagina neerzetten? In de blokeditor staan bij **+ → Patronen → EventVOX** indelingen die je met één klik
invoegt en daarna aanpast (tekst, kopjes, instellingen van de blokken):

| Patroon | Wat |
|---------|-----|
| Agenda met zoeken | Alle komende events als kaarten, ook zonder tickets, met een zoekveld en een keuze van plaats en maand |
| Kalender | De komende events per maand |
| Voorpagina | Aftellen tot het volgende event, met daaronder de eerstvolgende drie als kaarten |
| Terugblik | De voorbije events als kaarten |
| Sponsoren | De logo's van de sponsoren van dit jaar |
| Vrijwilliger worden | Een oproep met de knop om je aan te melden |

![De patronen van EventVOX in de blokeditor]({{ '/assets/images/wordpress-patronen.png' | relative_url }})

## Een pagina per event

Geef elk event een eigen pagina op je site, met een eigen adres dat je kunt delen en dat Google vindt:

1. Maak een pagina, bijvoorbeeld **Agenda**, met wat je erboven wilt hebben (of leeg).
2. Kies die pagina bij **Instellingen → EventVOX → Pagina per event**.

Elk event uit de webshop en de agenda krijgt dan een pagina onder die pagina, met de naam in het adres, bijvoorbeeld
`jouwsite.nl/agenda/nieuwjaarsconcert/`. Daarop staan:

- de afbeelding, de datum en tijd, de plaats en de labels (*Nog 12 tickets*, *Morgen*, ...);
- de beschrijving uit EventVOX;
- de tickets met prijs en een knop **Kopen** (naar je pagina met de webshop);
- een link *← Alle events* terug naar de pagina.

De titel van de pagina, de titel in Google en het voorbeeld als iemand de link deelt (op WhatsApp of Facebook) zijn die
van het event, met de afbeelding. De pagina's staan ook in de sitemap van je site. Werk je met Yoast SEO of Rank Math,
dan krijgen die de titel en de beschrijving van het event, en staan de pagina's in hun sitemap (via een eigen
`eventvox-sitemap.xml`).

Komende events linkt vanaf dat moment met de naam en de afbeelding naar de pagina van het event, ook bij een event
zonder tickets (`alle="ja"`). De knop **Kopen** gaat nog steeds rechtstreeks naar de webshop. Wil je in een lijst toch
alles naar de webshop laten gaan, zet dan `eventpagina="nee"` (in het blok en de widget is er een schakelaar). Aftellen
linkt met de naam ook naar de pagina van het event.

**Waar komt het event op de pagina?** Staat de shortcode `[eventvox_event]` (of het blok **EventVOX event**) op de pagina,
dan komt het event op die plek, onder of boven je eigen tekst. Op de pagina zelf (zonder event in het adres) staan daar
de komende events als kaarten, zodat de pagina meteen een agenda is. Zonder die shortcode toont de pagina met een event
in het adres alleen het event.

![De pagina van het Nieuwjaarsconcert op de site]({{ '/assets/images/wordpress-eventpagina.png' | relative_url }})

{: .note }
Het adres komt van de naam van het event. Hebben twee events dezelfde naam, dan komt de datum erachter
(`/agenda/pubquiz-2027-03-19/`). Een event dat voorbij is of niet meer gepubliceerd, geeft *Pagina niet gevonden*.
Verander je de naam in EventVOX, dan verandert ook het adres.

## Sponsoren

Een pagina met de logo's van je sponsoren, die zichzelf bijhoudt: zet het blok **EventVOX sponsoren** of de shortcode
`[eventvox_sponsoren]` op een pagina. Daar staan de sponsoren die bij
[Sponsoring → Sponsoren]({{ '/sponsoring-en-schermen/#sponsoren' | relative_url }}) voor dit jaar op **actief**
staan:

- per pakket, van Platinum naar Brons, met het pakket als kopje; hoe hoger het pakket, hoe groter het logo;
- het logo klikt door naar de website van de sponsor (in een nieuw tabblad); een sponsor zonder logo staat er met de
  naam.

Een nieuwe sponsor of een sponsor die je op actief zet, staat er binnen vijf minuten bij. Adressen, telefoonnummers en
andere gegevens van de sponsor komen niet op je site.

| Instelling | Shortcode | Wat |
|------------|-----------|-----|
| Alleen deze pakketten | `pakketten="goud,platinum"` | Bijvoorbeeld alleen de grote sponsoren op de voorpagina |
| Per pakket, met een kopje | `groeperen="nee"` | Uit: alle logo's in één raster, wel de hoogste pakketten eerst |
| Naam onder het logo | `namen="ja"` | |
| Jaar | `jaar="2025"` | Een ander jaar dan dit jaar (leeg of 0: dit jaar) |
| Hoogstens zoveel sponsoren | `aantal="12"` | Een korte selectie, bijvoorbeeld op de homepage: de hoogste pakketten eerst (leeg of 0: alle) |
| Alleen sponsoren met een logo | `alleen_logos="ja"` | Een rij logo's zonder losse namen ertussen |

Voor de zijbalk is er de widget **EventVOX: Sponsoren**: één raster met logo's, met dezelfde keuze voor pakketten.

{: .tip }
Begin januari staat er nog niemand: de pagina toont de sponsoren van het lopende jaar. Zet de sponsoren voor het nieuwe
jaar op actief (met **Jaar toevoegen** neem je de afspraken van vorig jaar over), of toon tijdelijk vorig jaar met
bijvoorbeeld `jaar="2026"`.

## Werkt de koppeling?

Bij **Hulpmiddelen → Sitegezondheid** controleert WordPress ook de **Koppeling met EventVOX**: of je site EventVOX kan
bereiken en of de organisatie bij **Instellingen → EventVOX** klopt. Gaat er iets mis, dan staat het daar bij de
kritieke problemen, met de fout en sinds wanneer het speelt.

Is EventVOX even niet bereikbaar (een storing, of de server van je hoster mag tijdelijk geen verbinding maken), dan toont
je site de events die hij de afgelopen week het laatst van EventVOX kreeg. Bezoekers zien dus geen lege agenda. Blijft
het zo, vraag je hoster dan of de server verbinding mag maken met EventVOX.

## Updates

Nieuwe versies verschijnen in WordPress zoals bij andere plugins: bij **Plugins** staat dan *Er is een nieuwe versie
beschikbaar*, met **Details bekijken** (wat er nieuw is) en **Nu bijwerken**. Daar kun je ook **Automatische updates
inschakelen**. WordPress kijkt een paar keer per dag; via **Dashboard → Updates → Opnieuw controleren** meteen.

Verschijnt er dan nog geen update, dan mag je site GitHub waarschijnlijk niet bereiken (een strenge firewall bij de
hoster). Download dan `eventvox.zip` bij de nieuwste versie op
[github.com/Voxxie/eventvox-wordpress/releases](https://github.com/Voxxie/eventvox-wordpress/releases) en kies
**Plugins → Nieuwe plugin → Plugin uploaden**. WordPress vraagt of hij de huidige versie mag vervangen; je instellingen
blijven bewaard.

## Zonder WordPress

Op een andere site kan het ook: de insluitcode van de webshop en de vrijwilligerspagina en een knop-code in de
[huisstijl]({{ '/webshop/#huisstijl' | relative_url }}) van je organisatie staan bij **Webshop → Delen**,
het adres van het Pick-Up formulier om in te sluiten bij **Pick-Up → Aanmeldformulier**.
