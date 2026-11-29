/**
 * Jobs at a market corporation (N4, DESIGN §36.17)
 * @file scripts/engine/corpJobs.js
 * @description A small employer record tied to a market company. It has no cash and no business behind it: the GM sets
 *              its kind, which gives each post its skills, and each role's wage and headcount. Applications and the
 *              shift follow the NPC companies' rules (N2, N3); the wage comes from outside the game's economy, so a
 *              week's close pays it and moves standing, and nothing else. Pure.
 */

import { ARCHETYPES, BUSINESS_DEFAULTS, POSTS } from './businessConfig.js';
import { clamp, fail } from './businessRecord.js';
import { postRate, postUses } from './businessStaff.js';
import { bossBand, judgeWeek, shiftedIn, standingOf } from './businessJobs.js';

export const EMPLOYER_PREFIX = 'emp_';
export const isEmployerId = (id) => typeof id === 'string' && id.startsWith(EMPLOYER_PREFIX);

const WEEK = 7;
const int = (n, d = 0) => (Number.isFinite(Number(n)) ? Math.round(Number(n)) : d);

const cleanDv = (dv, d) => clamp(int(dv, d), 9, 30);

/**
 * Each role the GM opened: how many, the week's wage, its level and its DV, and whether a roll made it. A role with no
 * level is Intermediate at `dv`, the DV an employer had for all its roles before levels; one with a level and no DV
 * gets the level's. Unknown posts and empty roles are dropped.
 */
function cleanRoles(roles, p, dv = p.npc.corp.dv) {
  const c = p.npc.corp;
  return Object.fromEntries(Object.entries(roles ?? {})
    .filter(([post]) => c.posts.includes(post))
    .map(([post, r]) => {
      const level = Object.hasOwn(c.levels, r?.level) ? r.level : null;
      return [post, {
        count: clamp(int(r?.count), 0, c.maxCount), wage: clamp(int(r?.wage), 0, c.maxWage),
        level: level ?? c.level, dv: cleanDv(r?.dv, level ? c.levels[level].dv : dv),
        ...(r?.rolled ? { rolled: true } : {}),
      }];
    })
    .filter(([, r]) => r.count > 0 && r.wage > 0));
}

function cleanStaff(s) {
  return {
    id: String(s.id), actorId: String(s.actorId), name: String(s.name ?? ''), post: String(s.post),
    status: s.status === 'offered' ? 'offered' : 'active',
    base: int(s.base), pct: Number(s.pct) || 1, wage: int(s.wage),
    ...(s.hiredDay != null ? { hiredDay: int(s.hiredDay) } : {}),
    ...(s.standing != null ? { standing: Number(s.standing) } : {}),
    ...(s.warned ? { warned: true } : {}),
    ...(s.promotion ? { promotion: true } : {}),
    ...(s.promotedDay != null ? { promotedDay: int(s.promotedDay) } : {}),
    ...(s.promotions ? { promotions: int(s.promotions) } : {}),
  };
}

/** An employer record as stored, whatever was read. */
export function normalizeEmployer(e, p = BUSINESS_DEFAULTS) {
  return {
    id: String(e.id), companyId: String(e.companyId ?? ''), name: String(e.name ?? ''), ticker: String(e.ticker ?? ''),
    archetype: ARCHETYPES[e.archetype] ? e.archetype : 'security',
    location: String(e.location ?? ''),
    open: e.open !== false,
    roles: cleanRoles(e.roles, p, cleanDv(e.dv, p.npc.corp.dv)),
    staff: (e.staff ?? []).filter((s) => s?.id && s.actorId && POSTS[s.post]).map(cleanStaff),
    applications: (e.applications ?? []).filter((a) => a?.id && a.actorId),
    jobTries: { ...(e.jobTries ?? {}) },
    period: { startDay: int(e.period?.startDay), endDay: int(e.period?.endDay, int(e.period?.startDay) + WEEK), shifts: { ...(e.period?.shifts ?? {}) } },
    createdDay: int(e.createdDay),
    ...(e.rolled ? { rolled: true } : {}),
  };
}

/** A new employer for a market company; `rolled` when Roll for job openings made it. @returns {{ok: true, employer: object}|{ok: false, reason: string}} */
export function createEmployer({ id, companyId, name, ticker, archetype, location = '', roles, rolled = false, day }, p = BUSINESS_DEFAULTS) {
  if (!companyId) return fail('no-company');
  if (!ARCHETYPES[archetype]) return fail('bad-archetype');
  const employer = normalizeEmployer({ id, companyId, name, ticker, archetype, location, roles, rolled, period: { startDay: day, endDay: day + WEEK }, createdDay: day }, p);
  if (!Object.keys(employer.roles).length) return fail('no-roles');
  return { ok: true, employer };
}

const wageOf = (staff) => Math.round(staff.base * staff.pct);

/**
 * The GM changes the kind, place, roles or whether it's hiring. A role's new wage and DV reach those in it at once. A
 * rolled opening whose places, wage, level or DV the GM changes becomes one of the GM's own, which a new roll leaves
 * alone; one left as it was stays rolled.
 */
export function updateEmployer(e, { archetype, location, roles, open }, p = BUSINESS_DEFAULTS) {
  if (archetype != null) {
    if (!ARCHETYPES[archetype]) return fail('bad-archetype');
    e.archetype = archetype;
  }
  if (location != null) e.location = String(location);
  if (open != null) e.open = !!open;
  if (roles) {
    // Anything the GM leaves out of a role, such as its mark as a rolled opening, stays as it was.
    const stated = (r) => Object.fromEntries(Object.entries(r ?? {}).filter(([, v]) => v !== undefined));
    const before = e.roles;
    e.roles = cleanRoles(Object.fromEntries(Object.entries(roles).map(([post, r]) => [post, { ...before[post], ...stated(r) }])), p);
    for (const [post, r] of Object.entries(e.roles)) {
      const was = before[post];
      if (r.rolled && was && ['count', 'wage', 'level', 'dv'].some((k) => r[k] !== was[k])) delete r.rolled;
    }
    for (const s of e.staff) {
      if (!e.roles[s.post]) continue;
      s.base = e.roles[s.post].wage;
      s.wage = wageOf(s);
    }
  }
  return { ok: true, employer: e };
}

const taken = (e, post) => e.staff.filter((s) => s.post === post).length;

/** The skills a post here is worked and applied for with: its own, from the kind the GM gave the corporation. */
export const employerUses = (e, post, p = BUSINESS_DEFAULTS) => postUses(post, ARCHETYPES[e.archetype], p).filter((u) => u.adj === 0).map((u) => u.use);

/** The DV a post here is applied for and worked against: its role's. */
export const roleDv = (e, post, p = BUSINESS_DEFAULTS) => e.roles[post]?.dv ?? p.npc.corp.dv;

/** The roles with a place free, as players may see them: the level, not the DV (the GM's side checks it). */
export function employerRoles(e, p = BUSINESS_DEFAULTS) {
  if (!e.open) return [];
  return Object.entries(e.roles).filter(([post, r]) => taken(e, post) < r.count)
    .map(([post, r]) => ({ post, level: r.level, wage: r.wage, uses: employerUses(e, post, p) })).filter((r) => r.uses.length);
}

/** What the job board shows of it, in the shape of an NPC company's entry. */
export function employerBoardEntry(e, p = BUSINESS_DEFAULTS) {
  const roles = employerRoles(e, p);
  return roles.length ? { businessId: e.id, name: e.name, ticker: e.ticker, archetype: e.archetype, stage: 2, owner: '', location: e.location, roles } : null;
}

/** Whether this character may apply for this role now, and the DV they roll against. */
export function canApplyEmployer(e, actorId, post, day, p = BUSINESS_DEFAULTS) {
  if (!e.open) return fail('job-closed');
  if (e.staff.some((s) => s.actorId === actorId)) return fail('already-staff');
  if (e.applications.some((a) => a.actorId === actorId)) return fail('job-waiting');
  if (e.jobTries[actorId] != null && day - e.jobTries[actorId] < p.npc.jobs.waitDays) return fail('job-wait');
  if (!employerRoles(e, p).some((r) => r.post === post)) return fail('job-closed');
  return { ok: true, dv: roleDv(e, post, p) };
}

function addStaff(e, { id, actorId, name, post, status, pct, day }) {
  const staff = cleanStaff({ id, actorId, name, post, status, base: e.roles[post].wage, pct, ...(status === 'active' ? { hiredDay: day } : {}) });
  staff.wage = wageOf(staff);
  e.staff.push(staff);
  return staff;
}

/** The GM's answer to an application: hired, they start at once, a better roll on a better wage. */
export function decideEmployerApplication(e, id, yes, day, p = BUSINESS_DEFAULTS) {
  const application = e.applications.find((a) => a.id === id);
  if (!application) return fail('no-application');
  e.applications = e.applications.filter((a) => a !== application);
  if (!yes) return { ok: true, hired: false, application };
  if (!e.roles[application.post] || taken(e, application.post) >= e.roles[application.post].count) return fail('post-full');
  const staff = addStaff(e, { id: `stf_${application.actorId}`, actorId: application.actorId, name: application.name, post: application.post, status: 'active', pct: p.npc.jobs.pct[application.band] ?? 1, day });
  return { ok: true, hired: true, application, staff };
}

/** The GM offers a character a role, at its wage; they accept or turn it down from Your jobs. */
export function offerEmployerJob(e, { actorId, name, post }, day) {
  if (e.staff.some((s) => s.actorId === actorId)) return fail('already-staff');
  if (!e.roles[post]) return fail('job-closed');
  if (taken(e, post) >= e.roles[post].count) return fail('post-full');
  e.applications = e.applications.filter((a) => a.actorId !== actorId);
  return { ok: true, staff: addStaff(e, { id: `stf_${actorId}`, actorId, name, post, status: 'offered', pct: 1, day }) };
}

/** The character's answer to an offer, or their notice. Quitting is at once, with nothing owed either way. */
export function answerEmployer(e, actorId, type, day) {
  const staff = e.staff.find((s) => s.actorId === actorId);
  if (!staff) return fail('not-staff');
  if (type === 'acceptJob') {
    if (staff.status !== 'offered') return fail('not-offered');
    staff.status = 'active';
    staff.hiredDay = day;
    return { ok: true, staff };
  }
  if (type === 'declineJob' && staff.status !== 'offered') return fail('not-offered');
  e.staff = e.staff.filter((s) => s !== staff);
  return { ok: true, staff };
}

/** The GM lets someone go: a week's pay. */
export function dismissEmployee(e, staffId) {
  const staff = e.staff.find((s) => s.id === staffId);
  if (!staff) return fail('not-staff');
  e.staff = e.staff.filter((s) => s !== staff);
  return { ok: true, staff, paid: staff.status === 'active' ? staff.wage : 0 };
}

/** Whether this character can work a shift here this week, and the DV they roll against. */
export function canShiftEmployer(e, actorId, p = BUSINESS_DEFAULTS) {
  const staff = e.staff.find((s) => s.actorId === actorId && s.status === 'active');
  if (!staff) return fail('not-staff');
  if (e.period.shifts[actorId]) return fail('shift-done');
  return { ok: true, staff, dv: roleDv(e, staff.post, p) };
}

export function workEmployerShift(e, actorId, band) {
  const can = canShiftEmployer(e, actorId);
  if (!can.ok) return can;
  e.period.shifts = { ...e.period.shifts, [actorId]: band };
  return { ok: true };
}

/** What a promotion would pay: 10% more. Nothing caps it; the GM set the wage. */
export const promotedEmployerWage = (staff, p = BUSINESS_DEFAULTS) => Math.round(staff.base * (Math.round((staff.pct + p.npc.shift.raise) * 100) / 100));

export function decideEmployerPromotion(e, staffId, yes, day, p = BUSINESS_DEFAULTS) {
  const staff = e.staff.find((s) => s.id === staffId && s.status === 'active');
  if (!staff?.promotion) return fail('no-promotion');
  delete staff.promotion;
  staff.promotedDay = day;
  if (yes) {
    staff.pct = Math.round((staff.pct + p.npc.shift.raise) * 100) / 100;
    staff.promotions = (staff.promotions ?? 0) + 1;
    staff.standing = p.npc.shift.afterPromotion;
    staff.wage = wageOf(staff);
  }
  return { ok: true, staff };
}

/**
 * Close every week that has ended by `day`. Each pays its wage, part of it for a week started part way through, and the
 * shift's bonus; standing moves as at an NPC's company, and one let go gets a week's pay.
 * @returns {{employer: object, events: object[], wealth: object, weeks: number}}
 */
export function closeEmployerWeeks(e, day, p = BUSINESS_DEFAULTS, shiftDays = {}) {
  const events = [];
  const wealth = {};
  let weeks = 0;
  while (e.period.endDay <= day && weeks < p.npc.corp.catchUp) {
    const { startDay, endDay } = e.period;
    for (const staff of e.staff.filter((s) => s.status === 'active')) {
      const from = Math.max(startDay, staff.hiredDay ?? startDay);
      const band = e.period.shifts[staff.actorId];
      const paid = Math.round((staff.wage * clamp(endDay - from, 0, WEEK)) / WEEK);
      const bonus = Math.round(staff.wage * (p.npc.shift.bonus[band] ?? 0));
      events.push({ type: 'payslip', actorId: staff.actorId, post: staff.post, wage: staff.wage, paid, bonus });
      const verdict = judgeWeek(staff, band, from > startDay || shiftedIn(shiftDays, staff.actorId, startDay, endDay), endDay, p);
      if (verdict === 'sack') {
        e.staff = e.staff.filter((s) => s !== staff);
        wealth[staff.actorId] = (wealth[staff.actorId] ?? 0) + staff.wage;
        events.push({ type: 'shiftSacked', actorId: staff.actorId, paid: staff.wage });
      } else if (verdict === 'warn') {
        events.push({ type: 'shiftWarned', actorId: staff.actorId });
      }
    }
    e.period = { startDay: endDay, endDay: endDay + WEEK, shifts: {} };
    weeks++;
  }
  // A calendar jumped further than that starts afresh, from today.
  if (e.period.endDay <= day) e.period = { startDay: day, endDay: day + WEEK, shifts: {} };
  return { employer: e, events, wealth, weeks };
}

/** What Your jobs needs of a job here: the same shape as a job at a business. */
export function employerJob(e, staff, p = BUSINESS_DEFAULTS) {
  return {
    businessId: e.id, businessName: e.name, ticker: e.ticker, corp: true, archetype: e.archetype, stage: 2,
    staffId: staff.id, post: staff.post, status: staff.status, wage: staff.wage, hiredDay: staff.hiredDay ?? null, owed: 0, overtime: 0, asks: [],
    ...(staff.status === 'active' ? { boss: { band: bossBand(standingOf(staff, p), p), warned: !!staff.warned, done: e.period.shifts[staff.actorId] ?? null, level: e.roles[staff.post]?.level ?? null, uses: employerUses(e, staff.post, p) } } : {}),
  };
}

/** The player characters working for a market company, for insider heat. */
export const employeesOf = (employers, companyId) => employers.filter((e) => e.companyId === companyId).flatMap((e) => e.staff.filter((s) => s.status === 'active').map((s) => s.actorId));

/** Take one at random out of a list, which it changes. */
const draw = (list, random) => list.splice(Math.min(list.length - 1, Math.floor(random() * list.length)), 1)[0];

/** A rolled opening's wage: its level's going rate at a company, varied by up to `wageSpread` either way, to `wageStep` eb. */
function rolledWage(post, level, random, p) {
  const c = p.npc.corp;
  const rate = postRate(post, c.levels[level].base, 2, p) * (1 - c.wageSpread + 2 * c.wageSpread * random());
  return Math.round(rate / c.wageStep) * c.wageStep;
}

/** The posts a kind of business offers with skills of their own, less those `taken`. */
const freePosts = (archetype, taken, p) => p.npc.corp.posts.filter((post) => !taken.includes(post) && postUses(post, ARCHETYPES[archetype], p).some((u) => u.adj === 0));

/**
 * The listed companies a roll can pick, each with the kind its openings are worked in and the posts free for them: a
 * company that already hires keeps its kind and its posts, and one not hiring, or with no post free, is left out.
 */
function rollable(companies, employers, p) {
  const c = p.npc.corp;
  return companies.filter((company) => company.listed).map((company) => {
    const employer = employers.find((e) => e.companyId === company.id) ?? null;
    if (employer) return employer.open ? { company, employer, archetype: employer.archetype, posts: freePosts(employer.archetype, Object.keys(employer.roles), p) } : null;
    const archetype = Object.hasOwn(c.kinds, company.sector) ? c.kinds[company.sector] : c.kind;
    return { company, employer: null, archetype, posts: freePosts(archetype, [], p) };
  }).filter((pick) => pick?.posts.length);
}

/**
 * What rolling again clears first: the rolled openings no one is in (working or offered) and no application is waiting
 * on, then the rolled employers left with no roles, no staff and no application waiting. The GM's own roles, and
 * employers the GM has stopped hiring at, stay as they are.
 * @returns {{employers: object[], removeRoles: {employerId: string, posts: string[]}[], removeEmployers: string[]}} the
 *          employers as they are once cleared, which the roll picks from, and what to remove
 */
function staleOpenings(employers) {
  const out = { employers: [], removeRoles: [], removeEmployers: [] };
  for (const e of employers) {
    const posts = e.open ? Object.entries(e.roles).filter(([post, r]) => r.rolled && !taken(e, post) && !e.applications.some((a) => a.post === post)).map(([post]) => post) : [];
    const roles = Object.fromEntries(Object.entries(e.roles).filter(([post]) => !posts.includes(post)));
    if (e.open && e.rolled && !Object.keys(roles).length && !e.staff.length && !e.applications.length) {
      out.removeEmployers.push(e.id);
      continue;
    }
    if (posts.length) out.removeRoles.push({ employerId: e.id, posts });
    out.employers.push(posts.length ? { ...e, roles } : e);
  }
  return out;
}

/** How many companies a roll could pick, once the board is cleared: the most d4s it can use. */
export const rollableCompanies = (companies, employers, p = BUSINESS_DEFAULTS) => rollable(companies, staleOpenings(employers).employers, p).length;

/**
 * The GM's Roll for job openings, worked out from the dice. It first clears the rolled openings no one has taken up
 * (see `staleOpenings`), so their posts and companies can be picked again. Then `dice.companies` (a d6) picks that
 * many listed companies at random, each once (all of them if there are fewer); the nth picked gets `dice.openings[n]`
 * (a d4) openings on different posts, as many as it has free, and each opening's level is its d6 in `dice.levels[n]`.
 * `random` picks the companies and posts and varies the wages. Pure: the caller saves what it returns.
 * @returns {{removeEmployers: string[], update: {employerId: string, roles: object}[], create: object[], removeRoles: object[], d6: number, picks: object[]}}
 *          the rolled employers to remove, which come first; each other employer the roll changes, with its roles as
 *          they end up (its stale openings gone, its new ones in); the employers to create; the stale openings taken
 *          out (posts by employer); and for the GM's card, the company die and each company picked, with its d4 and its
 *          openings (post, level d6, level, DV and wage)
 */
export function planJobOpenings({ dice, companies, employers, random = Math.random }, p = BUSINESS_DEFAULTS) {
  const c = p.npc.corp;
  const { employers: kept, removeRoles, removeEmployers } = staleOpenings(employers);
  const finalRoles = new Map(removeRoles.map(({ employerId }) => [employerId, kept.find((e) => e.id === employerId).roles]));
  const pool = rollable(companies, kept, p);
  const plan = { removeEmployers, update: [], create: [], removeRoles, d6: dice.companies, picks: [] };
  for (let n = 0; n < dice.companies && pool.length; n++) {
    const { company, employer, archetype, posts } = draw(pool, random);
    const name = employer?.name ?? company.name;
    const ticker = employer?.ticker ?? company.ticker;
    const roles = {};
    const openings = (dice.levels[n] ?? []).slice(0, Math.min(dice.openings[n] ?? 0, posts.length)).map((d6) => {
      const post = draw(posts, random);
      const [, level] = c.levelOdds.find(([upTo]) => d6 <= upTo);
      const wage = rolledWage(post, level, random, p);
      roles[post] = { count: 1, wage, level, dv: c.levels[level].dv, rolled: true };
      return { post, d6, level, dv: c.levels[level].dv, wage };
    });
    plan.picks.push({ companyId: company.id, name, ticker, d4: dice.openings[n] ?? 0, openings });
    if (employer) finalRoles.set(employer.id, { ...employer.roles, ...roles });
    else plan.create.push({ companyId: company.id, name, ticker, archetype, roles, rolled: true });
  }
  plan.update = [...finalRoles].map(([employerId, roles]) => ({ employerId, roles }));
  return plan;
}
