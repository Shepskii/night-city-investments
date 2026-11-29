import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import Handlebars from 'handlebars';
import { registerPartials } from './helpers/partials.mjs';
import { installFakeFoundry } from './helpers/fakeFoundry.mjs';
import { installFakeChat } from './helpers/fakeChat.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
registerPartials(Handlebars, root);
const lang = JSON.parse(readFileSync(join(root, 'lang', 'en.json'), 'utf8'));

const env = installFakeFoundry({ actors: [['Nova', 100, true]] });
const [nova] = env.actors;
// Nova: Paramedic 12, a fair hand at a clinic.
nova.system.stats = { tech: { value: 7 }, luck: { value: 5, max: 5 } };
nova.items = [{ type: 'skill', name: 'Paramedic', system: { level: 5, stat: 'tech' } }];
const users = [{ id: 'u_nova', isGM: false }, { id: 'gm1', isGM: true }];
game.users = Object.assign(users, { activeGM: users[1], get: (id) => users.find((u) => u.id === id) });
for (const actor of env.actors) actor.testUserPermission = (user) => user.isGM || user.id === 'gm1' || user.id === 'u_nova';
const chats = [];
installFakeChat(chats);
ChatMessage.getWhisperRecipients = (who) => (who === 'GM' ? users.filter((u) => u.isGM) : []);
let nextId = 0;
globalThis.foundry.utils.randomID = () => `jo${String(++nextId).padStart(14, '0')}`;
globalThis.foundry.applications = { api: { ApplicationV2: class {}, HandlebarsApplicationMixin: (Base) => Base } };

const lookup = (key) => key.split('.').reduce((o, k) => (o ? o[k] : undefined), lang);
game.i18n.localize = (key) => {
  const value = lookup(key);
  if (typeof value !== 'string') throw new Error(`Missing language key: ${key}`);
  return value;
};
game.i18n.format = (key, data = {}) => game.i18n.localize(key).replace(/\{(\w+)\}/g, (m, name) => (name in data ? data[name] : m));
game.i18n.has = (key) => typeof lookup(key) === 'string';
Handlebars.registerHelper('localize', (key, options) => game.i18n.format(key, options?.hash ?? {}));
const render = (relativePath, context) => Handlebars.compile(readFileSync(join(root, relativePath), 'utf8'), { strict: false })(context);
const text = (html) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');

const MARKET = [
  { id: 'BIO', ticker: 'BIO', name: 'Biotechnica', sector: 'biotech', listed: true },
  { id: 'ARA', ticker: 'ARA', name: 'Arasaka', sector: 'security', listed: true },
  { id: 'HID', ticker: 'HID', name: 'Hidden Holdings', sector: 'finance', listed: false },
];

let S;
/** The dice Foundry would roll, by kind of die, in order. */
let dice = {};
let d10 = [];
before(async () => {
  const { CompanyRepository } = await import('../scripts/data/CompanyRepository.js');
  CompanyRepository.all = ({ includeUnlisted = true } = {}) => MARKET.filter((c) => includeUnlisted || c.listed);
  CompanyRepository.get = (id) => MARKET.find((c) => c.id === id) ?? null;
  const { SkillAdapter } = await import('../scripts/services/SkillAdapter.js');
  SkillAdapter.rollOne = async () => ({ value: d10.shift() ?? 6, roll: null });
  const { EmployerService } = await import('../scripts/services/EmployerService.js');
  EmployerService._dice = async (n, faces) => Array.from({ length: n }, () => dice[faces].shift());
  S = {
    SkillAdapter,
    EmployerService,
    BusinessClient: (await import('../scripts/services/BusinessClient.js')).BusinessClient,
    BusinessService: (await import('../scripts/services/BusinessService.js')).BusinessService,
    EmployerRepository: (await import('../scripts/data/EmployerRepository.js')).EmployerRepository,
    jobBoardRows: (await import('../scripts/ui/applyJob.js')).jobBoardRows,
    gmContext: (await import('../scripts/ui/GMConsole/tabs/jobMarket.js')).context,
  };
});

const receipt = (actor) => actor.getFlag('night-city-investments', 'businessReceipts')?.[0]?.results.at(-1);
const paramedic = { kind: 'skill', skill: 'Paramedic', stat: 'tech' };

test('the Job Market tab has Roll for job openings', () => {
  const tab = render('templates/gm/console/jobMarket.hbs', S.gmContext());
  assert.match(tab, /data-action="businessCorpRollOpenings"/);
  assert.match(text(tab), /Roll for job openings/);
});

test('the GM rolls for job openings: they go on the board, and the GMs get a whispered card', async () => {
  // Arasaka already hires a guard; the roll leaves it be.
  assert.equal((await S.EmployerService.create({ companyId: 'ARA', archetype: 'security', roles: { security: { count: 1, wage: 400, level: 'intermediate' } } })).ok, true);
  chats.length = 0;
  // A 6 for companies, but only two are listed; a 2 and a 1 on the d4s; every level a 6.
  dice = { 6: [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6], 4: [2, 1, 4, 4, 4, 4] };
  // The first company and post each time, so Biotechnica gets two and its floor is one.
  const random = Math.random;
  Math.random = () => 0;
  let done;
  try {
    done = await S.EmployerService.rollOpenings();
  } finally {
    Math.random = random;
  }
  assert.equal(done.ok, true, done.reason);

  const employers = S.EmployerRepository.all();
  assert.deepEqual(employers.map((e) => e.companyId).sort(), ['ARA', 'BIO'], 'no employer for an unlisted company');
  const bio = employers.find((e) => e.companyId === 'BIO');
  const ara = employers.find((e) => e.companyId === 'ARA');
  assert.equal(bio.rolled, true);
  assert.equal(bio.archetype, 'clinic', 'biotech is a clinic');
  assert.equal(ara.rolled, undefined, 'the GM\'s own employer');
  assert.deepEqual(ara.roles.security, { count: 1, wage: 400, level: 'intermediate', dv: 17 }, 'its role is untouched');
  const rolled = employers.flatMap((e) => Object.values(e.roles).filter((r) => r.rolled));
  assert.equal(rolled.length, 3, 'a 2 and a 1');
  assert.equal(rolled.every((r) => r.level === 'senior' && r.dv === 21 && r.wage === 225), true, '90% of about 252, on the lowest draw');

  const [card] = chats;
  assert.deepEqual(card.whisper, ['gm1'], 'whispered to the GMs');
  const shown = text(card.content);
  assert.match(shown, /Roll for job openings/);
  assert.match(shown, /d6: 6/, 'the company die');
  assert.match(shown, /Biotechnica \(BIO\)/);
  assert.match(shown, /Arasaka \(ARA\)/);
  assert.equal(shown.match(/Senior /g)?.length, 3, 'every opening');
  assert.match(shown, /DV 21/, 'the GM sees the DV');

  const board = text(render('templates/terminal/market.hbs', { isJobs: true, jobBoard: S.jobBoardRows(nova) }));
  assert.equal(board.match(/Senior [A-Za-z]+ &middot; about \d+ eb a week/g)?.length, 3, 'the openings on the Jobs tab, with level and pay');
  assert.match(board, /Intermediate Security &middot; about 400 eb a week/, 'beside the GM\'s own');
});

test('Nova applies to a rolled Senior opening and is checked against DV 21', async () => {
  const bio = S.EmployerRepository.all().find((e) => e.companyId === 'BIO');
  const post = 'floor';
  assert.equal(bio.roles.floor.level, 'senior');
  d10 = [8];
  const { messageId } = await S.SkillAdapter.leverCheck(nova, { dv: bio.roles.floor.dv, title: 'Test', use: paramedic, levers: {} });
  await S.BusinessClient.submit(nova, 'jobApply', { companyId: bio.id, post, use: paramedic, rollId: messageId });
  await S.BusinessService.processActor(nova);
  assert.equal(receipt(nova).ok, true, receipt(nova).reason);
  const after = S.EmployerRepository.get(bio.id);
  assert.equal(after.applications.length, 0, 'Paramedic 12 and an 8 is 20, short of 21: refused at once');
  assert.equal(after.jobTries[nova.id] != null, true);
});

test('with no listed company to roll for, the GM is told so and nothing changes', async () => {
  const saved = MARKET.splice(0);
  try {
    chats.length = 0;
    dice = { 6: [3], 4: [1, 1, 1] };
    const done = await S.EmployerService.rollOpenings();
    assert.equal(done.reason, 'no-openings');
    assert.equal(chats.length, 0);
  } finally {
    MARKET.push(...saved);
  }
});

test('Nova is hired into a rolled Senior opening; a second roll keeps her role and replaces the empty ones', async () => {
  const bio = () => S.EmployerRepository.all().find((e) => e.companyId === 'BIO');
  const ara = () => S.EmployerRepository.all().find((e) => e.companyId === 'ARA');
  const araRolled = Object.keys(ara().roles).find((post) => ara().roles[post].rolled);
  const bioEmpty = Object.keys(bio().roles).find((post) => post !== 'floor');
  assert.equal((await S.EmployerService.offer(bio().id, nova.id, 'floor')).ok, true);
  await S.BusinessClient.submit(nova, 'acceptJob', { businessId: bio().id });
  await S.BusinessService.processActor(nova);
  assert.equal(receipt(nova).ok, true, receipt(nova).reason);
  const bioId = bio().id;

  chats.length = 0;
  // A 1 for companies, a 1 on its d4 and a 1 for the level: one Junior opening at the first company, Biotechnica.
  dice = { 6: [1, 1], 4: [1] };
  const random = Math.random;
  Math.random = () => 0;
  let done;
  try {
    done = await S.EmployerService.rollOpenings();
  } finally {
    Math.random = random;
  }
  assert.equal(done.ok, true, done.reason);

  assert.equal(bio().id, bioId, 'the same employer');
  assert.deepEqual(bio().roles.floor, { count: 1, wage: 225, level: 'senior', dv: 21, rolled: true }, 'Nova\'s role stays');
  assert.deepEqual(bio().staff.map((s) => [s.actorId, s.post, s.status]), [[nova.id, 'floor', 'active']]);
  assert.equal(nova.getFlag('night-city-investments', 'jobs')?.[0]?.some((j) => j.businessId === bioId), true, 'still on her sheet');
  assert.equal(bioEmpty in bio().roles && bio().roles[bioEmpty].level === 'senior', false, 'the empty Senior opening is gone');
  assert.deepEqual(Object.values(bio().roles).filter((r) => r.level === 'junior').length, 1, 'a new Junior opening');
  assert.equal(araRolled in ara().roles, false, 'Arasaka\'s empty opening is gone');
  assert.deepEqual(Object.keys(ara().roles), ['security'], 'the GM\'s own role stays');
  assert.equal(chats.length, 1, 'a card for the new roll');
});

test('the confirm before a roll says it replaces the rolled openings no one has taken up, and keeps the rest', async () => {
  const { actions } = await import('../scripts/ui/GMConsole/tabs/jobMarket.js');
  let asked = '';
  globalThis.foundry.applications.api.DialogV2 = { confirm: async ({ content }) => { asked = content; return false; } };
  const before = JSON.stringify(S.EmployerRepository.all());
  await actions.businessCorpRollOpenings.call({ render() {} });
  assert.match(text(asked), /replaces the rolled openings no one holds or has applied for/);
  assert.match(text(asked), /Filled roles and roles you set up yourself stay/);
  assert.equal(JSON.stringify(S.EmployerRepository.all()), before, 'turned down, nothing changes');
});

/** A roll of one Junior opening at the first company the roll can pick. */
async function rollOne() {
  dice = { 6: [1, 1], 4: [1] };
  const random = Math.random;
  Math.random = () => 0;
  try {
    return await S.EmployerService.rollOpenings();
  } finally {
    Math.random = random;
  }
}

test('the card goes to the GM users even where Foundry has no whisper-recipient lookup', async () => {
  const lookup = ChatMessage.getWhisperRecipients;
  delete ChatMessage.getWhisperRecipients;
  try {
    chats.length = 0;
    assert.equal((await rollOne()).ok, true);
    assert.equal(chats.length, 1);
    assert.deepEqual(chats[0].whisper, ['gm1'], 'never public: players would see the DVs');
  } finally {
    ChatMessage.getWhisperRecipients = lookup;
  }
});

test('with no GM user to whisper to, no card is posted', async () => {
  users[1].isGM = false;
  try {
    chats.length = 0;
    assert.equal((await rollOne()).ok, true, 'the openings still go on the board');
    assert.equal(chats.length, 0);
  } finally {
    users[1].isGM = true;
  }
});

test('a company an employer can\'t be made for is left off the card and the count', async () => {
  // A company record with no id: there is nothing to tie an employer to.
  MARKET.unshift({ id: '', ticker: 'NUL', name: 'Nameless', sector: 'tech', listed: true });
  const random = Math.random;
  try {
    chats.length = 0;
    // A 2 for companies, a 1 on each d4 and each level: Nameless, then Biotechnica.
    dice = { 6: [2, 1, 1], 4: [1, 1] };
    Math.random = () => 0;
    const done = await S.EmployerService.rollOpenings();
    assert.equal(done.ok, true, done.reason);
    assert.equal(done.openings, 1, 'only Biotechnica\'s');
    const shown = text(chats[0].content);
    assert.doesNotMatch(shown, /Nameless/);
    assert.match(shown, /Biotechnica \(BIO\)/);
    assert.equal(shown.match(/Junior /g)?.length, 1);

    // With only Nameless picked, there is nothing to put on the board, and nothing is cleared for it.
    const before = JSON.stringify(S.EmployerRepository.all());
    chats.length = 0;
    dice = { 6: [1, 1], 4: [1] };
    assert.equal((await S.EmployerService.rollOpenings()).reason, 'no-openings');
    assert.equal(chats.length, 0);
    assert.equal(JSON.stringify(S.EmployerRepository.all()), before, 'the rolled openings are still there');
  } finally {
    Math.random = random;
    MARKET.shift();
  }
});
