# Player Guide

How to play Night City's money game, in three parts:

- **[Part 1. The Market](#part-1-the-market):** trade shares and funds, pool money in a syndicate, and move prices.
- **[Part 2. Player Businesses](#part-2-player-businesses):** found a business, run it, make things to sell, and grow it into a listed company.
- **[Part 3. The Underworld](#part-3-the-underworld):** back rooms, dirty cash, illegal goods, corporate crime, and what happens when someone notices.

Your GM decides which parts are switched on in your game.

## How it works

Everything you do is sent to the GM's client, which carries it out. If no GM is online, it waits and happens when one connects. Results show in the window and, where it says so, by Night City Messenger mail.

You work from two windows, both opened from the scene controls:

- The **Market Terminal** (the chart icon in the first group) is for everything in Part 1.
- The **Business** window (the shop icon) is for everything in Parts 2 and 3.

**Colours:** with Pneuma's Visual Tools installed, the **Colour theme** module setting can match its skin: Dark, Light, Pneuma Dark, Pneuma Light or Pneuma Hub, and any Colorize colours. It is your own choice. It starts on matching, so a skin you turn on in Visual Tools shows here too; choose Night City red to keep this module red.

---

# Part 1. The Market

## The terminal

- **Market tab:** every company and fund, with its price, the day's move and a trend line. Click a row for the company page: a chart, the 52-week range, dividend terms, the description, the latest news, a watchlist star, and Buy and Sell buttons. Upcoming IPOs and open share offerings are listed below the table.
- **News tab:** market headlines, corporate actions and anything the GM posts.
- **Portfolio folder:** pick your character at the top. It has four tabs.
  - **Overview:** your balances, holdings, private stakes, total value and a chart of your profit and loss.
  - **Brokerage:** paying in and taking out, your broker and direct trading, founding a syndicate and takeover bids.
  - **Investments:** your positions, syndicates and private stakes. **Paid** is the average price you paid a share, before fees (hover it for the cost with fees). Your P&L counts the fees you paid to buy, so under it you see the split: what the price's move has made or lost, and the fees. A broker's flat fee on a small order can outweigh a rising price for some time.
  - **Ledger:** open and recent orders, your account ledger and requesting a statement.
- **Settings folder:** your price alerts and how you are notified.

## Your brokerage balance

Shown in the Portfolio folder of your terminal, on the Overview and Brokerage tabs, trading uses a **brokerage balance**, separate from the eddies on your character sheet.

- **Deposit** moves eddies from your sheet into the balance (your GM may charge a small fee).
- **Withdraw** moves them back. With a broker, the withdrawal takes the broker's delay and arrives as claimable eddies in a Messenger mail. With no broker it is immediate.
- Every transfer shows in your sheet's wealth history and the account ledger.
- If your GM uses a settlement delay, sale proceeds count toward your value at once but cannot be spent until they settle.

## Two ways to trade

Choose in the Trade window's "Trade through".

**Through a broker** (cheaper, slower). Pick a broker on the Brokerage tab. A broker's skill sets how many market days an order takes (1 to 5) and their fee, which is always less than trading directly. You can also mail your broker in Night City Messenger. **Write to your broker** on the Brokerage tab opens a mail to them, with the formats to hand, and picking a broker adds them to your contacts:

| Mail | Does |
|---|---|
| `BUY 10 ARA` | buy 10 shares at market |
| `SELL 5 MIL @ 80` | a limit order to sell 5 at 80 eb |
| `SELL ALL ARA` | sell your whole holding |
| `WITHDRAW 5000` | withdraw 5,000 eb |
| `STATUS` | your balance and holdings |
| `STATEMENT` | a full statement |
| `CANCEL <ref>` | cancel an order |
| `HELP` | the list of commands |

Brokers reply and confirm fills in character, in their own voice. Put each command on a line of its own. `STATUS`, `STATEMENT` and `HELP` must be the whole message, and a ticker must be on the market. Anything else is treated as ordinary mail, so it gets no automatic reply and the GM answers it if they choose.

**Direct** (instant, dearer). You need a device on the **CorpNet** network in Night City Messenger (or a terminal grant from the GM). Press **Connect to the market terminal** on the Portfolio tab and roll INT + Accounting + 1d10 against the DV. A pass opens a trading session for a while; a failure locks you out for a time (longer on a fumble).

**Funds** can only be traded through a broker.

## Orders

- **Market:** fill at the current price. Buys fill at the ask, sells at the bid.
- **Limit:** buy at or below, or sell at or above, a price you set.
- **Stop:** sell (or buy) once the price crosses a level.
- **Good for the day** or **until cancelled**. Open orders are listed on the Ledger tab, where you can cancel them.

A limit or stop that the price reached during a run of ticks fills even if the price has moved away again.

## Funds, dividends and IPOs

- **Funds** hold several companies. Their unit value follows the companies' prices, plus dividends, less a yearly charge. A skilled broker waives more of a fund's entry and exit charges. Some funds pay their income out as cash.
- **Dividends** are paid into your balance on the company's payout day if you held the shares before it was declared. Switch on **reinvestment** per holding to buy more shares with them.
- **IPOs:** a new company can open for subscription before it lists. Press Subscribe and choose how many shares. Your money is held, not spent, until the listing; if the offer is oversubscribed you get fewer shares. A listed player company's **new share offering** works the same way.

## Alerts, statements and notifications

- **Price alerts** (Settings folder): be told when a stock or fund rises above or falls below a price, or moves by a set percentage in a day. Once or repeating.
- **Statements:** press **Send me a statement**, or mail `STATEMENT` to your broker. Monthly statements are opt-in.
- **Notifications** (Settings folder): choose, per category, mail, chat or off: order results, dividends, price alerts, the monthly statement, big movers, rumours, market headlines and a daily digest. Three are about businesses:
  - **Weekly mail from the businesses you run** (off until you turn it on): the week's takings, upkeep, profit and cash, its event, and what is waiting on you (votes, raises asked for, applicants, a regulator's case), from the business itself.
  - **Reminders a day before a deadline** (on): a vote you haven't cast, a story or a regulator's case not yet answered, a week closing with action slots unused, a raise asked for, a charter's funding, a tender offer you haven't answered, and cash short of the loans and wages due at the close. Each comes once, from whoever owns the deadline: the business, the paper, the regulator, the employee, the Exchange or a syndicate's treasury.
  - **Adverts from businesses** (on): other players' businesses advertise after a strong Promote or when a storefront opens, at most once in four weeks each. Flavour only.
- **Ticker strip:** a per-user setting that shows a price strip at the top of your screen.

## Syndicates

A syndicate is a crew's shared brokerage account.

**Founding and joining**

- On the Brokerage page, press **Start a syndicate**: a window asks for its name and which other characters to invite. Your GM may need to approve it before anyone pays in.
- Members **pay in** from their own brokerage balance and receive **units** at the syndicate's value per unit.
- To leave, **redeem** units for their value, paid after the settlement delay.

**Running it**

- **Officers** trade the syndicate's account from the terminal: in the character list, pick "*syndicate* (as *character*)". Each officer has a **daily limit** for orders and business payments.
- Anything over the limit becomes a **proposal**, decided by a vote of units, as are admitting or removing members, making officers, changing the limit, and dissolving. Proposals last 7 days. The syndicate's **Treasury** mails the members when one is tabled and when it is settled, under the same motion number.
- Members get Messenger mail when proposals open and are decided, and when redemptions are paid.
- **Heat is shared:** the syndicate counts as knowing whatever any member knows.

**In a business**

A syndicate can found, join or invest in a player business. Its officers act for it in the Business window (pick the syndicate in the account list): they roll with their own skills and Luck, pay from its account (cash only, no gear), and cast its vote. Payments over an officer's limit go to the members first. Its business stakes count in its value.

## Looking for work

Mail about a job at an NPC's company or a corporation, payslips included, comes from your employer: the company's owner, or a corporation's Human Resources, who also goes into your Messenger contacts.

The **Jobs** tab of the market window lists roles open at companies around the city, with a rough wage. **Apply** is one roll with your own skill, and you can try each company once a week. You aren't told the DV, for an application or a shift: a corporate role names its level (Junior, Intermediate or Senior) as a guide, and the result comes back from the GM's side. A failure is turned down by mail at once. If you pass, the GM decides, and you'll hear by mail; if you're taken on you start at once, and a better roll earns a better wage, up to half as much again as the wage shown. Your job then shows on **Your jobs**, a tab under **Overview** in the Business window, with any job you hold at another player's business. You can quit at any time.

At a company run by an NPC, **Work a shift** there once a week: one roll with your role's skills, and Luck if you like, for all your jobs together. Only the job you work it at earns the bonus and the rise in performance, but the others don't hold that week against you. A good shift earns a bonus on your payslip and raises your **performance**; a poor one, or not turning up, lowers it. **Your jobs** shows your performance at each job. Fall too far and you'll be warned, then let go. Keep it up and you may be promoted with a raise.

Some market corporations hire too, and their roles appear on the same **Jobs** tab with their ticker. A corporate job works the same way, with a shift a week, a bonus and standing, though the corporation sets the wage. Working for a corporation makes you an insider: trading its shares while a gig is about to move them draws as much heat as if you had run the gig yourself.

## If you're a Media: stories and rumours

A company's market page has **Publish a story**: an exposé to push its price down, or a puff piece to push it up. Your Credibility rank sets how likely the public is to believe it and how far the price can move. Evidence items in your inventory help, and each works once. Holding shares in a company you write about draws heat.

You also hear things. Every few days your Credibility may bring a rumour by mail about a price move on its way, a hidden stake, or a story about to print about a business or a character, which gives you the chance to warn them. The better you roll, the more it says. **Dig for rumours** on a company's page, once a week, does the same for that company. Trading on a rumour still counts for insider heat, though less than trading on something you did yourself.

## Insider trading

If your GM tracks it, trading a company in the gap between learning news (a gig you ran, a rumour, your own company's report) and the price moving on it draws **heat**. You never see the number, but you may hear from your broker, then from NCPD Financial Crimes. A watched character's broker orders become slower and dearer, and the worst cases bring a fine, a frozen account or a broker who drops you.

Once warned, you can try to **cover your tracks** from the Brokerage tab. Each attempt is a skill roll (Trading, Accounting, Business or Bribery) that costs eddies whether it works or not.

A **Lawman** can also **Call in a favour** on the market window's heat panel to bring down their own heat.

### Open an investigation (Lawmen)

A Lawman can also turn the badge on others: **Open an investigation**, on the Portfolio tab of the market window whenever insider heat is in play (under **The badge** if nobody has warned you about your own trading yet), into an NPC's business or a market corporation. It's a Backup roll, costs 500 eb from your own pocket whatever comes of it, and you can do it once a month.

- **The DV:** 15 for an NPC's business. A corporation is harder the bigger it is: 17, 19 or 21, shown beside its name.
- **Evidence:** if anyone has published a story about the target in the last four weeks, it counts as evidence, +2 to your roll.
- **Against an NPC's business:** a pass hands the regulators enough for a case against it.
- **Against a corporation:** a pass puts the investigation in the news, and its price falls the next day: 2%, or 4% on a strong roll and 6% on an exceptional one. The corporation won't forget: any business you hold a stake in loses standing with it. You know the drop is coming, so trading on it draws insider heat.
- **A fumble:** heat, and a smear about you in the press, from the corporation itself or, for an NPC's business, a media company. You can answer it as you would any story about you.
- **Evidence from a NET run:** a data shard about the target counts too, and the investigation uses it up whatever the roll.

### Make a NET run (Netrunners)

A Netrunner can **Make a NET run** from the same place, on the Portfolio tab's **Brokerage** page whenever insider heat is in play (under **The NET** if nobody has warned you about your own trading yet). Pick an NPC's business or a market corporation and roll Interface. The legwork costs 100 eb from your own pocket whatever comes of it, and you can run once a week.

- **The DV:** an NPC's business by its size: 15 for a stall, 17 for a shop, 19 for a chartered company. A corporation by its size among the market's corporations: 17, 19 or 21.
- **A pass** brings back a **data shard**, in your gear (and in Messenger, if your table uses it):
  - from a corporation, what's coming its way: news about to break and price moves on the way, or that there's nothing. Trading on it counts as insider dealing, as for a gig's runners.
  - from an NPC's business, its real ledger: the cash it holds, its Exposure, and who really owns it.
- **Evidence:** a shard is evidence about its target, for a Lawman's investigation or a Media's story, and is used up by whichever uses it.
- **A failure:** you're traced. Heat +5, and any business you hold a stake in loses standing with the target, if it's a faction.
- **A fumble:** traced, and you hit ICE: the GM has something for you.
- **A real run (with a NET module):** a target marked **[map]** can be run for real on the GM's NET map. Pick it and choose **Jack in for real** or the quick roll. The GM is asked to start it. With NET Architect (NCI Edition), jacking in at an access point on the map linked to that target's NET counts the same way. A real run costs nothing, and the data shard you bring out of its node counts +4 as evidence, not +2. Leave without the shard and the run failed; fail or get compromised at any node and you're traced, as above. It still uses your week's run: if you've already made your run this week, a run you jack into won't count, and you're told so.

---

# Part 2. Player Businesses

Open the **Business** window and pick your character (or a syndicate you are an officer of) at the top.

## The Business window

It has five folders:

- **Pending:** everything waiting for your character, across all their businesses, jobs and syndicates, with a count on the folder: votes, invitations, job offers, regulators' notices, takeover offers and rolls that are due. Action it there, or click a row to open it.
- **Overview:** where the business stands.
- **Financial:** the **Ledger** (drawing money, adding funds, loans, dividends and every entry) and **Reports** (monthly reports and weekly digests).
- **Operations:**
  - **Work:** the week's ordinary actions.
  - **Production:** the workshop and stock, for businesses that make things.
  - **Staff** and **Projects**.
  - **Back Room:** the back room and anything illegal or likely to draw attention, including campaigns and Shortcuts (see [Part 3](#part-3-the-underworld)). At a company, only officers see this tab.
- **Ownership:** **Partners** or **Shareholders** (the owners, votes and capital) and **Growth**.

## Starting out

### Founding a business

1. Press **Start a business**. Choose a name, one of ten kinds (ripperdoc clinic, garage or chop shop, bar or club, info shop, boutique or salon, gun shop, courier service, security outfit, screamsheet, food stall) and a district, which sets foot traffic, rent and risk.
2. Put in **eddies**, and **gear** dragged from your sheet, the Items directory or a compendium (valued at its price). Gear from your sheet moves into the business and comes back if it never opens.
3. **Invite partners.** Type in the search field and pick from the matches: another player's character, a syndicate, or an NPC. Each answers and puts in their own. Units follow what each put in, with an optional sweat-equity slice for one partner.

   You can find an **NPC** if your GM has tagged their Night City Messenger contact as an investor, by their name or the contact's. Your GM answers for them and says what they put in. An NPC is a silent partner: they hold units but don't vote or take actions.
4. Once everyone has answered, any partner makes the **setup roll**. It sets the setup cost and the Capacity the business opens with. Your GM may need to approve it.

### The week

A business week closes on the weekday your GM chose.

- **Actions:** a side business has one action slot a week, a registered business two, and a company three. A side business can Work the shop, Promote, Source supplies, Fix the place up, or Keep it safe. A partner takes the slot and rolls.
- **Help:** partners who do not take a slot can make a complementary check for +1 on it.
- **Events:** a week may bring an event (a shakedown, a breakdown, a rival, an inspection, a big order, a staff problem). A partner answers it with a slot and a roll, or lets it cost the week. When someone is behind it, such as a gang, the city's inspectors, a reporter, NCPD or one of your staff, they also mail you in Night City Messenger, and you can write back. When the week closes, they write again about how it went.
- **The close:** takings go into the business's **cash**, and upkeep, wages and loan payments come out. The **Reports** tab keeps a digest of each week; click one for its cashbook.
- **Draws:** each partner may draw their share of last week's profit.
- **Standing:** Reputation, Capacity, Cost base and (once registered) Compliance move with your results, and the Overview tab charts them.

Your GM may decide to play a big event out with you, such as a raid or a hostile faction's move. You'll get a mail and there's nothing to roll: how the scene goes decides it.

A reporter asking questions means a corporation with a grudge is running a story about you. It prints three days into the week, and the public may not believe it, but you won't know until the week closes. Answer it as you would any event: a pass stops the harm and a failure halves it. Depending on what it says, a story that sticks can cost Reputation, attract attention to your back room, or move your share price if you're listed. You'll get a mail saying how it went.

Gangs have their say too, through their own street papers, but only about a business on their turf. A hostile gang can print the same kinds of story (they're believed less and barely touch a share price), warn the neighbourhood to **keep away** (takings down 10% for two weeks; answer it as a story, or face the gang down with Brawling, Tactics or Backup), or **talk to NCPD Vice** about your back room. You hear that last one from a friend; answer it with Streetwise, Bribery, Persuasion or Backup, or next week's raid is twice as likely. A friendly or allied gang may put out **good word** about a business doing well: Reputation goes up at the close, with nothing to answer.

A story can name you, too, if you've drawn the wrong kind of attention lately. You'll get a mail and an **Answer** on your Pending tab, with seven days to roll Persuasion, Composition, Bribery or Credibility. Stay silent and a story that sticks costs you in full: more heat, and some Reputation for your business.

### The roll dialog

Every roll is yours to make, when you press its button. The dialog shows the DV and your chance of each result before you roll, and these levers:

- **Approach:** Careful (safer, smaller effect), Standard, or Bold (bigger swings, and at a company a trail of Exposure).
- **Luck:** spend Luck points from your sheet, +1 each.
- **Help:** +1 if a partner made a complementary check this week.
- **Extra time:** spend a business day for +1.
- **Hire a professional:** a hired skill level, paid from the business's cash.
- **An employee:** call on a staff member's skill, for overtime pay.

A role ability, where a roll offers one, adds its rank + 9.

Results run from fumble, failure, narrow, solid and strong to exceptional, and the dialog says what each does.

### What your character gets out of it

- **REP and IP:** big moments for a business, good and bad, can earn those running it REP and Improvement Points, when the GM awards them. REP only rises if the new level is higher, and the log on your sheet says what it was for.
- **Living allowance:** partners can vote, on the Partners or Shareholders tab, for the business to pay a partner's Housing and Lifestyle. At each month's end it pays what their sheet shows, from the cash, as eddies to claim from a message, and they pay their rent as usual. If the cash cannot cover it, they go without that month.
- **Business days and Crew Tools:** with Pneuma's Crew Tools active and the setting on, extra time on a roll, project days and mentoring spend your character's downtime, and there is no weekly allowance. The day goes as soon as you press the button, whatever the roll.

## Running the business

### Projects

Agreed by a majority of units, paid from the cash, and finished with **business days** (each partner has three a week):

- **Expansion:** more Capacity.
- **Refit:** a lower Cost base.
- **Security upgrade:** less protection money and fewer break-ins.
- **Storefront:** more Reputation.
- **Staff room:** room for one more employee, and happier staff.
- **Workshop:** benches for making things to sell (see [Production](#production)). Couriers and security firms have no use for one.
- **Back room:** an illegal operation behind the front (see [Back rooms](#back-rooms)).

### Employees

A business can take on staff: one at a side business, three for registered, eight as a company. Open roles are on the **Staff** tab.

- **Who:** a player character, an NPC your GM has tagged as staff in Messenger, or a recruit found by **advertising** (a recruiting roll brings applicants). **Vetting** shows their real skill and any hidden traits.
- **Roles:** floor staff lift the takings, a manager works the shop when no partner does, security answers trouble nobody answered, a bookkeeper helps with the books, and a Maker runs the workshop's line. A company adds sales, publicist and compliance roles. Back-room posts are in [Part 3](#back-room-staff).
- **Pay:** a weekly wage that follows their skill, offered at 80–150% of the going rate. Partners can call any employee in for one of the week's rolls, for overtime.
- **Loyalty** (NPCs): paid weeks, good months, bonuses, training and share grants raise it. Missed wages, extra shifts, pay cuts and refused raises lower it. Sullen staff steal and quit; devoted staff try harder.
- **Manage** an employee for pay, bonuses, moving role, **training** (a course, or mentoring by a more skilled partner who rolls Education) and letting them go.
- **In your contacts:** NPC staff go into the Messenger contacts of those running the business, so you can write to them. Each has a Personality, shown on the Staff tab, and writes the way they feel: they'll mail you when something happens to them, when they want a raise, and when they leave.
- **Share grants:** at a company, the shareholders can grant an employee shares, which vest after 12 weeks.
- **An Exec's team:** an Exec partner can bring their Teamwork team onto the staff: one member each at ranks 3, 5 and 9. Name new members, or drag NPC actors into the Hire window. They are unpaid and leave with the Exec, but they answer to their own Loyalty, 1d6 + 1 to start. Each week they save with 1d6 under it, and one who fails won't work that week. A week with nothing done for them costs 1 Loyalty: thank them, give them a perk or a paid week off on the Employee window. At 0 or below they sell you out and go, and replacing one starts at Loyalty 1 with 200 eb of hiring fees.

### Working for someone else's business

A player character can take a job at another player's business.

- Accept or quit it in your own Business window, where the **Job** view shows it.
- Your wage arrives on a weekly **payslip** by Messenger, with the money attached to claim, plus any overtime.
- A partner may put you **on call**: they ask you for one of the week's rolls, and you make it from your Job view with your own skills and Luck.

### Standing with factions

Your business has its own standing with Night City's corporations and gangs, shown on the Overview tab as hostile, wary, neutral, friendly or allied. You'll see the gangs on your turf from the start, and other factions once you've dealt with them. Standing fades slowly if you don't keep it up, though a [Connected back room](#kinds-of-back-room) slows that for one faction.

To raise your business's standing with a faction, use **Court a client** (a corporation) or **Pay respects** (a gang) as one of the week's actions. A company aims **Chase contracts** or **Investor relations** at a faction instead. Each costs a gift from the cash, whatever the roll. Good standing with corporations in your sector cuts running costs, and with gangs on your turf cuts protection money and shakedowns. Bad standing does the opposite, and a hostile faction may come after you. One of its moves is a **breach**: someone in your systems, going through the books. A Netrunner answers it with Interface, or anyone with Electronics/Security Tech at DV +2, and each security upgrade makes it easier. Let it go, and whatever you're hiding comes out: a hidden stake in a listed company is unmasked, or the press gets the truth about your money trouble or crime. Beating a gang's shakedown by force works, but it won't help your standing with them.

**NPC rivals.** When your GM runs companies of their own NPCs, two weekly actions take them on. **Poach an employee** (on the Work tab) picks one of an NPC company's staff, shown with their DV: the more loyal they are, the harder (13 to 20 or so). Roll Persuasion or Bribery. Pass, and they come to work for you at once, for 10% more than they were paid, with their skills and post; there has to be a place for them. Fail, and they stay, more loyal than before. **Sabotage a rival** (on the Back Room tab, as it's crime) is Stealth or Basic Tech against the company's DV, higher behind its security. Pass, and its next takings fall 20% (10% on a narrow pass) and its Reputation dips. Either way it adds Exposure to your business, more on a fumble, and a fumble may cost you standing with whoever backs them. Rivals can answer: an NPC company may poach your staff, sabotage you, or plant a story about you, and these come as the week's event, saying whose doing it is.

**NPC investors.** A business that isn't listed and has made a profit four weeks running may hear from an investor at the end of a month. They offer either to buy new units, 10% to 20% of the business at its book value or a little over with a good Reputation, which the partners vote on like any proposal, or to buy one partner's whole stake at 15% over book value, which is that partner's alone to sell or keep on the Partners tab (selling, you leave with the money). An investor who buys in holds their units quietly, with no vote. To buy an NPC out, use **Make an offer** beside their row on the Partners tab, for an investor or the receivers after a restructure: say how many units and the price each. The GM answers for them: yes, no, or a counter you can take or leave within a week, on the Partners tab or Pending. The money comes from your sheet when it's agreed. For a listed player company, **Buy a block off the market** on the Brokerage page offers for up to 5% of its shares at least 10% over the market price, once a week; the Exchange answers through the GM, the money comes from your brokerage balance, and buying this way doesn't move the price.

### Roles and gigs

Some roles have something extra to offer:

- A **Nomad** can arrange a **Supply contract** (Moto) that cuts running costs for four weeks.
- A **Rockerboy** can play a **Gig at the venue** (Charismatic Impact), which lifts the week's takings and Reputation, most of all at a bar or club.
- A **Lawman** can use Backup to answer a raid or a regulator's case, once a month for each business.

A job your GM tags as done for the business counts as a contract: its Reputation, its share price if it is listed, and its standing with the client and any target all move. Ordinary crew gigs are freelance: they can move the client's and target's share prices, but don't touch your business.

## Production

A business with a **Workshop** can make real items and sell them. Build one on the Projects tab: 1,500 eb and 3 business days at a side business, 4,000 eb and 5 days once registered, 12,000 eb and 9 days as a company. A workshop gives 1 bench, then 2, then 4 if you build it again after stepping up. Each bench does 7 days of work a week.

### What you can make

It depends on the kind of business and how far it has grown: up to Premium items at a side business, Very Expensive once registered, and Luxury as a company. Your GM can change the lists.

| Kind of business | Makes |
|---|---|
| Gun shop | Weapons, ammunition and weapon attachments |
| Garage | Vehicle upgrades and some tools and gear |
| Ripperdoc clinic | Cyberware and drugs |
| Info shop | Programs, cyberdecks and their upgrades |
| Boutique | Clothing |
| Media | Recording and playback gear |
| Bar, food stall | Food and drink |

### Making a run

On the **Production** tab, choose an item and the most you want in a run, and **Set the line**. Then a partner takes the week's **Run the line** slot and rolls the trade's skills or Maker, or a **Maker** on the staff does it in any week nobody else does. The item's price sets the rest, by the rulebook:

| Price category | Market price | DV | Time each | Materials each |
|---|---|---|---|---|
| Cheap | 10 eb | 9 | 1 hour | 5 eb |
| Everyday | 20 eb | 9 | 1 hour | 10 eb |
| Costly | 50 eb | 13 | 6 hours | 20 eb |
| Premium | 100 eb | 17 | 1 day | 50 eb |
| Expensive | 500 eb | 21 | 1 week | 100 eb |
| Very Expensive | 1,000 eb | 24 | 2 weeks | 500 eb |
| Luxury | 5,000 eb | 29 | 1 month | 1,000 eb |

An item priced between two categories counts as the one above. How many come out depends on how well you rolled: half on a Narrow success, three quarters on Solid, nine in ten on Strong, and all of them on Exceptional, with at least one on any pass. Careful and Bold scale that as they do any action's effect. You pay materials only for what comes out sellable, when the week closes, and a failed roll costs the week but no materials. A run makes at most 20 items, and an item that takes longer than a week stays on the benches until it's done. A short week gives the benches less time.

### Stock and the storeroom

Stock is listed on the Production tab. **Open the storeroom** to see the real items on their own sheet; you can look, but buying and taking go through the Business window. Ammunition, clothing, drugs and gear stack. Anything else is one item each, and the storeroom holds 25, 50 or 100 of those by stage. What stock cost stays in your book value, so a run doesn't make the business look poorer.

### Selling

**The shop sells stock** by itself at each week's close, at **70% of market price**, dearest first. The week's limit is half its takings, times 0.75 at Poor Reputation, 1 at Modest, 1.1 at Good or 1.25 at Excellent. Unused limit carries over, up to four weeks' worth, so the shop saves up for an item dearer than a week's limit, and holds cheaper things back until it sells. Anything beyond four weeks' worth is passed over. Only what a sale makes over cost counts as profit.

**Taking stock for yourself:**

- **Buy** at what its materials cost, with no vote. At a company, only officers can buy, and they pay the shop's price, since cost would come out of the other shareholders' pockets.
- **Propose giving** puts it to a majority vote to hand items to a partner for nothing.
- **Consign** an item from your own sheet by dropping it in the box: it stays yours until it sells, you get 70% of the sale, which is 49% of market price, and the shop keeps the rest. It uses the shop's limit, and you can take it back at any time. The shop refuses anything your GM has marked illegal.

**If the business closes,** its stock goes into the payout at what it cost, rather than at the reduced value gear gets, along with anything on the benches. Consigned items go back to their owners, and the storeroom is cleared.

### Contracts

A market corporation may order goods from your workshop, at a month's close, if it's in a sector that buys what you make: arms and security from a gun shop, biotech and health from a clinic, transport from a garage, tech from an info shop, consumer goods from a boutique, bar or food stall, and media from a Media. Your standing with it sets the chance: 10% a month at neutral, 20% at friendly and 30% at allied, and none at wary or hostile. Your GM sees each offer first, and may write orders of their own.

- **The order:** a legal item from your list that your workshop can make, two to four weeks of the benches' output, at the full market price each, due four weeks after signing. A quarter of the price is paid up front.
- **Taking it** is a majority vote, under Decisions on the Partners tab, within seven days. The buyer mails you the terms. Turning it down, or letting it lapse, costs nothing.
- **Filling it:** runs of the item go to the order before the shelves, and **From stock** on the Production tab puts what's on the shelves towards it.
- **Delivered** at the close once all are made: the rest of the price into the cash, and your standing with the buyer goes up. A listed buyer's share price lifts a little.
- **Late or short:** at the deadline, what you made is paid at the shop's price (70%), with the advance counted against it, so making nothing means paying the advance back. Standing with the buyer falls, and Reputation drops by 2.
- **How many:** one order at a time, or two for a chartered company. The order's progress and the day it's due are on the Production tab and in the weekly mail.

Illegal goods and fencing are in [Part 3](#illegal-goods-and-fencing).

## Money and ownership

### Money from outside

- **A fixer's loan:** quick, small and dear; agreed by a majority.
- **A bank loan:** for a registered business, after a roll; the result sets how much and at what rate.
- **An investor:** a character, a contact or a syndicate the partners invite to buy in at a price. Your GM answers for an NPC, which holds its units without a vote.
- **An angel:** found with an opposed pitch roll.
- **Top-ups:** any partner can add cash, which buys no new units.

### Partners, heirs and closing

- **Decisions** on the Partners tab: most need a majority of units; closing and stepping up need everyone.
- **The table of owners** says beside each name whether they are a player's character, an NPC or a syndicate. Any partner with a vote can give anyone on it a **job title**, such as *Managing partner*: type it in under their name and save. Leave it empty to clear it.
- **Name an heir** for your stake.
- **Leaving:** the other partners may buy your units at book value within 14 days; after that they pass to your heir, or lapse.
- **Closing** needs every partner; the money and gear are shared out. A business whose cash stays below zero for two losing weeks closes anyway.

## Growing

### Registration

On the **Growth** tab, once the checklist is met (4 weeks open, 100 eb a week profit, Reputation 45, and the 500 eb fee), every partner agrees and someone makes the **registration roll**. A registered business has two slots, pays less protection money but dearer rent and licences, and gains a **Compliance** standing.

### A chartered company

Once registered for 12 weeks, making 400 eb a week, with an expansion done, every partner can agree to **charter**, naming a ticker (the 2,000 eb fee is paid at once). Then three rolls, any partner may make them:

- **Business plan:** your starting Reputation.
- **Registration:** your starting Compliance.
- **Capital structure:** the capital quote. The business's net assets count toward it; a failure refuses the charter.

The GM approves, then the partners pay any shortfall within a funding window. The business becomes a **company**: units become shares and partners become shareholders, with three slots a week and the company actions:

- **Chase contracts:** takings.
- **Tighten the books:** costs.
- **Investor relations:** standing with investors.
- **Permits and compliance:** Compliance.
- **Shortcuts:** more takings now, and a trail of hidden Exposure (see [Part 3](#exposure)).

**Officers** run a company, elected and dismissed by a majority of the shares; only officers take its actions. Every four weeks it publishes a **monthly report**, which an officer may prepare (Accounting; Bold dresses it up, at a risk). Each report on the Reports tab opens to show the real figures beside the reported ones. Officers can **audit** the company's hidden Exposure and run **due diligence** on a rival business.

### Going public

The Growth tab shows the company's **market valuation**: net assets plus a year of reported profit at its sector's multiple. To list:

1. The valuation must hold the listing threshold (500,000 eb unless your GM changed it) on three monthly reports, with a clean record (Compliance, no hidden concerns) and 56 days since the charter.
2. Every shareholder agrees, choosing a **float** (20–40% of the company); the 2% fee is paid.
3. The market accepts the application (the GM's decision).
4. Officers make two **prospectus rolls**: the filing sets the price and the offering sets the demand. A failure ends the attempt.
5. The **IPO** opens on the terminal for five days. On the listing day the float's sale pays the company, and your shares move into your brokerage portfolio, **locked up for 28 days**.

Once listed:

- **The shareholders are whoever holds the shares.** Buying or selling on the terminal changes your vote.
- **Reports move the price** toward the valuation per share.
- **Dividends:** the shareholders vote a payout ratio (30% to start). Each report pays it into everyone's brokerage balance.
- **Selling is limited:** the market buys only a share of the float each day, so a big sale takes days.
- **Officers' and holders' trades** around a report draw insider heat, if your GM tracks it.
- **"View on market"** in the Business window and **"Manage company"** on the terminal link the two.
- A company worth too little for three reports goes **under review**, and the market may delist it, taking it private again.

## Corporate play

### Capital: new shares and buybacks

At a company, the **Capital** block on the Shareholders tab offers two proposals, each decided by a majority of the shares:

- **New shares** (5–30% more). A private company offers them to its holders at book value for 14 days, each in proportion to what they hold; what nobody takes lapses. A listed company sells them on the market: an officer's roll sets the discount, and anyone may subscribe on the terminal for five days.
- **A buyback** with a budget from the company's cash. A private company buys at book value from any holder who sells in the next 14 days. A listed company's officer times it with a roll, then the company buys from the market each day until the budget runs out. The shares bought are retired, so everyone's share rises.

### Takeovers

Any character or syndicate can bid for a chartered player company, private or listed.

- **Bidding:** on the terminal's Brokerage tab, under **Takeover bid**, give the company's ticker, a price per share and the most shares you want. The market (your GM) approves the bid first. Then the whole offer is held from your brokerage balance while it is open for 7 days.
- **At the close** you buy what holders tendered, up to the shares you asked for (scaled down if more came in). What you did not spend comes back to your balance.
- **Holders** see the offer in the **Takeover** block on the Shareholders tab, and choose how many shares to tender (you can change it until the close). Shares still locked up after a listing cannot be tendered. Anything sold is paid into your brokerage balance.
- **NPC holders and the market's float** tender all their shares if the premium over the reference price is 20% or more, half at 10–20%, and none below. The reference is the market price, or book value per share for a private company.
- **Defence:** the target's officers may make one defence roll (Persuasion or Business). A good result makes NPC holders and the float want a higher premium; a fumble makes them keener.
- **Control:** a bidder who ends with more than half the shares controls the votes, and can elect and dismiss officers. Holders who did not tender keep their shares.

### Hidden ownership

A shareholder in a chartered or listed company can hide who they are on its register.

- **Layers:** in the **Hidden ownership** block on the Shareholders tab, hide first behind your broker's nominee (you need a broker), then add up to two shell companies you name. Each is a Bureaucracy or Accounting roll at DV 15; its chat card goes only to you and the GM. A pass adds the layer, and the roll's total is how hard it is to see through. The setup fee (1% of your holding's value, at least 500 eb) is paid from your brokerage balance even if the roll fails.
- **Upkeep:** each layer costs 0.25% of the holding's value every 28 days. If you can't pay, that layer lapses with any outside it. You can remove your outer layer at any time.
- **What others see:** other shareholders, the votes and a listed company's public register (on its terminal page) show your outermost layer. You still vote through it.
- **Concealment:** hiding more than 5% of a listed company is concealment. It draws heat each week, and NCPD Financial Crimes may look behind your layers each month. If it sees through, you are named publicly and fined 5% of the holding, and the scandal knocks the share price down (more for a bigger hidden stake). Trading your own company's shares around its news draws double insider heat.
- **Investigating others:** press **Investigate** on a hidden holder's row (on the terminal's Shareholders table, or the Shareholders tab if you hold shares). Choose Library Search, Streetwise, Bribery or Interface. You roll against how well the layer was built, which you can't see. A win shows you, by mail, the next layer down, or who it is behind the last. A fumble tips them off. Each try takes a business day from one of your businesses, or 100 eb in legwork if you have none free, and Bribery costs 200 eb more, whatever you find. Once a week for each holding.
- **Takeovers:** selling into a takeover puts your name on the record.

### Insolvency

A company (chartered or listed) whose debts (its loans, the wages it owes and any overdraft) are more than its cash and assets at two weekly closes in a row goes into **administration**. A banner on the Business window says so.

- **While in administration** nobody can take actions, draw, vote, issue or buy back shares, or bid and tender. The weeks still close, and the takings, costs and events carry on. A listed company pays no dividend, and its price takes a hit.
- **Rescue it** by putting cash in from the Ledger tab. If its net assets are above zero at a weekly close, it comes out of administration by itself.
- **Otherwise the market (your GM) decides:**
  - **Restructuring** pays what it can of the debts from the company's cash (keeping four weeks of upkeep), and swaps the rest for new shares held by the creditors (shown as Receivers) with no vote. Those new shares make yours a smaller part of the company, and its Reputation and Compliance drop.
  - **Winding up** sells the assets at half their value. Owed wages are paid first, then the loans, then whatever is left goes to the holders by shares: in eddies for a private company, or into brokerage balances for a listed one. Then the business closes.

Side and registered businesses don't go into administration: they still close when their cash stays below zero for two losing weeks.

---

# Part 3. The Underworld

Everything here is illegal or draws the wrong kind of attention, and it's worked from the **Back Room** tab, if your GM allows it. At a company, only officers see that tab.

## Exposure

**Exposure** is the hidden trail your crimes leave. Everything in this part moves it, up or down. Shortcuts, Bold rolls at a company and corp plants add to it too. The higher it is, the likelier a raid on a back room or a regulator at a company.

It shows as a bar, by band and never as a number, at the top of the Back Room tab and among the standings on the Overview tab, updated at each weekly close. It shows only while a room is running, and at a company only to its officers. A company with no back room still has to audit to learn its Exposure.

## Back rooms

A shop or registered business can open an illegal operation behind the front, as a project on the Projects tab, then works it from the **Back Room** tab. You choose [what kind of room](#kinds-of-back-room) when you propose it. Each week you can:

- **Work the back room** for dirty cash.
- **Launder** some of it into the business's cash.
- **Pay someone off.**
- **Lie low.**

You can also take dirty cash straight as eddies. Dirty cash is off the books: it isn't in your book value or reports, and it's lost if the business closes.

**Raids.** The higher your Exposure, the likelier a **raid**. Failing one costs dirty cash and a fine, and leaving one unanswered or fumbling it shuts the back room and draws heat on the partners, though the shop carries on. Watch your staff, too. A back-room hand can work it for you, but an unhappy employee or a hidden informant can bring the raid to your door.

**If your business charters,** its back room keeps running as the officers' secret: other shareholders don't see it, and the officers take any gang deal themselves. A raid that shuts it at a company shuts it for good.

### Kinds of back room

Each kind of business has three or four kinds of room to choose from, and each kind plays to a **profile**. The Projects tab shows every kind's profile, what it means and what it rolls before you propose it.

A room costs 1,500 eb and 3 business days at a shop, or 4,000 eb and 5 at a registered business, and your GM may need to approve it once it's built. You can't change an open room's kind. If a raid shuts it, rebuilding it is a new project, and you can choose again. Exposure belongs to the business, so a rebuilt room inherits the trail the old one left.

| Profile | Earns | Exposure from work | Raid chance | What's different |
|---|---|---|---|---|
| **Steady** | Full | Full | Full | Nothing: the plain back room |
| **Loud** | 150% | 150% | 125% | The roll swings the money half as far again |
| **Quiet** | 65% | 50% | 50% | The roll moves the money three quarters as far |
| **Hungry** | 150% | 125% | Full | A quarter of what it earns goes on supplies, so that part never reaches your dirty cash |
| **Connected** | 50% | 75% | Full | Each week worked sheds a little Exposure and adds to your standing with a faction you choose |
| **Laundering** | 80% | 75% | Full | You can wash twice as much dirty cash a week |

**A Connected room** asks you to choose its faction when you propose it, if your world has factions. Any week the room is worked counts, even on a fumble, but a week spent lying low doesn't. It won't build standing by itself, because [standing fades](#standing-with-factions) faster than the room adds to it. It holds you just above neutral, or slows the fall from wherever you've got to, so it pays best alongside the gifts and gigs that raise standing.

| Business | Kind | Profile | Rolls |
|---|---|---|---|
| Ripperdoc clinic | Black-market chrome | Steady | Cybertech, Paramedic, Medicine |
|  | Back-alley surgery | Quiet | Paramedic, Cybertech, Medicine |
|  | Street pharmacy | Hungry | Paramedic, Trading, Medicine |
|  | Organ brokering | Loud | Cybertech, Streetwise, Medicine |
| Garage or chop shop | Chop shop | Steady | Basic Tech, Land Vehicle Tech, Maker |
|  | Vehicle cloning | Quiet | Land Vehicle Tech, Electronics/Security Tech, Maker |
|  | Getaway outfitting | Connected | Land Vehicle Tech, Streetwise, Maker |
| Bar or club | Gambling and dealing | Steady | Streetwise, Persuasion, Charismatic Impact |
|  | Brothel or dollhouse | Steady | Persuasion, Human Perception, Wardrobe & Style, Charismatic Impact |
|  | Fight pit | Loud | Streetwise, Brawling, Charismatic Impact |
|  | Fixers' meeting room | Connected | Conversation, Streetwise, Operator |
| Info shop or data broker | Data fencing | Steady | Library Search, Interface |
|  | Identity forgery | Quiet | Library Search, Bureaucracy, Interface |
|  | Black ICE for hire | Loud | Electronics/Security Tech, Library Search, Interface |
| Boutique or salon | Laundering for others | Laundering | Business, Streetwise |
|  | Disguises and new faces | Quiet | Personal Grooming, Wardrobe & Style, Medicine |
|  | Counterfeit labels | Hungry | Wardrobe & Style, Trading, Maker |
|  | Second set of books | Laundering | Accounting, Business |
| Gun shop | Unregistered arms | Steady | Weaponstech, Trading, Operator |
|  | Illegal modifications | Quiet | Weaponstech, Basic Tech, Maker |
|  | Arming a gang | Connected | Trading, Streetwise, Operator |
| Courier service | Smuggling | Steady | Drive Land Vehicle, Local Expert, Moto |
|  | Hot goods transport | Quiet | Drive Land Vehicle, Streetwise, Moto |
|  | People running | Loud | Drive Land Vehicle, Streetwise, Moto |
| Security outfit | Muscle and rackets | Steady | Tactics, Persuasion, Combat Awareness |
|  | Protection for hire | Connected | Tactics, Streetwise, Combat Awareness |
|  | Inside jobs | Loud | Tactics, Interrogation, Backup |
| Screamsheet or media outlet | Blackmail and bootlegs | Steady | Composition, Photography/Film, Credibility |
|  | Braindance bootlegs | Hungry | Photography/Film, Electronics/Security Tech, Credibility |
|  | Paid-for stories | Connected | Composition, Persuasion, Credibility |
| Food stall | A dead drop | Steady | Business, Streetwise |
|  | Street dealing | Hungry | Streetwise, Local Expert, Operator |
|  | Lookouts and informants | Connected | Streetwise, Local Expert, Operator |
|  | The cash till | Laundering | Business, Accounting |

### When a back room goes wrong

A room that was worked last week can draw trouble of its own this week, and it comes in place of the week's usual event. A room you lay low in or left idle draws none the following week. Answer it from the Back Room tab with the skills your room rolls. A pass stops it, a failure takes half the effect, and leaving it or fumbling takes it all. None of it touches the shop's takings.

| Profile | What goes wrong | If nobody deals with it |
|---|---|---|
| Loud | Too much noise | Exposure rises and the shop's Reputation falls |
| Quiet | A loose end | A lot more Exposure |
| Hungry | A bad batch | The room earns nothing that week, and the shop's Reputation falls. A fumble adds Exposure |
| Connected | A favour asked | Your standing with its faction falls |
| Laundering | The books don't add up | Exposure rises, and a quarter of the dirty cash is lost |

Each kind of room has its own version: a Street pharmacy sends out a bad batch, and a clinic's back-alley surgery has a patient who talks.

Any room can also meet **a rival operation**, which halves the week's earnings and adds Exposure if it isn't answered, or **an offer you can't refuse**: a big order you're free to ignore. Taking it adds Exposure whether or not the job goes well, and pays half as much again as a week's earnings in dirty cash if it does.

### What only your kind of room can do

Each profile but Steady has one action of its own on the Back Room tab, rolled with your room's skills. It takes one of the week's actions.

| Profile | Action | What it does |
|---|---|---|
| Loud | **A big night** | In place of the week's work. Half as much dirty cash again on a pass, and twice the Exposure from work on any roll. Once in 28 days |
| Quiet | **Cover the trail** | Earns nothing and costs nothing. Sheds some Exposure on a pass |
| Hungry | **Find a new supplier** | On a pass, supplies cost 15% of what the room earns, not 25%, for four weeks. On a failure, a bad batch is twice as likely for as long. Once in 28 days |
| Connected | **Call in a favour** | Needs friendly standing or better with the room's faction. On a pass, spends 5 standing to stop this week's shakedown, or to shed 5 Exposure if there isn't one. A failure spends nothing |
| Laundering | **Wash for a client** | Earns a fee in dirty cash, and leaves traces as laundering does. Once in 28 days |

## Back-room staff

While a room is open you can hire for three posts on the Staff tab, each acting only when nobody else took that action, and none of them while you are lying low.

- A **Back-room hand** works the room, and fences illegal stock.
- A **Launderer** (Accounting or Business) washes dirty cash.
- A **Fixer** (Bribery or Streetwise) pays people off at moderate Exposure or higher.

Any chartered company can hire a Fixer, room or no room, who bribes the regulator for 1,000 eb from the cash when there is no dirty money to pay people off with, as long as at least 5,000 eb would be left.

They ask half as much again in wages, and each one adds a little to the chance of a raid, more if they turn sullen. At a company, officers hire them without a shareholder vote, and other shareholders see them only as general staff.

## Gang deals

With a back room running, **Deal with a gang** can bring an offer from a gang on your turf that isn't wary or hostile: money in, for a cut of the takings. Partners vote on it. That gang then charges no protection and sends no shakedowns, but falling behind on the cut costs standing, and ending the deal means paying the money back.

## Illegal goods and fencing

This builds on [Production](#production): you need a workshop. Your GM decides which items are illegal, and whether they can be made at all. With a back room open, they appear on your list, tagged `[Illegal]`. A chartered company needs no room, but it's the officers' secret: other shareholders see only plain ledger lines, and no sign of the line, the stock or the fence. If the room shuts, the line stops.

**Making them**

- **Materials** come from dirty cash first, then the cash, and the goods stay off the books: not in your book value, and worth nothing if the business closes.
- **Each run adds Exposure,** by how the roll went, even if it fails.

**Fencing them**

- **The shop can't sell them.** **Fence stock**, on the Back Room tab, rolls Trading, Streetwise or Operator. It pays **90% of market price** in dirty cash, illegal goods first and then the dearest, up to a limit of half the week's takings, times 0.5 on a Narrow success, 0.75 on Solid, 1 on Strong or 1.25 on Exceptional. A passed roll always moves at least one item, however dear, and nothing carries over. It adds Exposure like working the room, and can't be done while you're lying low.
- **You can fence legal stock too,** for a better price than the shop's, but it's dirty money and the Exposure is the same. A **Back-room hand** fences illegal stock in any week no partner does, on top of working the room, and leaves legal stock for you to decide.
- **At a company,** a fence pays into the ordinary cash instead, with no laundering to pay for, and adds twice the Exposure.
- **A raid** seizes illegal stock along with the dirty cash: part of it if you fail, all of it if you leave the raid unanswered or fumble. Legal stock is left alone.

## Corporate crime

A chartered company has **Shortcuts** among its actions, and **Dump the waste**, **Bribe a regulator** and **Black ops**, if your GM allows them. They pay well or hit hard, and they add Exposure. Crime at a listed company that comes out is a scandal that dips the share price.

## Campaigns

A business can **Run a campaign** against a listed company: a smear or a leak that pushes its share price down a little. It costs 1,000 eb whatever the roll, you can run one a month, and your GM may need to approve it. Trading that company before the news lands draws insider heat, and a fumble gets you caught.

## Regulators

The more Exposure a company has, the likelier a regulator comes looking at a monthly report. A fired corp plant, a fumbled Shortcuts roll, or a big hidden holder being unmasked brings one at once.

- A banner on the Business window says a case is open, and shareholders are mailed. An officer has **14 days to answer** with one roll: Bureaucracy, Accounting, or Bribery (500 eb from the company's cash, whatever happens). You roll against a total you can't see, and more Exposure makes it harder.
- **Win,** and the case closes and much of the trail goes.
- **Lose, or don't answer,** and the market (your GM) decides a penalty: usually a fine of 5–10% of book value from the company's cash, and lost Compliance. A serious loss also stops a listing application, or restates your recent reports at their real figures.

An internal audit (an officer's roll) tells you how much trail you have, and can cut it.
