/**
 * Market GM Console: the window, its tabs, and the previews they share.
 * @file scripts/ui/GMConsole/GMConsoleApp.js
 * @description Each tab's actions and data live in ./tabs; only the open tab's data is built.
 */

import { ProductionCatalog } from '../../data/ProductionCatalog.js';
import { MODULE_ID, HOOKS } from '../../utils/constants.js';
import { PreviewService } from '../../services/PreviewService.js';
import { BaseApplication } from '../BaseApplication.js';
import { L } from '../format.js';
import { coneChart } from '../components/chart.js';
import * as pending from './tabs/pending.js';
import * as market from './tabs/market.js';
import * as events from './tabs/events.js';
import * as actions from './tabs/actions.js';
import * as companies from './tabs/companies.js';
import * as npcBusinesses from './tabs/npcBusinesses.js';
import * as funds from './tabs/funds.js';
import * as brokers from './tabs/brokers.js';
import * as gigs from './tabs/gigs.js';
import * as heat from './tabs/heat.js';
import * as businesses from './tabs/businesses.js';
import * as jobMarket from './tabs/jobMarket.js';
import * as syndicates from './tabs/syndicates.js';
import * as factions from './tabs/factions.js';
import * as production from './tabs/production.js';
import * as netRuns from './tabs/netRuns.js';
import { NetArchitectAdapter } from '../../integrations/NetArchitectAdapter.js';
import * as tools from './tabs/tools.js';

const TABS = { pending, market, events, actions, brokers, businesses, jobMarket, syndicates, heat, gigs, companies, npcBusinesses, funds, factions, production, netRuns, tools };
/** The two rows of buttons: each group, and its tabs in display order. */
const GROUPS = {
  pending: ['pending'],
  market: ['market', 'events', 'actions', 'brokers'],
  players: ['businesses', 'jobMarket', 'syndicates', 'heat'],
  tools: ['gigs', 'companies', 'npcBusinesses', 'funds', 'factions', 'production', 'netRuns', 'tools'],
};
const groupOf = (tab) => Object.keys(GROUPS).find((g) => GROUPS[g].includes(tab));
const PARTIALS = `modules/${MODULE_ID}/templates/gm/console`;

export class GMConsoleApp extends BaseApplication {
  static DEFAULT_OPTIONS = {
    id: 'nci-gm-console',
    window: { title: 'NCI.GMConsole.Title', icon: 'fas fa-sliders' },
    position: { width: 1200, height: 680 },
    actions: {
      switchTab: GMConsoleApp._onTab,
      ...Object.assign({}, ...Object.values(TABS).map((tab) => tab.actions)),
    },
  };

  static PARTS = {
    body: {
      template: `modules/${MODULE_ID}/templates/gm/console.hbs`,
      templates: [...Object.keys(TABS), 'preview', 'business-entry', 'needs', 'pending-controls', 'corp-roles'].map((t) => `${PARTIALS}/${t}.hbs`),
    },
  };

  tab = 'market';
  /** The tab last open in each group, to go back to when the group is chosen again. */
  lastInGroup = {};
  preview = null;
  /** The last self-check, kept so it stays on screen while the GM works. */
  checkReport = null;
  _refresh = () => this.render();

  _onFirstRender(context, options) {
    super._onFirstRender?.(context, options);
    Hooks.on(HOOKS.MARKET_UPDATED, this._refresh);
    Hooks.on(HOOKS.COMPANIES_CHANGED, this._refresh);
    Hooks.on(HOOKS.GIGS_CHANGED, this._refresh);
    Hooks.on(HOOKS.HEAT_CHANGED, this._refresh);
    Hooks.on(HOOKS.BUSINESSES_CHANGED, this._refresh);
    Hooks.on(HOOKS.SYNDICATES_CHANGED, this._refresh);
  }

  _onClose(options) {
    Hooks.off(HOOKS.MARKET_UPDATED, this._refresh);
    Hooks.off(HOOKS.COMPANIES_CHANGED, this._refresh);
    Hooks.off(HOOKS.GIGS_CHANGED, this._refresh);
    Hooks.off(HOOKS.HEAT_CHANGED, this._refresh);
    Hooks.off(HOOKS.BUSINESSES_CHANGED, this._refresh);
    Hooks.off(HOOKS.SYNDICATES_CHANGED, this._refresh);
    super._onClose?.(options);
  }

  /** A tab's own button, or a group's: that group's last tab, or else its first. */
  static _onTab(event, target) {
    // A Pending row opens its tab, but not for a click on the fields and buttons it holds.
    if (event?.target?.closest?.('.nci-rowactions')) return;
    const { tab, group } = target.dataset;
    const chosen = group ? this.lastInGroup[group] ?? GROUPS[group]?.[0] : tab;
    if (chosen in TABS) {
      this.tab = chosen;
      this.lastInGroup[groupOf(chosen)] = chosen;
    }
    this.render();
  }

  // ── Previews (the Market and Events tabs) ──────────────────────────────────

  /** Run the preview for a scenario and show it. */
  _showPreview(scenario, days, title) {
    const result = PreviewService.run(scenario, days);
    if (!result.ok) {
      ui.notifications.warn(L(`NCI.Preview.Reason.${result.reason}`));
      return;
    }
    const s = result.summary;
    const pc = (v) => `${v >= 0 ? '+' : ''}${(v * 100).toFixed(1)}%`;
    this.preview = {
      kind: scenario.kind,
      title: L('NCI.Preview.Title', { title, days: result.ticks }),
      chart: coneChart(result.baseline, result.scenario),
      summary: L(result.single ? 'NCI.Preview.SummarySingle' : 'NCI.Preview.SummaryGroup', {
        median: pc(s.scenarioMedianChange),
        base: pc(s.baselineMedianChange),
        low: pc(s.scenarioLow),
        high: pc(s.scenarioHigh),
        higher: Math.round(s.higherShare * 100),
        paths: result.paths,
      }),
    };
    this.render();
  }

  /** A preview button opens its preview, and while that preview is showing the same button closes it. */
  _togglePreview(kind, show) {
    if (this.preview?.kind === kind) {
      this.preview = null;
      this.render();
      return;
    }
    show();
  }

  // ── Context ────────────────────────────────────────────────────────────────

  /** The Production tab's archetype picker and drop box (P1a), which are not clicks. */
  async _onRender(context, options) {
    await super._onRender(context, options);
    const root = this.element;
    // A business's or syndicate's row stays open, or shut, as the GM left it while the console redraws.
    this.folds ??= new Set();
    for (const fold of root.querySelectorAll('details[data-fold]')) {
      fold.open = this.folds.has(fold.dataset.fold);
      fold.addEventListener('toggle', () => (fold.open ? this.folds.add(fold.dataset.fold) : this.folds.delete(fold.dataset.fold)));
    }
    root.querySelector('[data-production-archetype]')?.addEventListener('change', (event) => {
      this.productionArchetype = event.target.value;
      this.render();
    });
    // Write a contract (C1): the item list is the chosen business's.
    root.querySelector('[data-contract-business]')?.addEventListener('change', (event) => {
      this.contractBusiness = event.target.value;
      this.render();
    });
    // A tab's own listeners for what aren't clicks.
    TABS[this.tab]?.onRender?.(this, root);
    root.querySelector('[data-production-drop]')?.addEventListener('drop', (event) => {
      event.preventDefault();
      try {
        event.target.value = JSON.parse(event.dataTransfer.getData('text/plain')).uuid ?? '';
      } catch {
        event.target.value = event.dataTransfer.getData('text/plain');
      }
    });
  }

  async _prepareContext() {
    await ProductionCatalog.load();
    const waiting = pending.waiting();
    const tabs = Object.keys(TABS).map((t) => ({ id: t, label: L(`NCI.GMConsole.Tab.${t}`), count: waiting[t] ?? 0, active: t === this.tab }));
    const group = groupOf(this.tab);
    const context = {
      tab: this.tab,
      tabs,
      groups: Object.keys(GROUPS).map((g) => ({
        id: g,
        label: L(`NCI.GMConsole.Group.${g}`),
        count: GROUPS[g].reduce((a, t) => a + (waiting[t] ?? 0), 0),
        active: g === group,
      })),
      // A group of one has no second row.
      // NET runs only with a NET module there: NET Architect or its NCI Edition (X2a).
      subTabs: GROUPS[group].length > 1 ? GROUPS[group].filter((t) => t !== 'netRuns' || NetArchitectAdapter.present()).map((t) => tabs.find((x) => x.id === t)) : [],
      activeGM: game.user.id === game.users.activeGM?.id,
    };
    for (const t of Object.keys(TABS)) context[`is${t[0].toUpperCase()}${t.slice(1)}`] = t === this.tab;
    return { ...context, ...TABS[this.tab].context(this) };
  }
}
