# SEO experiment and scale playbook

Last updated: 2026-12-21
Owner: Fantasy Trade Target

## The operating rule

Publish a complete, bounded cohort for one search question. Measure that cohort separately. Scale only when Search Console and product analytics show evidence that the page type earns discovery or useful downstream actions.

The default batch is 10–20 detail pages. “Complete” is more important than hitting an arbitrary count: a Week 1 matchup test includes every Week 1 game; a weekly schedule test includes every regular-season week. Do not create every possible keyword permutation.

Player comparisons are the control. They already earned page-one impressions and clicks, so additional comparison batches can continue as curated sets. Every other template begins as an experiment.

## Current experiment registry

| Cohort | Search question | Initial set | Primary event | Status |
|---|---|---:|---|---|
| Control: player comparisons | “Player A or Player B dynasty?” | 132 curated comparisons | `player_comparison_viewed` | Proven; latest batch selected from Week 2 usage, availability, market proximity, and Search Console demand |
| E1: individual game matchups | “Team A vs. Team B fantasy matchup” | All 16 Week 1 games | `game_matchup_experiment_viewed` | Initial cohort shipped |
| E2: weekly schedule ratings | “Week N fantasy strength of schedule” | All 18 regular-season weeks | `schedule_rating_experiment_viewed` | Initial cohort shipped |
| E3: player vs. exact rookie pick | “Player or 2027 pick X?” | 20 close market decisions | `player_pick_comparison_experiment_viewed` | Initial cohort shipped |
| E4: league-size rankings | “N-team Superflex/1QB dynasty rankings” | 5 league sizes × 2 QB formats = 10 | `scoring_research_viewed` with `scoring_page` | Initial cohort shipped |
| E5: position schedule | “Best fantasy schedule for RB/WR/TE/QB” | 4 complete 32-team rankings | `position_schedule_viewed` | Initial cohort shipped |
| E6: weekly usage | “Week N snaps, targets, and carries” | 4 position reports per complete week | `weekly_usage_report_viewed` | Armed; publishes only after full-week verification |
| E7: weekly position matchups | “Best Week N matchups for QB/RB/WR/TE” | 4 positions for every published week, through next week | `position_week_schedule_viewed` | Proven; Week 7 quarterbacks earned 338 impressions, 23 clicks and 6.8% CTR, so each refresh now preserves prior pages and publishes the next week early |
| E8: start/sit decisions | “Who should I start this week?” | 350 reviewed decisions plus 25 evidence-selected additions as each new week begins, and an any-player comparison builder | `start_sit_comparison_viewed` | Proven in GSC and PostHog; the additive weekly cohort preserves indexed URLs while refreshing the inventory around current projections and matchups |
| E9: injury availability | “Who is listed on the fantasy injury report?” | Current hub + complete weekly archives | `fantasy_injury_report_viewed` | Initial cohort shipped; stale report weeks are explicit and never adjust a newer projection |
| E10: weekly player rankings | “Week N fantasy football rankings” | Current-week FLEX hub plus QB, RB, WR and TE pages | `weekly_rankings_viewed` | Initial five-page cohort shipped with PPR, Half PPR and Standard controls |
| E11: rest-of-season rankings | “Rest-of-season fantasy football rankings” | Overall hub plus QB, RB, WR and TE pages | `rest_of_season_rankings_viewed` | Initial five-page cohort shipped; stable URLs refresh from validated market, production, workload and remaining-schedule data |
| E12: buy low / sell high | “Who should I buy low or sell high?” | One stable weekly PPR board | `buy_low_sell_high_viewed` | Initial page shipped; candidates require a measurable gap between redraft market rank and the bounded ROS model |
| E13: weekly sleepers | “Fantasy football sleepers Week N” | Current-week hub plus QB, RB, WR and TE pages | `weekly_sleepers_viewed` | Initial five-page cohort shipped; candidates must rise above market position with two recorded games and viable recent snaps |
| E14: player trade answers | “What is Player X worth?” / “Should I trade Player X?” | Shared answer-first upgrade across 220 existing player files | `player_research_viewed` plus `research_cta_clicked` | Depth experiment shipped on URLs already averaging page-one visibility; no duplicate player-outlook URLs added |
| E15: fantasy playoff schedules | “Who has the best fantasy playoff schedule?” / “What is Player X's playoff schedule?” | Overall planner, four position boards and 100 current-player outlooks | `playoff_schedule_viewed`, `playoff_schedule_filter_changed` and `playoff_player_outlook_viewed` | Proven; the latest final 28-day window produced 886 clicks from 23,953 impressions across the position boards and player outlooks, so the distinct player cohort expanded by 40 |
| E16: ROS player comparisons | “Player A or Player B rest of season?” | One hub plus 140 curated same-position decisions | `rest_of_season_comparisons_viewed` plus `rest_of_season_comparison_viewed` | Proven; the latest final 28-day window produced 831 clicks from 27,975 impressions at 2.97% CTR and average position 6.84, so the cohort expanded by 40 close current decisions |
| E22: redraft trade finder | “Should I trade Player A for Player B?” | One finder plus 50 reviewed one-for-one decisions | `trade_finder_viewed`, `trade_finder_submitted` and `trade_decision_viewed` | Expanded after the first six detail pages earned impressions at average position 6.3; new pairs preserve the original URLs and prioritize observed search demand |
| E17: NFL picks and predictions | “NFL Week N picks / predictions / ATS / over-under” | One hub, three weekly boards and one file per game | `nfl_prediction_hub_viewed`, `nfl_prediction_week_viewed`, `nfl_ats_picks_viewed`, `nfl_totals_picks_viewed`, `nfl_game_prediction_viewed` | Licensed nflverse lines plus a frozen-at-kickoff FTT model; archives remain stable and current refreshes publish a four-week planning runway |
| E18: NFL pool and score decisions | “NFL score predictions / straight-up / survivor / confidence pool picks” | Four distinct weekly boards, a four-week planning runway, and evergreen current-week score, survivor and confidence pages | `nfl_score_predictions_viewed`, `nfl_straight_up_picks_viewed`, `nfl_survivor_picks_viewed`, `nfl_confidence_pool_picks_viewed` | Weekly archives continue automatically; stable “this week” destinations advance with each release while preserving dated evidence |
| E19: NFL betting utilities and team trends | “odds calculator / NFL score predictor / NFL ATS records” | Two evergreen tools, one ATS hub and 32 team trend files | `odds_calculator_viewed`, `nfl_score_predictor_viewed`, `nfl_ats_records_viewed`, `nfl_team_betting_trends_viewed` | 35-page cohort uses deterministic odds math and completed-game nflverse records; team pages refresh after results publish |
| E20: betting calculator suite | “parlay / no-vig / hedge / Kelly calculator” | One collection hub plus four distinct interactive tools | `betting_calculators_viewed`, `parlay_calculator_viewed`, `no_vig_calculator_viewed`, `hedge_calculator_viewed`, `kelly_calculator_viewed` | Five-page utility cohort uses only deterministic user-entered math; no live odds, accounts, wagers or affiliate flow |
| E21: combination and line calculators | “round robin / arbitrage / teaser calculator” | Three distinct interactive tools plus implied-probability depth on the existing odds URL | `round_robin_calculator_viewed`, `arbitrage_calculator_viewed`, `teaser_calculator_viewed` | Three-page expansion uses user-entered prices only; implied-probability demand strengthens the canonical odds calculator instead of creating a duplicate URL |

## December 8 scale and reliability decision

- The final November 8–December 5 window earned 2,599 clicks from 126,008 impressions at 2.06% CTR. The latest complete seven days earned 548 clicks from 27,432 impressions, up 31% in clicks and 30% in impressions over the prior seven days while CTR held near 2.0%.
- Rest-of-season comparisons remain the largest proven detail family: 831 clicks, 27,975 impressions, 2.97% CTR and average position 6.84 across 89 discovered pages. E16 expands from 100 to 140 deterministic, same-position decisions while preserving every supported URL.
- The five playoff schedule boards earned 789 clicks from 19,941 impressions at 3.96% CTR and average position 7.58. Player playoff outlooks added another 97 clicks from 4,012 impressions at average position 6.72. E15 expands from 60 to 100 player outlooks without adding another collection-page permutation.
- Survivor pages earned 132 clicks from 2,797 impressions at 4.72% CTR. They continue to publish through the existing rolling prediction runway; no duplicate survivor URLs are added.
- Start/sit earned 6,664 impressions but only 1.32% CTR at average position 10.56. The family remains at its current size while the refreshed weekly cohort accumulates another clean measurement window.
- A single paid DataForSEO batch confirmed the broader seasonal demand: “fantasy football rest of season rankings” reports 12,100 average monthly searches and 33,100 in November 2025, while “nfl survivor picks” reports 1,300 average monthly searches and 1,600 in December 2025. Search Console performance, not provider volume alone, is the scale gate.
- PostHog behavior was unavailable during this checkpoint because the connected token could not access the FTT project. No engagement claim or scale decision was inferred from missing behavior data.

## December 9 prediction CTR decision

- The latest complete December 1–7 window earned 497 clicks from 32,720 impressions. Impressions rose 43.5% from the preceding seven days while clicks rose 1.8%, lowering CTR from 2.14% to 1.52%; the next pass therefore prioritizes intent fit on already-ranking pages over another broad URL expansion.
- NFL game-prediction files were the fastest-growing family: 42 clicks from 8,032 impressions at average position 9.31, up from 26 clicks and 2,357 impressions in the preceding window. Detail queries such as Chargers–Raiders and Giants–Seahawks already reached positions 6–8 without earning proportional clicks.
- E17 keeps every stable matchup URL and exposes the archived answer in each title: the predicted winner now follows the matchup query, while the description includes model probability, projected score, ATS lean and total lean. The visible H1 carries the same winner so the title, main heading and first answer agree.
- Start/sit does not receive another title experiment or inventory expansion. Its question-led title previously beat the answer-first test, and the current weekly cohort needs a clean post-rollover measurement window despite strong external demand.
- Team ATS pages stay unchanged while the December 4 snippet revision accumulates enough final data. A bounded DataForSEO check found only 30 average monthly searches for “NFL over under records,” so no duplicate 32-team totals family is created from the same evidence.
- The latest scheduled data publication completed successfully on December 9. PostHog remains unavailable to the connected session, so this decision uses Search Console and bounded demand research without making behavioral claims.

## December 12 survivor destination decision

- The latest three scheduled refreshes completed successfully. The December 12 releases are current across market, team, prediction and nflverse data, so no data-pipeline repair was required.
- In the final December 4–10 window, survivor pages earned 63 clicks from 1,507 impressions at 4.18% CTR. That is the strongest current CTR among the major weekly decision families and enough evidence to give “this week” intent a stable destination.
- E18 adds `/nfl-survivor-picks` as an evergreen current-week board while preserving every `/week-N` archive. The stable page automatically advances with the prediction release, exposes the current top pick in its snippet, and receives the primary internal link from the prediction hub.
- Prediction detail pages earned 11,655 impressions in the same window, but their answer-first title revision only launched on December 10. No second snippet change or broad URL expansion is made before that test has a clean measurement window.
- Sitewide impressions rose 22% week over week while clicks fell 26.6%, from 552 to 405. This release therefore concentrates authority on a proven high-CTR intent rather than adding a speculative batch.
- PostHog remains unavailable because the connected MCP requires reauthentication. No engagement or conversion claim is inferred from the missing behavioral data.

## December 21 freshness and score destination decision

- The December 17–21 scheduled publications fetched a valid fresh Tradyr market, but then restored the older market because comparison-inventory coverage was incorrectly coupled to market validity. The comparison routes already suppress pairs missing one of their required markets, while separate publication validators enforce score, rank, identity and corruption rules. Routine redraft-list churn no longer rolls back a fresher valid release.
- The latest complete Search Console comparison uses December 10–16 against December 3–9. Sitewide clicks moved from 438 to 360 and impressions from 32,232 to 22,096 during the late-season decline, while CTR improved from 1.36% to 1.63%.
- Score-prediction pages improved from one click on 279 impressions at 0.36% CTR and average position 9.37 to eight clicks on 293 impressions at 2.73% CTR and average position 7.63. E18 therefore adds `/nfl-score-predictions` as a stable current-week board while keeping every `/week-N` archive intact.
- Rookie-pick pages were the strongest current family at 33 clicks from 384 impressions, 8.59% CTR and average position 4.61. Their existing exact-pick set remains unchanged because the current validated market does not yet support a responsibly distinct expansion.
- Prediction detail snippets remain unchanged: their CTR held at 0.50% while impressions fell seasonally, so another title rewrite would interrupt the current test without positive evidence.
- Search Console data after December 16 appears incomplete and is excluded from the scale decision. PostHog requires reauthentication, so no behavior or conversion claim is inferred.

## December 4 scale and CTR decision

- In the final November 5–December 2 window, the site earned 2,832 clicks from 134,664 impressions at 2.10% CTR and average position 9.49. The preceding 28 days earned 2,690 clicks from 187,542 impressions at 1.43% CTR. Click volume held while CTR improved materially, although visibility and average rank softened.
- Rest-of-season comparisons remain the strongest scalable decision family at 930 clicks, 31,415 impressions, 2.96% CTR and average position 6.59. Their URLs stay fixed; descriptions now lead with the preferred player and the current completed-week PPR ranks.
- Playoff schedule pages remain the leading seasonal family at 955 clicks, 23,342 impressions and 4.09% CTR. No new duplicate playoff URLs are needed; the existing complete boards and player outlooks continue to refresh.
- Start/sit earned 18,847 impressions but 0.54% CTR and slid to average position 15.97 in the latest complete week. The proven question-led title remains unchanged. Descriptions now add the exact matchup and only same-week availability, with no stale injury designation allowed into the answer.
- Team ATS pages earned 6,929 impressions at average position 8.74 but only 0.12% CTR. Their snippet test now shortens the title, leads with the nickname, exact ATS record and completed week, and puts cover rate in the description.
- Survivor and confidence pages continue to outperform generic prediction pages on CTR. Prediction publication now extends through four future planning weeks, including the fantasy and NFL playoff runway, while every pregame snapshot still excludes target-week results and freezes at kickoff.
- PostHog reporting for this decision uses human traffic only. Automated Lightpanda checks remain useful operationally but are excluded from acquisition and engagement comparisons.

## November 27 scale and CTR decision

- In the final October 27–November 23 window, the site earned 3,438 clicks from 169,477 impressions at 2.03% CTR. The prior 28 days produced 1,974 clicks from 164,850 impressions at 1.20% CTR, so clicks rose 74% while impressions were nearly flat and average position stayed near the bottom of page one.
- Rest-of-season comparisons are the strongest scalable decision family: 1,207 clicks from 39,575 impressions at 3.05% CTR and average position 6.22. E16 expands from 75 to 100 same-position decisions. The additional cohort preserves every valid URL and includes current availability-driven choices from the published Week 12 injury board.
- Fantasy playoff schedule pages earned 1,095 clicks from 20,019 impressions at 5.47% CTR and average position 6.72. E15 expands player outlooks from 40 to 60 while keeping the complete position boards unchanged.
- Weekly rankings earned 748 impressions at average position 8.3 but one click. Its stable hub receives one snippet revision that puts Week, PPR intent and the current leaders directly in the title and description; the ranking model and URL remain unchanged.
- NFL ATS team pages earned 8,704 impressions at average position 8.5 but 0.13% CTR. Their titles and H1s now expose each team’s current ATS record. No additional ATS URLs are added until this controlled snippet revision is measured.
- Start/sit remains indexed at scale but is not expanded in this release. Its 405 detail pages earned 191 clicks from 32,414 impressions at 0.59% CTR; the weekly data refresh continues while the stronger ROS and playoff cohorts receive the acquisition batch.

## November 5 scale and CTR decision

- In the final October 28–November 3 window, the site earned 901 clicks from 47,883 impressions at 1.88% CTR and average position 8.36. Clicks rose 44% over the prior complete week while impressions were nearly flat, so the immediate opportunity is to deepen proven page families and improve weak snippets rather than fan out every available template.
- Fantasy playoff schedule pages were the clearest scale signal: 258 clicks from 3,396 impressions at 7.60% CTR and average position 6.92, up 190% in clicks week over week. E15 adds 40 player-specific playoff outlooks across 10 quarterbacks, 12 running backs, 12 wide receivers and six tight ends. Every page requires a current redraft rank, a valid player file, a current roster team and complete schedule evidence; it labels the schedule grade as a position-level tiebreaker rather than an individual projection.
- The redraft trade-decision detail cohort earned eight clicks from 620 impressions at 1.29% CTR and average position 6.3 in its first measurement window. Six pages already appeared in Search Console. E22 therefore expands from 24 to 50 reviewed decisions, preserves every original URL and seeds additions from observed rest-of-season and trade-pair demand before filling only close current-value decisions.
- Rest-of-season comparisons remain the strongest scaled decision family, with 315 clicks from 10,591 impressions in the latest complete week. Their existing 75-page cohort remains intact; this release uses those winning pair patterns to inform trade decisions instead of creating duplicate ROS URLs.
- Two high-impression pages receive a single controlled snippet revision: `/dynasty-rankings` makes “2026 dynasty rankings,” Superflex and 1QB explicit after one click from 498 impressions at average position 9.5; `/fantasy-football-trade-value-chart` puts the active week in its title and H1 after eight clicks from 1,168 impressions at average position 13.
- Start/sit remains a proven acquisition family but does not receive another broad pair expansion in this release. It earned 98 clicks from 12,529 impressions at 0.78% CTR in the latest week, so the current reviewed inventory and weekly evidence refresh continue while title and answer quality are measured.
- Betting pages remain in depth mode. This release adds no speculative betting URL variants; it protects refresh quality and keeps the acquisition push concentrated on the fantasy families with direct live evidence.

## October 20 scale and iteration decision

- In the final October 12–18 window, the new rest-of-season comparison family earned 56 clicks from 1,338 impressions at 4.19% CTR and average position 6.14. The initial 30-page cohort therefore expands to 50 deterministic, same-position decisions while keeping every original URL.
- Weekly position matchups also cleared the scale gate: Week 7 quarterback strength of schedule earned 23 clicks from 338 impressions at 6.8% CTR and average position 5.8. The family now publishes every completed cohort from Week 3 through the upcoming week, adding four pages per week instead of relying on a hard-coded range.
- A single DataForSEO request confirmed the seasonal runway without driving page selection: “fantasy football rest of season rankings” averaged 9,900 monthly searches and reached 60,500 in October 2025; “week 8 fantasy football rankings” averaged 2,400 and reached 27,100 in October 2025; “week 8 qb rankings” averaged 2,900 and reached 33,100 in October 2025.
- The 15-page answer-first start/sit title test failed its first complete-week read. From October 12–18 it earned 1 click from 659 impressions (0.15% CTR, position 9.34), while unchanged start/sit pages earned 114 clicks from 19,979 impressions (0.57% CTR, position 8.63). The question-led title returns across the family; the answer remains at the front of the description and page body.
- NFL confidence-pool pages remain a promising secondary test: Week 6 earned 26 clicks from 267 impressions at 9.74% CTR despite average position 14.1. Existing Week 8 pages already publish ahead of kickoff, so no duplicate pool URLs are added in this release.

## October 27 scale and iteration decision

- In the final October 19–25 window, rest-of-season comparison pages earned 179 clicks from 6,409 impressions at 2.79% CTR and average position 6.45. Thirty-seven pages already appeared in Search Console, led by Ashton Jeanty versus Chase Brown (18 clicks), Harold Fannin versus Juwan Johnson (15), and Jared Goff versus Lamar Jackson (14).
- The same window exposed a distinct intent mismatch: exact “should I trade” searches repeatedly landed on weekly start/sit URLs. E22 gives those searches an evergreen redraft destination, supports cross-position swaps, and routes unreviewed pairings into the calculator instead of generating every possible combination. DataForSEO reports 480 average monthly searches for “should I trade fantasy football” and 1,600 for “fantasy football trade finder,” both sharply seasonal and low competition.
- E16 therefore expands from 50 to 75 same-position decisions while preserving every published URL. Two new seeds come directly from observed unmet demand—Chase Brown versus Javonte Williams and Chase Brown versus James Cook—and the remaining additions are the closest current model ranks within bounded position quotas.
- The five fantasy-playoff schedule pages earned 41 clicks from 953 impressions at 4.30% CTR and average position 7.44. That family remains unchanged because the existing position boards already answer the measured intent; it does not need speculative team-page fan-out.
- One focused DataForSEO request confirmed seasonal runway: “fantasy football rest of season rankings” averages 9,900 monthly searches and reached 60,500 in October 2025, while “fantasy football week 9 rankings” reached 18,100. The current weekly rankings URLs already target the second intent, so no duplicate week-specific copies are added.
- Confidence-pool demand decays quickly on dated URLs, but Week 6 previously earned 26 clicks at 9.74% CTR and Search Console now shows a “this week” query reaching the current Week 8 page. E18 adds one evergreen `/nfl-confidence-pool-picks` page that always renders the active week and keeps weekly archives intact.
- Data publication is healthy: all scheduled refreshes from October 21–27 completed successfully, including three runs on October 27. The active prediction release covers Weeks 5–9 and the market, team, nflverse, prediction and start/sit datasets remain in the existing validated refresh workflow.

## October 11 NFL decision-board expansion

- GSC still had no meaningful betting-query footprint because E17 had just launched, so this remains a bounded acquisition test rather than a claimed winner.
- One focused DataForSEO check found “NFL score predictions” at 4,400 average monthly searches, “NFL picks straight up” at 1,300, “NFL survivor picks” at 1,600 and “NFL confidence pool picks” at 720. October seasonality reached 9,900, 3,600, 5,400 and 1,900 respectively in the prior season.
- Survivor and confidence pool were the best near-term wedges: keyword difficulty was 23 and 4, and both can use the model’s validated straight-up probability rather than the unproven ATS and totals outputs.
- The release adds Week 6 before Week 5 ends, then refreshes those early projections as completed games enter the model. Each Week 6 game still freezes only at its own kickoff.
- The new boards have distinct jobs: score projection, straight-up probability order, survivor elimination-pool shortlist and descending confidence-pool points. They link to the same permanent game evidence instead of creating duplicate matchup files.
- Measure each family separately after 7 and 14 days. Expand the winning intent across future weeks automatically; revise or stop a family that fails to earn impressions.

## October 10 NFL prediction launch

- Existing GSC data showed no meaningful betting-query footprint, so E17 is a true acquisition experiment rather than an expansion of an existing winner.
- One bounded DataForSEO demand check found 49,500 average monthly searches for “nfl predictions,” 74,000 for “nfl picks,” and sharply seasonal Week 6 variants at 5,400–8,100 searches with keyword difficulty of 5–13.
- The first cohort contains one evergreen hub, separate weekly prediction, ATS and totals boards, and 15 Week 5 game files. It deliberately avoids player props, parlays, “locks,” affiliate offers and scraped sportsbook branding.
- Odds, spreads and totals come from FTT’s existing nflverse schedule release under CC BY 4.0. The source feed updates every five minutes in season; FTT captures it during the validated scheduled publication and shows the exact snapshot time.
- Pregame predictions freeze at kickoff. Finished games then grade the archived snapshot; games completed before the experiment began remain result-only rather than receiving retroactive picks.
- The 2025 Weeks 5–18 walk-forward covered 208 games: 125–83 straight up, 81–82 ATS, 81–80 on totals and 7.63 points of per-team score error. The product discloses that ATS and totals were effectively coin flips and makes no edge claim.
- Measure impressions, page-one visibility and detail-page engagement after 7 and 14 days. Only expand into player props or prediction-market contracts after a separately licensed, durable source and a useful model are in place.

## October 10 betting utility and ATS-record launch

- One bounded DataForSEO request found 49,500 average monthly searches for “odds calculator” (difficulty 25), 4,400 for “NFL score predictor” (difficulty 16), 1,000 for “NFL ATS records” (difficulty 4), and 1,000 for “NFL betting trends.” Prior-season October demand rose to 74,000, 9,900, 2,900 and 2,400 respectively.
- E19 adds an interactive American-odds calculator with payout, implied probability, no-vig probability and market hold; an evergreen score-predictor interface over the existing frozen-at-kickoff model; and a 33-page ATS-record family covering all teams.
- Team ATS pages use only completed games with a recorded nflverse spread and total. The publication gate requires at least 17 graded prior-season games for every team and exactly 10 games in the rolling sample; record summaries are tested against their underlying game rows.
- Historical ATS and totals records are explicitly descriptive. The cohort does not claim that a prior cover rate predicts the next game, and it does not add props, parlays, affiliate offers or scraped sportsbook content.
- Measure the calculator, predictor, ATS hub and 32 team files as separate slices at Days 7 and 14. Scale into additional deterministic utility pages or team splits only when the cohort earns relevant impressions and engagement.

## October 10 betting calculator expansion

- One bounded DataForSEO request found 74,000 average monthly searches for “parlay calculator” at difficulty 19, 6,600 for “no vig calculator,” 2,900 for “hedge bet calculator,” and 1,600 for “Kelly criterion calculator” at difficulty 8. Prior-season September–October demand rose to 90,500 for the parlay term.
- E20 adds one calculator collection and four intent-specific tools. The existing odds calculator remains the single-odds destination; each new page performs materially different arithmetic and has its own inputs, answer, explanations and structured application data.
- Calculator events record only the control changed and leg count where relevant. Entered odds, stake, bankroll and probability values are not sent as custom analytics properties.
- The tools never submit wagers, fetch account data, identify a sportsbook, advertise a bonus or turn the weekly FTT model into a user probability. Measure each tool independently at Days 7 and 14 before adding more calculator variants.

## October 11 combination and line calculator expansion

- One bounded DataForSEO request found 2,400 average monthly searches for “round robin calculator,” 1,900 for “implied probability calculator,” 1,600 for “arbitrage betting calculator” at difficulty 11, and 210 for “teaser calculator.” Round-robin demand reached 4,400 searches in September 2025.
- E21 adds round-robin, arbitrage/dutching and teaser tools. Each performs different arithmetic: combination count and aggregate payout, equal-return allocation across exclusive outcomes, or football line movement plus entered-price payout.
- The existing odds calculator now includes a crawlable American-odds probability chart and links into the new tools. A separate implied-probability page would duplicate the same interface and divide authority, so that intent remains on the canonical odds URL.
- Round-robin maximum return is explicitly conditional on every leg winning. Arbitrage status uses only the prices entered and warns about movement, limits, commissions and settlement differences. The teaser tool never invents a standard price; the complete-card odds must be entered.
- Measure the three new URLs and the updated odds calculator separately after 7 and 14 days. Expand only if they earn relevant impressions or qualified calculator interaction.
- The first depth pass adds three competitor-parity features without new URLs: American/decimal/fractional conversion on the canonical odds page, full round-robin settlement for wins/losses/pushes, and arbitrage allocation from either total stake or desired return. These changes increase task completion while preserving one URL per intent.
- E22 deepened the proven start/sit family without expanding its URL cohort: a two-to-four-player lineup shortlist and related current-week calls remain live. The 15-page answer-first title test underperformed its unchanged control and was reverted on October 20; question-led titles remain the standard.

## October 3 weekly decision release

- In the final September 24–30 window, the start/sit cohort earned 315 clicks from 9,634 impressions at 3.27% CTR and average position 7.24. Several pages cleared 6% CTR, while PostHog showed sustained reading time and low bounce on the leading decisions.
- Start/sit therefore expands from 150 to 200 reviewed pairs. Stable URLs retain authority; stale week-specific selection notes are replaced with durable, consumer-facing explanations.
- Weekly position strength-of-schedule pages ranked at average position 4.86 across 6,045 impressions but earned only 0.93% CTR. Their titles, H1s, answer blocks and structured answers now lead with “strength of schedule,” best matchups and toughest matchups. Week 5 adds one complete four-position cohort.
- DataForSEO reports 260 average monthly searches for “fantasy football sleepers week 5,” with 2,400 searches in October 2025, keyword difficulty 3, an AI Overview and People Also Ask. E13 launches five stable URLs using current projections, positional market rank, two-game history, snap participation, matchup and same-week availability.
- The homepage now promotes the weekly decision layer before the trade calculator. Motion is CSS-only, pauses on hover, respects reduced-motion preferences, and does not delay page content or interaction.
- Start/sit begins with 350 reviewed pairs and adds 25 current-week pairs whenever the active NFL week advances. Pairs continue to require compatible positions, usable current-week projections and close enough ranges to form a real lineup decision; existing URLs remain available instead of being rotated out.
- GSC shows 180 player files with 18,162 impressions, 139 clicks, 0.77% CTR and average position 8.21. E14 improves the existing URLs instead of splitting authority: each page now answers trade-or-hold intent, publishes current value anchors, shows the latest verified workload, links into a preselected weekly decision, and exposes matching structured answers.
- DataForSEO reports 590 average monthly searches for “should I trade fantasy football,” rising to 2,400 in October 2025. The broad term has an estimated 12.6 referring-domain average across ranking pages, making player-specific answer depth a lower-cost test than a new calculator head term.
- E15 adds one complete playoff-planning cohort before seasonal demand peaks. DataForSEO shows 480 October and 880–1,300 November searches across “fantasy football playoff schedule” and “best fantasy playoff schedule,” with fewer than three average referring domains on the easier SERPs. The pages reuse the validated schedule and position-defense releases, support the two common three-week windows, and link every team to relevant player research.

## September 30 rest-of-season launch decision

- DataForSEO reports 18,100 average monthly searches for the core rest-of-season rankings cluster, with 60,500–90,500 searches during the 2025 in-season peak and keyword difficulty of 2–9 across the principal variants.
- Search Console exposed only four “rest of season” query/page rows in the latest final 28-day window, confirming that the site had no meaningful footprint for this intent before launch.
- E11 starts with five stable URLs. The model keeps current redraft market value as 70% of the rating and limits the combined influence of current scoring, opportunity, snap share and remaining positional schedule to 30%.
- E12 uses the same auditable PPR board to identify rank gaps. It publishes one continuously updated page rather than disposable weekly archives and links every candidate to an existing player file and calculator.
- The five-page cohort cleared the first expansion gate. On October 10, E16 added 30 curated, close-rank decisions with explicit “rest of season” intent.

## October 10 rest-of-season comparison expansion

- The five-page rest-of-season cohort earned 505 impressions at average position 7.15 in the latest final 28-day Search Console window, creating a page-one base for a deeper intent layer.
- Search Console surfaced exact pair demand including Sam Darnold or Kyler Murray, Kyren Williams or Ashton Jeanty, and Zay Flowers or Nico Collins for the rest of the season.
- DataForSEO confirms the parent cluster is both seasonal and attainable: “fantasy football rest of season rankings” averaged 12,100 monthly searches, while running-back and tight-end variants showed keyword difficulty as low as 3.
- E16 launches one hub and 30 same-position comparisons. Pages are selected from exact observed demand and close current model ranks, answer the question immediately, compare PPR, Half PPR and Standard, and connect to weekly start/sit, player research and the trade calculator.
- Measure the hub and detail pages separately after 7 and 14 days. Expand only the positions and pair patterns that earn impressions, top-20 visibility or qualified clicks; refresh the manifest as player roles change.
- Waiver-wire pages remain gated on a commercially permitted availability or add/drop data source. Search volume alone is not sufficient to publish advice that cannot establish whether a player is plausibly available.

## September 30 scale decision

- Start/sit earned 307 clicks from 8,266 impressions across 53 pages from September 14–28: 3.71% CTR at an average position of 7.11. Individual decisions reached double-digit CTR, including 22.2% for “Metcalf or Diggs Week 3” and 28% for “Hurts or Mahomes Week 3.”
- The reviewed start/sit cohort therefore scales from 50 to 150 stable pair URLs. New pairs are drawn from current redraft relevance and close current-week projections; the any-player builder remains available for the long tail without putting every possible pair in the sitemap.
- Weekly rankings launches as a five-page experiment because the same data and interface answer the adjacent “Week N rankings” intent. Keyword research shows strong in-season demand, while a compact position cohort keeps the test easy to measure.
- The rankings board defaults to PPR, supports Half PPR and Standard, shows player images and ranges, and sends each row into a preselected start/sit decision. Evaluate E10 separately from E8 after seven and fourteen days.

## nflverse experiment queue

The direct nflverse release integration adds three seasons of weekly player results, snap participation, current rosters, injury/practice rows, and schedule conditions where recorded. These are the next bounded experiments, in priority order:

| Priority | Experiment | First cohort | Distinct answer | Launch gate |
|---|---|---:|---|---|
| 1 | Weekly usage risers and fallers | 4 pages: QB, RB, WR, TE for the latest complete week | Who gained or lost snaps, targets, carries, and target share versus their recent baseline? | Every scheduled game final, with matching player stats and snap coverage |
| 2 | Volume versus market value | 12–20 player pages | Which players have opportunity that is materially ahead of or behind their dynasty price? | Minimum two recent games plus a reproducible gap formula |
| 3 | Player game-log search pages | 12–20 high-demand players | What did the player score each week in Standard, Half PPR, and PPR, with role context? | Search Console demand beyond the existing player URL; avoid splitting identical intent |
| 4 | Injury and practice status hubs | Current report + one archive per available week | Which fantasy-relevant players have a listed designation, and what changed since the previous report? | Shipped with status history and automatic stale-state suppression |
| 5 | Evidence-backed start/sit comparisons | 50 reviewed calls plus on-demand pair URLs | Which player has the stronger range after recorded scoring, recent usage, same-week availability, opponent position defense, and league scoring? | Shipped after the V1 lineup-lean gates below passed |

Position schedule and weekly usage are the first two nflverse cohorts. Measure them separately against the comparison control, then release the next page type only after the Day 7 read. Existing player, team, and matchup pages should continue absorbing useful evidence without creating duplicate index inventory.

## September 22 scale decision

- Player comparisons produced 377 clicks from 22,102 impressions in the latest 28-day export, so the control expanded by 20 reviewed decisions.
- The new pairs were selected from current Week 2 opportunity or snap changes, current listed availability, close validated market values, and observed comparison-query demand. They were not generated from every possible pair.
- Weekly schedule ratings produced 11 clicks from 119 impressions at 9.2% CTR. Position schedule pages produced 3 clicks from 52 impressions at 5.8% CTR. E7 combines those two winning intents in one bounded eight-page cohort.
- The general Week 2 matchup page ranked at position 7.6 but earned 2 clicks from 2,681 impressions. Its title, first answer, and ranked summary were revised once before any additional game-level expansion.
- Weekly usage reports remain on hold for additional page expansion. Existing reports receive internal links and another measurement window first.

Collection hubs are navigation, not detail-page experiments. They should be reported separately from their cohorts.

## September 22 start/sit launch decision

- E8 launches 20 stable player-pair URLs and one evergreen current-week hub. The pair URL accumulates authority; its title, evidence, matchup, availability and grade move with the active week.
- The model publishes Standard, Half PPR and PPR floor–median–ceiling ranges. It blends up to 18 prior-season games with current-season results, then applies tightly capped usage and opponent-position adjustments.
- The Week 2 holdout covered 160 player observations. Half PPR mean absolute error was 5.60 points versus 7.29 for the previous-game baseline and 5.64 for the prior-season PPG baseline. This is a small edge over the stronger baseline, so the cohort stays bounded at 20 until live grading provides more evidence.
- Same-week Out, Doubtful, Questionable and practice participation can adjust a projection. An older injury row cannot. Every completed pair publishes the actual result and whether the pregame lean was correct.
- E9 preserves the source's weekly availability history, publishes only meaningful fantasy-player listings, displays the latest available report week, and explicitly says when the active week's structured report has not arrived.

## Why these four tests

### E1: individual game matchups

The first weekly release used one page per week. That page is useful as a slate, but it cannot target a specific game decision. The initial detail cohort covers every Week 1 game and adds a unique team-versus-team answer, current redraft assets, venue, field, rest, and separate environment grades for both teams.

Scale path if it works: publish every game for the next active week, not all remaining games at once.

### E2: weekly schedule ratings

Search demand exists for fantasy football strength of schedule. Existing team and matchup pages expose the raw context; this cohort changes the answer into a ranked list of all 32 teams for each week. Each page uses a distinct weekly schedule and produces one auditable table.

Scale path if it works: the four position-specific rankings are now the bounded follow-on cohort. Add schedule-adjusted or week-specific position pages only after this cohort earns discovery and useful downstream actions.

### E3: player vs. exact rookie pick

Exact rookie-pick pages already earn clicks, and player comparisons already earn impressions. This cohort tests the intersection: a known player against one exact pick in both Superflex and 1QB. The first 20 pairs were chosen because their current Superflex values are close, not because every player/pick combination deserves a page.

Scale path: the hub accepts any supported QB-vs-QB or FLEX-eligible pairing and assigns it a stable, shareable URL. The sitemap starts with 50 reviewed decisions chosen from search demand, current redraft relevance, recorded opportunity, and close early-season production. Add future sitemap cohorts without silently swapping an existing URL’s subjects.

### E4: league-size rankings

League size changes replacement demand and exact pick availability. The first cohort covers 8-, 10-, 12-, 14-, and 16-team leagues in both Superflex and 1QB. Those ten pages change an actual model input and link to the same setting in the scoring lab.

Scale path if it works: test position-specific league-size pages in one bounded position cohort. Do not fan out every position, scoring rule, lineup shape, and league size simultaneously.

## Measurement schedule

Record the deployment timestamp and commit for every cohort.

### Day 3: discovery and correctness

- Confirm every URL returns 200, has a self-canonical, appears in the sitemap, and has no duplicate title.
- Check Search Console discovery/indexing samples. No copy changes unless there is a factual or technical defect.
- Confirm the cohort’s PostHog page-view event and outbound action properties arrive.

### Day 7: directional read

- Export Search Console with both Page and Query dimensions.
- Report submitted pages, indexed pages, pages with impressions, impressions, clicks, CTR, average position, and top queries for each cohort.
- Report visits and downstream actions from PostHog. Compare detail pages with their collection hub and with the player-comparison control.
- Treat results as directional. Do not scale solely because one page received one click.

### Day 14: first scale decision

Scale the next bounded batch when the cohort is technically healthy and meets at least one discovery test plus one quality test.

Discovery tests:

- at least 30% of detail pages have impressions; or
- at least three detail pages rank in the top 20 for a relevant non-brand query; or
- the cohort earns at least 100 non-brand impressions.

Quality tests:

- CTR is at least 2% on pages averaging position 20 or better; or
- at least 5% of organic detail-page visits continue to a player file, calculator, analyzer, scoring lab, team page, or related research page; or
- the cohort earns repeat visits within the same NFL week.

Hold when pages are being discovered but have not accumulated enough impressions. Improve internal linking before rewriting titles.

### Day 28: keep, revise, or consolidate

- Keep and scale cohorts that continue gaining indexed pages, relevant impressions, top-20 rankings, or downstream actions.
- Revise the answer structure or snippet once when rankings are present but CTR is weak.
- Consolidate or remove pages from the sitemap when they are indexed but produce no meaningful impressions, answer a duplicate intent, or cannot remain fresh.
- Record the decision and evidence in the experiment registry before the next batch ships.

## Reporting template

For each cohort, retain one row per checkpoint:

| Date | Age | Submitted | Indexed | Pages with impressions | Impressions | Clicks | CTR | Avg. position | Downstream actions | Decision |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|

Also retain:

- the five highest-impression page/query pairs;
- the five pages with the strongest downstream-action rate;
- any excluded brand queries;
- release IDs used by the pages;
- title or template changes made after launch.

## Publication guardrails

- A new detail page must answer a distinct user question with different underlying entities, settings, schedule, or measured values.
- Every cohort needs static validation for slug uniqueness, data coverage, canonical inclusion, sitemap inclusion, and an analytics event.
- Market-derived claims must use the latest validated public release.
- Schedule-derived claims must display the schedule/model release and its limits.
- Do not expose internal implementation notes, testing language, or planning conversation on consumer pages.
- Do not call team environment a player matchup, player projection, start/sit recommendation, injury report, news report, or betting advice.
- Do not publish sports-betting pages without permitted data, explicit timestamps or historical labels, freshness enforcement, consumer disclosures, and a review of the intended jurisdiction and use case.
- Do not publish start/sit pages until all required inputs below pass freshness and backtest gates.

### Weekly rollover policy

- Lineup-planning pages advance at 6:00 a.m. ET on Monday, after the main Sunday slate, even when the final game of the old week has not been graded yet.
- Injury claims remain attached to the latest team-issued report week. The injury hub may announce that the next report is pending, but projections must not carry an old designation into a new week.
- Weekly matchup hubs remain archived. Individual game pages publish cumulatively through the active planning week so previously indexed URLs do not disappear during rollover.
- The scheduled release regenerates start/sit pairings and rebuilds all weekly pages from the validated schedule timestamp; the rollover must not depend on a manual code edit.

## Start/sit launch gate — V1 lineup lean

Start/sit is the largest adjacent search opportunity, but it remains a product/data experiment before it becomes a large template. The initial public cohort requires:

1. player floor, median, and ceiling ranges calculated only from recorded games available before the target week;
2. opponent fantasy points allowed by position with a tightly capped adjustment;
3. current snaps plus position-relevant attempts, targets, and carries;
4. practice participation and game designation applied only when the report week equals the target week;
5. Standard, Half PPR and PPR outputs with four-point passing touchdowns clearly labeled;
6. visible source timestamps and automatic stale-status suppression;
7. a holdout backtest against previous-game and prior-season PPG baselines;
8. automatic postgame grading with the original pregame lean preserved by the deterministic model version.

The next projection upgrade remains gated on routes, red-zone work, official inactive status, schedule-adjusted opponent defense, weather and broader historical backtests. Do not generate every pair. The public answer states the estimated gap and strongest inputs without certainty or rumor summaries.

## Research source

The demand, competitor, Search Console, and data-capability evidence behind this playbook is preserved in [SEO_RESEARCH_2026-09-12.md](./SEO_RESEARCH_2026-09-12.md).
