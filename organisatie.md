---
title: Organisatie
nav_order: 19
permalink: /organisatie/
---

# Organisatie
{: .no_toc }

De status van de organisatie, gebruikers, rollen en rechten, toegang tot een datum, tijdelijke rechten, API-tokens, webhooks, de AI-koppeling, het telefoonboek, waar het logo en de huisstijl staan, het logboek en de bewaartermijn van persoonsgegevens.
{: .fs-6 .fw-300 }

1. TOC
{:toc}

---

## Status

**Organisatie → Status** laat op één pagina zien of alles wat vanzelf loopt het doet. Elk onderdeel heeft een kleur:
groen is in orde, geel is *kijk ernaar*, rood is *werkt niet*. Onder elk onderdeel staat een link naar de plek waar je
het regelt.

| Onderdeel | Wat je ziet | Rood of geel |
|:----------|:------------|:-------------|
| **Betalen** | Elke online betaalmethode van de webshop: gekoppeld, testmodus, de laatste betaling en mislukte betalingen van de afgelopen 7 dagen | Rood: staat aan in de webshop maar is niet gekoppeld, dus niemand kan zo betalen. Geel: testmodus of mislukte betalingen |
| **Mail** | Je eigen mailboxen en wanneer EventVOX ze voor het laatst controleerde; mail die de afgelopen 7 dagen terugkwam (bounces) | Rood: controleren mislukt (bijvoorbeeld een verkeerd wachtwoord). Geel: al meer dan een uur niet gecontroleerd, of mail teruggekomen |
| **Bevestigingen** | Bevestigingsmails van bestellingen die nog niet verstuurd konden worden | Rood: EventVOX gaf het op. Geel: wacht op een nieuwe poging |
| **Terminals** | Hoeveel gekoppelde terminals online zijn | Geel: een bijna lege accu, scans die nog wachten, of een EHBO-terminal met verouderde offline gegevens. Offline is niet erg: tussen events staan terminals uit |
| **Webhooks** | Hoeveel webhooks aan staan en hoeveel berichten wachten | Rood: een webhook is uitgezet na te veel mislukte pogingen. Geel: een webhook krijgt geen antwoord |

Je ziet alleen de onderdelen waarvoor je het leesrecht hebt (`webshop:read`{: .recht }, `mailboxes:read`{: .recht } of
`mailings:read`{: .recht }, `orders:read`{: .recht }, `terminals:read`{: .recht }, `webhooks:read`{: .recht }). Met
**Vernieuwen** kijk je opnieuw.

![Status van de organisatie]({{ '/assets/images/organisatie-status.png' | relative_url }})

## Gebruikers

{: .rechten }
**Rechten:** `users:read`{: .recht } om ze te zien; `users:create`{: .recht } `users:update`{: .recht } `users:delete`{: .recht } om ze te beheren; `roles:assign`{: .recht } `roles:revoke`{: .recht } om rollen te geven en af te nemen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

**Organisatie → Gebruikers** toont iedereen met een account in je organisatie: medewerkers, vrijwilligers en
webshopkopers. Filter op soort (*Beheer* of *Publiek*) en op rol.

![Gebruikers]({{ '/assets/images/users.png' | relative_url }})

### Iemand toevoegen

- **Uitnodigen** (aanbevolen): vul het e-mailadres in en kies de rol(len). EventVOX maakt een uitnodigingslink; de
  persoon maakt daarmee zelf een account aan en kiest zijn eigen wachtwoord. Heeft diegene al een EventVOX-account
  (bij een andere organisatie), dan accepteert hij de uitnodiging met dat account. Open uitnodigingen staan onder de
  lijst; je kunt ze intrekken of een nieuwe link maken. Moet iemand maar een tijdje mee kunnen kijken, vul dan ook
  **Toegang tot en met** in (zie [Tot een datum](#tot-een-datum)). Per e-mailadres gaan er hoogstens 3 uitnodigingen per uur uit
  (een nieuwe link telt mee), en vanuit je organisatie samen 100 per uur.
- **Nieuwe gebruiker**: je maakt het account zelf aan, met een wachtwoord. Vul je een e-mailadres in, dan krijgt de
  persoon eerst een bevestigingslink op dat adres: pas als hij die opent (ingelogd met dit account) gaat het adres in.
  Tot die tijd staat het bij de gebruiker als *wacht op bevestiging* en krijgt hij nog geen mails van EventVOX, ook
  geen wachtwoordreset. Hetzelfde geldt als je het e-mailadres van een bestaande gebruiker wijzigt. Zo kan niemand
  andermans e-mailadres aan een account koppelen. Webshopkopers wijzigen hun adres zelf in de webshop.

### De pagina van een gebruiker

Op de pagina van een gebruiker:

- zie en wijzig je de gegevens;
- **wijs je rollen toe** (vast, of [tot een datum](#tot-een-datum)) en haal je ze weg. Onder elke rol staat waar hij vandaan
  komt: *Via ticket …* (een tickettype dat de rol geeft, met een link naar het ticket en eventueel *verloopt met het
  abonnement*), *Gegeven door …* of *Sinds …*;
- geef je iemand **toegang tot een datum** (zie [Tot een datum](#tot-een-datum));
- stel je **tijdelijk te activeren rollen** in (zie [Tijdelijke rechten](#tijdelijke-rechten));
- maak je een **resetlink** als iemand zijn wachtwoord kwijt is;
- verwijder je **apparaten** (telefoon kwijt) of **passkeys**, en zet je de **inlogcode-app** uit;
- log je iemand **overal uit**;
- maak je iemand vrijwilliger, of ga je naar de vrijwilligerspagina;
- vraag je met **Gegevens opvragen** op wat je organisatie van dit account heeft (zie
  [Inzage- en verwijderverzoek]({{ '/deelnemers-en-bestellingen/#inzage--en-verwijderverzoek-avg' | relative_url }})).

### Tot een datum

Iedere rol kan tot een datum gelden, en iemands hele toegang tot je organisatie ook. Handig voor een accountant die
de cijfers van één jaar nakijkt, een externe partij, een stagiair of een hulp voor één seizoen: je hoeft er niet aan te
denken om het later weer weg te halen.

- **Een rol tot een datum**: kies bij *Rol toewijzen* ook een datum bij **Tot en met**. Bij een rol die iemand al heeft,
  klik je op **Einddatum**: wijzig de datum, of maak het veld leeg (dan geldt de rol weer zonder einde). De dag na die
  datum vervalt de rol vanzelf; de andere rollen blijven.
- **Toegang tot een datum**: op de pagina van de gebruiker bij **Toegang tot**, of meteen in de uitnodiging. De dag
  erna is de persoon geen lid meer van je organisatie: alle rollen vervallen en is hij vrijwilliger, dan wordt dat
  beëindigd, net als bij verwijderen. Het account zelf blijft bestaan (hij kan ook bij andere organisaties horen).
  Dit mag alleen wie gebruikers mag verwijderen.
- In **Organisatie → Gebruikers** staat de datum achter de naam, en met het filter *Toegang: Tot een datum* zie je
  alleen wie een einddatum heeft.
- Beide staan in het logboek: wanneer je de datum zet en wanneer de rol of de toegang vervalt.

![Een rol en de toegang tot een datum]({{ '/assets/images/gebruiker-tot-datum.png' | relative_url }})

{: .let_op }
De laatste vaste beheerder (rol **admin** zonder einddatum) kan geen einddatum krijgen: zo blijft er altijd iemand die
de organisatie kan beheren. Iets anders dan [Tijdelijke rechten](#tijdelijke-rechten): daar zet iemand zelf een rol
voor een paar uur aan, met een reden en een tweede stap.

## Rollen

{: .rechten }
**Rechten:** `roles:read`{: .recht } om ze te zien; `roles:create`{: .recht } `roles:update`{: .recht } `roles:delete`{: .recht } om ze te beheren. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Een **rol** is een set rechten, zoals "Kassa", "Planner" of "Scanner". Een gebruiker kan meer rollen hebben; de rechten
tellen bij elkaar op. Ga naar **Organisatie → Rollen**.

![Rollen]({{ '/assets/images/roles.png' | relative_url }})

Op de pagina van een rol zie je bij **Gebruikers met deze rol** per gebruiker de **herkomst**: *via ticket …* (met
*verloopt met het abonnement* als dat zo is ingesteld), *tijdelijk tot …*, of *gegeven door …*. Met de keuze rechtsboven
toon je alleen wie de rol via een ticket, met de hand of tijdelijk heeft. De herkomst gaat ook mee in de export.

Er zijn twee soorten rollen:

- **Beheer**: rollen met rechten in de beheeromgeving. Je kiest per onderdeel (events, tickets, scans, vrijwilligers,
  roosters, mailings, …) wat de rol mag: *lezen*, *aanmaken*, *wijzigen*, *verwijderen*.
- **Publiek**: voor webshopkopers. Een publieke rol heeft geen rechten in de beheeromgeving, maar je kunt er
  tickettypes aan koppelen, bijvoorbeeld een ledenprijs voor de rol "Leden". De standaardrol *publiek* krijgt elke
  nieuwe koper.

Elke organisatie heeft de rollen **admin** (alle rechten) en **user** (de basis).

### Tweede stap verplicht

Een rol met veel rechten (de penningmeester, iemand die terugbetaalt of alles mag) wil je extra beveiligen. Zet bij de
rol **Tweede stap verplicht** aan. De rol geeft dan zijn rechten alleen aan wie heeft ingelogd met een tweede stap: een
passkey, goedkeuren op de telefoon of een code uit een inlogcode-app. Wie alleen met een wachtwoord of een inloglink
inlogt, krijgt de rechten van die rol niet (de rechten van zijn andere rollen wel).

![Tweede stap verplicht]({{ '/assets/images/rol-tweede-stap.png' | relative_url }})

In de lijst met rollen staat zo'n rol met het label **tweede stap**. Wie de rol heeft maar zonder tweede stap is
ingelogd, ziet bovenaan elke pagina een melding met een knop **Inlogmethodes**: daar stelt hij een passkey of een
inlogcode-app in. Daarna opnieuw inloggen, en de rechten zijn er.

{: .note }
Deze instelling zelf wijzigen kan alleen wie met een tweede stap is ingelogd. Zo kan niemand met alleen een gestolen
wachtwoord de beveiliging uitzetten. Een publieke rol (webshop) heeft geen rechten, dus ook geen tweede stap.

### Rechtenoverzicht

Met **Rechtenoverzicht** rechtsboven op Rollen zie je alles in één tabel: per onderdeel wat elke beheerrol mag
(*alles*, de acties zoals *lezen* of *wijzigen*, of —), en daaronder per rol wie hem nu heeft (bij een tijdelijke rol
tot wanneer). Publieke rollen staan onderaan met alleen hun aantal. Met **Printen** neem je het mee naar een
overleg, bijvoorbeeld om eens per jaar na te lopen of iedereen nog de goede rechten heeft.

**Een rol verwijderen** kan alleen als niemand hem meer heeft en hij niets afschermt: bepaalt de rol wie een tickettype
mag kopen of wie een taak in een rooster mag nemen, dan noemt EventVOX welke. Haal de rol daar eerst weg; anders zou dat
tickettype of die taak ineens voor iedereen open staan.

{: .tip }
Geef mensen alleen de rechten die ze nodig hebben. Een scanner bij de ingang heeft genoeg aan *scans aanmaken*; een
planner aan *roosters* en *planning*.

Een paar rechten om te kennen:

| Recht | Wat het geeft |
|:------|:--------------|
| **Scans: aanmaken** | Scannen bij een checkpoint. |
| **Tags: aanmaken** | Tags uitgeven op het scanscherm. |
| **EHBO-terminals: wijzigen** | Een terminal de soort *EHBO* geven, en *Offline EHBO-gegevens* aanzetten. |
| **Planning: lezen / wijzigen** | Het rooster met beschikbaarheid zien en vrijwilligers inplannen. |
| **Gevoelige antwoorden: lezen** | Antwoorden op gevoelige vragen in vragenlijsten zien. |
| **Betaalinstellingen: wijzigen** | Betaalmethodes van de webshop wijzigen en koppelen. |

## Rechten per menu-item

Welk recht je nodig hebt om een menu-item te zien, en wat je er met meer rechten kunt (zoals de backend het controleert). Een recht staat hier als
`onderdeel:actie`{: .recht }; in het rollenscherm is dat de rij van het onderdeel en de kolom van de actie, bijvoorbeeld
`events:create`{: .recht } is *Evenementen* × *aanmaken*. Een menu-item staat er bovendien alleen als de module aan staat.

| Menu-item | Zien | Meer met |
|:----------|:-----|:---------|
| Dashboard | – | Iedereen; je ziet alleen de tegels waarvoor je de rechten hebt |
| Scannen | `scans:create`{: .recht } | `tags:create`{: .recht } tags uitgeven |
| Kassa | `pos:create`{: .recht } | `pos:update`{: .recht } een verkoop terugdraaien, retour, het dagoverzicht en de dagafsluiting, combinaties beheren, `tags:create`{: .recht } bandjes koppelen na de verkoop, `tags:update`{: .recht } een bandje vervangen |
| Voor mij (Mijn rooster, Beschikbaarheid, Mijn vragenlijsten) | – | Iedereen met de module |
| Events → Events | `events:read`{: .recht } | `events:create`{: .recht } `events:update`{: .recht } `events:delete`{: .recht }; tickettypes: `ticket_types:create`{: .recht } `ticket_types:update`{: .recht } `ticket_types:delete`{: .recht }; tickets uitgeven: `orders:create`{: .recht } |
| Events → Deelnemers | `tickets:read`{: .recht } | `users:update`{: .recht } `tickets:update`{: .recht } `tags:create`{: .recht } |
| Events → Tickets | `tickets:read`{: .recht } (ook de EHBO-lijst van een event) | `tickets:update`{: .recht } |
| Events → Logboek event | `incidents:read`{: .recht } | `incidents:create`{: .recht } een melding en een notitie; `incidents:update`{: .recht } wijzigen, sluiten en weer openen; `incidents:delete`{: .recht } verwijderen |
| Events → Noodbericht | `emergency:read`{: .recht } | `emergency:create`{: .recht } versturen en beëindigen |
| Abonnementen | `subscriptions:read`{: .recht } | `subscriptions:create`{: .recht } `subscriptions:update`{: .recht } `subscriptions:delete`{: .recht } |
| Vragenlijsten | `surveys:read`{: .recht } | `surveys:create`{: .recht } `surveys:update`{: .recht } `surveys:delete`{: .recht }; antwoorden: `survey_answers:read`{: .recht } `survey_answers:update`{: .recht }; gevoelige vragen: `survey_sensitive:read`{: .recht } `survey_sensitive:update`{: .recht } |
| Toegang en scannen → Checkpoints | `checkpoints:read`{: .recht } | `checkpoints:create`{: .recht } `checkpoints:update`{: .recht } `checkpoints:delete`{: .recht } |
| Toegang en scannen → Tags | `tags:read`{: .recht } | `tags:create`{: .recht } `tags:update`{: .recht } `tags:delete`{: .recht } |
| Toegang en scannen → Terminals | `terminals:read`{: .recht } | `terminals:create`{: .recht } `terminals:update`{: .recht } `terminals:delete`{: .recht } (ook groepen, sluiten en openen); EHBO en Offline EHBO-gegevens: `info_terminals:update`{: .recht } |
| Toegang en scannen → Controlekamer | `terminals:read`{: .recht } | – |
| Toegang en scannen → Terminal-tags | `terminals:read`{: .recht } of `checkpoints:read`{: .recht } | `checkpoints:update`{: .recht } tags met alleen een checkpoint; `terminals:update`{: .recht } tags met een soort (EHBO ook `info_terminals:update`{: .recht }) |
| Webshop → Webshop | `webshop:read`{: .recht } of `payment_settings:read`{: .recht } | `webshop:update`{: .recht } (ook logo en huisstijl); betaalmethodes: `payment_settings:update`{: .recht } |
| Webshop → Kortingscodes | `discount_codes:read`{: .recht } | `discount_codes:create`{: .recht } `discount_codes:update`{: .recht } `discount_codes:delete`{: .recht } |
| Webshop → Producten | `products:read`{: .recht } | `products:create`{: .recht } `products:update`{: .recht } `products:delete`{: .recht } |
| Webshop → Productuitgifte | `products:read`{: .recht } | `products:update`{: .recht } uitgeven |
| Webshop → Bezoekersgedeelte | – | Iedereen |
| Kassabeheer → Kassamedewerkers | `pos:update`{: .recht } | Kassapassen maken en intrekken |
| Kassabeheer → Combinaties | `pos:update`{: .recht } | Combinatieprijzen maken en wijzigen |
| Kassabeheer → Kassaverkopen | `pos:create`{: .recht } | `pos:update`{: .recht } een verkoop terugdraaien, retour, de dagafsluiting |
| Financiën → Bestellingen | `orders:read`{: .recht } | `orders:update`{: .recht } (als betaald markeren, annuleren); terugbetalen: `orders:refund`{: .recht } |
| Financiën → Facturen | `orders:read`{: .recht } | – |
| Financiën → Betalingen | `orders:read`{: .recht } | – |
| Vrijwilligers → Vrijwilligers | `employees:read`{: .recht } | `employees:create`{: .recht } `employees:update`{: .recht } `employees:delete`{: .recht }; VOG: `vogs:read`{: .recht } `vogs:create`{: .recht } `vogs:update`{: .recht } `vogs:delete`{: .recht }; `roles:assign`{: .recht } |
| Vrijwilligers → Vrijwilligersaanmeldingen | `employees:read`{: .recht } | `employees:create`{: .recht } `roles:assign`{: .recht } aannemen |
| Vrijwilligers → Jonge vrijwilligers | `young_volunteers:read`{: .recht } | `young_volunteers:update`{: .recht } beschikbaarheid doorgeven |
| Vrijwilligers → Roosters | `schedules:read`{: .recht } | `schedules:create`{: .recht } `schedules:update`{: .recht } `schedules:delete`{: .recht }; inplannen: `schedule_planning:read`{: .recht } `schedule_planning:update`{: .recht } |
| Logistiek → Pick-Up | `pickups:read`{: .recht } | `pickups:create`{: .recht } `pickups:update`{: .recht } `pickups:delete`{: .recht } |
| Logistiek → Materiaal | `equipment:read`{: .recht } | `equipment:create`{: .recht } de balie (uitgeven en innemen); `equipment:update`{: .recht } materiaal toevoegen en wijzigen; `equipment:delete`{: .recht } verwijderen |
| Checklists | – | Iedereen met de module (de checklists van je rollen); alle checklists: `checklists:read`{: .recht }; `checklists:create`{: .recht } `checklists:update`{: .recht } `checklists:delete`{: .recht } |
| Communicatie → Mailings | `mailings:read`{: .recht } of `mailing_sends:read`{: .recht } | `mailings:create`{: .recht } `mailings:update`{: .recht } `mailings:delete`{: .recht }; versturen: `mailing_sends:create`{: .recht } |
| Communicatie → Mailboxen | – | Iedereen met de module (de mailboxen van je rollen); alle mailboxen: `mailboxes:read`{: .recht }; `mailboxes:create`{: .recht } `mailboxes:update`{: .recht } `mailboxes:delete`{: .recht } |
| Communicatie → Nieuws | `news:read`{: .recht } | `news:create`{: .recht } `news:update`{: .recht } `news:delete`{: .recht } |
| Communicatie → Notificaties | `notification_templates:read`{: .recht } | `notification_templates:update`{: .recht } |
| Sponsoring → Sponsoren | `sponsors:read`{: .recht } | `sponsors:create`{: .recht } `sponsors:update`{: .recht } `sponsors:delete`{: .recht } |
| Sponsoring → Schermen | `screen_messages:read`{: .recht } of `sponsors:read`{: .recht } | `screen_messages:create`{: .recht } `screen_messages:update`{: .recht } `screen_messages:delete`{: .recht } |
| Rapportages → Verkoop | `orders:read`{: .recht } | – |
| Rapportages → Verkoop vergelijken | `orders:read`{: .recht } | – |
| Rapportages → Herkomst | `orders:read`{: .recht } | – |
| Rapportages → Scans | `scans:read`{: .recht } | – |
| Rapportages → Binnenkomst | `scans:read`{: .recht } | – |
| Rapportages → Scans vergelijken | `scans:read`{: .recht } | – |
| Rapportages → Rol en abonnement | `roles:read`{: .recht } en `subscriptions:read`{: .recht } | – |
| Rapportages → Vrijwilligers | `employees:read`{: .recht } | – |
| Rapportages → Activiteit | `logs:read`{: .recht } | – |
| Organisatie → Status | Eén van `webshop:read`{: .recht }, `mailboxes:read`{: .recht }, `mailings:read`{: .recht }, `orders:read`{: .recht }, `terminals:read`{: .recht }, `webhooks:read`{: .recht } | Je ziet alleen de onderdelen van je rechten |
| Organisatie → Gebruikers | `users:read`{: .recht } | `users:create`{: .recht } `users:update`{: .recht } `users:delete`{: .recht }; rollen: `roles:assign`{: .recht } `roles:revoke`{: .recht } |
| Organisatie → Rollen | `roles:read`{: .recht } | `roles:create`{: .recht } `roles:update`{: .recht } `roles:delete`{: .recht } |
| Organisatie → Tijdelijke rechten | – | Wie een rol tijdelijk mag activeren |
| Organisatie → API-tokens | `api_tokens:create`{: .recht } of `api_tokens:manage`{: .recht } | `api_tokens:manage`{: .recht }: applicatie-accounts en alle tokens van de organisatie |
| Organisatie → Webhooks | `webhooks:read`{: .recht } | `webhooks:manage`{: .recht } |
| Organisatie → Telefoonboek | `users:read`{: .recht } | `users:update`{: .recht } |
| Organisatie → Logboek | `logs:read`{: .recht } | – |
| Organisatie → Bewaartermijn | `tenants:read`{: .recht } | `tenants:update`{: .recht } |
| Organisatie → Exporteren | De rol **admin** | – |
| Platform → Tenants | – | Iedereen (je eigen organisaties); logo en huisstijl zonder webshop: `tenants:update`{: .recht } |

## Tijdelijke rechten

Sommige rechten heb je niet elke dag nodig, bijvoorbeeld admin-rechten. Een beheerder kan een rol **tijdelijk te
activeren** maken voor een gebruiker (op de pagina van de gebruiker). Die gebruiker activeert de rol dan zelf, wanneer
nodig, bij **Organisatie → Tijdelijke rechten**: met een reden en voor een beperkte tijd. Daarna vervalt de rol
vanzelf.

Activeren bevestig je met je **passkey**, zonder passkey op een ander gekoppeld apparaat, of met de code uit je
[inlogcode-app]({{ '/aan-de-slag/#een-inlogcode-app-instellen' | relative_url }}). Zolang een tijdelijke rol
actief is, staat er bovenaan een balk met **Nu beëindigen**. Haalt een beheerder de rol weg uit de tijdelijk te
activeren rollen terwijl hij actief is, dan stopt hij meteen.

## API-tokens

{: .rechten }
**Rechten:** `api_tokens:create`{: .recht } voor je eigen tokens; `api_tokens:manage`{: .recht } ook voor applicatie-accounts en alle tokens van de organisatie. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Met **Organisatie → API-tokens** koppel je andere software aan EventVOX, zoals een eigen app, een script of een
AI-assistent.

- **Nieuw token**: een naam, de geldigheid (30, 90 of 180 dagen of 1 jaar) en de rechten: al je eigen rechten, of een
  keuze daaruit. Het token staat **één keer** in beeld: kopieer het meteen.
- Een token werkt alleen in deze organisatie en kan nooit meer dan jij.
- Met het recht *API-tokens beheren* maak je ook **applicatie-accounts**: accounts voor een koppeling, die niet kunnen
  inloggen en hun rechten via rollen krijgen.

- **Wachtwoord gewijzigd of gereset?** Dan vervallen alle tokens en gekoppelde AI-assistenten van dat account. Gebruik
  voor een koppeling die moet blijven werken (zoals een telefoonboek of een vaste AI-koppeling) daarom liever een
  applicatie-account: dat heeft geen wachtwoord, dus zijn tokens vervallen niet.

{: .let_op }
Behandel een token als een wachtwoord. Trek een token in zodra het niet meer nodig is.

### De API-documentatie

Alles wat je via de API kunt, staat in de **[API-documentatie](https://api.eventvox.nl/){:target="_blank"}**. Daar
zie je per onderdeel (events, tickets, deelnemers, roosters, vrijwilligers, …) welke aanvragen er zijn, wat je
meestuurt en wat je terugkrijgt.

- **Uitproberen:** klik rechtsboven op **Authorize**, plak je token (zonder het woord *Bearer*) en kies bij een aanvraag
  **Try it out**. Let op: wat je daar uitvoert, gebeurt echt in je organisatie. Gebruik voor proberen een token met
  alleen leesrechten.
- **Voor ontwikkelaars:** de technische beschrijving staat als OpenAPI-bestand op
  [api.eventvox.nl/openapi.json](https://api.eventvox.nl/openapi.json){:target="_blank"}. Dat kun je inladen in
  bijvoorbeeld Postman of een codegenerator.

Zo gebruik je een token in je eigen software:

```bash
curl -H "Authorization: Bearer evx_..." https://api.eventvox.nl/events
```

- Het token werkt alleen in je eigen organisatie; die hoef je niet mee te sturen.
- Per token kun je maximaal 300 aanvragen per minuut doen.
- Sommige dingen kunnen bewust niet met een token, zoals inloggen, wachtwoorden, betaalkoppelingen, de webshop van
  kopers en het beheren van API-tokens zelf.

{: .info }
Bij elk token zie je op **Organisatie → API-tokens** wanneer het voor het laatst is gebruikt en hoeveel aanvragen het
deed. Zo zie je meteen of een koppeling nog werkt.

## AI-koppeling (MCP)

Met de AI-koppeling kan een AI-assistent, zoals Claude, vragen over je organisatie beantwoorden: "hoeveel tickets zijn
er verkocht voor de Kerstmarkt?", "wie staat zaterdag op het rooster?" of "welke vragenlijsten zijn nog niet
ingevuld?". De koppeling werkt via het MCP-protocol en kan alleen **lezen**: de assistent kan nooit iets wijzigen.

![AI-koppeling]({{ '/assets/images/mcp.png' | relative_url }})

- De koppeling is een **module**: [neem contact met ons op]({{ '/contact/' | relative_url }}) om *AI-koppeling (MCP)* aan te zetten. Daarna staat bij
  **Organisatie → API-tokens** een kaart met het adres en hoe je de assistent koppelt.
- Koppelen kan op twee manieren: **door in te loggen** (het makkelijkst, zie hieronder), of met een **eigen token**.
- De assistent ziet events, verkoop (ook van vandaag), aanwezigheid, rapportages, roosters en hun bezetting, het aantal
  diensten per vrijwilliger, de voortgang van Pick-Up rondes en checklists, de drukte bij de checkpoints en de
  terminals, en de totalen van vragenlijsten, binnen jouw leesrechten (of die van het token). Vraag bijvoorbeeld "hoe
  druk is het nu bij de ingang?", "welke diensten zijn zaterdag nog niet gevuld?" of "hoeveel shirts zijn er nog niet
  uitgereikt?".
- Ook: de **kassa** per dag (omzet per kassa en betaalmethode, retouren, kas tellen met het verschil, wat in de wacht
  staat), **kortingscodes** (hoe vaak gebruikt en hoeveel korting), de **voorraad** van producten, **facturen** (ook
  sponsorfacturen die nog open of te laat zijn), de **btw** per tarief, **sponsoren** per jaar, **abonnementen** (wie
  binnenkort afloopt), **fysieke tickets** per reeks en **mailings** (de aantallen per verzending en hoeveel adressen
  worden overgeslagen, en hoeveel ontvangers zich via een mailing afmeldden). De **verkoop van vandaag** en een
  rapport over een periode vergelijkt hij met **vorig jaar**, en de kassa geeft hij ook **per uur**. Vraag bijvoorbeeld "hoe ging de kassa gisteren, klopte de kas?", "welke actie deed het het
  best?", "verkopen we meer dan vorig jaar?", "wanneer was het het drukst aan de bar?", "welke sponsorfacturen staan nog open?", "hoeveel btw over dit kwartaal?" of "wat moet ik vandaag nog
  regelen?" (dan noemt hij ook een bonprinter die uit staat, uitverkochte producten en een kassa zonder kas tellen).
- **Nooit**: antwoorden op gevoelige vragen, VOG's, de tekst of ontvangers van mails, contactgegevens of geboortedata.
- Elke vraag van de assistent staat in het [logboek](#logboek).

{: .let_op }
Wat de assistent leest, gaat naar de dienst achter die assistent. Spreek binnen je organisatie af of dat mag, en geef
het token alleen de onderdelen die nodig zijn.

### Koppelen door in te loggen

{: .rechten }
**Rechten:** `api_tokens:create`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Zo koppel je Claude (Claude Desktop, claude.ai of de Claude-app) of een andere assistent die connectors ondersteunt,
zonder een token te kopiëren:

1. Open in de assistent de instellingen voor **connectors** en voeg een eigen connector toe (in Claude:
   **Instellingen → Connectors → Custom connector**; de naam kan per versie verschillen).
2. Vul het adres van de koppeling in: `https://api.eventvox.nl/mcp`. Het staat ook op de kaart bij
   **Organisatie → API-tokens**.
3. De assistent stuurt je naar EventVOX. Log in zoals je gewend bent.
4. Je ziet welke app toegang vraagt en wat hij mag: **alleen lezen**. Vink de **organisatie** aan, of meerdere als je
   bij meer organisaties hoort, en klik op **Toestaan**. De koppeling geldt alleen voor de aangevinkte organisaties.
5. Je gaat terug naar de assistent; de koppeling werkt nu. Vraag bijvoorbeeld: *"Hoeveel tickets zijn er verkocht
   voor de Kerstmarkt?"*

Zie je bij stap 4 dat je nergens kunt koppelen, dan staat de module AI-koppeling uit, of mag je geen API-tokens maken.

**Meer organisaties in één koppeling:** de assistent leest per vraag één organisatie. De bovenste aangevinkte is de
standaard; noem in je vraag de andere organisatie als je die bedoelt (*"Hoeveel tickets heeft Vereniging Zuid
verkocht?"*). Elk antwoord zegt over welke organisatie het gaat, en gegevens van verschillende organisaties komen nooit
in één antwoord. Elke vraag staat in het logboek van de organisatie die werd gelezen. Staat de AI-koppeling in een
organisatie later uit, of mag je daar geen API-tokens meer maken, dan leest de assistent die organisatie niet meer.

**Intrekken:** bij **Organisatie → API-tokens** staan onder *Gekoppelde AI-assistenten* je koppelingen, met wanneer ze
voor het laatst zijn gebruikt en voor welke organisaties ze gelden. Met **Intrekken** kan de assistent meteen niets meer
lezen. Trek je een koppeling in vanuit een organisatie die niet de standaard van die koppeling is, dan gaat alleen die
organisatie eruit; de andere blijven gekoppeld. Een beheerder
(`api_tokens:manage`{: .recht }) ziet en beheert de koppelingen van iedereen in de organisatie. Wijzig je je wachtwoord
via een resetlink, dan vervallen je koppelingen ook.

**Limieten:** een gekoppelde assistent kan hooguit **60 verzoeken per minuut** en **2.000 per dag** doen. Dat is ruim
voor gewoon gebruik en houdt een assistent tegen die in een lus raakt. Is de daglimiet bereikt, dan kan de assistent
de volgende dag weer verder. In de lijst zie je per assistent het aantal verzoeken van vandaag en van de laatste 30
dagen. Je kunt per organisatie hooguit 10 assistenten koppelen.

{: .let_op }
Sta alleen een app toe die je zelf hebt toegevoegd. Krijg je het toestemmingsscherm te zien zonder dat je daar zelf om
vroeg, kies dan **Weigeren**.

### Koppelen met een eigen token

Voor Claude Code, eigen scripts, of als een assistent geen connectors ondersteunt. Maak een token met **alleen lezen**:
kies bij de rechten **Alles lezen**, of alleen de onderdelen die nodig zijn. Een token met andere rechten werkt niet voor
de koppeling. Zulke tokens krijgen het label **MCP**. Gebruik het liefst een applicatie-account, zodat de koppeling niet
aan een persoon hangt. De assistent stuurt bij elke vraag je token mee.

**Claude Code** (in de terminal): één opdracht. De kaart bij API-tokens geeft hem kant-en-klaar, met je token erin.

```bash
claude mcp add --transport http eventvox https://api.eventvox.nl/mcp --header "Authorization: Bearer evx_..."
```

**Claude Desktop** (Windows en Mac) met een token: via het configuratiebestand, met het hulpprogramma *mcp-remote* dat
het token meestuurt. Koppelen door in te loggen (hierboven) is eenvoudiger.

1. Installeer [Node.js](https://nodejs.org/){:target="_blank"} (de LTS-versie), als dat nog niet op de computer staat.
2. Open in Claude Desktop **Instellingen → Developer → Edit Config**. Dat opent het bestand
   `claude_desktop_config.json`. Op Windows staat het in `%APPDATA%\Claude\` (geïnstalleerd via de Microsoft Store:
   in `%LOCALAPPDATA%\Packages\Claude_...\LocalCache\Roaming\Claude\`), op een Mac in
   `~/Library/Application Support/Claude/`. Gebruik bij twijfel gewoon **Edit Config**: die opent altijd het juiste
   bestand.
3. Zet dit erin (staat er al iets in `mcpServers`, voeg dan alleen het blok `"eventvox"` toe) en vervang `evx_...`
   door je token:

   ```json
   {
     "mcpServers": {
       "eventvox": {
         "command": "npx",
         "args": [
           "-y", "mcp-remote", "https://api.eventvox.nl/mcp",
           "--header", "Authorization:${AUTH_HEADER}"
         ],
         "env": {
           "AUTH_HEADER": "Bearer evx_..."
         }
       }
     }
   }
   ```

4. Sla het bestand op, sluit Claude Desktop helemaal af (ook in het systeemvak) en start het opnieuw. Bij de knop voor
   tools in een nieuw gesprek staat dan **eventvox**.

Vraag daarna bijvoorbeeld: *"Hoeveel tickets zijn er verkocht voor de Kerstmarkt?"*

{: .let_op }
Het token staat leesbaar in het configuratiebestand. Gebruik daarom een token met alleen leesrechten, het liefst van
een applicatie-account, en trek het in als de computer niet meer gebruikt wordt voor de koppeling.

## Webhooks

{: .rechten }
**Rechten:** `webhooks:read`{: .recht } om ze en hun afleveringen te zien; `webhooks:manage`{: .recht } om ze te maken, te testen, te wijzigen en te verwijderen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Met **Organisatie → Webhooks** laat je een ander systeem meteen weten wat er gebeurt, zonder dat het zelf steeds hoeft
te vragen. Bijvoorbeeld: een betaalde bestelling naar je boekhouding, een nieuwe vrijwilliger in een spreadsheet via
Zapier of Make, of een scan naar je eigen dashboard.

1. Klik op **Nieuwe webhook**. Geef een naam, het adres (URL) dat het andere systeem je geeft (alleen `https://`) en
   kies wanneer:
   - **Bestelling betaald**: webshop, kassa en bestellingen die je zelf maakt;
   - **Bestelling geannuleerd**: ook een bestelling die niet op tijd betaald is;
   - **Ticket gescand**: elke scan bij een ingang, ook geweigerd of offline;
   - **Aanmelding vrijwilliger**: iemand meldt zich aan via de webshop.
2. Je krijgt een **geheim** (begint met `whsec_`). Kopieer het naar het andere systeem: je ziet het maar één keer.
3. Klik op **Test**: EventVOX stuurt meteen een proefbericht en laat zien of het aankwam.

Daarna gaat alles wat er gebeurt meestal binnen een minuut naar het adres. Alleen wat gebeurt na het maken (of na het
aanvinken van een gebeurtenis) gaat mee, niet wat er al was.

![Webhooks]({{ '/assets/images/webhooks.png' | relative_url }})

- **Afleveringen**: wat er de afgelopen 30 dagen is verstuurd, met het antwoord van het andere systeem. Kwam iets niet
  aan, dan probeert EventVOX het opnieuw na 1, 5 en 15 minuten, 1, 3, 6 en 12 uur en een dag. Met **Opnieuw** verstuur
  je het meteen.
- Lukt het **50 keer op rij** niet, dan gaat de webhook uit. Zet hem weer **aan** (via het menu met de drie puntjes)
  als het andere systeem weer werkt: wat bleef liggen, gaat dan alsnog.
- In hetzelfde menu: **Wijzigen**, **Nieuw geheim** (het oude werkt dan meteen niet meer) en **Verwijderen**.
- Een webhook stuurt alleen wat de maker zelf mag zien: bestellingen met het recht om bestellingen te lezen, scans met
  het recht om scans te lezen, aanmeldingen met het recht om vrijwilligers te lezen. Verliest de maker dat recht, dan
  stopt die gebeurtenis.
- Per organisatie hoogstens 10 webhooks. Een API-token kan geen webhooks maken of wijzigen.
- **Test** en **Opnieuw** hoogstens 10 keer per minuut per webhook; daarna even wachten.
- Het adres kan een geheime sleutel bevatten (zoals bij Zapier). Wie webhooks alleen mag **zien**, ziet daarom alleen
  waar het heen gaat, bijvoorbeeld `https://hooks.zapier.com/…`; het hele adres zie je met `webhooks:manage`{: .recht }.
- Wijzig je het adres of de gebeurtenissen, dan word jij de maker: de webhook stuurt vanaf dan wat jíj mag zien.
  Alleen de naam wijzigen verandert de maker niet.
- Reageert een systeem niet, dan houdt dat de andere webhooks niet op: EventVOX probeert het later opnieuw en gaat
  intussen door met de rest. Van een antwoord bewaart EventVOX hoogstens de eerste 64 kB.

![Afleveringen van een webhook]({{ '/assets/images/webhooks-afleveringen.png' | relative_url }})

### Voor wie het andere systeem bouwt

EventVOX stuurt een `POST` met JSON:

```json
{
  "id": "5d1c…",
  "event": "order.paid",
  "created_at": "2027-01-02 14:24:00",
  "tenant_uuid": "…",
  "data": { }
}
```

`data` is bij `order.paid` en `order.cancelled` de bestelling zoals de API hem geeft (met tickets en producten), bij
`ticket.scanned` het ticket, het event, het checkpoint en de uitslag, en bij `volunteer.applied` de naam, het
e-mailadres, het telefoonnummer en het bericht. De [API-documentatie](#de-api-documentatie) beschrijft alle velden
(onder *Webhooks*).

Controleer altijd dat een bericht echt van EventVOX komt. De headers:

| Header | Wat |
|---|---|
| `X-EventVOX-Event` | De gebeurtenis, zoals `order.paid` (`ping` bij een test) |
| `X-EventVOX-Delivery` | Het `id` van het bericht |
| `X-EventVOX-Timestamp` | Het moment van versturen (seconden sinds 1970) |
| `X-EventVOX-Signature` | `sha256=` en de HMAC-SHA256 van *timestamp*`.`*body* met het geheim |

In PHP bijvoorbeeld:

```php
$body = file_get_contents('php://input');
$expected = 'sha256=' . hash_hmac('sha256', $_SERVER['HTTP_X_EVENTVOX_TIMESTAMP'] . '.' . $body, $geheim);
if (!hash_equals($expected, $_SERVER['HTTP_X_EVENTVOX_SIGNATURE'] ?? '')
    || abs(time() - (int) $_SERVER['HTTP_X_EVENTVOX_TIMESTAMP']) > 300) {
    http_response_code(401);
    exit;
}
```

Antwoord met een status 200–299 binnen 10 seconden; anders komt het bericht later opnieuw. Daardoor kan hetzelfde
bericht soms twee keer komen: sla een `id` dat je al kent over. EventVOX volgt geen doorverwijzingen.

## Telefoonboek

{: .rechten }
**Rechten:** `users:read`{: .recht }; `users:update`{: .recht } om nummers te wijzigen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Heb je IP-telefoons van Yealink, dan kunnen die het telefoonboek van je organisatie uit EventVOX halen. Ga naar
**Organisatie → Telefoonboek**.

![Telefoonboek]({{ '/assets/images/phonebook.png' | relative_url }})

- Iedereen met een **beheerrol** en een telefoonnummer in zijn profiel staat er vanzelf in.
- Onder **Extra nummers** zet je nummers die geen gebruiker zijn, zoals een intercom of een leverancier. Klik
  **Opslaan** na een wijziging.

Zo stel je de telefoon in:

1. Maak bij [API-tokens](#api-tokens) een token met alleen het recht **Gebruikers: lezen**. Doe dat het liefst met een
   applicatie-account, zodat het token niet aan een persoon hangt.
2. Kopieer het adres van de pagina en zet het token erachter.
3. Vul dat adres op de telefoon in onder **Directory → Remote Phone Book**.

{: .let_op }
Het token staat in het adres op de telefoon. Trek het in als een telefoon weg is of gestolen wordt, en maak een nieuw
token voor de andere telefoons.

## Logo en huisstijl

Het logo, de accentkleur, het lettertype en de hoeken van je organisatie stel je in bij **Webshop → Webshop**, tabblad
**Huisstijl**: zie [Huisstijl]({{ '/webshop/#huisstijl' | relative_url }}). Daarvoor is `webshop:update`{: .recht } genoeg.

Heeft je organisatie de module Webshop niet, dan staan ze bij **Tenants**: klik bij je organisatie op **Bewerken**
(`tenants:update`{: .recht }). Het Pick-Up-formulier en de tickets gebruiken ze ook zonder webshop.

## Logboek

{: .rechten }
**Rechten:** `logs:read`{: .recht }. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

**Organisatie → Logboek** toont alles wat er in je organisatie gebeurt: wie wat wanneer deed. Filter op gebruiker,
periode en zoekterm. Klik bij een regel op **Bekijken** voor de details.

Op veel pagina's (een event, ticket, vrijwilliger, checkpoint, …) staat een link **Geschiedenis in het logboek**: die opent het
logboek met alleen wat over dat ene ding gaat.

## Bewaartermijn

{: .rechten }
**Rechten:** `tenants:read`{: .recht }; `tenants:update`{: .recht } om hem te wijzigen. [Alle rechten]({{ '/organisatie/#rechten-per-menu-item' | relative_url }})

Volgens de AVG bewaar je persoonsgegevens niet langer dan nodig. Bij **Organisatie → Bewaartermijn** kies je hoe lang
EventVOX ze na het laatste event bewaart: 1 tot 20 jaar.

Standaard is er **geen bewaartermijn**: er staat dan *Er is geen bewaartermijn ingesteld: persoonsgegevens blijven altijd
bewaard.* EventVOX wist dan niets vanzelf. Kies je organisatie een termijn, dan maakt EventVOX elke nacht anoniem:

- **deelnemers** waarvan elk event langer geleden is dan de termijn: de naam wordt *Geanonimiseerd*; geboortedatum,
  e-mail, telefoon en adres gaan weg, net als hun antwoorden op vragenlijsten;
- **adressen van Pick-Up-rondes** die langer geleden zijn (de plaats blijft, voor de statistieken);
- de naam en het telefoonnummer bij **uitgeleend materiaal** dat langer geleden is teruggebracht (het item en de
  uitleengeschiedenis blijven, met de naam *Geanonimiseerd*);
- de **gegevens van de koper** op bestellingen, pas na minstens 7 jaar (de fiscale bewaarplicht), ook als je termijn korter is.

Bestellingen, tickets en bedragen blijven staan, zodat de rapportages en de boekhouding blijven kloppen. Deelnemers die
nog een account in de webshop hebben, een lopend abonnement, of ook tickets bij een andere organisatie, blijven staan.

Kies je een termijn, dan zie je rechts meteen **Wat er nu zou gaan**: hoeveel deelnemers, adressen en bestellingen de
eerstvolgende nacht anoniem worden, nog vóór je opslaat. Bij **Opslaan** vraagt EventVOX eerst of je het zeker weet.
Onder **Laatste keer** staat wanneer er voor het laatst iets is geanonimiseerd, en hoeveel.

{: .let_op }
Anoniem maken kan niet ongedaan worden gemaakt. Twijfel je, begin dan met een ruime termijn; korter maken kan altijd nog.

Vraagt iemand zelf om inzage of verwijdering, dan hoef je niet op de bewaartermijn te wachten: zie
[Inzage- en verwijderverzoek]({{ '/deelnemers-en-bestellingen/#inzage--en-verwijderverzoek-avg' | relative_url }}).

## Alles exporteren

Wil je een kopie van alles van je organisatie, bijvoorbeeld om te bewaren of om over te stappen? Ga naar
**Organisatie → Exporteren** en klik op **Zip downloaden**. Je krijgt een zip met een spreadsheet (CSV, opent in Excel)
per onderdeel: evenementen, tickettypes, deelnemers, tickets, bestellingen, betalingen, facturen, producten, scans, de
gastenlijst, abonnementen, kortingscodes, accounts en hun rollen, rollen en rechten, vrijwilligers, diensten, het
[logboek van de events]({{ '/logboek-event/' | relative_url }}), sponsoren en materiaal. Er zit een LEESMIJ bij met uitleg.

![Alles exporteren]({{ '/assets/images/organisatie-exporteren.png' | relative_url }})

- Alleen wie de rol **admin** heeft, ziet dit menu-item en kan exporteren. Een API-token kan het niet.
- Hoogstens één keer per twee minuten; elke export komt in het [logboek](#logboek).
- Wachtwoorden, sleutels en betaalgegevens gaan niet mee.

{: .warning }
In de zip staan persoonsgegevens: namen, e-mailadressen en telefoonnummers. Bewaar hem veilig en deel hem niet zomaar.
