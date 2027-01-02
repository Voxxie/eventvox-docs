---
title: Toegang en scannen
nav_order: 6
permalink: /toegang-en-scannen/
---

# Toegang en scannen
{: .no_toc }

Checkpoints instellen, tickets scannen met je telefoon, polsbandjes en vaste scanapparaten.
{: .fs-6 .fw-300 }

1. TOC
{:toc}

---

## Checkpoints

{: .rechten }
**Rechten:** `checkpoints:read`{: .recht } om ze te zien; `checkpoints:create`{: .recht } `checkpoints:update`{: .recht } `checkpoints:delete`{: .recht } om ze te beheren. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Een **checkpoint** is een plek waar tickets gescand worden: de ingang, een uitgang, een tussenpost. Ga naar
**Toegang en scannen → Checkpoints**.

![Checkpoints]({{ '/assets/images/checkpoints.png' | relative_url }})

Klik op **Nieuw checkpoint**. Naam, beschrijving en *Actief* staan bovenaan; de rest staat in blokken die je openklikt
(Aantal doorgangen, Aanwezigheid, Marges, Scannen en scherm, Voortgang). Elk blok laat dichtgeklapt zien wat er is
ingesteld. De instellingen:

| Instelling | Uitleg |
|:-----------|:-------|
| **Naam** en **Beschrijving** | Bijvoorbeeld "Hoofdingang" of "Post Molenweg". |
| **Waarschuwing na / Maximaal** | Hoe vaak een ticket hier per geldigheidsperiode langs mag. Boven de waarschuwing wordt de scan oranje, boven het maximum rood. Leeg = geen limiet. |
| **Max per dag / Waarschuwing per dag** | Dezelfde grenzen, maar per kalenderdag. |
| **Minuten vóór het begin / na het einde** | Hoeveel eerder dan de geldigheid (en hoeveel later) een ticket al of nog wordt toegelaten. Leeg = de standaardmarges van je organisatie, die je bovenaan de lijst wijzigt. |
| **Aanwezigheid** | Of een geslaagde scan de deelnemer op *Aanwezig* of *Afwezig* zet (een ingang en een uitgang), of niets doet. |
| **Pas weer binnen na afwezig** | Alleen bij *Aanwezig*. Wie al aanwezig is, wordt geweigerd met "Al binnen", tot hij bij een uitgang of met de hand op *Afwezig* is gezet. Zo is niemand twee keer binnen. Een dubbele scan vlak na elkaar blijft gewoon "Al gescand". |
| **Aantal dagen** | Voor evenementen over meerdere dagen, zoals een wandelvierdaagse: zie hieronder. |
| **Actief (er kan gescand worden)** | Een checkpoint dat uit staat, kun je niet kiezen bij het scannen. |

{: .info }
Een checkpoint laat standaard alle tickettypes toe. Wil je een type alleen bij bepaalde checkpoints toelaten, dan stel
je dat in bij het **tickettype** (*Alleen geldig bij checkpoints*). De kolom *Alleen hier geldig* in de lijst laat zien
welke types aan een checkpoint vastzitten.

### Voortgang over meerdere dagen

Vul bij **Aantal dagen** in hoeveel dagen het event duurt (bijvoorbeeld 4 bij een avondvierdaagse). Na elke scan toont
het scanscherm dan een bolletje per dag en "Dag 3 van 4"; op de laatste dag "Laatste dag!". Liever een ander woord dan
*Dag*? Vul bij **Woord** bijvoorbeeld *Avond* of *Etappe* in: dan staat er "Avond 3 van 4" en "Laatste avond!", ook op
de scanterminal.

Op de pagina van het checkpoint zie je per dag hoeveel tickets die dag langs zijn geweest. Een klik toont de namen,
bijvoorbeeld wie alle dagen heeft gelopen, voor de uitreiking van de medailles.

![Checkpoint met voortgang]({{ '/assets/images/checkpoint.png' | relative_url }})

### De pagina van een checkpoint

Hier zie je de instellingen, de knop **Scannen**, alle scans van dit checkpoint (ook de geweigerde, te filteren op
resultaat) en de **tags** waarmee een terminal naar dit checkpoint wisselt (zie [Terminal-tags](#terminal-tags)).

{: .let_op }
Een checkpoint waar al gescand is, kun je niet verwijderen. Zet het uit. Is het checkpoint het enige waar een terminal
mag scannen, dan kan het ook niet weg (een terminal zonder keuze mag overal scannen): kies bij die terminal eerst een
ander checkpoint.

## Scannen met je telefoon of tablet

{: .rechten }
**Rechten:** `scans:create`{: .recht }; `tags:create`{: .recht } om tags uit te geven. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Kies in het menu **Scannen** (direct onder Dashboard). Op een telefoon of tablet gebruikt het scherm de hele pagina;
met het kruisje rechtsboven ga je terug. Op een computer blijven de bovenbalk en het menu gewoon staan.

1. Kies bij welk **checkpoint** je scant. Het checkpoint van de vorige keer staat bovenaan.
2. Tik op de **camera**-knop en richt de camera op de QR-code van het ticket. Een gewone streepjescode (barcode) leest
   de camera ook; houd die dan liefst horizontaal in beeld.
3. Het resultaat verschijnt groot:
   - **groen**: welkom, het ticket is toegelaten;
   - **oranje**: toegelaten, maar let op (bijvoorbeeld al vaker langs geweest);
   - **rood**: geweigerd, met de reden (al gescand, niet geldig op dit moment, niet betaald, …).

   Bij een kaart [op naam van de koper]({{ '/evenementen-en-tickets/#kaarten-op-naam-van-de-koper' | relative_url }})
   staat onder de naam van de koper welke kaart het is, bijvoorbeeld *kaart 2 van 4*. Zonder internet staat daar
   alleen het type.

   Je hoort ook een toon: een hoge piep (goed), twee piepjes (let op) of een lage zoem (fout).
   De telefoon of terminal trilt ook, zodat je de uitslag voelt zonder te kijken: één korte tik (goed), twee korte
   tikken (let op) of drie lange trillingen (fout). Een iPhone trilt niet vanuit de browser; daar heb je alleen de
   kleur en de toon.

![Scannen]({{ '/assets/images/scan.png' | relative_url }})

Onder de camera staat een balk met de verbinding en drie knoppen:

- **Camera** aan/uit (met een zaklamp op telefoons die dat kunnen);
- **Vergrootglas**: zoeken op ticketcode, naam of e-mailadres. Vanaf 3 tekens verschijnen de tickets vanzelf, je
  hoeft niet op zoeken te drukken; kies het ticket dat je wilt scannen. Een ticketcode scan je met Enter. Elk resultaat zegt of het ticket hier nu geldig is (groen *Geldig*), of waarom niet (*Verlopen*,
  *Nog niet geldig vanaf …*, *Niet voor dit checkpoint*, *Al binnen*); de geldige staan bovenaan;
- **Tandwiel**: instellingen, zoals een ander checkpoint, een andere camera en geluid aan/uit.

{: .tip }
Een **handscanner** (een scanner die als toetsenbord werkt) werkt meteen: scan gewoon, ook zonder dat je ergens in
klikt. Op Android met Chrome verschijnt er ook een **NFC**-knop om polsbandjes met een chip te lezen. Dezelfde chip
telt binnen 2 seconden maar één keer, ook als hij tegelijk via NFC en via de scanner binnenkomt.

- **Uitslag vasthouden**: tik op de uitslag en hij blijft staan ("Vastgezet"), zodat je alles rustig kunt lezen. Tik
  nog een keer, of scan het volgende ticket, om door te gaan.
- **Terugkijken**: tik op een regel bij *Laatste scans* en je ziet die uitslag opnieuw, compleet ("Eerdere scan, 14:32").
  Er wordt niets opnieuw geteld.

### Snel scannen, ook met een slechte verbinding

Het scanscherm beoordeelt een scan eerst zelf, met de tickets die het bij zich heeft, net als een terminal: zonder
limiet op het checkpoint zie je een geldig ticket meteen als *Toegelaten* en gaat de scan direct naar EventVOX; met een
limiet, of als het scherm het ticket zou weigeren of niet kent, vraagt het eerst EventVOX. Zie
[Snel scannen op een terminal](#snel-scannen-op-een-terminal) voor de details. De gegevens worden elke
minuut bijgewerkt.

### Zonder internet

Het scanscherm downloadt op de achtergrond alle tickets van lopende en komende events. Valt het internet weg, dan
beoordeelt je telefoon de scans zelf, met dezelfde regels. Zulke scans krijgen het label "offline beoordeeld" en
gaan naar de server zodra er weer verbinding is. Bovenin zie je of je online bent, hoeveel scans er nog wachten en
wanneer de gegevens voor het laatst zijn bijgewerkt.

Wachtende scans gaan nooit verloren. Ze blijven op je telefoon bewaard, ook als je uitlogt, je sessie verloopt of
iemand anders op dat apparaat inlogt; bij de volgende keer inloggen gaan ze alsnog naar de server. Ze tellen dan als
scans van wie op dat moment is ingelogd. Mag dat account niet scannen, dan krijg je daar een melding van en blijven de
scans bewaard tot iemand met scanrechten inlogt.

{: .let_op }
Zolang een apparaat offline is, weet het niet wat er bij andere ingangen gescand wordt. Een ticket kan dan bij twee
ingangen tegelijk naar binnen. Achteraf zie je dat terug in de scans van het checkpoint.

### Vragen bij het ticket

Heeft een [vragenlijst]({{ '/vragenlijsten/' | relative_url }}) een vraag met *Tonen op het scherm bij het scannen*,
dan staat het antwoord onder het resultaat, bijvoorbeeld een allergie of "mag alleen met begeleiding naar huis". Dat
geldt ook voor een terminal (gevoelige antwoorden niet).

## Tags

{: .rechten }
**Rechten:** `tags:read`{: .recht } om ze te zien; `tags:create`{: .recht } `tags:update`{: .recht } `tags:delete`{: .recht } om ze te beheren. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Een **tag** is iets dat een deelnemer krijgt en dat je scant in plaats van het ticket: een polsbandje met een chip
(NFC), een keykoord met een QR-code. Een deelnemer kan meer tags hebben, en een tag geldt voor alle events van je
organisatie. De QR-code op het ticket zelf blijft ook werken.

Een kaart [op naam van de koper]({{ '/evenementen-en-tickets/#kaarten-op-naam-van-de-koper' | relative_url }}) gaat
nooit met een tag naar binnen, alleen met zijn eigen QR-code. Scan je de tag van de koper, dan telt alleen een gewoon
ticket van de koper.

{: .info }
Sommige lezers geven maar een deel van het nummer van een chip (bijvoorbeeld de eerste 4 bytes). Dat werkt beide kanten
op: een korte lezing vindt een tag die met een gewone lezer is gekoppeld, en een volledige lezing vindt een tag die met
zo'n korte lezer is gekoppeld. Minstens 3 bytes, en alleen als er precies één tag past; anders is de tag onbekend.

### Tags uitgeven

1. Open **Scannen** en kies **Uitgifte van tags** in plaats van een checkpoint.
2. Scan de QR-code van het ticket, of zoek de deelnemer met het vergrootglas.
3. Scan of tik de tag (USB-NFC-lezer, NFC van de telefoon, de camera voor een QR-keykoord, of typ de code).
4. Groen = gekoppeld. Klaar voor de volgende deelnemer.

Kies bovenaan de **soort** (Armband, Keykoord, …); die wordt onthouden. Tags koppelen kan ook op de pagina van een
deelnemer.

**Al een tag?** Heeft de deelnemer al een tag die in de afgelopen 30 dagen is gekoppeld, of die voor hetzelfde
evenement is uitgegeven, dan wordt het scherm oranje met de tag die er al is. Kies dan:
- **Vervangen**: de oude tag stopt met werken (bijvoorbeeld een kwijtgeraakt polsbandje);
- **Toch erbij**: allebei blijven werken;
- **Annuleren**: er gebeurt niets.

Bij het scannen werkt elke tag van een deelnemer gewoon, bij elk evenement waarvoor hij een ticket heeft.

**Ander ticket gescand?** Scan je een nieuw ticket terwijl de vorige deelnemer nog op zijn tag wacht, dan ga je verder met
de nieuwe deelnemer. Het scherm meldt in oranje dat de vorige nog geen tag heeft, en zijn naam blijft in beeld tot hij
er een heeft. Een ticketcode kan nooit als tag worden gekoppeld.

### Tags beheren

**Toegang en scannen → Tags** toont alle tags, met filters op status, "niet gebruikt sinds" en "gekoppeld vóór". Per tag kun je
hem **verplaatsen**, **intrekken** (werkt niet meer, blijft in de geschiedenis) of **verwijderen**. Verwijderen kan
alleen bij een tag die nog nooit is gebruikt; een gebruikte tag kun je alleen intrekken. Op de pagina van een deelnemer
zie je bij elke tag voor welk evenement hij is uitgegeven.

**Verplaatsen** is voor een tag die aan de verkeerde deelnemer is gekoppeld: zoek de juiste deelnemer en kies
*Verplaatsen*. De oude koppeling wordt ingetrokken (de scans blijven daarbij in de geschiedenis) en dezelfde tag werkt
daarna voor de nieuwe deelnemer. Dat kan ook op de pagina van een deelnemer, en bij de uitgifte: scan je een tag die
al aan iemand anders hangt, dan verschijnt de knop *Verplaatsen naar …* (de deelnemer van het gescande ticket). Met **Opruimen** trek je in één keer
alle oude tags in of verwijder je ze, bijvoorbeeld na afloop van het seizoen.

![Tags]({{ '/assets/images/tags.png' | relative_url }})

## Terminals

{: .rechten }
**Rechten:** `terminals:read`{: .recht } om ze te zien; `terminals:create`{: .recht } `terminals:update`{: .recht } `terminals:delete`{: .recht } om ze te beheren; `info_terminals:update`{: .recht } voor de soort *EHBO*. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Een **terminal** is een vast scanapparaat zonder eigen account: een Raspberry Pi met een scanner en een scherm bij de
ingang, of een gedeelde Zebra-handscanner. Ga naar **Toegang en scannen → Terminals**.

![Terminals]({{ '/assets/images/terminals.png' | relative_url }})

### Een terminal koppelen

1. Open op het apparaat het adres `https://<jouw EventVOX-adres>/scanterminal/` (met de slash aan het eind). Het
   scherm toont een code van 6 tekens.
2. Klik in EventVOX op **Terminal koppelen** en typ die code over.
3. Geef een **naam**, kies de **soort apparaat**, waar hij **mag scannen** (alle actieve checkpoints of alleen een
   keuze) en waar hij **nu scant**.
4. Het apparaat start vanzelf.

| Soort | Gebruik |
|:------|:--------|
| **Scherm zonder aanraken** | Alleen scannen, bijvoorbeeld een Raspberry Pi bij de ingang. |
| **Met touchscreen** | Scannen én zoeken op naam, voor een handscanner met touchscreen (Zebra, Sunmi); zonder scanner met de camera. |
| **EHBO (informatie)** | Scant geen toegang, maar toont de deelnemerskaart: naam, leeftijd, medische antwoorden en de telefoonnummers van ouders. Alleen te kiezen met het recht *EHBO-terminals*. |
| **Kassa** | Scant geen tickets: wie verkoopt, logt in met de kassapas, met nummer en code of met de telefoon, en gebruikt dan de [kassa]({{ '/deelnemers-en-bestellingen/' | relative_url }}). |
| **Sponsorscherm** | Scant niet: toont de sponsorslideshow of de sponsornamen over het hele scherm (zie [Schermen]({{ '/sponsoring-en-schermen/#schermen' | relative_url }})). |

De lijst toont per terminal of hij online is, waar hij scant, wanneer hij gezien is, de scans van vandaag en de
wachtrij, en bij een apparaat met een batterij (zoals een Zebra) het **batterijniveau** en of hij **oplaadt** (rood als
hij bijna leeg is). Steek je de lader erin of eruit, dan zie je dat binnen een paar seconden. Op de pagina van een terminal wijzig je hem, of trek je hem in (het apparaat stopt meteen en wist zijn
gegevens).

### Een toestel vervangen {: #toestel-vervangen }

Is de SD-kaart van een Pi kapot, heeft een Zebra een fabrieksreset gehad of zet je een ander toestel neer? Dan toont het
nieuwe toestel een nieuwe koppelcode. Koppel het dan niet als nieuwe terminal, maar laat het de oude terminal
**overnemen**:

1. Open de pagina van de oude terminal en klik op **Vervangen**. Of klik op **Terminal koppelen**, typ de code en kies
   onder de code **Vervang die terminal**; kies dan welke terminal het nieuwe toestel overneemt (offline en ingetrokken
   terminals staan bovenaan).
2. Typ de code van het scherm van het nieuwe toestel en klik op **Vervangen**.

De terminal houdt zijn naam, soort, checkpoints, groep, kiosk-instellingen en geschiedenis; het nieuwe toestel haalt ze
binnen een minuut op. Een ingetrokken terminal wordt weer actief. Het oude toestel werkt daarna niet meer.
[Bonprinters](#bonprinters) blijven met hun instellingen staan: de nieuwe Pi meldt ze vanzelf.

{: .info }
Had het oude toestel nog scans die niet verstuurd waren (de **wachtrij** in de lijst), dan zijn die weg met het oude
toestel. EventVOX zegt dat bij het vervangen.

Voor een Pi met een nieuwe SD-kaart: zet eerst EventVOX-Pi op de kaart (zie hieronder) en geef hem internet, bijvoorbeeld
met een netwerkkabel of de wifi-instelling in Raspberry Pi Imager.

### Scannen met de camera

Heeft een handscanner of tablet (Zebra, Sunmi) geen eigen barcodescanner, dan scant de terminal met de achtercamera.
Op het scherm staat dan de knop **Camera aan**: de camera verschijnt boven het checkpoint, houd de QR-code of
streepjescode in het kader. Een gelezen code telt als een gewone scan; houd je hem in beeld, dan telt hij maar één
keer. Na de uitslag tik je op **Volgende** om meteen de volgende te scannen. Heeft het toestel een lamp, dan staat er
rechtsboven in het beeld een zaklamp-knop: doorgestreept is uit, wit is aan. Het apparaat onthoudt dat de camera aan stond, ook na herstarten.

Bij het wijzigen van een terminal met touchscreen of EHBO kies je **Scannen met de camera**:

| Keuze | Wat |
|:------|:----|
| **Automatisch** (standaard) | Alleen een cameraknop als het toestel geen eigen scanner heeft. De kiosk-app ziet dat zelf. |
| **Altijd een cameraknop** | Ook op een toestel met scanner, bijvoorbeeld als de scanner kapot is. |
| **Nooit** | Geen cameraknop. |

Op een Zebra of Sunmi heb je daarvoor een recente versie van de kiosk-app nodig: een oudere geeft de camera niet vrij.
Een **scherm zonder aanraken** scant alleen met de scanner.

### Fel zonlicht

Staat een terminal buiten in de zon, dan is het donkere scherm slecht te lezen. Kies dan bij het wijzigen van de
terminal bij **Weergave** de optie **Fel zonlicht**: zwart op wit, grotere en dikkere letters, en de uitslagen in
volle, donkere kleuren. De terminal neemt het meestal binnen een minuut over, zonder herstarten. Met **Normaal** krijg je het
donkere scherm terug. Op de pagina van de terminal zie je welke weergave hij heeft.

![Een uitslag in Fel zonlicht op een handscanner]({{ '/assets/images/scanterminal-sunlight.png' | relative_url }}){: width="320" }

Op een terminal met touchscreen kan het ook op het toestel zelf: tik rechtsonder op de naam van de terminal
(**Dit toestel**) en tik op **Fel zonlicht: uit** om het aan te zetten (nog een keer tikken zet het weer uit). Dat geldt
alleen voor dat toestel, ook na herstarten, tot iemand in EventVOX de weergave van de terminal wijzigt; dan geldt weer
wat in EventVOX staat. Wijkt het toestel af, dan staat dat op de pagina van de terminal in EventVOX onder de weergave,
bijvoorbeeld *Op het toestel zelf: Fel zonlicht* (de terminal meldt het binnen een minuut).

![Weergave op de pagina van de terminal]({{ '/assets/images/terminal-display.png' | relative_url }})

### Tags koppelen op een terminal

Een terminal met touchscreen (bijvoorbeeld een Zebra) kan ook polsbandjes en keykoorden koppelen, net als
[Tags uitgeven](#tags-uitgeven). Dat staat **standaard uit**. Zet het per terminal aan bij het wijzigen: vink
**Bandjes (tags) koppelen** aan en kies de **Soort tag** (Armband, Keykoord, …). Aanzetten mag alleen wie tags mag
aanmaken.

Op de terminal staan dan bovenin twee tabs: **Scannen** en **Tags koppelen**. De terminal onthoudt welke tab aan stond.

1. Tik op **Tags koppelen**.
2. Scan het ticket, of tik op **Zoeken op naam** en kies de deelnemer.
3. Houd het bandje tegen het toestel (NFC), of scan de QR-code van het keykoord (scanner of camera).
4. Groen **Gekoppeld**: klaar voor de volgende.

**Al een tag?** Dan wordt het scherm oranje met de soort, wanneer hij gekoppeld is en het evenement. Kies
**Vervangen** (de oude stopt met werken), **Toch erbij** (allebei werken) of **Annuleren**.

Een bandje dat al van iemand anders is, koppelt de terminal niet. Hij toont dan nooit van wie het is: pak een ander
bandje. Een tag verplaatsen naar een andere deelnemer kan alleen in EventVOX ([Tags beheren](#tags-beheren)).
Tags koppelen werkt alleen met internet; scannen gaat zonder internet gewoon door. In het logboek staat bij elke
gekoppelde tag de naam van de terminal.

### Snel scannen op een terminal

Een terminal beoordeelt een scan eerst zelf, met de tickets die hij bij zich heeft, zodat een trage of haperende
verbinding de rij niet ophoudt:

- **Geen limiet op het checkpoint**: laat de terminal het ticket toe, dan zie je de uitslag meteen. De scan gaat direct
  naar EventVOX. Ziet EventVOX het anders (bijvoorbeeld net bij een andere ingang gescand), dan verandert de uitslag
  nog zolang hij op het scherm staat. Antwoorden bij het scannen, het kaartnummer bij een kaart op naam van de koper en
  de voortgang verschijnen een tel later, zodra EventVOX antwoordt.
- **Wel een limiet** (*Maar één keer naar binnen*, een maximum aantal scans, ook per dag): de terminal vraagt eerst
  EventVOX, omdat een scan bij een andere ingang dan meetelt. Antwoordt EventVOX niet binnen anderhalve seconde, dan
  beslist de terminal zelf.
- **Geweigerd of onbekend**: de terminal vraagt eerst EventVOX; daar kan het ticket net gekocht of aangepast zijn.
  Lukt dat niet, dan geldt het oordeel van de terminal.

Wacht de terminal op EventVOX, dan staat er na een kwart seconde *Controleren…* met de code, zodat je ziet dat de scan
gelezen is. Scan dan niet nog een keer.

De terminal haalt elke minuut de wijzigingen op, zodat hij scans bij andere ingangen snel kent.

### Een terminal zonder internet

Net als het scanscherm houdt een terminal de tickets bij en scant hij door als het internet wegvalt; de scans
gaan naar EventVOX zodra er weer verbinding is (in de lijst zie je ze tot dan in de wachtrij). Start een terminal
opnieuw op terwijl er geen internet is, dan scant hij gewoon verder, maar zonder naam bij de uitslag: namen bewaart
een terminal niet op het apparaat zelf, alleen zolang hij aanstaat. Zoeken lukt dan alleen op ticketcode. Zodra
de terminal weer verbinding heeft, zijn de namen terug.

Bij **Bericht op het scherm** zet je een tekst op het scherm van de terminal. Zonder eigen bericht toont hij het bericht voor de
scanschermen uit [Schermen]({{ '/sponsoring-en-schermen/#schermen' | relative_url }}).

Met de filters boven de lijst zoek je terminals op naam, op het checkpoint waar ze nu scannen, op soort of op status
(online, offline, ingetrokken).

Meerdere terminals tegelijk aanpassen: vink in de lijst de terminals aan (of **Alles selecteren**: alle terminals die het
filter toont, bijvoorbeeld alle terminals bij één checkpoint) en kies
**Checkpoint wijzigen** of **Bericht**. Bij een nieuw checkpoint staat **Ook toevoegen aan de checkpoints waar hij mag
scannen** aan, zodat ook terminals die maar bij een paar checkpoints mogen scannen meegaan. EHBO-terminals worden
overgeslagen. Laat je het bericht leeg, dan gaat het weg. De terminals nemen het binnen een minuut over. Terminals in
een groep worden ook overgeslagen: die krijgen hun instellingen van de groep.

### Per tijd een andere soort

Een terminal kan op vaste tijden vanzelf van soort wisselen, bijvoorbeeld overdag een kassa en 's avonds een
sponsorscherm. Kies bij het wijzigen van de terminal bij **Per tijd een andere soort** de knop **Tijd toevoegen**, en
geef de dagen, de tijden en de soort. Je kunt ook **Gesloten** kiezen: dan scant en verkoopt hij in die tijd niets.

- Buiten de tijden is hij de soort die je bovenaan kiest.
- Gelden er twee regels tegelijk, dan wint de eerste.
- Is *tot* eerder dan *van* (bijvoorbeeld 22:00–03:00), dan loopt de regel door tot de volgende dag.
- De terminal wisselt vanzelf, ook als hij even uit stond. Wie bij een kassa is ingelogd, wordt afgemeld als de kassa
  wisselt.

In de lijst en op de pagina van de terminal zie je de tijden, welke soort hij nu heeft en tot wanneer.

### Terminals sluiten

Staat een terminal (even) niet in gebruik, bijvoorbeeld een kassa na sluitingstijd, dan sluit je hem: klik op de pagina
van de terminal op **Sluiten**, of vink in de lijst een paar terminals aan en kies **Sluiten**. Een gesloten terminal
toont *Gesloten* met het bericht op het scherm, en scant en verkoopt niets. In de lijst staat hij met het label
*Gesloten*. Het apparaat neemt het binnen een minuut over.

Met **Openen** scant hij weer zoals ingesteld. Een terminal gaat ook open als er op het apparaat een
[terminal-tag](#terminal-tags) gescand wordt. Is hij per tijd gesloten, dan blijft hij na **Openen** open tot het eind
van die tijd.

### Groepen

Terminals die hetzelfde werk doen, zoals alle kassa's bij de bar of alle handscanners bij de ingang, stel je in één
keer in met een **groep**. Op de pagina **Toegang en scannen → Terminals** staat de kaart **Groepen**: kies **Groep maken**, geef
een naam en de instellingen, en kies welke terminals erin zitten.

- De groep bepaalt de soort (ook per tijd), de checkpoints, de camera, de weergave, het koppelen van tags, het bericht
  op het scherm en de kiosk-instellingen. De naam van de terminal (en van een kassa) blijft per terminal.
- Wijzig je de groep, dan krijgen alle terminals erin het meteen. Een terminal die erbij komt, krijgt de instellingen
  van de groep; een terminal die eruit gaat, houdt wat hij had.
- Op de pagina van een terminal in een groep staat in welke groep hij zit. Die instellingen wijzig je bij de groep.
- Met **Sluiten** en **Openen** bij de groep sluit of open je alle terminals erin tegelijk.

### Zebra-handscanner met de kiosk-app

Voor een Zebra-handscanner (zoals de TC51) is er de gratis kiosk-app **EventVOX-Webkiosk**. Die toont de terminal
schermvullend, start vanzelf bij het aanzetten en laat niemand uit de app. Scannen met de scanner en NFC-polsbandjes
werkt meteen, ook zonder instellingen in DataWedge. De app werkt zichzelf bij. Installeren en het beheerscherm op het
toestel staan in de [handleiding van de app](https://github.com/Voxxie/eventvox-kioskapp#readme).

Draait een terminal in de kiosk-app, dan zie je in EventVOX meer:

- In de lijst een oranje label **Zwak wifi** en een rood label **Accu vervangen** als Zebra dat aanraadt.
- Op de pagina van de terminal de kaart **Kiosk-app**: de versie, het wifi-netwerk en hoe sterk het is, of de app de
  laatste tijd is vastgelopen, of de klok van het toestel klopt, en de staat van de accu (gezondheid en laadcycli).
  Met **Diagnose opvragen** stuurt het toestel zijn logboek mee; handig als er iets niet werkt.
- Bij **Wifi uit EventVOX** zie je welke wifi-netwerken de beheerders van EventVOX op de terminal hebben gezet. Die zet
  de terminal zelf; netwerken die je op het toestel toevoegt (bijvoorbeeld met een wifi-QR-code) blijven daarnaast staan.

**Op afstand bedienen.** Op de pagina van een terminal, of voor een selectie in de lijst met **Kiosk-opdracht**:

| Opdracht | Wat er gebeurt |
|:---------|:---------------|
| **Pagina herladen** | De terminal laadt opnieuw. |
| **App herstarten** | De app start opnieuw op. |
| **Nu bijwerken** | De app installeert meteen de nieuwste versie, als die er is. |
| **Zoek mij** | Het toestel piept, trilt en knippert 30 seconden. Het zoekt ook zijn plek en die zie je op een kaartje bij de terminal. |

Elke opdracht komt binnen een minuut aan en wordt één keer uitgevoerd. De locatie wordt alleen na *Zoek mij* bepaald,
en EventVOX bewaart hem 24 uur: het toestel wordt door iemand gedragen.

**Instellingen.** Met **Kiosk-instellingen** (per terminal of voor een selectie) zet je onder meer het volume, dimmen,
scherm altijd aan, 's nachts herladen, de schermstand, trillen en de NFC-instellingen. Het adres en de PIN van het
beheerscherm stel je alleen op het toestel zelf in. Wijzigt iemand later iets op het toestel, dan blijft dat zo tot je
vanuit EventVOX opnieuw iets stuurt.

**Bijwerken.** Heeft een terminal een oudere versie van de app, dan staat er een oranje label *App 0.0.12* bij en
bovenaan de lijst hoeveel het er zijn. Klik op **Alle bijwerken** en ze werken zichzelf bij zodra niemand ze gebruikt.

**QR-codes om te printen** (knoppen boven de lijst):

- **Beheer-QR-code**: opent het beheerscherm van de app zonder PIN. Je kiest hoe lang hij geldig is (1 uur tot een
  week). Werkt ook zonder internet. Kwijt of in verkeerde handen? Met **Alle beheer-QR-codes intrekken** werken
  eerdere codes niet meer.
- **Wifi-QR-code**: heeft een terminal geen netwerk, dan scan je deze code en voegt hij het wifi-netwerk toe. De code
  wordt in je eigen browser gemaakt; het wachtwoord gaat niet naar EventVOX. Hang hem niet zichtbaar op: wie de code
  heeft, kan het wachtwoord uitlezen.

{: .rechten }
**Rechten:** `terminals:read`{: .recht } om de kaart Kiosk-app te zien; `terminals:update`{: .recht } voor diagnose, opdrachten, instellingen, bijwerken en de beheer-QR-code.

### Raspberry Pi met EventVOX-Pi

Voor een Raspberry Pi met een scanner en een scherm bij de ingang is er **EventVOX-Pi**. Je zet het met één commando op
een Pi met Raspberry Pi OS; daarna opent de Pi bij het aanzetten schermvullend de terminal, zonder meldingen, en werkt hij
zichzelf 's nachts bij. Hoe je hem installeert staat in de
[handleiding van EventVOX-Pi](https://github.com/Voxxie/eventvox-pi/blob/main/docs/inrichten.md).

In EventVOX werkt een Pi bijna hetzelfde als een Zebra met de kiosk-app (zie hierboven). Op de pagina van de terminal
heet de kaart **EventVOX-Pi (Raspberry Pi)**, met het model, de temperatuur en de vrije ruimte op de SD-kaart. Verschillen:

| | Raspberry Pi |
|:--|:--|
| **Pi herstarten** | Extra opdracht: de hele Pi start opnieuw op. |
| **App herstarten** | Start de browser opnieuw. |
| **Nu bijwerken** | De nieuwste EventVOX-Pi én de updates van de Pi zelf; daarna herstart hij (alleen als er iets nieuws was). |
| **Zoek mij** | Het scherm knippert en de Pi piept via de luidsprekers van het scherm. Een Pi heeft geen GPS, dus geen locatie. |
| **Printers zoeken** | Extra opdracht: de Pi zoekt meteen naar bonprinters in zijn netwerk. Dat doet hij verder alleen bij het starten, dus kies dit als je een printer hebt bijgezet. Werkt alleen als *Netwerkprinters zoeken* aanstaat bij de kiosk-instellingen. |
| **Kiosk-instellingen** | Een Pi gebruikt alleen *Kanaal*, *Automatisch bijwerken*, het nachtelijk herladen en *Netwerkprinters zoeken*. |

Op afstand meekijken op het scherm van de Pi kan met Raspberry Pi Connect; zie de handleiding van EventVOX-Pi.

### Bonprinters
{: #bonprinters }

Een Raspberry Pi met EventVOX-Pi kan ook bonnen printen voor de [kassa]({{ '/deelnemers-en-bestellingen/#printen-op-een-bonprinter' | relative_url }}):
op een bonprinter met een USB-kabel aan de Pi, of op een bonprinter in hetzelfde netwerk. Star- en Epson-bonprinters
(en andere die ESC/POS spreken) werken. De Pi vindt de printers zelf; netwerkprinters alleen als
*Netwerkprinters zoeken* aanstaat bij de kiosk-instellingen. Ga naar **Terminals**: onder de lijst staat de kaart
**Bonprinters**.

![Bonprinters]({{ '/assets/images/bonprinters.png' | relative_url }})

{: .rechten }
**Rechten:** `terminals:read`{: .recht } om de printers en de wachtrij te zien; `terminals:update`{: .recht } om ze in te stellen en te testen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

**Een printer aanzetten.** Een printer die een Pi net gevonden heeft staat er als *Nieuw* en uit: de kassa's zien hem
nog niet. Klik op **Instellen en aanzetten** en vul in:

| | |
|:--|:--|
| **Naam** | Zo zien de kassa's hem, bijvoorbeeld *Bonprinter kantine*. Verplicht, en elke printer een eigen naam. |
| **Aan** | Pas dan kunnen de kassa's erop printen. |
| **Printertaal** | Laat op *Vanzelf* staan. Komt er onzin of niets uit, kies dan zelf *Star* of *ESC/POS* (bijna alle andere merken). |
| **Snijden na elke bon** | Bijna helemaal (een strookje blijft vast), helemaal, of niet snijden. |
| **Kassalade aan deze printer** | Zit er een geldla aan de printer, dan opent de kassa hem bij contant betalen en met de knop **Lade**. |
| **Vaste printer voor deze kassa's** | Vink de kassa's aan (op hun naam bij de kassa-instellingen) die hier printen zonder zelf te kiezen. Een kassa hoort bij hoogstens één printer. |

![Bonprinter instellen]({{ '/assets/images/bonprinter-instellen.png' | relative_url }}){: style="max-width: 500px" }

Zien meer Pi's dezelfde netwerkprinter, dan is het één printer en kan elke Pi die hem ziet de bonnen printen. Valt er
een uit, dan neemt een andere het vanzelf over. Met **Vergeten** haal je een printer weg die er niet meer is; ziet een
Pi hem later weer, dan komt hij terug, uit en zonder naam.

**De status.** In de kolom *Status* zie je per printer:

- **Klaar**, of wat er mis is: *Papier op*, *Klep open*, *Niet bereikbaar*. Dat meldt de printer zelf, via de Pi.
- **Vandaag**: hoeveel bonnen er vandaag geprint zijn, hoe lang een bon gemiddeld duurde, en hoeveel er niet geprint
  zijn. Staat er *zonder wekker*, dan kreeg de Pi geen seintje van de kassa en haalde hij die bon pas bij zijn eigen
  ronde op (tot 30 seconden later). Zijn dat er veel, kijk dan of de kassa's toestemming hebben voor het lokale netwerk
  (zie [Printen op een bonprinter]({{ '/deelnemers-en-bestellingen/#printen-op-een-bonprinter' | relative_url }})).
- *Vast voor …*: de kassa's die hier zonder kiezen printen.

**Testen.** Bij een printer die aan staat:

- **Proefseintje**: stuurt de Pi alleen een seintje, zoals een kassa na een bon doet. Er wordt niets geprint. Je ziet
  of het aankwam en hoe snel, bijvoorbeeld *gewekt via de directe lijn (Pi kantine) in 0,3 s*.
- **Proefbon**: print een korte bon met de naam van de printer, via welke Pi, en de tijd. Met het logo en de tekst
  onderaan van de [bon van de organisatie]({{ '/deelnemers-en-bestellingen/#bon-van-de-organisatie' | relative_url }}),
  zoals op een kassabon: zo zie je hoe het logo uit de printer komt.
- **Lade openen**: alleen met een kassalade.

Met **Alles testen** rechtsboven op de kaart krijgen alle printers die aan staan tegelijk een proefseintje. Handig vlak
voor een event: in één keer zie je of alles klaarstaat.

![Alles testen]({{ '/assets/images/bonprinters-alles-testen.png' | relative_url }}){: style="max-width: 500px" }

**De wachtrij.** Met **Wachtrij** zie je de bonnen van de laatste 24 uur: wanneer, op welke printer (en via welke
Pi), van welke kassa en wie, en wat er van werd.

![Wachtrij van de bonprinters]({{ '/assets/images/bonprinters-wachtrij.png' | relative_url }})

| Status | Betekent |
|:--|:--|
| **Wacht** | Nog geen Pi heeft hem opgehaald. Met **Weggooien** gaat hij niet meer naar de printer. |
| **Wordt geprint** | Een Pi heeft hem opgehaald. |
| **Geprint** | Met hoe lang het duurde van de kassa tot de printer, en hoe de Pi gewekt werd. |
| **Mislukt** | Met de reden, bijvoorbeeld *Papier op*, *de scanterminal haalde hem niet op* of *naar een andere printer gestuurd*. |

Een bon die niet binnen 10 minuten is opgehaald, mislukt: zo komt er nooit uren later of dubbel een bon uit. Met
**Opnieuw** stuur je dezelfde bon nog een keer, ook naar een andere printer (kies hem bovenaan bij *Opnieuw printen op*).

### Controlekamer

Tijdens het event wil je in één oogopslag zien of alle terminals het doen. Ga naar **Toegang en scannen → Controlekamer**: alle
terminals per ingang (checkpoint), met per terminal of hij online is, de accu, het netwerk (wifi, kabel of 4G) en hoeveel
scans per minuut hij doet. Het streepjesgrafiekje toont de laatste 15 minuten. De pagina ververst elke 15 seconden vanzelf.

{: .rechten }
**Rechten:** `terminals:read`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

![Controlekamer]({{ '/assets/images/controlekamer.png' | relative_url }})

Bovenaan staat hoeveel terminals online zijn, hoeveel **aandacht nodig** hebben en hoeveel scans er per minuut en in het
laatste kwartier binnenkwamen. Een terminal die aandacht nodig heeft, krijgt een rode of gele rand met de reden:

| Rand | Bijvoorbeeld |
|:-----|:-------------|
| Rood | *Offline sinds 19:42*, *Accu 14%* (en niet aan de lader), *Geen wifi* |
| Geel | *Zwak wifi*, *Trage verbinding*, *12 scans wachten* (de terminal had even geen internet), *Gesloten*, *EHBO-gegevens van 19:05 (verouderd)* |

Een EHBO-terminal met [offline EHBO-gegevens](#zonder-internet-offline-ehbo-gegevens) laat zien hoeveel kaarten hij in
het geheugen heeft en van hoe laat, bijvoorbeeld *1842 kaarten · 19:05*. Zijn ze ouder dan een half uur, dan is het label
geel en staat er *verouderd*: de terminal kon ze een tijd niet ophalen, dus wat sindsdien veranderde (nieuwe tickets,
antwoorden) staat er niet in. Ook bij een terminal die offline is, zie je zo met welke gegevens de EHBO-post werkt.

Per ingang zie je ook het totaal per minuut: zo zie je waar het druk is en waar een extra terminal helpt. Per terminal
staat hoeveel scans hij vandaag deed en hoeveel daarvan geweigerd zijn. Terminals die niet scannen (kassa, schermen)
staan onderaan bij *Zonder ingang*. Met
**Volledig scherm** zet je de controlekamer op een groot scherm in de centrale post.

### Terminal-tags

Met een **terminal-tag** wissel je een terminal ter plekke van checkpoint of van soort, zonder EventVOX te openen: scan
de tag bij de terminal en hij wisselt. Handig als één apparaat afwisselend bij de ingang en bij de uitgang staat, of
als een handscanner even kassa moet zijn. Ga naar **Toegang en scannen → Terminal-tags**.

{: .rechten }
**Rechten:** `terminals:read`{: .recht } of `checkpoints:read`{: .recht } om ze te zien; `checkpoints:update`{: .recht } voor een tag met alleen een checkpoint; `terminals:update`{: .recht } voor een tag met een soort (EHBO ook `info_terminals:update`{: .recht }). [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Kies **Tag maken** en geef aan wat de tag doet:

- **Alleen een checkpoint**: de terminal wisselt naar dat checkpoint, als hij daar mag scannen. Dat werkt ook zonder
  internet, en ook op het [scanscherm](#scannen-met-je-telefoon-of-tablet).
- **Een soort** (zoals Kassa of EHBO): de terminal wordt die soort. Heeft hij per tijd een andere soort, dan geldt de
  tag tot de volgende wissel. Dit werkt alleen met internet.
- **Allebei**: eerst de soort, dan het checkpoint. Alleen bij *Scherm zonder aanraken* en *Met touchscreen*.

Een tag is een QR-code om te printen (begint met `EVXT-`; oudere codes met `EVXCP-` blijven werken) of een NFC-chip.
Met de filters zoek je op checkpoint of soort. **QR-codes printen** zet alle codes die je ziet op één vel.

Een gesloten terminal gaat open als er een terminal-tag gescand wordt. Op de pagina van een checkpoint zie je ook de
tags die naar dat checkpoint wisselen.

{: .tip }
De kassapassen waarmee medewerkers inloggen bij een kassa, horen bij een persoon. Die staan bij
**Kassabeheer → Kassamedewerkers**.

### De EHBO-terminal

Een terminal van de soort EHBO scant geen toegang. Scan het ticket of polsbandje, of zoek op naam, en de kaart van de
deelnemer verschijnt:

- naam, leeftijd en geboortedatum;
- in een rood vlak de antwoorden die voor de EHBO bedoeld zijn (zie
  [Vragenlijsten]({{ '/vragenlijsten/' | relative_url }}): *Tonen bij de EHBO-terminal*);
- de gekoppelde accounts (bijvoorbeeld ouders) met hun telefoon- en noodnummer als grote belknoppen;
- de tickets en waar de deelnemer het laatst is gescand.

Bij een kaart [op naam van de koper]({{ '/evenementen-en-tickets/#kaarten-op-naam-van-de-koper' | relative_url }})
staat alleen de naam van de koper en welke kaart het is, met *Kaart op naam van de koper; gegevens van de drager
onbekend*. Wie de kaart draagt, weet EventVOX niet, dus er staan geen leeftijd, antwoorden of belknoppen.

Elke geopende kaart wordt vastgelegd in het logboek.

#### Zonder internet: offline EHBO-gegevens

Een EHBO-terminal toont de kaart normaal alleen met internet. Valt het internet weg bij een calamiteit, dan werkt hij
alleen door met **Offline EHBO-gegevens**. Zet dat aan bij **Wijzigen** van de terminal (alleen met het recht
*EHBO-terminals*):

- De terminal haalt elke 5 minuten de kaarten op van iedereen met een ticket voor vandaag: naam, leeftijd, de
  antwoorden voor de EHBO, wie je belt (naam en telefoonnummers) en de tickets. Alleen wat veranderd is, komt opnieuw mee.
- Hij bewaart ze **alleen in het geheugen**, nooit in de opslag van het toestel. Na een herstart of als de pagina opnieuw
  laadt, zijn ze weg tot er weer internet is. Onderaan staat hoeveel kaarten hij heeft en van hoe laat, bijvoorbeeld
  *EHBO · 240 kaarten in het geheugen (14:32)*.
- Zonder internet werken scannen, een polsbandje en zoeken op naam gewoon door. De kaart heeft dan bovenaan
  *Offline · gegevens van 14:32* en geen *Laatst gezien* (dat kan alleen online).
- Zijn de gegevens **ouder dan een half uur** (al een tijd geen internet), dan staat op de kaart en onderaan in rood
  *verouderd*, en op het startscherm *Let op: ouder dan een half uur*. Wie later een ticket kocht of een antwoord
  veranderde, staat er dan niet (goed) in.
- Op de pagina van de terminal en in de [Controlekamer](#controlekamer) zie je hoeveel kaarten de
  terminal heeft en van hoe laat.
- Elke kaart die offline geopend is, komt zodra er weer internet is alsnog in het logboek, met het tijdstip.
- Bij het ophalen staat in het logboek alleen hoeveel kaarten het waren, niet van wie.

![Een kaart zonder internet]({{ '/assets/images/scanterminal-ehbo-offline.png' | relative_url }})

![Offline EHBO-gegevens bij een terminal]({{ '/assets/images/terminal-ehbo-offline.png' | relative_url }})

{: .let_op }
Zet het alleen aan op toestellen die bij de EHBO blijven, zoals die in de EHBO-post. Gaat het toestel uit tijdens de
storing, dan zijn de gegevens weg: druk voor de zekerheid ook de [EHBO-lijst](#de-ehbo-lijst-op-papier) af.

#### De EHBO-lijst op papier

Op de pagina van een event staat de knop **EHBO-lijst** (met het recht om tickets te zien). Kies een dag van het event,
of je iedereen met een ticket wilt of **alleen wie medische bijzonderheden heeft**, en (bij meer tickettypes) welke
**tickettypes**: bijvoorbeeld alleen de kinderen van week 1, of alleen de leiding. De gekozen tickettypes staan bovenaan
de lijst. Je krijgt een PDF (A4 liggend), op
achternaam, met per persoon de leeftijd en geboortedatum, de antwoorden die je bij de EHBO-terminal toont en wie je belt.

![EHBO-lijst afdrukken]({{ '/assets/images/ehbo-lijst.png' | relative_url }})

- De antwoorden staan er alleen op als je de antwoorden van vragenlijsten mag zien; gevoelige antwoorden alleen met het
  recht op gevoelige antwoorden. Zo niet, dan staat dat bovenaan de lijst.
- Elke pagina is gemarkeerd als vertrouwelijk. Geef de lijst alleen aan de EHBO, laat hem niet liggen en vernietig hem na
  het event.
- Het afdrukken komt in het logboek (wie, welk event en welke dag, en hoeveel personen).

Staat de module **Logboek event** aan, dan heeft de EHBO-terminal ook een knop **Logboek**: daarmee schrijft de
EHBO-post een melding in het [logboek van het event]({{ '/logboek-event/#op-de-ehbo-terminal' | relative_url }}).
Op de kaart van een deelnemer staat dan ook **Melding maken**: de melding komt bij die deelnemer te staan.
