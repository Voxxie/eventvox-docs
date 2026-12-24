// Makes the manual's screenshots (assets/images/*.png) from the local demo (seed.js), with headless Edge.
//   node capture.js                  all screenshots
//   node capture.js events order     only these (file names without .png)
//   node capture.js --out <dir> ...  write somewhere else (to compare first)
// Every screenshot: file name, address, what to do before the photo, viewport and optionally a crop (an element).
'use strict';
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const APP = process.env.EVX_APP || 'http://localhost:8099';
const EDGE = process.env.EVX_BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PASSWORD = 'Vlietdorp!2026';
const SANNE = 'sanne';
const JULIA = 'julia.deboer@vlietdorp.example';
const LUCAS = 'lucas.bakker@vlietdorp.example';
const demo = JSON.parse(fs.readFileSync(path.join(__dirname, 'demo.json'), 'utf8'));
const T = demo.tenant_uuid;

const args = process.argv.slice(2);
let out = path.resolve(__dirname, '../../assets/images');
if (args[0] === '--out') { out = path.resolve(args[1]); args.splice(0, 2); }
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// --- Helpers used by the steps ----------------------------------------------------------------------------------
const click = async (page, selector) => { await page.waitForSelector(selector, { visible: true }); await page.click(selector); };
const clickText = async (page, selector, text) => {
    await page.waitForFunction((s, t) => [...document.querySelectorAll(s)].some((e) => e.textContent.includes(t) && e.offsetParent), {}, selector, text);
    await page.evaluate((s, t) => [...document.querySelectorAll(s)].find((e) => e.textContent.includes(t) && e.offsetParent).click(), selector, text);
};
// The terminals were paired by seed.js: a heartbeat now makes them online
const heartbeats = () => Promise.all((demo.terminalTokens || []).map((token, i) => fetch(`${process.env.EVX_API || 'http://localhost:8090'}/terminal/heartbeat`, {
    method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ version: '1.4.2', queue: 0, display_device: demo.terminalDisplays?.[i] ?? 'normal' }),
})));

// Each entry: name, url (relative to the app; ?t= is added), who (sanne, julia, lucas: shop), before(page), viewport,
// fullPage, element (crop: a selector), size (the final PNG size when the crop differs, e.g. a scaled modal)
const D = demo;
const firstOrder = () => D.orders[0].uuid;
const cardWith = (text) => async (page) => page.evaluate((t) => {
    const card = [...document.querySelectorAll('.card')].find((c) => c.querySelector('.card-header, .card-title, h2, h3')?.textContent.includes(t));
    if (card) card.setAttribute('data-shot', '1');
}, text);
// A card cropped to its first n list items (a phone screenshot longer than the screen would show the sticky top bar)
const firstItems = (title, n) => async (page) => {
    await cardWith(title)(page);
    await page.evaluate((k) => document.querySelectorAll('[data-shot] .list-group > li').forEach((li, i) => { if (i >= k) li.remove(); }), n);
};
// The demo has no mail server: not its warning on the webshop page
const noMailWarning = (p) => p.evaluate(() => document.querySelectorAll('.alert-warning').forEach((a) => { if (/mailbox van EventVOX/.test(a.textContent)) a.remove(); }));
const SHOTS = [
    // Aan de slag
    { name: 'dashboard', url: '', viewport: { width: 1280, height: 1460 } },
    { name: 'dashboard-pickup', url: '', element: '[data-shot]', before: cardWith('Pick-Up deze week') },
    // A favourite page: the star is yellow and the group Favorieten opens by itself
    { name: 'favorites', url: 'checkpoints' },
    { name: 'profile', url: 'profile' },
    // Evenementen en tickets
    { name: 'events', url: 'events' },
    { name: 'event-new', url: 'event' },
    { name: 'event', url: () => `event?uuid=${D.events.walk}` },
    { name: 'tickets', url: () => `tickets?event_uuid=${D.events.walk}` },
    // Fysieke tickets of the Zomerfeest (seed.js: a presale reeks with 37-40 ingetrokken, and vrijkaarten)
    { name: 'fysieke-tickets', url: () => `ticket-batches?ticket_type_uuid=${D.types.summer}`, viewport: { width: 1280, height: 900 } },
    { name: 'fysieke-tickets-intrekken', url: () => `ticket-batches?ticket_type_uuid=${D.types.summer}`, element: '.modal.show .modal-content', before: async (p) => {
        await click(p, `[data-batch-row="${D.batches.bakery}"] [data-revoke]`);
        await p.waitForSelector('.modal.show #r-from', { visible: true });
        await p.type('#r-from', '151');
        await p.type('#r-to', '200');
        await wait(400);
    } },
    // Scans one valid ticket (ingetrokken; again on a later run: "was al ingetrokken"), one ingetrokken and an unknown code
    { name: 'fysieke-tickets-scannen', url: () => `ticket-batches?ticket_type_uuid=${D.types.summer}`, element: '.modal.show .modal-content', before: async (p) => {
        await click(p, '[data-scan-revoke]');
        await p.waitForSelector('.modal.show #sr-code', { visible: true });
        for (const [i, code] of [D.batchCodes.revoked, 'K7QXM 2HDPA', D.batchCodes.valid].entries()) {
            await p.type('#sr-code', code);
            await p.keyboard.press('Enter');
            await p.waitForFunction((n) => document.querySelectorAll('.modal.show [data-result]').length === n, {}, i + 1);
        }
        // Not the camera's permission question nor focus rings in the picture
        await p.evaluate(() => document.activeElement?.blur());
        await wait(400);
    } },
    // Delen on the event page: link, QR code and embed code
    { name: 'event-share', url: () => `event?uuid=${D.events.xmas}`, viewport: { width: 1280, height: 1300 }, element: '.modal.show .modal-content', before: async (p) => {
        await click(p, '[data-share]'); await p.waitForSelector('.modal.show [data-qr] svg');
        // With a source chosen: its own link and QR code
        await p.select('.modal.show [data-bron]', 'poster-supermarkt');
        await p.waitForFunction(() => document.querySelector('#es-url')?.value.includes('bron=poster-supermarkt'));
        await wait(600);
    } },
    // Deelnemers en bestellingen
    { name: 'participants', url: 'participants' },
    { name: 'participant', url: () => `participant?uuid=${D.buyerParticipants[0][0]}` },
    { name: 'orders', url: 'orders' },
    { name: 'order', url: () => `order?uuid=${firstOrder()}` },
    { name: 'pos', url: 'pos', before: async (p) => {
        await p.type('[data-customer-search]', 'Anouk Smits');
        await click(p, '[data-pick="0"]');
        await wait(800);
        await click(p, `[data-add-ticket="${D.types.w10}"]`);
        await wait(300);
        await click(p, `[data-add-ticket="${D.types.w5}"]`);
        await wait(300);
        // The first ticket for the customer, the second for someone else (with a name)
        await (await p.$$('[data-line-participant]'))[0].select('self');
        await wait(200);
        const second = (await p.$$('[data-line-participant]'))[1];
        await second.select(await second.$$eval('option', (o) => o.find((x) => /Iemand anders/.test(x.textContent)).value));
        await wait(200);
        await p.click('[data-line-first]', { clickCount: 3 });
        await p.type('[data-line-first]', 'Daan');
        await p.click('[data-line-last]', { clickCount: 3 });
        await p.type('[data-line-last]', 'Smits');
        await click(p, `[data-add-product="${D.products.medal}"]`);
        await click(p, `[data-add-product="${D.products.medal}"]`);
        await click(p, '[data-method="cash"]');
        await p.type('[data-received]', '20');
        await p.evaluate(() => { document.activeElement.blur(); window.scrollTo(0, 0); });
    } },
    // Korting per regel: a rondje medailles with 25% off on that line, then the whole sale
    { name: 'kassa-korting-regel', url: 'pos', element: '.modal.show .modal-content', before: async (p) => {
        await clickText(p, 'button', 'Losse verkoop');
        await click(p, `[data-catalog] [data-add-product="${D.products.medal}"]`);
        await click(p, `[data-sale] .pos-line-tap[data-qty-product="${D.products.medal}"]`);
        await click(p, '[data-numpad-key="4"]');
        await click(p, '[data-numpad-discount="25"]');
        await wait(400);
    } },
    { name: 'kassa-korting-regel-verkoop', url: 'pos', element: '[data-sale]', before: async (p) => {
        await clickText(p, 'button', 'Losse verkoop');
        await click(p, `[data-catalog] [data-add-product="${D.products.medal}"]`);
        await click(p, `[data-catalog] [data-add-ticket="${D.types.xmas}"]`);
        await click(p, `[data-sale] .pos-line-tap[data-qty-product="${D.products.medal}"]`);
        await click(p, '[data-numpad-key="4"]');
        await click(p, '[data-numpad-discount="25"]');
        await wait(400);
        await click(p, '[data-numpad-ok]');
        await wait(1200);
        await p.evaluate(() => window.scrollTo(0, 0));
    } },
    // Kortingscodes: the list, and a new code for the Kerstmarkt's tickets
    { name: 'kortingscodes', url: 'discount-codes' },
    { name: 'kortingscode-nieuw', url: 'discount-codes', element: '.modal.show .modal-content', before: async (p) => {
        await click(p, '[data-new]');
        await p.waitForSelector('#dc-code', { visible: true });
        await wait(400);
        await p.type('#dc-code', 'LEDEN15');
        await p.type('#dc-description', 'Ledenkorting');
        await p.type('#dc-value', '15');
        await p.select('#dc-event', D.events.xmas);
        await p.waitForSelector('[data-dc-type]', { visible: true });
        await p.click('#dc-products');
        await p.type('#dc-per-account', '1');
        await wait(300);
    } },
    // Voorwaarden and unieke codes in the form (scrolled down), and the sponsors' unique codes
    { name: 'kortingscode-voorwaarden', url: 'discount-codes', element: '.modal.show .modal-content', before: async (p) => {
        await click(p, '[data-new]');
        await p.waitForSelector('#dc-min-cents', { visible: true });
        await wait(400);
        await p.type('#dc-code', 'GEZIN');
        await p.type('#dc-value', '10');
        await p.type('#dc-min-cents', '25');
        await p.type('#dc-min-tickets', '3');
        await p.evaluate(() => document.querySelector('.modal.show .modal-body').scrollTo(0, 99999));
        await wait(300);
    } },
    { name: 'kortingscode-unieke-codes', url: 'discount-codes', element: '.modal.show .modal-content', before: async (p) => {
        await click(p, `[data-code="${D.discountCodes.sponsor}"] [data-keys]`);
        await p.waitForSelector('[data-key]', { visible: true });
        await wait(500);
    } },
    // Kortingscode at the kassa: four medals and VRIENDEN10
    { name: 'kassa-kortingscode', url: 'pos', element: '[data-sale]', before: async (p) => {
        await clickText(p, 'button', 'Losse verkoop');
        await click(p, `[data-catalog] [data-add-product="${D.products.medal}"]`);
        await click(p, `[data-catalog] [data-add-ticket="${D.types.xmas}"]`);
        await click(p, '[data-code-open]');
        await p.type('[data-code-input]', 'vrienden10');
        await click(p, '[data-code-apply]');
        await p.waitForSelector('[data-code-line]', { visible: true });
        await wait(500);
        await p.evaluate(() => window.scrollTo(0, 0));
    } },
    // Ronde 3: automatische korting, unieke codes mailen, combinaties, retour
    { name: 'kortingscode-automatisch', url: 'discount-codes', element: '.modal.show .modal-content', before: async (p) => {
        await click(p, '[data-new]');
        await p.waitForSelector('#dc-automatic', { visible: true });
        await wait(400);
        await p.type('#dc-code', 'GEZINSDAG');
        await p.type('#dc-description', 'Gezinskorting');
        await p.type('#dc-value', '10');
        await p.click('#dc-automatic');
        await p.type('#dc-min-tickets', '4');
        await p.evaluate(() => document.querySelector('.modal.show .modal-body').scrollTo(0, 99999));
        await wait(300);
    } },
    { name: 'mailing-kortingscode', url: () => `mailing?uuid=${D.mailings.sponsorCode}`, element: '.modal.show .modal-content', before: async (p) => {
        await click(p, '[data-send]');
        await p.waitForSelector('#ms-discount', { visible: true });
        await p.select('#ms-audience', 'sponsors');
        await p.evaluate(() => document.querySelector('#ms-audience').dispatchEvent(new Event('change', { bubbles: true })));
        await p.select('#ms-discount', D.discountCodes.sponsor);
        await p.evaluate(() => document.querySelector('#ms-discount').dispatchEvent(new Event('change', { bubbles: true })));
        await wait(1200);
    } },
    { name: 'mailing-filters', url: () => `mailing?uuid=${D.mailings.news}`, element: '.modal.show .modal-content', before: async (p) => {
        await click(p, '[data-send]');
        await p.waitForSelector('#ms-audience', { visible: true });
        const pick = async (sel, value) => {
            await p.select(sel, value);
            await p.evaluate((s) => document.querySelector(s).dispatchEvent(new Event('change', { bubbles: true })), sel);
        };
        await pick('#ms-audience', 'event');
        await p.waitForSelector('[data-event-filters]:not(.d-none)', { visible: true });
        await pick('#ms-event', D.events.walk);
        await pick('#ms-presence', 'present');
        await p.waitForSelector(`#ms-type-${D.types.w10}`, { visible: true });
        await p.click(`#ms-type-${D.types.w10}`);
        await pick('#ms-without', D.events.summer);
        await wait(1500);
    } },
    { name: 'combinaties', url: 'combinaties' },
    { name: 'combinatie-nieuw', url: 'combinaties', element: '.modal.show .modal-content', before: async (p) => {
        await click(p, `[data-bundle="${D.bundles.evening}"] [data-edit]`);
        await p.waitForSelector('#pb-name', { visible: true });
        await wait(500);
    } },
    { name: 'kassa-combinatie', url: 'pos', element: '[data-sale]', before: async (p) => {
        await clickText(p, 'button', 'Losse verkoop');
        await click(p, `[data-catalog] [data-add-bundle="${D.bundles.duo}"]`);
        for (let i = 0; i < 3; i++) await click(p, `[data-catalog] [data-add-ticket="${D.types.xmas}"]`);
        await p.waitForSelector('[data-auto-line]', { visible: true });
        await wait(500);
        await p.evaluate(() => window.scrollTo(0, 0));
    } },
    { name: 'kassa-combinaties-tegels', url: 'pos', element: '[data-bundles]', before: async (p) => {
        await clickText(p, 'button', 'Losse verkoop');
        await p.waitForSelector('[data-bundles]', { visible: true });
        await wait(300);
    } },
    { name: 'kassa-retour', url: 'reports-pos', element: '.modal.show .modal-content', before: async (p) => {
        await click(p, `[data-sale-return="${D.posSale}"]`);
        await p.waitForSelector('[data-return-ticket]', { visible: true });
        await p.click('[data-return-ticket]');
        await wait(300);
    } },
    { name: 'kassaverkopen-retour', url: 'reports-pos', element: '[data-sales-summary]', before: async (p) => {
        await p.waitForSelector('[data-sales-returns]', { visible: true });
        await wait(300);
    } },
    // Toegang en scannen
    { name: 'checkpoints', url: 'checkpoints' },
    // Scrolled so the progress per day (Voortgang) is in the picture
    { name: 'checkpoint', url: () => `checkpoint?uuid=${D.checkpoints.start}`, before: async (p) => p.evaluate(() => {
        const card = [...document.querySelectorAll('.card')].find((x) => /Voortgang/.test(x.querySelector('.card-header')?.textContent || ''));
        if (card) window.scrollBy(0, card.getBoundingClientRect().top - 330);
    }) },
    { name: 'scan', url: () => `scan?checkpoint=${D.checkpoints.start}` },
    { name: 'tags', url: 'tags' },
    { name: 'terminals', url: 'terminals', before: async (p) => { await heartbeats(); await p.reload({ waitUntil: 'networkidle0' }); } },
    // A terminal whose display was set on the device itself (Fel zonlicht): the card with Weergave
    { name: 'terminal-display', url: () => `terminal?uuid=${D.terminals.left}`, element: '[data-shot]', before: async (p) => {
        await heartbeats();
        await p.reload({ waitUntil: 'networkidle0' });
        await p.evaluate(() => {
            const card = [...document.querySelectorAll('.card')].find((c) => /Weergave/.test(c.textContent));
            if (card) { card.setAttribute('data-shot', '1'); card.style.height = 'auto'; card.parentElement.style.alignSelf = 'flex-start'; }
        });
    } },
    // The scanterminal itself (Stempelpost Molenweg, Fel zonlicht) right after a scan, as on a handheld
    { name: 'scanterminal-sunlight', who: 'terminal', url: 'scanterminal/', viewport: { width: 400, height: 700 }, scale: 2, before: async (p) => {
        await p.waitForSelector('[data-bottom]');
        await p.waitForFunction(() => /tickets?/.test(document.querySelector('[data-bottom]')?.innerText || ''), { timeout: 20000 }).catch(() => {});
        await p.keyboard.type(D.walkTickets[0].code);
        await p.keyboard.press('Enter');
        await p.waitForSelector('.term[class*="result-"]');
        await wait(700); // the colour fades in
    } },
    // Vrijwilligers en roosters
    { name: 'employees', url: 'employees' },
    { name: 'employee', url: () => `employee?uuid=${D.employees['wout.meijer@vlietdorp.example']}` },
    { name: 'employee-settings', url: 'employees', scale: 2, element: '.modal.show .modal-content', before: async (p) => { await click(p, '[data-page-action="settings"]'); await p.waitForSelector('.modal.show'); await wait(600);
        // 500 x 500 (1000 x 1000 at scale 2), as the picture always was
        await p.$eval('.modal.show .modal-content', (e) => { e.style.minHeight = '500px'; });
    } },
    { name: 'employee-applications', url: 'employee-applications' },
    { name: 'schedule-tasks', url: 'schedule-tasks' },
    { name: 'schedules', url: 'schedules' },
    { name: 'schedule', url: () => `schedule?uuid=${D.schedules.walk}` },
    // The roster form: services as a table with search, groups, take over from another roster, needed per time slot
    { name: 'schedule-form', url: () => `schedule?uuid=${D.schedules.walk}`, element: '.modal.show .modal-content', before: async (p) => {
        await click(p, '[data-edit]');
        await p.waitForSelector('.modal.show [data-task-fieldset]');
        await wait(600);
    } },
    // A whole roster copied to next year's event: the shift in days and where the first time slot lands
    { name: 'schedule-copy', url: () => `schedule?uuid=${D.schedules.walk}`, element: '.modal.show .modal-content', before: async (p) => {
        await click(p, '[data-copy]');
        await p.waitForSelector('.modal.show #cp-event');
        await p.select('.modal.show #cp-event', D.events.summer);
        await wait(600);
    } },
    // The dienstenplanner with a time slot chosen: who can still come first
    { name: 'schedule-planner', url: () => `schedule?uuid=${D.schedules.walk}&mode=plan&view=tasks`, viewport: { width: 1280, height: 900 }, before: async (p) => {
        await click(p, '.schedule-planner .sp-cell');
        await p.waitForSelector('[data-planner-list] [data-assign]');
        await wait(400);
    } },
    // Diensten ruilen: the open offers above the roster, one by the volunteer, one by the planner
    { name: 'schedule-swaps', url: () => `schedule?uuid=${D.schedules.xmas}`, element: '[data-swaps-card]' },
    { name: 'checklists', url: 'checklists' },
    { name: 'checklist', url: () => `checklist?uuid=${D.checklist}` },
    { name: 'survey', url: () => `survey?uuid=${D.survey}` },
    // Pick-Up
    { name: 'pickups', url: 'pickups' },
    { name: 'pickup', url: () => `pickup?uuid=${D.slots.pickup[0]}`, before: async () => wait(2500) },
    // The same round on a phone: the addresses as cards with big status buttons
    { name: 'pickup-phone', url: () => `pickup?uuid=${D.slots.pickup[0]}`, viewport: { width: 390, height: 1700 }, element: '[data-shot]', before: firstItems('Adressen', 3) },
    // Pick-Up -> Instellingen: the sign-up form and where the route starts
    { name: 'pickup-settings', url: 'pickups', viewport: { width: 1280, height: 1500 }, element: '.modal.show .modal-content', before: async (p) => {
        await clickText(p, 'button', 'Instellingen');
        await p.waitForSelector('.modal.show #pu-route-street');
        await wait(1200);
    } },
    { name: 'report-pickups', url: 'reports-pickups', viewport: { width: 1280, height: 1100 } },
    // Verkoop en webshop
    { name: 'webshop', url: 'webshop', before: noMailWarning },
    // Logo, accent colour, font and corners with the preview
    { name: 'webshop-huisstijl', url: 'webshop?tab=huisstijl', before: async (p) => {
        await noMailWarning(p);
        // An own accent colour, as an organisation would have (not saved)
        await p.evaluate(() => { const c = document.querySelector('#w-b-accent-on'); if (c && !c.checked) c.click(); });
    } },
    { name: 'products', url: 'products' },
    { name: 'product-pickups', url: 'product-pickups' },
    { name: 'subscription', url: () => `subscription?uuid=${D.subscription}` },
    // Communicatie
    { name: 'mailings', url: 'mailings' },
    { name: 'mailboxes', url: 'mailboxes' },
    { name: 'news', url: 'news' },
    { name: 'notification-templates', url: 'notification-templates' },
    // Sponsoring
    { name: 'sponsors', url: 'sponsors' },
    { name: 'sponsor', url: () => `sponsor?uuid=${D.sponsors['Café De Vliet']}` },
    { name: 'screens', url: 'screens' },
    // Rapportages
    { name: 'report-sales', url: 'reports-sales?event_uuid=all' },
    // Korting per kortingscode (unique codes under their code)
    { name: 'report-sales-korting', url: 'reports-sales?event_uuid=all', element: '[data-discounts]' },
    { name: 'report-referrals', url: 'reports-referrals?event_uuid=all' },
    { name: 'report-activity', url: 'reports-activity' },
    { name: 'report-scans', url: () => `reports-scans?checkpoint_uuid=${D.checkpoints.start}` },
    { name: 'report-volunteers', url: 'reports-volunteers' },
    // Per volunteer: shifts this year and in all, the last and the next one
    { name: 'report-volunteers-people', url: 'reports-volunteers', viewport: { width: 1280, height: 2400 }, element: '[data-people] .card' },
    // Organisatie
    { name: 'users', url: 'users' },
    { name: 'roles', url: 'roles' },
    { name: 'phonebook', url: 'phonebook' },
    { name: 'mcp', url: 'api-tokens', element: '[data-shot]', before: cardWith('AI-koppeling') },
    // Voor vrijwilligers (Julia)
    { name: 'vrijw-my-schedule', who: 'julia', url: 'my-schedule' },
    // Julia's Pick-Up round on her phone: the address cards
    { name: 'vrijw-pickup', who: 'julia', url: () => `my-schedule?shift=${D.slots.pickup[0]}`, viewport: { width: 390, height: 1700 }, element: '[data-shot]', before: firstItems('Adressen', 3) },
    { name: 'vrijw-availability', who: 'julia', url: 'availability' },
    // Diensten ruilen on Julia's phone: what colleagues offer, and her own shift with "Dienst aanbieden"
    { name: 'vrijw-swap-offers', who: 'julia', url: 'my-schedule', viewport: { width: 390, height: 844 }, element: '[data-offers]' },
    { name: 'vrijw-swap-offer', who: 'julia', url: () => `my-schedule?shift=${D.slots.xmas[0]}`, viewport: { width: 390, height: 844 } },
    // De webshop (Lucas, een koper)
    { name: 'shop-overview', who: 'lucas', url: '' },
    { name: 'shop-buy', who: 'lucas', url: 'buy' },
    // The Kerstmarkt in the shop: the card op naam van de koper with a number, and the event's own product
    { name: 'shop-buyer-tickets', who: 'lucas', url: () => `buy?event=${D.events.xmas}`, before: async (p) => {
        await p.evaluate(() => document.querySelector('[data-buyer-qty][data-step="1"]')?.click());
        await p.evaluate(() => document.querySelector('[data-buyer-qty][data-step="1"]')?.click());
        await wait(500);
    } },
    // A kortingscode in the cart: two Kerstmarkt cards and KERST5
    { name: 'shop-kortingscode', who: 'lucas', url: () => `buy?event=${D.events.xmas}`, element: '[data-cart]', viewport: { width: 420, height: 900 }, before: async (p) => {
        await p.evaluate(() => document.querySelector('[data-buyer-qty][data-step="1"]')?.click());
        await p.evaluate(() => document.querySelector('[data-buyer-qty][data-step="1"]')?.click());
        await wait(300);
        await p.evaluate(() => document.querySelector('[data-cart-toggle]')?.click());
        await click(p, '[data-code-open]');
        await p.type('[data-code-input]', 'kerst5');
        await click(p, '[data-code-apply]');
        await p.waitForSelector('[data-code-line]', { visible: true });
        await wait(500);
    } },
    // Automatische korting in the cart: six Kerstmarkt cards (from € 20, 10% off by itself)
    { name: 'shop-automatisch', who: 'lucas', url: () => `buy?event=${D.events.xmas}`, element: '[data-cart]', viewport: { width: 420, height: 900 }, before: async (p) => {
        for (let i = 0; i < 6; i++) await p.evaluate(() => document.querySelector('[data-buyer-qty][data-step="1"]')?.click());
        await wait(300);
        await p.evaluate(() => document.querySelector('[data-cart-toggle]')?.click());
        await p.waitForSelector('[data-auto-line]', { visible: true });
        await wait(500);
    } },
    // Aanbod: what a visitor without an account sees
    { name: 'shop-offer', who: 'guest', url: 'offer' },
    { name: 'shop-volunteer', who: 'lucas', url: 'volunteer' },
];

// --- Running ---------------------------------------------------------------------------------------------------
async function settle(page) {
    await page.waitForNetworkIdle({ idleTime: 400, timeout: 20000 }).catch(() => {});
    // No spinners or "Laden..." left, no toasts in the picture
    await page.waitForFunction(() => !document.querySelector('.spinner-border, .placeholder-glow') && !/Laden…|Laden\.\.\./.test(document.body.innerText), { timeout: 15000 }).catch(() => console.log('  (nog aan het laden?)'));
    await page.evaluate(() => { document.querySelectorAll('.toast, .toast-container').forEach((e) => e.remove()); document.activeElement?.blur(); });
    await wait(300);
}

async function loginAdmin(context, username) {
    const page = await context.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
    // Dutch time, also where this runs on a server in UTC (times on the screens as the organisation sees them)
    await page.emulateTimezone('Europe/Amsterdam');
    // Not the prompt to turn on notifications on the dashboard ("Niet nu" for a week)
    await page.evaluateOnNewDocument(() => { localStorage.setItem('eventvox.pushPrompt.hiddenUntil', String(Date.now() + 7 * 864e5)); });
    await page.goto(`${APP}/login`, { waitUntil: 'networkidle0' });
    await page.type('input[autocomplete~=username]', username);
    await page.type('input[type=password]', PASSWORD);
    await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle0' }).catch(() => {}), page.keyboard.press('Enter')]);
    await wait(1000);
    return page;
}

async function guestPage(context) {
    const page = await context.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
    // Dutch time, also where this runs on a server in UTC (times on the screens as the organisation sees them)
    await page.emulateTimezone('Europe/Amsterdam');
    return page;
}

// The scanterminal as the paired Stempelpost Molenweg: its token in localStorage (no login)
async function terminalPage(context) {
    const page = await guestPage(context);
    // Before the page's own scripts, or it pairs as a new terminal
    await page.evaluateOnNewDocument((token) => { localStorage.setItem('eventvox.terminal.token', token); }, demo.terminalPostToken);
    return page;
}

async function loginShop(context, email) {
    const page = await context.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
    // Dutch time, also where this runs on a server in UTC (times on the screens as the organisation sees them)
    await page.emulateTimezone('Europe/Amsterdam');
    await page.goto(`${APP}/shop/login?t=${T}`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('#s-email');
    await page.type('#s-email', email);
    await page.type('#s-pass', PASSWORD);
    await page.$eval('[data-form] [type=submit]', (b) => b.click());
    await wait(2000);
    return page;
}

(async () => {
    const browser = await puppeteer.launch({ executablePath: EDGE, headless: 'new', args: ['--hide-scrollbars', '--lang=nl-NL', '--force-color-profile=srgb'] });
    const pages = {};
    const pageFor = async (who) => {
        if (!pages[who]) {
            // Each person in their own browser context (the session lives in localStorage)
            const context = await browser.createBrowserContext();
            // guest: the shop without logging in
            pages[who] = who === 'guest' ? await guestPage(context)
                : who === 'terminal' ? await terminalPage(context)
                : who === 'lucas' ? await loginShop(context, LUCAS) : await loginAdmin(context, who === 'julia' ? JULIA : SANNE);
            pages[who].on('console', (m) => { if (m.type() === 'error') console.log(`  console (${who}):`, m.text()); });
        }
        return pages[who];
    };
    const todo = args.length ? SHOTS.filter((s) => args.includes(s.name)) : SHOTS;
    let failed = 0;
    for (const shot of todo) {
        // One that fails (a card not on the page) does not stop the others
        try { await capture(shot); } catch (e) { failed++; console.error(`FOUT bij ${shot.name}:`, e.message); }
    }
    async function capture(shot) {
        const page = await pageFor(shot.who || 'sanne');
        const viewport = shot.viewport || { width: 1280, height: 800 };
        await page.setViewport({ ...viewport, deviceScaleFactor: shot.scale || 1 });
        const shop = shot.who === 'lucas' || shot.who === 'guest';
        const base = shop ? `${APP}/shop/` : `${APP}/`;
        const url = typeof shot.url === 'function' ? shot.url() : shot.url;
        // The shop needs its tenant in the address; Sanne and Julia are in one organisation (and favourites match the plain address)
        const target = shop ? `${base}${url}${url.includes('?') ? '&' : '?'}t=${T}` : `${base}${url}`;
        await page.goto(target, { waitUntil: 'networkidle0' });
        await settle(page);
        if (shot.before) { await shot.before(page); await settle(page); }
        const file = path.join(out, `${shot.name}.png`);
        if (shot.clip) {
            await page.screenshot({ path: file, clip: await shot.clip(page) });
        } else if (shot.element) {
            const el = await page.waitForSelector(shot.element, { visible: true });
            await el.screenshot({ path: file });
        } else {
            await page.screenshot({ path: file, fullPage: !!shot.fullPage });
        }
        console.log('gemaakt:', shot.name);
    }
    await browser.close();
    if (failed) { console.error(`${failed} niet gemaakt`); process.exit(1); }
})().catch((e) => { console.error('FOUT:', e.message); process.exit(1); });
