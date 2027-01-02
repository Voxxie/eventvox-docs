---
title: Pick-Up
nav_order: 11
permalink: /pick-up/
---

# Pick-Up
{: .no_toc }

Ophaalrondes: mensen melden een adres aan, vrijwilligers halen de spullen op.
{: .fs-6 .fw-300 }

1. TOC
{:toc}

---

## Hoe Pick-Up werkt

Met Pick-Up organiseer je ophaalrondes, bijvoorbeeld voor hout voor het bouwdorp, oud papier, spullen voor een
rommelmarkt of kerstbomen.

{: .tip }
**Voorbeeld: hout voor het bouwdorp.** Voor een bouwdorp is veel hout nodig. Zet een paar weken van tevoren een ronde
op een zaterdagochtend klaar en deel de link van het aanmeldformulier in de nieuwsbrief en op social media. Mensen
melden zelf hun adres aan, met een foto van de stapel pallets of planken. Zo zie je vooraf of er een aanhanger nodig
is. Op de dag zelf rijden de ingeplande vrijwilligers de adressen langs op de kaart en vinken ze af wat is opgehaald.

1. Je maakt een **ronde** aan: een tijdvak van de soort *Pick-Up ronde* in een [rooster]({{ '/roosters/' | relative_url }}).
2. Mensen melden hun adres aan via het **openbare aanmeldformulier**, eventueel met foto's van wat er opgehaald moet
   worden. Je kunt ook zelf adressen toevoegen.
3. Je **plant vrijwilligers in** voor de ronde.
4. Tijdens de ronde zien de vrijwilligers de adressen op een kaart en geven ze per adres door hoe het ging.

## Een ronde aanmaken

{: .rechten }
**Rechten:** `pickups:create`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

1. Open (of maak) een rooster bij een event, bijvoorbeeld "Oud papier 2026".
2. Kies **Tijdvakken** en voeg een tijdvak toe met als soort **Pick-Up ronde**.
3. Vul het **maximum aantal adressen** in. Leeg of 0 = het aanmeldformulier is dicht voor deze ronde.

De rondes staan bij **Logistiek → Pick-Up** in het menu.

![Pick-Up rondes]({{ '/assets/images/pickups.png' | relative_url }})

## Het aanmeldformulier

Klik op de pagina Pick-Up op **Aanmeldformulier** voor de link. Die link is openbaar: zet hem op je website of in een
nieuwsbrief. Mensen hebben geen account nodig. Het formulier gaat in vier korte stappen:

1. **Kies een ophaalronde**: alleen rondes die nog niet begonnen zijn en nog plaats hebben, met de datum voluit
   ("zaterdag 2 oktober, 09:00 – 12:00"). Zijn er nog maar een paar plaatsen, dan staat dat in kleur.
2. **Waar halen we op?**: postcode en huisnummer; straat en plaats vult het formulier zelf in.
3. **Hoe bereiken we je?**: naam, telefoonnummer en, als ze dat willen, een e-mailadres. Wie namens een bedrijf
   aanmeldt, tikt op **Voor een bedrijf?**; met een bedrijfsnaam is een achternaam niet nodig.
4. **Wat halen we op?**: een opmerking en maximaal 3 foto's. Op een telefoon kunnen ze met **Foto maken** meteen een
   foto maken met de camera, of met **Foto kiezen** een bestaande foto kiezen.

Meldt iemand hetzelfde adres (postcode en huisnummer) nog een keer aan voor dezelfde ronde, bijvoorbeeld omdat de
verbinding wegviel of na een tweede tik op **Aanmelden**, dan komt het er niet dubbel in. Het formulier zegt
dan "Dit adres was al aangemeld voor deze ronde"; de aanmelding kost maar één plaats.

### Bevestiging, zelf afmelden of verplaatsen

Vult iemand een e-mailadres in, dan krijgt diegene meteen een bevestiging met de datum, de tijd en het adres. De mail
komt van EventVOX, onder de naam van je organisatie. Met de knop **Aanmelding bekijken of wijzigen** in die mail kan
iemand zelf:

- **Andere ronde kiezen**: alleen rondes die nog niet begonnen zijn en nog plaats hebben. Daarna komt er een nieuwe
  bevestiging.
- **Afmelden**: het adres verdwijnt uit de ronde en de plaats komt vrij voor een ander. Ter controle tikken ze twee keer.

![Zelf een andere ronde kiezen]({{ '/assets/images/pickup-manage.png' | relative_url }})

Dat kan zolang de ronde nog niet begonnen is en er nog niet is opgehaald. Daarna laat de pagina alleen de aanmelding zien.
Wie de link heeft, kan de aanmelding wijzigen; de mail zegt daarom dat ze hem niet moeten delen. Het e-mailadres is
niet verplicht: zonder e-mailadres is er geen bevestiging en bellen ze je als ze niet kunnen.

{: .info }
Kan EventVOX (nog) geen mail versturen, dan vraagt het formulier geen e-mailadres.

### Het formulier en de route instellen

Met **Instellingen** op de pagina Pick-Up (recht `pickups:update`{: .recht }) bepaal je voor jouw organisatie:

- de **tekst bovenaan het formulier**, met opmaak, bijvoorbeeld wat je wel en niet ophaalt. Laat je hem leeg, dan
  staat er "*Jouw organisatie* komt bij je langs. Kies een ronde en vul je adres in.";
- **foto's**:
  - *Optioneel*: wie wil, stuurt foto's mee (standaard);
  - *Verplicht*: aanmelden kan pas met minstens één foto;
  - *Uit*: het formulier vraagt niet om foto's;
- waar de **route** begint, bijvoorbeeld de loods: een naam, het adres (postcode en huisnummer vullen straat en plaats
  in) en of de route na het laatste adres **terug naar dit punt** gaat. Leeg: de route begint waar je bent.

Elke organisatie stelt dit zelf in; het geldt ook voor het formulier op je eigen website (de WordPress-plugin).

![Pick-Up instellen]({{ '/assets/images/pickup-settings.png' | relative_url }})

{: .tip }
Nieuwsberichten met de plek *Pick-Up aanmeldformulier* staan boven het formulier. Handig voor uitleg zoals "zet de
spullen vóór 9 uur aan de straat". Zie [Nieuws]({{ '/communicatie/#nieuws' | relative_url }}).

## Een ronde beheren

{: .rechten }
**Rechten:** `pickups:read`{: .recht } om rondes te zien; `pickups:update`{: .recht } om ze te wijzigen en vrijwilligers in te plannen; `pickups:delete`{: .recht } om adressen te verwijderen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Open een ronde vanuit de lijst.

![Een Pick-Up ronde]({{ '/assets/images/pickup.png' | relative_url }})

- **Ronde**: tijd, rooster en maximum, met de voortgang (hoeveel adressen afgehandeld).
- **Vrijwilligers**: wie er is ingepland, met hun dienst. Met het kruisje haal je iemand uit de ronde. Met **Inplannen**
  zie je drie groepen: *Ingepland*, *Kan of misschien* en de *overige vrijwilligers*. Een tik op **Inplannen** zet iemand
  in de ronde. Heeft het rooster meer diensten (bijvoorbeeld Chauffeur en Bijrijder), kies dan eerst bij **Inplannen als**
  de dienst. Hiervoor heb je alleen rechten op Pick-Up nodig, geen rechten op roosters. Heeft het rooster nog geen
  diensten, dan koppelt iemand met rechten op roosters die eerst.
- **Kaart**: alle adressen. De kleur van de markering is de status.
- **Adressen**: per adres de gegevens en foto's. Heeft iemand een e-mailadres ingevuld, dan staat dat onder het
  telefoonnummer; vrijwilligers zien het niet. Je kunt een adres bewerken, de status wijzigen, foto's toevoegen of
  het adres verplaatsen naar een **andere datum** (een andere ronde). Op een telefoon is elk adres een kaartje, zoals
  vrijwilligers het zien: met **Route**, **Bellen** en grote knoppen voor de status.

  ![Een Pick-Up ronde op de telefoon]({{ '/assets/images/pickup-phone.png' | relative_url }})
- **Adres toevoegen**: zelf een adres invoeren, bijvoorbeeld na een telefoontje. Het maximum geldt dan niet.
- **Routelijst printen**: een compacte lijst om mee te nemen.

## Tijdens de ronde

Ingeplande vrijwilligers openen de ronde bij **Voor mij → Mijn rooster**. Ze zien een kaart met alle adressen en
daaronder per adres een kaartje, gemaakt voor de telefoon. Op de telefoon scroll je met één vinger gewoon door de
pagina, ook over de kaart heen; de kaart verschuif en zoom je met twee vingers.

Per adres:

- het adres in grote letters; een tik erop opent de route in Google Maps;
- de knoppen **Route** en **Bellen** (alleen als er een telefoonnummer is);
- de opmerking en de foto's van wat er opgehaald wordt;
- drie grote knoppen voor hoe het ging: **Afgerond**, **Niemand thuis** en **Overgeslagen**.

Een gekleurde streep links laat de status zien. Boven de lijst staat hoeveel adressen al zijn afgehandeld en hoeveel er
nog te gaan zijn. Per ongeluk op de verkeerde knop getikt? Tik op een andere uitkomst, of op **Ongedaan maken** om het
adres weer op ingepland te zetten.

![De adressen op de telefoon van een vrijwilliger]({{ '/assets/images/vrijw-pickup.png' | relative_url }})

**Route**: de adressen staan in een logische rijvolgorde; de nummers op de kaart en in de lijst volgen die. Met
**Route langs … adressen** open je Google Maps met alle adressen die nog moeten als tussenstops, vanaf waar je bent. Zijn
het er meer dan tien, dan zijn er knoppen per deel (bijvoorbeeld *Route 1–10* en *Route 11–18*); het volgende deel begint
waar het vorige eindigde. Ook beheerders zien deze knop op de pagina van de ronde.

Heeft je organisatie een startpunt ingesteld (zie *Het formulier en de route instellen*), dan beginnen de nummers bij
het adres dat daar het dichtst bij ligt en begint de route in Google Maps daar, met *Vanaf Loods* naast de knop. Gaat de
route terug, dan heet de knop *Route langs … adressen en terug* en eindigt hij weer bij het startpunt. Op de kaart staat
het startpunt als huisje.

**Geen bereik?** Een status die je zonder verbinding kiest, blijft op je telefoon bewaard en staat er met *Nog niet
verstuurd* bij. Zodra er weer verbinding is, gaat hij vanzelf naar EventVOX (of tik op **Nu versturen**). Sluit de pagina
liever niet zolang er nog iets wacht; opnieuw openen kan pas weer met verbinding.

Een afgehandeld adres verdwijnt uit de lijst, zodat alleen overblijft wat nog moet. Met **Ook afgehandelde tonen** zie
je alles. De status is meteen zichtbaar voor de rest van de groep en voor de organisatie.

{: .info }
Met [Notificaties]({{ '/communicatie/#notificaties' | relative_url }}) krijgen vrijwilligers automatisch een bericht
als ze voor een ronde zijn ingepland.
