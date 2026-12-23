import { allDishes, dishById, menu, fromPrice, rupee } from '../lib/menu';
import { site, waLink } from '../lib/site';
import { openLine } from '../lib/time';
import { add, type Size } from './order';

/**
 * "Ask the hut": a guided helper that runs entirely in the browser.
 * It answers only from menu.ts and site.ts, so it can never invent a dish or a price.
 */
type Opt = [label: string, action: string | (() => void)];
type Pick = [id: number, size: Size, qty: number];

const SETS: Record<string, Record<'veg' | 'non', Pick[]>> = {
  '1': { veg: [[15, 'h', 1], [26, 'h', 1]], non: [[59, 'h', 1], [72, 'h', 1]] },
  '2': { veg: [[1, 'h', 1], [15, 'f', 1], [26, 'f', 1]], non: [[54, 'h', 1], [59, 'f', 1], [72, 'f', 1]] },
  '4': { veg: [[3, 'f', 1], [15, 'f', 2], [30, 'f', 1], [32, 'f', 1], [37, 'f', 1]], non: [[54, 'f', 1], [59, 'f', 2], [72, 'f', 1], [78, 'f', 1], [82, 'f', 1]] },
  '6+': { veg: [[3, 'f', 2], [4, 'f', 2], [15, 'f', 2], [30, 'f', 2], [32, 'f', 2], [37, 'f', 1], [39, 'f', 1]], non: [[54, 'f', 2], [52, 'f', 2], [59, 'f', 2], [72, 'f', 2], [78, 'f', 2], [82, 'f', 1], [83, 'f', 1]] },
};

export function start(panel: HTMLElement) {
  const log = panel.querySelector<HTMLElement>('.log')!, form = panel.querySelector('form')!, input = form.querySelector('input')!;
  // On touch screens focusing the box would throw the keyboard over the buttons, so wait for a tap
  const ready = () => (matchMedia('(pointer: coarse)').matches ? log : input).focus({ preventScroll: true });
  const put = (el: HTMLElement) => { log.append(el); log.scrollTop = log.scrollHeight; };
  const say = (text: string, me = false) => put(Object.assign(document.createElement('p'), { textContent: text, className: me ? 'me' : '' }));
  const ask = (opts: Opt[]) => {
    const box = Object.assign(document.createElement('div'), { className: 'opts' });
    for (const [label, action] of opts) {
      if (typeof action === 'string') { box.append(Object.assign(document.createElement('a'), { href: action, textContent: label })); continue; }
      const b = Object.assign(document.createElement('button'), { type: 'button', textContent: label });
      b.onclick = () => { box.querySelectorAll('button').forEach((x) => x.remove()); if (!box.children.length) box.remove(); say(label, true); action(); ready(); };
      box.append(b);
    }
    put(box);
  };

  const home: Opt[] = [['What should I order?', () => people()], ['Prices', () => prices()], ['Opening hours', () => hours()], ['Where are you?', () => where()], ['Book a table', () => book()], ['Talk to a person', () => human()]];
  const again = () => ask([['Something else', () => { say('Sure, what do you need?'); ask(home); }]]);

  const people = () => { say('How many are eating?'); ask(Object.keys(SETS).map((n) => [n === '1' ? 'Just me' : n, () => diet(n)])); };
  const diet = (n: string) => { say('Veg or non-veg?'); ask([['Veg', () => suggest(n, 'veg')], ['Non-veg', () => suggest(n, 'non')]]); };
  const suggest = (n: string, d: 'veg' | 'non') => {
    const set = SETS[n][d];
    const row = ([id, s, q]: Pick) => { const x = dishById(id), p = (s === 'h' ? x.half! : x.full) * q; return { p, t: `${q} × ${x.name.replace(' (steam/fried)', '')}${x.half ? (s === 'h' ? ', half' : ', full') : ''}: ${rupee(p)}` }; };
    const rows = set.map(row);
    say(`Here’s a good start:\n${rows.map((r) => r.t).join('\n')}\nTotal ${rupee(rows.reduce((a, r) => a + r.p, 0))}`);
    ask([
      ['Add to my order', () => { set.forEach(([id, s, q]) => add(id, s, q)); say('Added. You can change anything before you send it.'); ask([['Review my order', '/menu/#order'], ['Something else', () => { say('Sure, what do you need?'); ask(home); }]]); }],
      ['See the full menu', '/menu/'],
      ['Start over', () => people()],
    ]);
  };
  const prices = () => { say('Which section?'); ask(menu.map((c) => [`${c.name} from ${rupee(fromPrice(c))}`, () => section(c.slug)])); };
  const list = (ds: typeof allDishes) => ds.map((d) => `${d.name}: ${d.half ? `${rupee(d.half)} half, ${rupee(d.full)} full` : rupee(d.full)}`).join('\n');
  const section = (slug: string) => { say(list(allDishes.filter((d) => d.category === slug))); ask([['Order from this section', `/menu/#${slug}`], ['Other prices', () => prices()], ['Something else', () => { say('Sure, what do you need?'); ask(home); }]]); };
  const hours = () => { say(`${openLine()}\nHours are ${site.hoursDisplay}. ${site.closedNote}.`); again(); };
  const where = () => { say(`${site.street}, ${site.city} ${site.postalCode}.`); ask([['Get directions', site.directions], ['Something else', () => { say('Sure, what do you need?'); ask(home); }]]); };
  const book = () => { say('Pick a day and time on the booking page, and send it to us on WhatsApp. We’ll reply to confirm.'); ask([['Book a table', '/reservation/']]); };
  const human = () => { say(`Call ${site.phoneDisplay}, or message us on WhatsApp.`); ask([['Call', `tel:${site.phone}`], ['WhatsApp', waLink('Hi Vanchu Hut, I have a question: ')]]); };
  const delivery = () => { say('Send us your address on WhatsApp with your order, and we’ll tell you if we can deliver to you.'); ask([['Start an order', '/menu/'], ['WhatsApp us', waLink('Hi, do you deliver to this address? ')]]); };

  // Typed questions, English or Hinglish
  const intents: [RegExp, () => void][] = [
    [/\b(deliver\w*|home delivery|ghar)\b/, delivery],
    [/\b(hours?|timings?|open|close[ds]?|khul\w*|band|kab|baje)\b/, hours],
    [/\b(where|address|location|directions?|kaha\w*|map|reach|parking)\b/, where],
    [/\b(book\w*|reserv\w*|party|birthday)\b/, book],
    [/\b(call|phone|number|whatsapp|human|person|complain\w*|refund)\b/, human],
    [/\b(suggest\w*|recommend\w*|best|popular|hungry|should i|kya (khau|loon|order))\b/, people],
  ];
  const alias: Record<string, string> = { noodles: 'noodle', chilly: 'chilli', chili: 'chilli', momo: 'momos', chowmin: 'chowmein', chaumin: 'chowmein', chowmien: 'chowmein', manchuria: 'manchurian', munchurian: 'manchurian', shezwan: 'schezwan', szechuan: 'schezwan', singapore: 'singapuri', chap: 'chaap', roll: 'rolls', soup: 'soup', soups: 'soup', burgers: 'burger', combos: 'combo', potatoes: 'potato', aloo: 'potato', chopsuy: 'chopsuey', veggie: 'veg', fry: 'fries' };
  const vocab = new Set(allDishes.flatMap((d) => d.name.toLowerCase().split(/[^a-z]+/)).filter((w) => w.length > 2));
  const answer = (raw: string) => {
    const t = raw.toLowerCase();
    // Never guess about diet or allergies
    if (/jain|allerg|halal|gluten|vegan|dairy|lactose|peanut|\bnuts?\b|\bmsg\b|ajinomoto|(no|without|bina) (onion|garlic|pyaa?z|lehsun|egg)/.test(t)) {
      say('Please check that with the kitchen before you order, so you get a sure answer.');
      ask([['Call', `tel:${site.phone}`], ['WhatsApp', waLink(`Hi Vanchu Hut, a question before I order: ${raw}`)]]);
      return;
    }
    const words = t.split(/[^a-z]+/).filter(Boolean).map((w) => alias[w] ?? w).filter((w) => vocab.has(w) && !['with', 'the', 'and', 'special'].includes(w));
    const under = t.match(/(?:under|below|less than|within|upto|up to)\D{0,6}(\d{2,4})/);
    const meat = /non.?veg|chicken|murga/.test(t), veg = !meat && /\bveg\b|vegetarian/.test(t);
    const keys = words.filter((w) => w !== 'veg' && w !== 'non');
    if (keys.length || under) {
      let hits = allDishes.filter((d) => keys.every((w) => d.name.toLowerCase().includes(w)));
      if (meat) hits = hits.filter((d) => d.diet !== 'veg');
      if (veg) hits = hits.filter((d) => d.diet === 'veg');
      if (under) hits = hits.filter((d) => (d.half ?? d.full) <= Number(under[1]));
      if (hits.length) {
        say(list(hits.slice(0, 7)) + (hits.length > 7 ? `\n…and ${hits.length - 7} more on the menu.` : ''));
        ask([['Order from the menu', `/menu/#${hits[0].category}`], ['Something else', () => { say('Sure, what do you need?'); ask(home); }]]);
        return;
      }
      if (keys.length) { say('I can’t find that on our menu.'); ask([['See prices', () => prices()], ['Ask a person', () => human()]]); return; }
    }
    const hit = intents.find(([re]) => re.test(t));
    if (hit) return hit[1]();
    if (/price|cost|kitn\w*|rate|menu/.test(t)) return prices();
    if (veg || meat) return people();
    if (/^(hi+|hello|hey|namaste)\b/.test(t)) { say('Hello! What can I get you?'); ask(home); return; }
    say('I only know our menu, hours, address and bookings. For anything else, the team can help.');
    ask([['Talk to a person', () => human()], ['Show me the options', () => { say('Here you go.'); ask(home); }]]);
  };
  form.addEventListener('submit', (e) => { e.preventDefault(); const t = input.value.trim(); if (!t) return; input.value = ''; say(t, true); answer(t); });

  const season = document.documentElement.dataset.season;
  say(`${season ? (season === 'christmas' ? 'Merry Christmas!' : 'Happy New Year!') : 'Hello!'} ${openLine()} What can I help with?`);
  ask(season ? [['Order for a party', () => diet('6+')], ...home] : home);
  ready();
}
