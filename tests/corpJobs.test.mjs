import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createEmployer, updateEmployer, normalizeEmployer, employerRoles, employerBoardEntry, canApplyEmployer, recordApplication, decideEmployerApplication,
  offerEmployerJob, answerEmployer, dismissEmployee, canShiftEmployer, workEmployerShift, decideEmployerPromotion, promotedEmployerWage,
  closeEmployerWeeks, employerJob, employeesOf, isEmployerId, planJobOpenings, BUSINESS_DEFAULTS as P,
} from '../scripts/engine/index.js';

const DAY = 30000;
const R = P.npc.shift;

function arasaka(over = {}) {
  const made = createEmployer({ id: 'emp_ara', companyId: 'ARA', name: 'Arasaka', ticker: 'ARA', archetype: 'security', roles: { security: { count: 2, wage: 400, level: 'senior' }, sales: { count: 1, wage: 300, level: 'junior', dv: 12 } }, day: DAY, ...over });
  assert.equal(made.ok, true, made.reason);
  return made.employer;
}

/** pc1 hired on a solid roll. */
function hired() {
  const e = arasaka();
  recordApplication(e, { id: 'a1', actorId: 'pc1', name: 'Boar', post: 'security', band: 'solid', day: DAY });
  const done = decideEmployerApplication(e, 'a1', true, DAY);
  assert.equal(done.ok, true);
  return { e, staff: done.staff };
}

test('an employer needs a company, a kind and a role', () => {
  assert.equal(isEmployerId(arasaka().id), true);
  assert.equal(createEmployer({ id: 'emp_x', companyId: '', archetype: 'security', roles: { floor: { count: 1, wage: 100 } }, day: DAY }).reason, 'no-company');
  assert.equal(createEmployer({ id: 'emp_x', companyId: 'X', archetype: 'nope', roles: { floor: { count: 1, wage: 100 } }, day: DAY }).reason, 'bad-archetype');
  assert.equal(createEmployer({ id: 'emp_x', companyId: 'X', archetype: 'clinic', roles: { hand: { count: 1, wage: 100 }, floor: { count: 0, wage: 100 } }, day: DAY }).reason, 'no-roles', 'back room posts and empty roles are dropped');
});

test('the board shows roles with places free, with the kind\'s skills', () => {
  const e = arasaka();
  const entry = employerBoardEntry(e);
  assert.equal(entry.ticker, 'ARA');
  assert.deepEqual(entry.roles.map((r) => [r.post, r.level, r.wage]), [['security', 'senior', 400], ['sales', 'junior', 300]]);
  assert.ok(entry.roles[0].uses.length);
  assert.equal(JSON.stringify(entry).includes('"dv"'), false, 'no DV: only the GM\'s side knows it');
  updateEmployer(e, { open: false });
  assert.equal(employerBoardEntry(e), null, 'not hiring');
});

test('apply once a week; a pass waits for the GM and is hired on a wage by the roll', () => {
  const e = arasaka();
  assert.equal(canApplyEmployer(e, 'pc1', 'security', DAY).ok, true);
  recordApplication(e, { id: 'a1', actorId: 'pc1', name: 'Boar', post: 'security', band: 'strong', day: DAY });
  assert.equal(canApplyEmployer(e, 'pc1', 'security', DAY).reason, 'job-waiting');
  const done = decideEmployerApplication(e, 'a1', true, DAY + 1);
  assert.equal(done.staff.wage, Math.round(400 * P.npc.jobs.pct.strong));
  assert.equal(canApplyEmployer(e, 'pc1', 'sales', DAY + 1).reason, 'already-staff');
  recordApplication(e, { id: 'a2', actorId: 'pc2', name: 'Vex', post: 'sales', band: 'failure', day: DAY });
  assert.equal(canApplyEmployer(e, 'pc2', 'sales', DAY + 3).reason, 'job-wait');
  assert.equal(canApplyEmployer(e, 'pc2', 'sales', DAY + P.npc.jobs.waitDays).ok, true);
});

test('a full role closes', () => {
  const e = arasaka();
  offerEmployerJob(e, { actorId: 'pc2', name: 'Vex', post: 'sales' }, DAY);
  assert.equal(canApplyEmployer(e, 'pc3', 'sales', DAY).reason, 'job-closed', 'an offer holds the place');
  assert.equal(offerEmployerJob(e, { actorId: 'pc3', name: 'Kit', post: 'sales' }, DAY).reason, 'post-full');
});

test('the GM\'s offer: accepted at the role\'s wage, or turned down; quitting is at once', () => {
  const e = arasaka();
  const offered = offerEmployerJob(e, { actorId: 'pc2', name: 'Vex', post: 'sales' }, DAY).staff;
  assert.equal(offered.status, 'offered');
  assert.equal(offered.wage, 300);
  assert.equal(canShiftEmployer(e, 'pc2').reason, 'not-staff', 'not until accepted');
  assert.equal(answerEmployer(e, 'pc2', 'acceptJob', DAY + 2).ok, true);
  assert.equal(offered.hiredDay, DAY + 2);
  assert.equal(answerEmployer(e, 'pc2', 'declineJob', DAY + 2).reason, 'not-offered');
  assert.equal(answerEmployer(e, 'pc2', 'quitJob', DAY + 3).ok, true);
  assert.equal(e.staff.length, 0);
});

test('a new wage for a role reaches those in it', () => {
  const { e, staff } = hired();
  updateEmployer(e, { roles: { security: { count: 2, wage: 500 }, sales: { count: 1, wage: 300 } } });
  assert.equal(staff.wage, 500);
});

test('one shift a week; the close pays the wage and the bonus from outside, and moves standing', () => {
  const { e, staff } = hired();
  assert.equal(workEmployerShift(e, 'pc1', 'exceptional').ok, true);
  assert.equal(canShiftEmployer(e, 'pc1').reason, 'shift-done');
  const out = closeEmployerWeeks(e, DAY + 7);
  assert.equal(out.weeks, 1);
  const slip = out.events.find((x) => x.type === 'payslip');
  assert.equal(slip.paid, 400, 'hired on its first day: a whole week');
  assert.equal(slip.bonus, Math.round(400 * R.bonus.exceptional));
  assert.equal(staff.standing, R.start + R.moves.exceptional);
  assert.deepEqual(e.period, { startDay: DAY + 7, endDay: DAY + 14, shifts: {} });
  assert.equal(closeEmployerWeeks(e, DAY + 13).weeks, 0, 'not before the week ends');
});

test('hired part way through, a part week\'s pay and no penalty', () => {
  const e = arasaka();
  offerEmployerJob(e, { actorId: 'pc2', name: 'Vex', post: 'sales' }, DAY);
  answerEmployer(e, 'pc2', 'acceptJob', DAY + 4);
  const out = closeEmployerWeeks(e, DAY + 7);
  assert.equal(out.events[0].paid, Math.round((300 * 3) / 7));
  assert.equal(e.staff[0].standing, R.start);
});

test('missed weeks warn and then sack with a week\'s pay, caught up if the calendar jumps', () => {
  const { e } = hired();
  const out = closeEmployerWeeks(e, DAY + 7 * 5);
  assert.equal(out.weeks, 5);
  assert.deepEqual(out.events.filter((x) => x.type !== 'payslip').map((x) => x.type), ['shiftWarned', 'shiftSacked']);
  assert.equal(out.wealth.pc1, 400);
  assert.equal(e.staff.length, 0);
  assert.equal(out.events.filter((x) => x.type === 'payslip').length, 5, 'paid for each week worked');
});

test('a shift at another job excuses the week here, but earns nothing here', () => {
  const { e, staff } = hired();
  const out = closeEmployerWeeks(e, DAY + 7, P, { pc1: [DAY + 3] });
  assert.equal(staff.standing, R.start);
  assert.equal(out.events.find((x) => x.type === 'payslip').bonus, 0);
});

test('a long jump starts afresh from today', () => {
  const e = arasaka();
  const out = closeEmployerWeeks(e, DAY + 7 * (P.npc.corp.catchUp + 10));
  assert.equal(out.weeks, P.npc.corp.catchUp);
  assert.equal(e.period.startDay, DAY + 7 * (P.npc.corp.catchUp + 10));
});

test('trusted brings a promotion: 10% more, with no cap', () => {
  const { e, staff } = hired();
  staff.standing = 70;
  workEmployerShift(e, 'pc1', 'solid');
  closeEmployerWeeks(e, DAY + 7);
  assert.equal(staff.promotion, true);
  const promised = promotedEmployerWage(staff);
  assert.equal(decideEmployerPromotion(e, staff.id, true, DAY + 7).ok, true);
  assert.equal(staff.wage, promised);
  assert.equal(staff.wage, Math.round(400 * (P.npc.jobs.pct.solid + R.raise)));
  assert.equal(staff.standing, R.afterPromotion);
  assert.equal(decideEmployerPromotion(e, staff.id, true, DAY + 7).reason, 'no-promotion');
});

test('the GM lets one go with a week\'s pay', () => {
  const { e, staff } = hired();
  const done = dismissEmployee(e, staff.id);
  assert.equal(done.paid, 400);
  assert.equal(e.staff.length, 0);
});

test('Your jobs gets the shape a business job has, with the shift', () => {
  const { e, staff } = hired();
  const job = employerJob(e, staff);
  assert.equal(job.businessId, 'emp_ara');
  assert.equal(job.corp, true);
  assert.equal(job.boss.band, 'reliable');
  assert.equal(job.boss.level, 'senior', 'the shift window names the level');
  assert.equal(JSON.stringify(job).includes('"dv"'), false, 'and the sheet carries no DV');
  assert.ok(job.boss.uses.length);
  workEmployerShift(e, 'pc1', 'narrow');
  assert.equal(employerJob(e, staff).boss.done, 'narrow');
});

test('employees count as insiders on their company', () => {
  const { e } = hired();
  offerEmployerJob(e, { actorId: 'pc2', name: 'Vex', post: 'sales' }, DAY);
  assert.deepEqual(employeesOf([e], 'ARA'), ['pc1'], 'not one only offered');
  assert.deepEqual(employeesOf([e], 'MIL'), []);
});

test('a stored record reads back the same', () => {
  const { e } = hired();
  workEmployerShift(e, 'pc1', 'strong');
  assert.deepEqual(normalizeEmployer(JSON.parse(JSON.stringify(e))), e);
});

// ── Levels on roles ──────────────────────────────────────────────────────────

test('the levels: Junior DV 13 on a base of 9, Intermediate DV 17 on 12, Senior DV 21 on 16, by a d6 of 1-3, 4-5 and 6', () => {
  const { levels, levelOdds } = P.npc.corp;
  assert.deepEqual(Object.fromEntries(Object.entries(levels).map(([k, l]) => [k, [l.dv, l.base]])), { junior: [13, 9], intermediate: [17, 12], senior: [21, 16] });
  assert.deepEqual([1, 2, 3, 4, 5, 6].map((n) => levelOdds.find(([upTo]) => n <= upTo)[1]), ['junior', 'junior', 'junior', 'intermediate', 'intermediate', 'senior']);
});

test('an old record\'s roles read back as Intermediate, at the employer\'s DV', () => {
  const old = { id: 'emp_old', companyId: 'ARA', name: 'Arasaka', archetype: 'security', dv: 15, roles: { security: { count: 2, wage: 400 } }, staff: [], period: { startDay: DAY, endDay: DAY + 7 } };
  assert.deepEqual(normalizeEmployer(old).roles, { security: { count: 2, wage: 400, level: 'intermediate', dv: 15 } });
  assert.equal(normalizeEmployer({ ...old, dv: undefined }).roles.security.dv, 17, 'no DV at all: the default');
});

test('a role\'s level gives its DV, unless the GM set one', () => {
  const e = arasaka();
  assert.deepEqual(e.roles.security, { count: 2, wage: 400, level: 'senior', dv: 21 });
  assert.deepEqual(e.roles.sales, { count: 1, wage: 300, level: 'junior', dv: 12 });
  updateEmployer(e, { roles: { ...e.roles, floor: { count: 1, wage: 200, level: 'nope', dv: 99 } } });
  assert.deepEqual(e.roles.floor, { count: 1, wage: 200, level: 'intermediate', dv: 30 }, 'an unknown level is Intermediate, the DV no more than 30');
});

test('an application and a shift are checked against the role\'s own DV', () => {
  const e = arasaka();
  assert.equal(canApplyEmployer(e, 'pc1', 'security', DAY).dv, 21);
  assert.equal(canApplyEmployer(e, 'pc1', 'sales', DAY).dv, 12);
  offerEmployerJob(e, { actorId: 'pc2', name: 'Vex', post: 'sales' }, DAY);
  answerEmployer(e, 'pc2', 'acceptJob', DAY);
  assert.equal(canShiftEmployer(e, 'pc2').dv, 12);
  updateEmployer(e, { roles: { security: e.roles.security, sales: { ...e.roles.sales, dv: 15 } } });
  assert.equal(canShiftEmployer(e, 'pc2').dv, 15, 'the GM\'s change reaches those in it');
});

test('a rolled opening is marked, and keeps its mark while the GM leaves it as it is', () => {
  const e = arasaka({ roles: { security: { count: 1, wage: 250, level: 'senior', rolled: true } } });
  assert.equal(e.roles.security.rolled, true);
  // The edit form posts every role, as it stands.
  updateEmployer(e, { location: 'Watson', roles: { security: { count: 1, wage: 250, level: 'senior', dv: 21 }, sales: { count: 0, wage: 300 } } });
  assert.deepEqual(e.roles.security, { count: 1, wage: 250, level: 'senior', dv: 21, rolled: true });
  assert.deepEqual(normalizeEmployer(JSON.parse(JSON.stringify(e))), e);
});

test('a rolled opening the GM changes becomes one of the GM\'s own, and the others stay rolled', () => {
  const opening = { count: 1, wage: 150, level: 'junior', dv: 13, rolled: true };
  const e = arasaka({ roles: { floor: opening, manager: opening, bookkeeper: opening, sales: opening, security: opening } });
  const { rolled, ...posted } = opening;
  updateEmployer(e, { roles: {
    floor: { ...posted, count: 2 }, manager: { ...posted, wage: 160 }, bookkeeper: { ...posted, level: 'senior', dv: 21 }, sales: { ...posted, dv: 14 }, security: posted,
  } });
  assert.deepEqual(Object.fromEntries(Object.entries(e.roles).map(([post, r]) => [post, !!r.rolled])), { floor: false, manager: false, bookkeeper: false, sales: false, security: true });
});

// ── Rolling for job openings ─────────────────────────────────────────────────

const listed = (id, sector, over = {}) => ({ id, ticker: id, name: `${id} Corp`, sector, listed: true, ...over });
const MARKET = [listed('ARA', 'security'), listed('MIL', 'arms'), listed('BIO', 'biotech'), listed('ZET', 'tech'), listed('TRN', 'transport')];
/** The same dice every time: a 1 on each d4 and a 1 on each level d6, unless given. */
const dice = (companies, openings = Array(companies).fill(1), levels = openings.map((n) => Array(n).fill(1))) => ({ companies, openings, levels });
const plan = (over = {}) => planJobOpenings({ dice: dice(3), companies: MARKET, employers: [], random: () => 0, ...over });

test('a d6 picks that many listed companies, each once', () => {
  const out = plan({ dice: dice(3), random: () => 0.99 });
  const picked = out.create.map((c) => c.companyId);
  assert.equal(picked.length, 3);
  assert.equal(new Set(picked).size, 3, 'no company twice');
  assert.equal(out.d6, 3);
  assert.deepEqual(out.picks.map((x) => x.companyId), picked, 'for the GM\'s card');
});

test('a d4 of openings at each, on different posts, each one place at the level its d6 gives', () => {
  const out = plan({ dice: dice(1, [4], [[1, 4, 6, 3]]) });
  const [made] = out.create;
  assert.equal(Object.keys(made.roles).length, 4, 'four posts');
  assert.deepEqual(Object.values(made.roles).map((r) => [r.count, r.level, r.dv, r.rolled]), [
    [1, 'junior', 13, true], [1, 'intermediate', 17, true], [1, 'senior', 21, true], [1, 'junior', 13, true],
  ]);
  const [pick] = out.picks;
  assert.deepEqual([pick.companyId, pick.d4], ['ARA', 4], 'for the GM\'s card');
  assert.deepEqual(pick.openings.map((o) => [o.post, o.d6, o.level, o.dv, o.wage]), Object.entries(made.roles).map(([post, r], i) => [post, [1, 4, 6, 3][i], r.level, r.dv, r.wage]));
});

test('a wage is the level\'s going rate, up to 10% either way, to the nearest 5 eb', () => {
  const wages = (r) => Object.values(plan({ dice: dice(1, [3], [[1, 5, 6]]), random: () => r }).create[0].roles).map((x) => x.wage);
  assert.deepEqual(wages(0), [115, 150, 225], '90% of about 126, 168 and 252');
  assert.deepEqual(wages(0.5), [125, 170, 250], 'the going rate');
  assert.deepEqual(wages(0.9999), [140, 185, 275], '110%');
  // Every draw: a multiple of 5 eb within 10% of 126, 168 and 252, give or take the 2.5 eb of rounding to it.
  for (let r = 0; r < 1; r += 0.01) {
    wages(r).forEach((wage, i) => {
      const rate = [126, 168, 252][i];
      assert.equal(wage % 5, 0, `${wage} eb`);
      assert.ok(wage >= rate * 0.9 - 2.5 && wage <= rate * 1.1 + 2.5, `${wage} eb against ${rate}`);
    });
  }
});

test('a new employer\'s kind comes from the company\'s sector', () => {
  const kind = (sector) => plan({ dice: dice(1), companies: [listed('X', sector)] }).create[0].archetype;
  assert.deepEqual(
    ['security', 'arms', 'biotech', 'health', 'tech', 'transport', 'consumer', 'energy', 'media', 'finance', 'other', undefined].map(kind),
    ['security', 'gunShop', 'clinic', 'clinic', 'infoShop', 'courier', 'boutique', 'garage', 'media', 'security', 'security', 'security'],
  );
});

test('only listed companies, and all of them when the d6 is more', () => {
  const out = plan({ dice: dice(6), companies: [listed('ARA', 'security'), listed('HID', 'tech', { listed: false }), listed('MIL', 'arms')] });
  assert.deepEqual(out.create.map((c) => c.companyId).sort(), ['ARA', 'MIL']);
  assert.equal(out.picks.length, 2);
});

test('a company that already hires keeps its roles and gets openings only on posts it doesn\'t have', () => {
  const ara = arasaka();
  const out = plan({ dice: dice(1, [4], [[6, 6, 6, 6]]), companies: [listed('ARA', 'tech')], employers: [ara] });
  assert.deepEqual(out.create, [], 'no second employer');
  const posts = out.picks[0].openings.map((o) => o.post);
  assert.equal(posts.length, 4);
  assert.equal(posts.some((post) => post === 'security' || post === 'sales'), false, 'not its own posts');
  const [touched] = out.update;
  assert.equal(touched.employerId, 'emp_ara');
  assert.deepEqual(Object.keys(touched.roles).sort(), ['sales', 'security', ...posts].sort(), 'its roles as they end up');
  assert.deepEqual([touched.roles.security, touched.roles.sales], [ara.roles.security, ara.roles.sales], 'its own as they were');
  assert.equal(posts.every((post) => touched.roles[post].level === 'senior' && touched.roles[post].rolled), true);
  assert.equal(out.picks[0].name, 'Arasaka', 'by the employer\'s name');
  // Only three posts left: three openings, whatever the d4.
  updateEmployer(ara, { roles: { ...ara.roles, floor: { count: 1, wage: 100 }, manager: { count: 1, wage: 100 } } });
  const fewer = plan({ dice: dice(1, [4], [[1, 2, 3, 4]]), companies: [listed('ARA', 'tech')], employers: [ara] });
  assert.equal(fewer.picks[0].openings.length, 3);
  assert.deepEqual(fewer.picks[0].openings.map((o) => o.d6), [1, 2, 3], 'the level d6s it used');
});

test('a company whose employer isn\'t hiring, or has every post, isn\'t picked', () => {
  const shut = arasaka();
  updateEmployer(shut, { open: false });
  const full = arasaka({ id: 'emp_mil', companyId: 'MIL', roles: Object.fromEntries(P.npc.corp.posts.map((post) => [post, { count: 1, wage: 100 }])) });
  const out = plan({ dice: dice(3), companies: MARKET.slice(0, 3), employers: [shut, full] });
  assert.deepEqual([...out.create.map((c) => c.companyId), ...out.update.map((u) => u.employerId)], ['BIO']);
});

test('a new employer from a roll is marked as made by one, and reads back the same', () => {
  const [made] = plan({ dice: dice(1, [2], [[1, 6]]) }).create;
  const e = createEmployer({ ...made, id: 'emp_new', day: DAY }).employer;
  assert.equal(e.rolled, true);
  assert.equal(Object.values(e.roles).every((r) => r.rolled), true);
  assert.deepEqual(normalizeEmployer(JSON.parse(JSON.stringify(e))), e);
  assert.equal(arasaka().rolled, undefined, 'one the GM set up isn\'t');
});

// ── Rolling again ────────────────────────────────────────────────────────────

/** Arasaka with the GM's own two roles and three rolled openings: floor held by pc1, manager with an application waiting, bookkeeper empty. */
function rolledArasaka() {
  const e = arasaka();
  const opening = { count: 1, wage: 150, level: 'junior', rolled: true };
  updateEmployer(e, { roles: { ...e.roles, floor: opening, manager: opening, bookkeeper: opening } });
  offerEmployerJob(e, { actorId: 'pc1', name: 'Boar', post: 'floor' }, DAY);
  answerEmployer(e, 'pc1', 'acceptJob', DAY);
  recordApplication(e, { id: 'a2', actorId: 'pc2', name: 'Vex', post: 'manager', band: 'solid', day: DAY });
  return e;
}

test('rolling again removes the rolled openings nobody holds, and keeps filled ones, waited-on ones and the GM\'s own', () => {
  const out = plan({ dice: dice(0), companies: [listed('ARA', 'security')], employers: [rolledArasaka()] });
  assert.deepEqual(out.removeRoles, [{ employerId: 'emp_ara', posts: ['bookkeeper'] }]);
  assert.deepEqual(out.removeEmployers, []);
  assert.deepEqual(out.update.map((u) => [u.employerId, Object.keys(u.roles).sort()]), [['emp_ara', ['floor', 'manager', 'sales', 'security']]], 'its roles once cleared');
});

test('rolling again removes a rolled employer left with no roles and no staff, and keeps one with someone in it', () => {
  const opening = { count: 1, wage: 150, level: 'junior', rolled: true };
  const empty = createEmployer({ id: 'emp_bio', companyId: 'BIO', name: 'Biotechnica', ticker: 'BIO', archetype: 'clinic', roles: { floor: opening, sales: opening }, rolled: true, day: DAY }).employer;
  const held = createEmployer({ id: 'emp_zet', companyId: 'ZET', name: 'Zetatech', ticker: 'ZET', archetype: 'infoShop', roles: { floor: opening, sales: opening }, rolled: true, day: DAY }).employer;
  offerEmployerJob(held, { actorId: 'pc1', name: 'Boar', post: 'floor' }, DAY);
  const out = plan({ dice: dice(0), employers: [empty, held] });
  assert.deepEqual(out.removeEmployers, ['emp_bio']);
  assert.deepEqual(out.removeRoles, [{ employerId: 'emp_zet', posts: ['sales'] }], 'an offer not yet answered holds its role');
});

test('the posts and companies a refresh frees can be rolled again in the same roll', () => {
  const opening = { count: 1, wage: 150, level: 'junior', rolled: true };
  const every = Object.fromEntries(P.npc.corp.posts.map((post) => [post, opening]));
  const full = arasaka({ roles: { ...every, security: { count: 1, wage: 400, level: 'senior' } } });
  const bio = createEmployer({ id: 'emp_bio', companyId: 'BIO', name: 'Biotechnica', ticker: 'BIO', archetype: 'clinic', roles: every, rolled: true, day: DAY }).employer;
  const out = plan({ dice: dice(2, [4, 1], [[6, 6, 6, 6], [6]]), companies: [listed('ARA', 'security'), listed('BIO', 'biotech')], employers: [full, bio] });
  assert.deepEqual(out.removeEmployers, ['emp_bio']);
  assert.equal(out.removeRoles[0].posts.length, 6, 'every rolled post at Arasaka');
  const [touched] = out.update;
  assert.equal(touched.employerId, 'emp_ara');
  const posts = out.picks.find((pick) => pick.companyId === 'ARA').openings.map((o) => o.post);
  assert.equal(posts.length, 4, 'on posts it had rolled before');
  assert.equal(posts.includes('security'), false, 'never the GM\'s own');
  assert.deepEqual(Object.keys(touched.roles).sort(), ['security', ...posts].sort(), 'the old rolled openings gone, the new ones in');
  assert.deepEqual(out.create.map((c) => [c.companyId, c.archetype, c.rolled]), [['BIO', 'clinic', true]], 'a new employer for Biotechnica');
});

test('an employer the GM has stopped hiring at is left as it is', () => {
  const e = rolledArasaka();
  updateEmployer(e, { open: false });
  const out = plan({ dice: dice(1), companies: [listed('ARA', 'security')], employers: [e] });
  assert.deepEqual([out.removeRoles, out.removeEmployers, out.update, out.create], [[], [], [], []]);
});

test('a rolled employer the GM has stopped hiring at stays, even with no roles left and no one in it', () => {
  const opening = { count: 1, wage: 150, level: 'junior', rolled: true };
  const e = createEmployer({ id: 'emp_bio', companyId: 'BIO', name: 'Biotechnica', ticker: 'BIO', archetype: 'clinic', roles: { floor: opening }, rolled: true, day: DAY }).employer;
  updateEmployer(e, { open: false, roles: {} });
  const out = plan({ dice: dice(0), employers: [e] });
  assert.deepEqual(out.removeEmployers, []);
});

test('a rolled employer with an application waiting stays, even on a post the GM has since closed', () => {
  const opening = { count: 1, wage: 150, level: 'junior', rolled: true };
  const e = createEmployer({ id: 'emp_bio', companyId: 'BIO', name: 'Biotechnica', ticker: 'BIO', archetype: 'clinic', roles: { floor: opening, sales: opening }, rolled: true, day: DAY }).employer;
  recordApplication(e, { id: 'a1', actorId: 'pc2', name: 'Vex', post: 'floor', band: 'solid', day: DAY });
  updateEmployer(e, { roles: { floor: { ...opening, count: 0 }, sales: opening } });
  const out = plan({ dice: dice(0), employers: [e] });
  assert.deepEqual(out.removeEmployers, [], 'Vex\'s application is still waiting on the GM');
  assert.deepEqual(out.removeRoles, [{ employerId: 'emp_bio', posts: ['sales'] }], 'the empty opening still goes');
});
