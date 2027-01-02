---
title: Deelnemers en bestellingen
nav_order: 5
permalink: /deelnemers-en-bestellingen/
---

# Deelnemers en bestellingen
{: .no_toc }

Wie komt er, wie heeft wat besteld, en wie is er aanwezig.
{: .fs-6 .fw-300 }

1. TOC
{:toc}

---

## Deelnemers

{: .rechten }
**Rechten:** `tickets:read`{: .recht } om ze te zien; `users:update`{: .recht } voor hun gegevens, `tickets:update`{: .recht } voor hun tickets, `tags:create`{: .recht } `tags:update`{: .recht } `tags:delete`{: .recht } voor hun tags. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Een **deelnemer** is de persoon op het ticket: de koper zelf, een kind, een partner. Een deelnemer heeft een naam,
geboortedatum en e-mailadres, en hangt aan een of meer accounts. Bijvoorbeeld een kind aan het account van beide
ouders. Elk gekoppeld account ziet de deelnemer, mag hem wijzigen en kan tickets voor hem kopen.

Ga naar **Evenementen → Deelnemers**. Je ziet iedereen met een ticket, één regel per persoon, ook als iemand meer
tickets heeft.

![Deelnemers]({{ '/assets/images/participants.png' | relative_url }})

- Kies een **event** om alleen de deelnemers van dat event te zien, met hun **aanwezigheid** en tellers per
  aanwezigheid. Een klik op een teller filtert erop.
- Kies daarnaast een **tickettype** om alleen dat type mee te tellen.
- Met **Sinds** en **Tot** filter je op wanneer de aanwezigheid het laatst veranderde (een scan, of met de hand).
  Bijvoorbeeld *Afwezig* sinds 22:00, of *Aanwezig* tot 12:00: wie er al sinds de ochtend is. *Aanwezigheid wijzigen*
  voor de hele lijst gebruikt dezelfde filters.

De lijst **ververst vanzelf** elke 20 seconden zolang er een event gekozen is, zodat je ziet wie er net binnenkwam;
naast de schakelaar staat *Bijgewerkt om …*. Zet **Automatisch verversen** uit als je dat niet wilt; je browser onthoudt
de keuze. Terwijl je typt of een menu open hebt, wacht het verversen even.

### Aanwezigheid van één deelnemer wijzigen

Kies een event en tik op de aanwezigheid in de regel (*Aanwezig*, *Afwezig* of *Onbekend*). Kies de nieuwe stand: die
wordt meteen bewaard. Vergist? Tik in de melding die verschijnt op **Ongedaan maken**. Is de deelnemer intussen
gescand of door iemand anders gewijzigd, dan zet EventVOX niets terug: de nieuwe stand blijft staan en je krijgt een
melding *Niet teruggezet*. Op de [deelnemerspagina](#de-deelnemerspagina) kan hetzelfde per ticket. Dit kan alleen met het recht om tickets te wijzigen;
anders zie je de aanwezigheid alleen.

### Aanwezigheid in één keer wijzigen
{: #aanwezigheid-in-een-keer-wijzigen }

Kies eerst een event. Vink deelnemers aan, of kies *alle in deze lijst*, en zet ze op **Aanwezig**, **Afwezig** of
**Onbekend**. De selectie blijft staan als je bladert of zoekt, dus je kunt mensen een voor een opzoeken.

{: .tip }
Aan het eind van de dag iedereen die nog "aanwezig" staat op afwezig zetten? Filter op *Aanwezig*, klik
**Aanwezigheid wijzigen** en kies *Afwezig* bij *alle in deze lijst*.

### De deelnemerspagina

Klik op een naam om de deelnemer te openen.

![Deelnemer]({{ '/assets/images/participant.png' | relative_url }})

Je ziet:

- de **gegevens** van de deelnemer;
- de **tickets** in jouw organisatie, met de voortgang over meerdere dagen (bijvoorbeeld "2 van 4 dagen");
- de **scans**;
- de **tags** (polsbandjes, keykoorden), met koppelen en intrekken; zie [Tags]({{ '/toegang-en-scannen/#tags' | relative_url }});
- de **abonnementen**;
- de **gekoppelde accounts**, met hun telefoon en noodnummer. Met het juiste recht koppel je er een account bij of
  haal je er een af. Afhalen kan alleen bij een account dat een beheerder koppelde: heeft de koper de deelnemer zelf
  toegevoegd of gedeeld gekregen, dan staat er *Eigen deelnemer van dit account*. Je eigen account koppel je hier niet;
  dat doe je zelf in de webshop. Een account koppelen kan alleen bij een deelnemer met een geldig ticket in je
  organisatie.

Standaard staan alleen recente tickets en scans erbij (van de afgelopen maand). Met de schakelaar **Ook oudere
tickets en scans tonen** zie je alles.

Wil de deelnemer er ter plekke een ticket bij, bijvoorbeeld voor een extra dag? Klik dan op **Verkopen aan de kassa**
(zie [Verkopen vanaf een deelnemer](#verkopen-vanaf-een-deelnemer)).

### Inzage- en verwijderverzoek (AVG)

{: .rechten }
**Rechten:** `tenants:update`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Iedereen mag volgens de AVG vragen welke gegevens jullie van hem of haar hebben, en vragen die te verwijderen. Op de
deelnemerspagina staat daarvoor onder **Gegevens** het blok **Privacy (AVG)**:

- **Gegevens opvragen** downloadt een bestand met alles wat je organisatie van de deelnemer heeft: de gegevens, tickets,
  scans, tags, abonnementen en antwoorden op vragenlijsten. Stuur dat bestand alleen naar de persoon zelf.
- **Anoniem maken** wist meteen de naam (die wordt *Geanonimiseerd*), het e-mailadres, de geboortedatum en het geslacht,
  verwijdert de antwoorden op vragenlijsten, trekt de tags in en haalt de deelnemer weg bij alle accounts. De tickets
  blijven staan, zodat de rapportages blijven kloppen. EventVOX vraagt eerst of je het zeker weet.

![Privacy bij een deelnemer]({{ '/assets/images/participant-privacy.png' | relative_url }})

Anoniem maken kan nog niet als de deelnemer een ticket heeft voor een event dat nog komt, een lopend abonnement, of ook
tickets bij een andere organisatie. De knop staat dan uit, met de reden eronder.

Op de [pagina van een gebruiker]({{ '/organisatie/#de-pagina-van-een-gebruiker' | relative_url }}) staat ook
**Gegevens opvragen**: dan krijg je ook de bestellingen, de gekoppelde deelnemers en het vrijwilligerswerk. Een account
verwijdert de persoon zelf in de webshop.

Opvragen en anoniem maken komen allebei in het [logboek]({{ '/organisatie/#logboek' | relative_url }}).

{: .let_op }
Anoniem maken kan niet ongedaan worden gemaakt. Wil de persoon ook weten wat er was, download dan eerst de gegevens.

## Bestellingen

{: .rechten }
**Rechten:** `orders:read`{: .recht } om ze te zien; `orders:update`{: .recht } om ze te wijzigen; `orders:refund`{: .recht } om terug te betalen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

**Financiën → Bestellingen** toont alle bestellingen: uit de webshop, van de [kassa](#kassa) en uitgegeven door de
organisatie. Filter op
**status** (wacht op betaling, betaald, geannuleerd, verlopen), **betaalmethode**, **inhoud** (met tickets of met
producten) en **herkomst**: via een bepaalde bron, via een bron, of **direct** (webshopbestellingen zonder bron; zie
[Bronnen]({{ '/evenementen-en-tickets/#bronnen-waar-komen-de-bestellingen-vandaan' | relative_url }})). De lijst toont
per bestelling het aantal tickets en producten, het kanaal en de herkomst; die gaan ook mee in de Excel-download. Werk je
met [btw]({{ '/webshop/#btw' | relative_url }}), dan krijgt de Excel per bestelling ook de btw: excl. btw en btw voor 21%
en 9%, de bedragen tegen 0%, vrijgesteld en zonder tarief (verkocht voordat btw aan stond), en de btw totaal. Dat is de btw
na wat er is terugbetaald, zoals bij de bestelling zelf. Het filter staat in het adres, dus een gefilterde lijst kun je
delen. Is er met een [kortingscode]({{ '/webshop/#kortingscodes' | relative_url }}) besteld, dan staan de code en de
korting in de kolom *Kortingscode* (ook in de Excel); vanuit **Kortingscodes** zie je alle bestellingen met één code.

![Bestellingen]({{ '/assets/images/orders.png' | relative_url }})

Open een bestelling voor de details:

![Bestelling]({{ '/assets/images/order.png' | relative_url }})

- de **koper**, met zijn **adres en telefoonnummers** zoals ze waren bij het bestellen (ook bij de kassa en bij
  uitgeven), het totaal, het **kanaal** (webshop, kassa of beheer) en, als de koper via een link met een bron kwam, de
  **herkomst** met de naam van de bron (zie [Bronnen]({{ '/evenementen-en-tickets/#bronnen-waar-komen-de-bestellingen-vandaan' | relative_url }})); klik erop voor alle bestellingen via die bron;
- de **kortingscode** met de korting, als de koper er een gebruikte; klik erop voor alle bestellingen met die code;
- de **betalingen** (handmatig of online, met de status);
- de **tickets** en producten, met de PDF van de hele bestelling; af te halen producten geef je hier ook af (zie
  [Productuitgifte]({{ '/webshop/#productuitgifte' | relative_url }}));
- met [btw]({{ '/webshop/#btw' | relative_url }}): **Factuur (PDF)** bij een betaalde bestelling (zie [Factuur](#factuur));
- **Markeer als betaald** (bij een bestelling die wacht, bijvoorbeeld een overboeking die binnen is),
  **Annuleren en terugbetalen** (zie hieronder) en **Annuleren** (de hele bestelling, zonder dat er geld teruggaat).

### Annuleren en terugbetalen

Wil een koper een deel van een betaalde bestelling terug, open dan de bestelling en kies **Annuleren en terugbetalen**.
Daarvoor is het recht **Bestellingen → terugbetalen** (`orders:refund`{: .recht }) nodig: beheerders hebben het, andere
rollen alleen als je het ze geeft bij [Rollen]({{ '/organisatie/#rollen' | relative_url }}). Met alleen *wijzigen* kun je
een bestelling wel annuleren, maar gaat er geen geld terug.
Vink de tickets aan en kies per product hoeveel er terug moeten. Precies hun prijs gaat terug; de rest van de bestelling
blijft geldig. De administratiekosten gaan niet mee terug.

![Annuleren en terugbetalen]({{ '/assets/images/order-refund.png' | relative_url }})

- **Betaald via Mollie of Rabo Smart Pay** (iDEAL, kaart en dergelijke): de provider betaalt het bedrag terug aan de
  koper. Weigert hij, dan wordt er niets geannuleerd; koppel dan opnieuw (Webshop → Betalen) of kijk in het dashboard
  van de provider, en probeer het nog eens.
- **Anders betaald** (contant, pin, overboeken): betaal het bedrag zelf terug aan de koper. EventVOX legt vast dat het
  is terugbetaald.
- Zet **Geld terugbetalen** uit om alleen te annuleren, zonder dat er geld teruggaat.

Van producten gaan eerst de stuks terug die nog niet zijn afgegeven. Is alles geannuleerd, dan is de bestelling
geannuleerd. Werk je met [btw]({{ '/webshop/#btw' | relative_url }}), dan gaat precies de btw van die tickets en
producten eraf. Het staat in het logboek bij de bestelling.

### Factuur

Werk je met [btw]({{ '/webshop/#btw' | relative_url }}), dan kun je bij een betaalde bestelling een factuur als PDF
downloaden: open de bestelling en kies **Factuur (PDF)**. Daarvoor is het recht om bestellingen te zien
(`orders:read`{: .recht }) genoeg. De koper kan de factuur van zijn eigen bestelling ook zelf downloaden in de webshop,
bij **Mijn bestellingen**.

De eerste keer dat iemand de factuur opvraagt, vraagt EventVOX op wiens naam hij moet: op naam van de koper, of **op naam
van een bedrijf**. Kies je een bedrijf, vul dan de bedrijfsnaam in en eventueel het btw-nummer van het bedrijf. Op de
factuur staat dan het bedrijf bovenaan, de koper als "t.a.v." en het btw-nummer van het bedrijf. Dat kan de koper in de
webshop ook zelf kiezen.

![Factuur op naam van een bedrijf]({{ '/assets/images/factuur-bedrijf.png' | relative_url }})

Daarna krijgt de factuur een **factuurnummer**. Dat nummer loopt per jaar door voor je organisatie: 2026-0001,
2026-0002, enzovoort. Vanaf dan is het steeds dezelfde factuur, met hetzelfde nummer en dezelfde koper.

Op de factuur staan:

- je organisatie, met het adres, het KvK-nummer en het btw-nummer (stel die in bij [Btw]({{ '/webshop/#btw' | relative_url }}));
- de koper, met zijn adres als dat bij de bestelling bekend is (of het bedrijf, t.a.v. de koper);
- het factuurnummer, de datum, wanneer er betaald is en het nummer van de bestelling;
- de tickets, producten en administratiekosten, elk met het btw-tarief;
- het totaal excl. btw, de btw per tarief en het betaalde totaal.

![Een factuur]({{ '/assets/images/factuur.png' | relative_url }})

Een factuur verandert niet meer. Wordt er daarna iets [geannuleerd of terugbetaald](#annuleren-en-terugbetalen), dan
maakt EventVOX **vanzelf een creditfactuur**. Dat gebeurt bij Annuleren en terugbetalen, bij het annuleren van de hele
bestelling of van één ticket, en ook als er via Mollie wordt terugbetaald (of een betaling wordt teruggeboekt). De
creditfactuur krijgt een eigen nummer uit dezelfde reeks, verwijst naar de factuur, staat op naam van dezelfde koper en
trekt per btw-tarief af wat niet meer verkocht is. Alle facturen en creditfacturen van de bestelling staan bij de
bestelling onder **Facturen**, met een knop om de PDF te openen.

![Facturen bij een bestelling]({{ '/assets/images/factuur-bestelling.png' | relative_url }})

{: .info }
Wordt een hele bestelling geannuleerd zonder dat er geld teruggaat, dan telt die ook als niet meer verkocht: ook dan komt
er een creditfactuur. Zie je bij een bestelling toch de knop **Creditfactuur maken**, dan is er iets veranderd waarvoor nog
geen creditfactuur is gemaakt (bijvoorbeeld van vóór deze functie); met die knop maak je hem alsnog.

### Overzicht van alle facturen

Onder **Financiën → Facturen** staan alle facturen en creditfacturen van je organisatie, de nieuwste bovenaan: die van
bestellingen én de [facturen aan sponsoren]({{ '/sponsoring-en-schermen/#facturen-aan-een-sponsor' | relative_url }}).
Kies een **periode** (deze of vorige maand, dit of vorig kwartaal, dit of vorig jaar, of zelf kiezen) en eventueel alleen
facturen of alleen creditfacturen. Met **Bron** kies je alleen bestellingen of alleen sponsoren, met **Betaling** de
sponsorfacturen die nog niet betaald zijn, te laat zijn of betaald zijn. Je kunt zoeken op nummer, koper of bedrijf.
Klik op een nummer om de PDF te openen.

Met **Exporteren → Excel** download je de lijst voor je boekhouding. Per factuur staan daarin het nummer, de soort, de
datum, de koper, het bedrijf met het btw-nummer, bij een creditfactuur het nummer van de factuur, en per btw-tarief het
bedrag zonder btw en de btw; bij een sponsorfactuur ook de vervaldatum en de status. Daarvoor is het recht om
bestellingen te zien (`orders:read`{: .recht }) genoeg.

![Sponsorfacturen die te laat zijn]({{ '/assets/images/facturen-sponsoren.png' | relative_url }})

![Overzicht van alle facturen]({{ '/assets/images/facturen.png' | relative_url }})

### Betalingen

Onder **Financiën → Betalingen** staan alle betalingen die je organisatie ontving, de nieuwste bovenaan. Handig voor de
penningmeester: zo streep je de betalingen af tegen de uitbetalingen van Mollie of Rabo Smart Pay op je bankrekening.
Per betaling zie je wanneer en hoe er betaald is (Mollie, Rabo Smart Pay, overboeking, bij afhalen, met de methode zoals
iDEAL), het **kenmerk** van de provider (bij Mollie begint dat met *tr_*, bij Rabo is het het ordernummer van Rabo), de
koper, de bestelling, het bedrag, wat er terugging (terugbetaald of teruggeboekt) en wat overbleef (**Netto**).

Kies een **periode** (standaard deze maand) en eventueel bij **Betaald via** één manier van betalen. Je kunt zoeken op
bestelling, kenmerk of koper. Met **Exporteren → Excel** download je de lijst, met alle kolommen. Testbetalingen staan
er niet in. Daarvoor is het recht om bestellingen te zien (`orders:read`{: .recht }) genoeg.

{: .info }
Een bestelling in de webshop die niet betaald wordt, vervalt vanzelf na de tijd die je bij de
[webshop]({{ '/webshop/' | relative_url }}) instelt. De tickets komen dan weer vrij. Uitgegeven bestellingen vervallen
niet.

{: .tip }
Openstaande bestellingen voor betalen bij afhalen vind je met het filter status *Wacht op betaling* en betaalmethode
*Betalen bij afhalen*.

## Kassa

{: .rechten }
**Rechten:** `pos:create`{: .recht } (module Kassa). [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Met **Kassa** in het menu (direct onder Scannen) verkoop je tickets en producten ter plekke, bijvoorbeeld aan de inschrijftafel of bij een
kraam. Je rekent meteen af: contant, met pin, of op een Mollie-pinautomaat (zie [Pinnen op een Mollie-terminal](#pinnen-op-een-mollie-terminal)).

![Kassa]({{ '/assets/images/pos.png' | relative_url }})

1. **Klant**: zoek een bestaande klant op naam of e-mailadres, of kies **Nieuwe klant** en vul de naam in (het
   e-mailadres is optioneel). Een nieuwe klant krijgt een webshopaccount; is het e-mailadres al bekend, dan wordt dat
   account gebruikt. Hoeft er geen naam op de tickets, kies dan **Losse verkoop**: je kiest dan alleen
   wat er verkocht wordt (zie [Losse verkoop](#losse-verkoop)).
2. **Tickets en producten**: links staan de tickettypes van de gepubliceerde events die nog niet voorbij zijn en de
   actieve producten, als tegels met hun foto (of een klein icoon), de prijs en hoeveel er nog over zijn. Tik of klik op een
   tegel om hem toe te voegen. Heeft een product een barcode, dan kun je hem ook scannen (zie
   [Producten scannen](#producten-scannen)). Hebben de producten een categorie, dan kies je eerst de categorie (zie
   [Productcategorieën](#productcategorieen)). Zoek je één product, typ dan een deel van de naam bij
   [Zoek een product](#zoek-een-product). Kies per ticket voor wie het is: de
   klant zelf, een van zijn deelnemers, of *Iemand anders…* met een nieuwe naam. Bij een tickettype
   [op naam van de koper]({{ '/evenementen-en-tickets/#kaarten-op-naam-van-de-koper' | relative_url }}) hoef je niets te
   kiezen: er staat *Op naam van de klant*. Tik zo vaak op de tegel als je kaarten verkoopt.
3. **Betalen**: kies **Contant**, **Pin** of **Pin op terminal** (een kassa heeft óf Pin óf Pin op terminal, zie
   hieronder). Bij contant tik je op **Gepast** of op het bedrag dat de klant geeft (afgerond op 5, 10, 20, 50 of
   100 euro), of je typt het bij *Ontvangen*. Het **wisselgeld** staat groot in groen; is er te weinig gegeven, dan
   staat er in rood *Nog …*. **Pin** betekent dat de klant op een eigen pinapparaat heeft betaald; EventVOX ziet die
   betaling niet zelf.
   Heeft de klant niet genoeg contant? Zie [Contant + pin](#contant-en-pin).
4. **Afrekenen** (bij Pin op terminal: **Pinnen op terminal**). Daarna print je de **kassabon** of de tickets, zoals
   ingesteld bij [Kassa-instellingen](#kassa-instellingen).

De verkoop staat daarna als gewone, betaalde bestelling bij **Bestellingen**, met als bron *Kassa*.

#### Contant + pin
{: #contant-en-pin }

Betaalt de klant een deel contant en de rest met de pin, dan reken je dat af als één verkoop:

1. Kies **Contant** en vul bij *Ontvangen* in wat de klant contant geeft. Er staat in rood *Nog …*.
2. Tik op **Rest € … pinnen**. Werk je met een Mollie-terminal, dan heet de knop **Rest € … op de terminal**.
3. Je ziet hoeveel er contant ontvangen is en hoeveel er met de pin moet. Met *Toch niet splitsen* ga je terug.
4. Bij **Pin**: pin de rest op je eigen pinapparaat en tik op **Afrekenen** als het betaald is. Bij **Pin op terminal**:
   tik op **€ … pinnen op terminal**. Alleen de rest komt op de terminal.

Op de kassabon staan *Contant* en *Pin* elk met hun eigen bedrag. Bij [Kas tellen](#kas-tellen) telt alleen het contante
deel mee, en in het dagoverzicht staat de verkoop als *Contant + pin*.

{: .info }
Zie je de knop **Rest € … pinnen** niet? Dan heeft de kassa geen Pin of Pin op terminal, of is de klant genoeg contant
gegeven.

#### Fooi of afronden
{: #fooi }

Wil de klant afronden of een fooi geven? Tik boven het totaal op **Fooi of afronden**.

- **Rond af op**: tik op het bedrag waarop je wilt uitkomen, bijvoorbeeld *€ 11,00* bij een verkoop van € 10,20. Komt er
  daarna nog iets bij, dan rondt de kassa opnieuw af.
- Of typ een **fooi** (*2,50*) en tik op **Toevoegen**.

![Fooi of afronden]({{ '/assets/images/kassa-fooi-afronden.png' | relative_url }})

Boven het totaal staan dan *Subtotaal* en de fooi; met het kruisje haal je hem weer weg. Het totaal, het wisselgeld en
het bedrag op de terminal zijn met de fooi.

![Afgerond op € 11,00]({{ '/assets/images/kassa-fooi.png' | relative_url }})

Op de kassabon staat de fooi op een eigen regel boven het totaal. Bij [Kassaverkopen](#kassaverkopen) zie je de fooi
per verkoop en hoeveel fooi er die dag was; ook de [dagafsluiting](#dagafsluiting) noemt hem. Contante fooi zit in de
kas, dus telt mee bij [Kas tellen](#kas-tellen).

{: .info }
De fooi zit in de omzet, maar is geen verkoop: er zit geen btw op en op een factuur staat hij onder de btw. Vraag je
boekhouder hoe je fooi in je eigen boekhouding verwerkt.

#### Aantal
{: #aantal }

Verkoop je meer van hetzelfde, bijvoorbeeld een rondje van 6 bier? Tik op het product en dan in de verkoop op de naam of
het aantal. Er komt een numpad: tik **6** en **OK**. Met **C** wis je het aantal, met het pijltje haal je het laatste
cijfer weg. Een toetsenbord werkt ook: typ het aantal en druk op Enter. Met **0** haal je de regel weg.

Voor tickets werkt het net zo: tik op het ticket in de verkoop en kies het aantal. Er komen dan tickets van dat soort bij,
of de laatste gaan eraf. Er kunnen er nooit meer in de verkoop dan er nog te koop zijn.

#### Korting
{: #korting }

Met het recht `pos:update`{: .recht } (Kassa wijzigen) geef je korting op een hele verkoop:

1. Tik boven het totaal op **Korting**.
2. Vul eventueel een reden in, bijvoorbeeld *vrijwilliger* of *beschadigd*.
3. Tik op **10%**, **15%**, **25%**, **50%** of **100%**, of typ een bedrag (*2,50*) of een percentage (*12,5%*) en tik
   op **Toepassen**.

Boven het totaal staan dan *Subtotaal* en *Korting*; met het kruisje haal je de korting weer weg. Op de kassabon staan
de gewone prijzen, het subtotaal, de korting met de reden en het totaal. De korting wordt over de regels van de verkoop
verdeeld, zodat de btw, terugbetalen per regel en de factuur kloppen. Bij [Kassaverkopen](#kassaverkopen) zie je de
korting per verkoop en hoeveel korting er die dag is gegeven.

**Korting op één regel**: tik in de verkoop op de regel, net als voor het [aantal](#aantal). Onder het numpad staat
*Korting op deze regel*: kies **10%**, **15%**, **25%**, **50%** of **100%** en tik op **OK**. Met **Geen** haal je de
korting weer weg. Bij tickets geldt de korting voor alle tickets van dat soort in de verkoop.

![Korting op één regel]({{ '/assets/images/kassa-korting-regel.png' | relative_url }})

De regel toont de oude prijs doorgestreept, de nieuwe prijs en *Korting 25%*. Geef je daarna ook korting op de hele
verkoop, dan gaat die af van wat er na de korting per regel over is.

![Een regel met korting]({{ '/assets/images/kassa-korting-regel-verkoop.png' | relative_url }})

{: .info }
Zie je de knop **Korting** niet, of de kortingsknoppen in het numpad niet? Dan heb je het recht Kassa wijzigen niet. Een
kassamedewerker met alleen Kassa gebruiken kan geen korting geven, wel een kortingscode invullen.

#### Kortingscode op de kassa
{: #kortingscode-op-de-kassa }

Heeft de klant een [kortingscode]({{ '/webshop/#kortingscodes' | relative_url }}), bijvoorbeeld op een flyer of een
sponsorkaart? Elke kassamedewerker kan hem invullen, ook zonder Kassa wijzigen:

1. Tik boven het totaal op **Kortingscode**.
2. Typ de code en tik op **Toepassen** (of Enter).

![Een kortingscode op de kassa]({{ '/assets/images/kassa-kortingscode.png' | relative_url }})

De code werkt hetzelfde als in de webshop: dezelfde korting, dezelfde voorwaarden en hij telt mee voor *Hoogstens zo
vaak*. Een unieke code werkt ook op de kassa maar één keer. *Per account* telt alleen als er een klant gekozen is. Is de
verkoop nog te klein, dan staat er *Geldt vanaf …*; klopt de code niet, dan staat er waarom.

De kortingscode gaat eerst van de prijzen af. Daarna komen de korting per regel en de korting op de hele verkoop, over
wat er dan over is. Op de kassabon staat *Kortingscode VRIENDEN10* met het bedrag onder het subtotaal, en bij
[Kassaverkopen](#kassaverkopen) zie je de code per verkoop en hoeveel er die dag met codes af ging.

Een [automatische korting]({{ '/webshop/#automatische-korting' | relative_url }}) werkt ook op de kassa: zodra de verkoop
aan de voorwaarden voldoet, staat hij er vanzelf bij als regel *(automatisch)*. Is de verkoop nog te klein, dan staat er
wat er nodig is. Vult de klant ook een code in, dan telt de hoogste van de twee.

#### Combinaties
{: #combinaties }

Met een **combinatie** verkoop je tickets en producten samen voor één prijs, zoals *entree + parkeerkaart voor € 7,50*.
Op de kassa staat elke combinatie als knop bovenaan, onder **Combinaties**.

![Combinaties op de kassa]({{ '/assets/images/kassa-combinaties-tegels.png' | relative_url }})

Een tik zet alle onderdelen in de verkoop, met de combinatieprijs. Het verschil met de losse prijzen staat als eigen
regel boven het totaal, met een kruisje om de combinatie (met de onderdelen) weer weg te halen. Haal je een onderdeel weg,
dan vervalt de combinatie vanzelf.

![Een combinatie in de verkoop]({{ '/assets/images/kassa-combinatie.png' | relative_url }})

Een kortingscode of automatische korting gaat eerst; daarna brengt de combinatie zijn onderdelen terug naar zijn prijs,
maar nooit duurder dan ze al waren. Korting per regel en op de hele verkoop komen er nog na. De korting wordt over de
onderdelen verdeeld, dus de btw, de bon, retour en de factuur kloppen per regel.

**Combinaties maken** doe je met het recht `pos:update`{: .recht } bij **Kassabeheer → Combinaties**. Geef een naam en een
prijs, en kies de onderdelen: tickettypes en producten, elk met een aantal. EventVOX laat zien wat ze los kosten en
hoeveel korting dat is. Zet een combinatie uit als hij (even) niet meer op de kassa mag.

![Combinaties]({{ '/assets/images/combinaties.png' | relative_url }})

![Een combinatie wijzigen]({{ '/assets/images/combinatie-nieuw.png' | relative_url }})

#### In de wacht
{: #in-de-wacht }

Zoekt een klant nog zijn pas, of wil hij nog iets bestellen? Tik onder **Afrekenen** op **In de wacht zetten**. De
verkoop gaat opzij en je helpt intussen de volgende klant. Bovenaan de verkoop staat dan de knop **In de wacht** met het
aantal verkopen. Tik erop: in het venster staat per verkoop de klant, de kassa, de tijd, het aantal, wie hem het laatst in
de wacht zette en het bedrag. Tik op een verkoop om hem terug te halen. Staat er op dat moment al een verkoop op het
scherm, dan gaat die in de wacht.

Een verkoop in de wacht staat op **elke kassa** van je organisatie. Zet je hem aan de bar in de wacht, dan kan de kassa
bij de ingang hem afrekenen. Terughalen kan maar één keer: haalt een andere kassa hem net eerder terug, dan zie je
*Deze verkoop is al teruggehaald, op een andere kassa*. Na 24 uur verdwijnt een verkoop uit de wacht vanzelf.

### Kassa op een tablet of telefoon

De kassa werkt goed met je vinger: alle knoppen zijn groot genoeg om op te tikken.

- **Kassamodus** (rechtsboven): de kassa vult het hele scherm, zonder menu en bovenbalk. Handig op een tablet bij de
  kraam. Met **Kassamodus uit** krijg je het menu terug. Het apparaat onthoudt je keuze.
- Op een **telefoon** staat de verkoop onder de tegels. Onderin staat een balk (bijvoorbeeld *3 items · € 50,00 ·
  Afrekenen*): tik erop en je springt naar de verkoop.

### Productcategorieën
{: #productcategorieen }

Verkoop je veel producten, deel ze dan in met een **Categorie** in het product, bijvoorbeeld *Drinken*, *Eten* en
*Bonnen* (zie [Producten]({{ '/webshop/#producten' | relative_url }})). Boven de producten in de kassa staat dan een knop
per categorie:

- **Alles**: alle producten (zo opent de kassa);
- **Populair**: de producten die de afgelopen 7 dagen het meest aan de kassa verkocht zijn, het meest verkochte eerst
  (hoogstens 12). Deze knop staat er ook als je geen categorieën gebruikt;
- een **categorie**: alleen de producten daarin (een product in twee categorieën staat onder beide);
- **Overig**: de producten zonder categorie (alleen als die er zijn).

De knoppen staan in de volgorde die je bij **Categorieën** instelt (zie
[Producten]({{ '/webshop/#producten' | relative_url }})); een categorie zonder producten krijgt geen knop.

Een product dat al in de verkoop zit, blijft erin als je van categorie wisselt. Een gescande barcode werkt altijd, welke
categorie er ook gekozen is.

### Zoek een product
{: #zoek-een-product }

Naast de titel *Producten* in de kassa staat het veld **Zoek een product**. Typ een deel van de naam of de barcode, en je
ziet alleen de producten die erbij passen:

- er wordt in **alle categorieën** gezocht, ook als je een categorie hebt gekozen (de knoppen worden dan lichter);
- hoofdletters en accenten maken niet uit: *rose* vindt ook *Rosé*;
- typ je meer woorden, dan moeten ze allemaal in de naam staan (*rode wijn*);
- is er precies één product gevonden, dan zet **Enter** het in de verkoop en is het veld weer leeg voor het volgende.

Met **Escape**, het kruisje in het veld of een tik op een categorie maak je het veld leeg.

{: .tip }
Een barcode scannen in het zoekveld werkt ook: het product komt meteen in de verkoop.

### Producten scannen
{: #producten-scannen }

Geef je producten een barcode (zie [Producten]({{ '/webshop/#producten' | relative_url }})), dan scan je ze gewoon in de
kassa. Je hoeft nergens eerst in te klikken: tijdens een verkoop komt het gescande product erbij, en scan je het nog een
keer, dan wordt het aantal hoger. Je ziet dan bijvoorbeeld *Flesje water toegevoegd.* Scan je een bandje, dan vraagt
de kassa wat je wilt doen (zie [Een bandje scannen](#een-bandje-scannen)). Is de code geen product en geen bandje, dan
zie je *Geen product of bandje met code …*.

Een gewone USB- of bluetooth-scanner werkt, als die zich als toetsenbord gedraagt en na de code een Enter geeft (zo
staan de meeste scanners standaard). Scannen werkt alleen tijdens een verkoop, dus niet op het scherm *Verkocht*, bij
het koppelen van bandjes of tijdens het pinnen op een terminal.

### Kas openen en tellen
{: #kas-tellen }

Met **Kas** rechtsboven op de kassa houd je bij wat er in de geldla zit. Zo zie je aan het eind van de dag meteen of de
kas klopt.

1. **Bij het openen**: tik op **Kas** en vul het **wisselgeld** in dat in de la zit.
2. Verkoop zoals altijd. Bij **Kas** zie je hoeveel er **contant verkocht** is en hoeveel er dus **in de la** hoort te
   zitten (wisselgeld + contante verkopen; teruggedraaide verkopen tellen niet mee; bij
   [Contant + pin](#contant-en-pin) alleen het contante deel).
3. **Bij het sluiten**: tik op **Kas**, vul in wat je **geteld** hebt en eventueel een notitie, en sla op.
4. Je ziet *De kas klopt*, *€ … te veel* of *€ … te weinig*.

Heb je **meer kassa's**, bijvoorbeeld bij de bar en bij de ingang? Geef dan elk apparaat een naam bij
[Instellingen](#kassa-instellingen) › **Naam van deze kassa**. Elke kassa heeft dan zijn eigen wisselgeld en telling.
Met één kassa laat je de naam leeg.

Vandaag tellen kan iedereen die aan de kassa mag verkopen. Een andere dag aanpassen kan alleen met het recht
`pos:update`{: .recht } (Kassa wijzigen).

### Verkopen vanaf een deelnemer
{: #verkopen-vanaf-een-deelnemer }

Staat iemand aan de tafel die er een ticket bij wil, bijvoorbeeld voor een extra dag? Zoek de deelnemer op bij
**Deelnemers** en klik rechtsboven op **Verkopen aan de kassa**. De kassa opent met het account van de deelnemer (of
van de ouder) als klant, en elk ticket dat je aanklikt staat meteen op naam van die deelnemer. Je ziet *Nieuwe tickets
zijn voor …*. Heeft de deelnemer dat ticket al, dan zie je dat ook. Daarna reken je af zoals altijd.

- Zijn er meer accounts aan de deelnemer gekoppeld (bijvoorbeeld beide ouders), dan kies je eerst op wiens account de
  bestelling komt.
- Per ticket kun je nog iemand anders kiezen.
- Tik je hetzelfde ticket twee keer aan, dan komt het tweede niet nog een keer op die deelnemer: je kiest zelf voor wie
  het is. Iemand kan een ticket maar één keer per bestelling krijgen; kies je toch dezelfde, dan zie je meteen in rood
  *Staat al in deze verkoop voor …*.
- De knop zie je alleen als je aan de kassa mag verkopen en de deelnemer een gekoppeld account heeft.

### Een bandje scannen
{: #een-bandje-scannen }

Heeft de deelnemer een bandje om, dan kan het nog sneller: scan het bandje in de kassa (met de scanner of de NFC-lezer).
Je krijgt de vraag wat je wilt doen:

- **Gebruiken in de kassa**: de kassa kiest het account van de deelnemer als klant, en de tickets die je aanklikt staan
  meteen op naam van de deelnemer, net als bij **Verkopen aan de kassa**. Zijn er meer accounts (beide ouders), dan
  staat er voor elk een knop. Is die klant al gekozen, dan gaan alleen de volgende tickets naar deze deelnemer.
- **Deelnemer openen**: de pagina van de deelnemer, bijvoorbeeld om te zien welke tickets hij al heeft. Alleen als je
  deelnemers mag bekijken.

Heeft de deelnemer geen account, dan kun je alleen de deelnemer openen; verkoop dan met **Losse verkoop** of
**Nieuwe klant**. Een ingetrokken of onbekend bandje geeft *Geen product of bandje met code …*. Na de verkoop, bij het
[koppelen van bandjes](#bandjes-koppelen), werkt scannen zoals altijd: dan koppel je het bandje.

### Losse verkoop

Verkoop je tickets of producten waar geen naam op hoeft, bijvoorbeeld kaartjes aan de deur of munten? Klik dan bij
**Klant** op **Losse verkoop**. Je hoeft per ticket niet te kiezen voor wie het is; tik gewoon zo vaak
op een tegel als je verkoopt. Bij **Bestellingen** staat de verkoop met als klant *Losse verkoop*. Wil je toch een
klant kiezen, klik dan op **Toch een klant**.

Sommige tickets moeten **op naam**: tickets die een lidmaatschap of rol geven, een leeftijdsgrens hebben, of alleen
samen met een abonnement of een ander ticket gekocht mogen worden. Die kun je niet zonder klant verkopen: bij een losse
verkoop is de tegel grijs met *Op naam: kies een klant*. Kies dan eerst een klant.

### Kassabon en kassa-instellingen
{: #kassa-instellingen }

Met **Instellingen** rechtsboven op de kassa stel je in hoe deze kassa werkt:

- **Naam van deze kassa**: bijvoorbeeld *Bar* of *Ingang*, als je meer kassa's hebt (zie
  [Kas openen en tellen](#kas-tellen)). Leeg als er maar één is.
- **Printen na een verkoop**: een **kassabon** van 80 mm (standaard) of 58 mm voor een bonprinter, de tickets als **PDF**
  (A4), of niet printen.
- **De kassabon meteen printen na elke verkoop**: de bon gaat dan zonder extra klik naar de printer.
- **Elk ticket op een eigen bon** (standaard aan): elk ticket komt op een eigen stuk, met je organisatie erop. Snijdt je
  bonprinter na elke pagina af, dan krijgt ieder zijn eigen ticket.
- **Pinnen**: op welke Mollie-terminal deze kassa pint (**Pin op terminal**), of **Eigen pinapparaat (Pin)** als deze
  kassa een eigen pinapparaat heeft. Alleen als je organisatie Mollie-terminals heeft; anders heeft de kassa altijd **Pin**.
- **Bonprinter**: alleen als je organisatie een [bonprinter aan een Raspberry Pi]({{ '/toegang-en-scannen/#bonprinters' | relative_url }})
  heeft. Kies de printer, of **Printvenster van dit apparaat** om te printen zoals hieronder. Zie
  [Printen op een bonprinter](#printen-op-een-bonprinter).
- **Na de verkoop bandjes koppelen** en **Soort bandje** (standaard Armband): zie [Bandjes koppelen](#bandjes-koppelen).

De instellingen worden op dit apparaat bewaard, voor deze organisatie. Ze blijven dus staan als iemand anders op de
kassa inlogt.

Op de kassabon staan je organisatie, de datum, wat er verkocht is, het totaal en hoe er betaald is; met
[btw]({{ '/webshop/#btw' | relative_url }}) aan ook de btw per tarief en je btw-nummer. Per ticket staat
er een **QR-code**: dezelfde code als op het PDF-ticket, dus de klant kan met de bon naar binnen.

### Bon van de organisatie
{: #bon-van-de-organisatie }

Met het recht `pos:update`{: .recht } staat onderaan de instellingen **Bon van de organisatie**: het logo van je
organisatie bovenaan de bon en een eigen tekst onderaan (bijvoorbeeld *Bedankt en tot volgend jaar!*), voor alle kassa's.

Het logo komt van **Webshop → Huisstijl**. Daar kun je ook een eigen **logo op de kassabon** zetten, bijvoorbeeld een
zwart-witversie; dat gaat dan voor (zie [Huisstijl]({{ '/webshop/#huisstijl' | relative_url }})).

Onder het schuifje zie je of het logo echt op de bon komt, met het logo zoals het geprint wordt. Komt het er niet op,
dan staat er waarom:

![Bon van de organisatie: het logo komt niet op de bon]({{ '/assets/images/kassa-bon-logo-waarom.png' | relative_url }}){: style="max-width: 500px" }

| Melding | Wat je doet |
|:--------|:------------|
| De organisatie heeft geen logo | Zet een logo, of een eigen bonlogo, bij Huisstijl. |
| Het logo staat niet op de bestandsserver van EventVOX | Bijvoorbeeld een logo uit EventVOX 1 of een link naar een andere site. Upload het opnieuw bij Huisstijl, of zet een eigen bonlogo. |
| Het logo kon niet worden gehaald | Probeer het later opnieuw (sluit het venster en open het weer), of zet een eigen bonlogo. |
| Te groot of geen afbeelding | Upload een kleinere PNG of JPEG, of een eigen bonlogo. |
| De server kan geen afbeeldingen verwerken | Vraag de beheerder van EventVOX dit aan te zetten. |

{: .tip }
Met een **proefbon** (Toegang en scannen → Terminals, kaart Bonprinters) zie je hoe het logo en de tekst onderaan echt uit de printer komen.

{: .info }
Zonder bonprinter gaat de bon via het gewone printvenster van de browser; kies daar je printer. Wil je zonder
printvenster printen, start Chrome dan met de optie `--kiosk-printing`: de bon gaat dan meteen naar de standaardprinter.

### Printen op een bonprinter
{: #printen-op-een-bonprinter }

Hangt er een bonprinter aan een [Raspberry Pi met EventVOX-Pi]({{ '/toegang-en-scannen/#bonprinters' | relative_url }}),
dan print de kassa daar rechtstreeks op: geen printvenster, niets te installeren op de kassa, en meerdere kassa's
kunnen dezelfde printer gebruiken. Kies de printer bij **Instellingen → Bonprinter**. Heeft de beheerder de printer
*vast* gezet voor deze kassa (op de naam van de kassa), dan staat hij er al.

![Bonprinter in de kassa-instellingen]({{ '/assets/images/kassa-bonprinter.png' | relative_url }}){: style="max-width: 500px" }

- Na **Bon printen** zie je *Bon naar Bonprinter ingang gestuurd*. Meestal komt hij binnen een seconde uit de printer.
  Ging er iets mis (bijvoorbeeld *Papier op*), dan zegt de kassa dat.
- Heeft de printer een probleem, zoals *Papier op* of *Klep open*, dan staat dat boven **Afrekenen** tot het is
  opgelost. Verkopen gaat gewoon door; de bon wordt geprint zodra het probleem weg is.
- Met een **kassalade** aan de printer staat bovenaan de knop **Lade**, en gaat de lade vanzelf open bij contant
  betalen. Bij pin blijft hij dicht.

**De bon blijft hangen.** Haalt na 20 seconden nog geen Raspberry Pi de bon op (de Pi staat uit of heeft geen
netwerk), dan zegt de kassa *De bon wacht nog op …* met de knop **Naar andere printer**.

![De bon wacht nog]({{ '/assets/images/kassa-bon-wacht.png' | relative_url }}){: style="max-width: 400px" }

Kies een andere printer en dezelfde bon gaat daarheen, en niet meer naar de eerste. Dat kan alleen zolang de bon nog
wacht, dus hij komt nooit twee keer uit een printer. Heeft een Pi hem net op dat moment toch opgehaald, dan zegt de
kassa dat hij alsnog uit de eerste printer komt.

![Naar andere printer]({{ '/assets/images/kassa-naar-andere-printer.png' | relative_url }}){: style="max-width: 500px" }

**Toestemming in Chrome en Edge.** De eerste keer dat de kassa op een bonprinter print, vragen Chrome en Edge of de
site **apparaten op je lokale netwerk** mag zoeken en ermee verbinden. Kies **Toestaan**: dan geeft de kassa de Pi na
elke bon een seintje en komt de bon meteen. Klik je op Blokkeren, dan werkt printen nog steeds, maar duurt een bon tot
30 seconden. Per ongeluk geblokkeerd? Klik links in de adresbalk op het icoon voor de site-instellingen, zet de
toestemming voor het lokale netwerk op **Toestaan** en laad de pagina opnieuw.

### Bandjes koppelen
{: #bandjes-koppelen }

Werk je met bandjes (NFC of met een QR-code), zet dan in de kassa-instellingen **Na de verkoop bandjes koppelen** aan.
Deze instelling zie je alleen met het recht `tags:create`{: .recht }. Na een verkoop op naam
zie je onder *Verkocht* alle deelnemers van die verkoop:

1. De eerste deelnemer staat op **Nu scannen**. Houd het bandje tegen de lezer of scan de code: het wordt meteen
   gekoppeld en de volgende deelnemer is aan de beurt.
2. Is het bandje al van iemand anders, dan zie je van wie. Pak dan een ander bandje.
3. Met **Overslaan** sla je iemand over; met **Bandje koppelen** kies je zelf wie.
4. Had iemand al een bandje, dan zie je dat (*al eerder gekoppeld*; met `tags:read`{: .recht } al meteen, dan wordt die
   deelnemer overgeslagen). Is dat bandje kwijt of kapot, klik dan op
   **Vervangen door dit bandje** of later op **Nieuw bandje (kwijt)**: het nieuwe bandje wordt gekoppeld en het oude
   werkt niet meer. Daarvoor heb je ook `tags:update`{: .recht } nodig.

Bij een losse verkoop zijn er geen deelnemers, dus ook geen bandjes.

### Verkopen: bon opnieuw printen, terugdraaien en retour
{: #kassaverkopen }

Met **Verkopen** rechtsboven op de kassa zie je alle verkopen aan de kassa van vandaag: de tijd, de klant, wat er
verkocht is, de betaalwijze, de kassa (als die een naam heeft), wie de verkoop deed en het bedrag. Hetzelfde overzicht staat in het
menu bij **Kassabeheer → Kassaverkopen**.

Met het recht `pos:update`{: .recht } (Kassa wijzigen) kies je ook een andere dag en zie je bovenaan het
**dagoverzicht**: de omzet, hoeveel er **contant in de la** moet zitten (zonder het wisselgeld), het aantal tickets en
producten, wat er is teruggedraaid, **per kassa** de telling (wisselgeld, contant verkocht, verwacht, geteld en het
verschil, zie [Kas openen en tellen](#kas-tellen)), en de omzet per betaalwijze en per kassamedewerker. Met
**Overzicht printen** print je het als bon, handig bij het afsluiten van de kassa.

Onder het overzicht staat **Omzet per uur**: per uur de omzet en het aantal verkopen, met meer kassa's een kolom per
kassa. Het drukste uur is gemarkeerd. Handig om te zien wanneer je meer mensen achter de kassa nodig hebt.

- **Bon**: print de kassabon nog een keer, bijvoorbeeld als de printer vastliep.
- **Terugdraaien**: zet een verkoop terug. De tickets en producten worden geannuleerd: de tickets werken daarna niet meer.
  EventVOX zegt hoe het geld terug moet:
  - **Contant**: geef het bedrag contant terug;
  - **Pin**: betaal terug via je eigen pinapparaat;
  - **Pin op terminal**: EventVOX stort het via Mollie terug op de kaart van de klant;
  - **Contant + pin**: geef het contante deel contant terug; het pindeel betaal je terug via je pinapparaat, of het gaat
    vanzelf via Mollie terug als het op de terminal betaald is.

Terugdraaien kan alleen met het recht `pos:update`{: .recht } (Kassa wijzigen), en niet als een ticket van de verkoop al
gescand is (*Gescand*). Een teruggedraaide verkoop blijft in de lijst staan als *Teruggedraaid*.

#### Retour
{: #retour }

Brengt een klant een deel terug, bijvoorbeeld één parkeerkaart van de twee? Klik dan bij die verkoop op **Retour**
(met het recht `pos:update`{: .recht }):

1. Vink de tickets aan die terugkomen, en vul bij de producten in hoeveel.
2. Kies hoe je terugbetaalt: **Contant** of **Pin** (via je eigen pinapparaat). Is er op een Mollie-terminal betaald,
   dan gaat het geld vanzelf via Mollie terug op de kaart.
3. Klik op **Retour nemen**.

![Retour]({{ '/assets/images/kassa-retour.png' | relative_url }})

Het bedrag is wat de klant ervoor betaald heeft, met de korting die erop zat. EventVOX zegt na afloop precies hoeveel je
teruggeeft. Teruggenomen tickets werken niet meer. Een ticket dat al gescand is, kan niet retour.

Bij de verkoop staat daarna *retour € …* en op de kassabon de retour. In het dagoverzicht staat hoeveel er retour ging,
en wat je contant teruggaf gaat bij **Per kassa** van het verwachte bedrag in de la af.

![Retour in het dagoverzicht]({{ '/assets/images/kassaverkopen-retour.png' | relative_url }})

#### Dagafsluiting als PDF
{: #dagafsluiting }

Met **Dagafsluiting (PDF)** onder het dagoverzicht (alleen bij één dag, met het recht `pos:update`{: .recht }) download
je een net overzicht van de dag om te bewaren of te mailen naar de penningmeester: het totaal, per betaalwijze, de
kastelling per kassa, de fooi, de korting (per kortingscode, automatisch, combinaties, met de hand), de retouren, de btw per
tarief en per kassamedewerker.

![Dagafsluiting]({{ '/assets/images/kassa-dagafsluiting.png' | relative_url }})

{: .info }
Zegt EventVOX dat Mollie geen recht geeft om terug te betalen, koppel Mollie dan opnieuw (Webshop → Betalen → Mollie),
of betaal terug in je Mollie-dashboard.

### Pinnen op een Mollie-terminal

Heeft je organisatie een pinautomaat (terminal) van Mollie en is Mollie gekoppeld bij
[Webshop › Betalen]({{ '/webshop/' | relative_url }}), dan stuurt de kassa het bedrag zelf naar de terminal. Je hoeft het
bedrag dan niet over te typen, en de verkoop is pas geboekt als er echt betaald is.

1. Kies bij **Betalen** de knop **Pin op terminal**. Heb je meer dan één terminal, kies dan bij
   [Kassa-instellingen](#kassa-instellingen) › **Pinnen** welke; de kassa onthoudt dat op dit apparaat.
2. Klik op **Pinnen op terminal**. Het bedrag verschijnt op de terminal en de kassa toont *Pinnen op …: laat de klant
   betalen*.
3. Betaalt de klant, dan staat er na een paar seconden **Verkocht** en kun je de tickets printen.
4. Wordt de pas geweigerd of wordt de betaling afgebroken, dan zie je **Niet betaald**. Kies **Opnieuw pinnen**, of
   **Stoppen** om anders af te rekenen (bijvoorbeeld contant). Ook tijdens het wachten kun je met **Annuleren** stoppen.

Een kassa pint óf op een Mollie-terminal óf op een eigen pinapparaat, nooit allebei. Heeft je organisatie terminals,
dan toont de kassa **Pin op terminal** en geen **Pin**. Staat er bij deze kassa geen Mollie-terminal maar een eigen
pinapparaat, kies dan bij [Kassa-instellingen](#kassa-instellingen) › **Pinnen** de keuze **Eigen pinapparaat (Pin)**:
dan toont de kassa **Pin** en geen **Pin op terminal**.

**Geen verbinding met de pinterminal?** Antwoordt Mollie niet, of staat de terminal bij Mollie niet meer aan, dan zie je
in de kassa *Geen verbinding met de pinterminal*. Pinnen kan dan niet: reken contant af, of kies **Opnieuw verbinden**.
Pin je even op een ander, eigen pinapparaat, kies dan **Eigen pinapparaat gebruiken**; typ het bedrag daar zelf in en
reken pas af als er betaald is. Lukt het niet om het bedrag op de terminal te zetten, dan zegt de kassa dat er niet
betaald is en blijft de verkoop staan.

Zolang er gewacht wordt, houdt EventVOX de tickets 15 minuten voor deze klant vast. Wordt er niet betaald, dan komen ze
weer vrij.

{: .info }
Zie je **Pin op terminal** niet? Dan heeft de Mollie-koppeling geen actieve terminals, of is Mollie gekoppeld voordat de
kassa terminals kon gebruiken. Ga dan naar **Webshop › Betalen**, open Mollie en kies **Opnieuw koppelen**: Mollie vraagt
dan ook toestemming om je terminals te zien. Staat Mollie in **testmodus**, dan zie je bij het wachten *Testmodus* en
telt een testbetaling als betaald, zodat je de kassa kunt uitproberen.

{: .info }
De kassa is een [module]({{ '/#modules' | relative_url }}): [neem contact met ons op]({{ '/contact/' | relative_url }}) om de module *Kassa* aan te
zetten. Geef de
mensen achter de kassa een rol met het recht **Kassa: aanmaken**.

