import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { installFakeFoundry } from './helpers/fakeFoundry.mjs';
import { installFakeChat } from './helpers/fakeChat.mjs';

// The job board at an NPC's company, from the windows players roll in: no DV shown, the GM's side checks the stage's.
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const lang = JSON.parse(readFileSync(join(root, 'lang', 'en.json'), 'utf8'));

const env = installFakeFoundry({ actors: [['Nova', 100, true], ['Rook', 50, true], ['Hands', 0, false]] });
const [nova, rook, hands] = env.actors;
// Nova: Paramedic 12. Rook: no skill for a clinic, TECH 5.
nova.system.stats = { tech: { value: 7 }, luck: { value: 5, max: 5 } };
nova.items = [{ type: 'skill', name: 'Paramedic', system: { level: 5, stat: 'tech' } }];
rook.system.stats = { tech: { value: 5 } };
const users = [{ id: 'u_pc', isGM: false }, { id: 'gm1', isGM: true }];
game.users = Object.assign(users, { activeGM: users[1], get: (id) => users.find((u) => u.id === id) });
for (const actor of [nova, rook]) actor.testUserPermission = (user) => user.isGM || ['gm1', 'u_pc'].includes(user.id);
const { chats } = installFakeChat();
let nextId = 0;
globalThis.foundry.utils.randomID = () => `jb${String(++nextId).padStart(14, '0')}`;
globalThis.foundry.applications = { api: { ApplicationV2: class {}, HandlebarsApplicationMixin: (Base) => Base } };

const lookup = (key) => key.split('.').reduce((o, k) => (o ? o[k] : undefined), lang);
game.i18n.localize = (key) => {
  const value = lookup(key);
  if (typeof value !== 'string') throw new Error(`Missing language key: ${key}`);
  return value;
};
game.i18n.format = (key, data = {}) => game.i18n.localize(key).replace(/\{(\w+)\}/g, (m, name) => (name in data ? data[name] : m));
game.i18n.has = (key) => typeof lookup(key) === 'string';
const text = (html) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');

let S;
let dice = [];
let asked = '';
const paramedic = { kind: 'skill', skill: 'Paramedic', stat: 'tech' };
before(async () => {
  const { SkillAdapter } = await import('../scripts/services/SkillAdapter.js');
  SkillAdapter.rollOne = async () => ({ value: dice.shift() ?? 6, roll: null });
  S = {
    BusinessService: (await import('../scripts/services/BusinessService.js')).BusinessService,
    JobService: (await import('../scripts/services/JobService.js')).JobService,
    jobsOf: (await import('../scripts/services/BusinessClient.js')).jobsOf,
    applyJob: (await import('../scripts/ui/applyJob.js')).applyJob,
    workShift: (await import('../scripts/ui/workShift.js')).workShift,
  };
  // The roll window: whatever it asked, the player picks Paramedic (or the first skill offered) and no Luck.
  globalThis.foundry.applications.api.DialogV2 = { prompt: async ({ content }) => { asked = content; return { use: paramedic, luck: 0 }; } };
  const made = await S.BusinessService.createNpcCompany({ ownerId: hands.id, name: 'Kiroshi Fish', archetype: 'clinic', stage: 1, level: 'skilled', profile: 'steady', cash: 5000 });
  assert.equal(made.ok, true, made.reason);
  await S.JobService.publish();
});

const board = () => game.settings.get('night-city-investments', 'jobBoard');
const company = () => board().companies.find((c) => c.name === 'Kiroshi Fish');
const receipt = (actor) => actor.getFlag('night-city-investments', 'businessReceipts')?.[0]?.results.at(-1);

test('the board players can read has no DV for an NPC\'s company', () => {
  assert.ok(company()?.roles.some((r) => r.post === 'floor'), JSON.stringify(board().companies));
  assert.equal(JSON.stringify(board().companies).includes('"dv"'), false);
});

test('Rook applies: no DV in the window or on the card, and the GM\'s side refuses his 11 against the stage\'s DV 15', async () => {
  dice = [6];
  await S.applyJob(rook, company().businessId, 'floor');
  await S.BusinessService.processActor(rook);
  assert.doesNotMatch(asked, /DV/);
  assert.match(text(asked), /A roll to get the job\./, 'no level at an NPC\'s company');
  const card = chats.at(-1).content;
  assert.doesNotMatch(card, /DV/);
  assert.match(text(card), /= 11 /, 'the roll and its total');
  assert.equal(receipt(rook).ok, true, receipt(rook).reason);
  assert.equal(S.JobService.waiting().length, 0, 'refused at once');
});

test('Nova applies with a 17, passes, and is hired; her shift is checked against DV 15 too', async () => {
  dice = [5];
  await S.applyJob(nova, company().businessId, 'floor');
  await S.BusinessService.processActor(nova);
  assert.equal(receipt(nova).ok, true, receipt(nova).reason);
  const [waiting] = S.JobService.waiting();
  assert.equal(waiting?.application.band, 'solid', '17 against 15');
  assert.equal((await S.JobService.decide(waiting.business.id, waiting.application.id, true)).ok, true);
  const [job] = S.jobsOf(nova);
  assert.equal(JSON.stringify(job).includes('"dv"'), false, 'Your jobs carries no DV');

  dice = [3];
  await S.workShift(nova, job.businessId);
  await S.BusinessService.processActor(nova);
  assert.doesNotMatch(asked, /DV/);
  assert.match(text(asked), /A roll to work the shift, once a week/);
  assert.doesNotMatch(chats.at(-1).content, /DV/);
  assert.equal(receipt(nova).ok, true, receipt(nova).reason);
  assert.equal(S.jobsOf(nova)[0].boss.done, 'narrow', '15 against 15');
});

test('the old DV wording is gone from the job windows', () => {
  const jobs = lang.NCI.Jobs;
  assert.equal('Hint' in jobs || 'ShiftHint' in jobs, false);
  for (const key of ['ApplyHint', 'ApplyHintLevel', 'WorkHint', 'WorkHintLevel']) assert.doesNotMatch(jobs[key], /DV|\{dv\}/, key);
});
