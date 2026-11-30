# Changelog

## 3.1.5

### Patch Changes

- e45179d: Scale arena portraits to preserve VS visibility and balance the Game details button spacing.
- 1d382e7: Wait for the current release preview worker and expose useful preview error details.
- 975eb53: Keep fire frames on a fixed coordinate grid to avoid mobile sprite rounding jitter.
- 9c58776: Add silent looping fire around players with three or more consecutive Cup-game wins, with Test preview controls.

  Verify preview owner and streak selections after their page reload completes.

  Wait for preview state to load before enabling scenario controls.

- 6a07520: Add an isolated Test draft with real WebSocket diagnostics and optional polling pause.
- 78e7a21: Add persistent off-day, empty-schedule, and pregame scenarios to isolated Test preview controls.

## 3.1.4

- Wait for the matching Test preview worker before enabling the app, preventing old workers from rejecting new streak controls. Include response details in preview errors.

## 3.1.3

- Anchor all fire animation frames to the same pixel grid to prevent sideways jitter at fractional mobile sizes.

## 3.1.2

- Scale arena portraits with the available width and reserve space for VS, including winning-streak fire.
- Give Game details equal top, left and bottom spacing.

## 3.1.1

- Add a silent, scalable looping fire treatment around portrait images for players with three or more consecutive Cup-game wins, shared across arena, standings and profiles.
- Reuse existing season reads and confirmed game results without adding polling. Add streak scenarios to Test preview controls.

## 3.1.0

### Minor Changes

- Stop completed-draft polling and hidden-tab refreshes; use WebSocket updates with a 30-second disconnected draft fallback.
- Reduce off-day refreshes to every 15 minutes, throttle tab-return refreshes, and avoid duplicate boxscore polling between minute-by-minute broadcasts. Revalidate forced reads without timestamp URLs.
- Compress the five arena backgrounds to versioned WebP assets, reducing their combined size by 88%, with immutable browser caching.
- Make optional game-result invalidations idempotent. Disable the production checker's invalidation configuration because the API distribution's cache policy is already CachingDisabled.

## 3.0.7

### Patch Changes

- Fetch season status and the matchup in parallel, share simultaneous game-record reads, and keep champion history and upcoming options off the game loading path.
- Load secondary pages on demand and include only the Vuetify components used by the app.
- Replace the HTTP API’s legacy AWS SDK with the runtime SDK and initialize it before handling requests.

## 3.0.6

### Patch Changes

- Restore minute-by-minute WebSocket broadcasts using the active season and cup game, with stale connection cleanup. Keep polling as a fallback.
- Show a themed startup screen before JavaScript and season data finish loading; correct saved-app background and theme colors.

## 3.0.5

### Patch Changes

- Enlarge mobile matchup header logos and add live faceoff countdowns before games and on champion off days.
- Display game timestamps consistently in the viewer’s local timezone.

## 3.0.4

### Patch Changes

- Stack standings portraits, names, and champion badges consistently on mobile; reduce mobile standings and upcoming-game table headings.
- End overnight postgame displays at noon Eastern and refresh open pages at the cutoff. Preserve the evening midnight/two-hour window.
- Tighten mobile Game Details spacing, logos, headings, and roster rows.

## 3.0.3

### Patch Changes

- Keep the final cup matchup visible until midnight Eastern or two hours after the result is committed, whichever is later, including after reloading.
- Restore attack effects and sounds for normal live-feed intervals and polling fallback. Make the sound icon reflect whether browser audio is ready and allow one click to enable it.
- Display INT and the countdown during intermission without a period number. Title-defense totals continue to update when the checker commits the final result.

## 3.0.2

### Patch Changes

- Open archived season homepages on the last recorded cup matchup using their original theme and portraits. Make the season winner celebration optional with a return-to-matchup button, preserving its original audio.

## 3.0.1

### Patch Changes

- 60ccfdb: Add Mortal Kombat audio cues, sequenced finishers and a persistent Fatality overlay, simplify arena controls, and center Game Details headings.
- df67a58: Use the prologue green for the selected draft player and current picker.
- 16024cd: Use the dedicated hurt-final sound for the losing fighter during fatalities.
- 9f8aa56: Replace random draft order with the locked Season 2 standings order, enforced by the server and retained after reset.
- 4079121: Use supplied Mortal Kombat display fonts, share the prologue's green selection styling with the game, and keep the app footer at 50px.
- 64e46bd: Update the Season 3 header wordmark using the supplied Mortal Kombat font.
- 5206fac: Hide the Champion Timeline during preseason before the draft.
- 09b800a: Sort the season menu numerically and move existing browser selections to Season 3 once on rollover, while preserving later explicit archive selections.
- f9815f0: Use verified season calendar dates for standings progress, including before the opening game, and allow activation before playoff dates are announced.
- Remove Draft from navigation, place Story below About with a book icon, and shorten the prologue to three 10-second scenes.

## 3.0.0

### Major Changes

- Launch Season 3 with the Black Rink theme, a preseason draft landing page, player-specific draft access codes, authenticated admin autopicks, and reliable draft refreshes. Preserve archived season records and lifetime totals during the production rollover.

### Patch Changes

- a411222: Add the Season 3 Black Rink arcade theme, approved portrait faceoffs, reusable goal effects, conservative final victory presentation, optional story and character dossiers while preserving historical themes and season data. Include an isolated interactive review preview and regression coverage for all character pairings, corrected results, reduced motion and mobile navigation.

  Support an opt-in hosted Test preview with isolated browser fixtures, persistent sample controls and production-build Cypress validation.

  Refine the faceoff, official team logos, dropdown navigation, light theme and scroll-driven stone prologue based on design review.

  Upgrade attacks to a lazy-loaded PixiJS particle layer with responsive anchors, bounded GPU resources, cancellation and fallback regression coverage.

  Pin the story 10px below navigation through its complete scroll sequence, fit the console to the viewport and preserve full artwork on small screens.

  Add custom four-state expression atlases for all owners, beaten-up defeated portraits, impact-synchronized expressions and opponent-specific recoil while preserving immediate score updates and approved-art fallbacks.

  Keep story artwork at a fixed height during typing, consolidate progress into one accessible scrubber, add four champion-themed rink backgrounds and simplify the colored defeated/victory presentation.

  Align The Black Rink artwork with the new arenas’ rink geometry and framing.

  Center fighter cards with a 250px maximum width to reveal more arena artwork.

  Introduce matching hockey-arcade SVG identity icons and combine Season 3 character lore, honors and stats into a keyboard-accessible card that cycles all four portrait expressions.

  Increase stone-frame padding and center shot counts beneath team logos.

  Synchronize story seeks with the scroll position so rapid chapter changes and returning to the start remain reliable.

- 043d4fb: Add opt-in season-isolated storage, catalog-driven season selection, guarded draft/game/closeout transactions, and dry-run migration/restore tools. Preserve historical rosters and accepted lifetime totals, prevent empty new-season rosters from inheriting legacy teams, and extend rollover regression coverage.

  Return current draft state when concurrent roster changes invalidate a pick or undo, and isolate browser dictionary downloads in Cypress.

## 2.4.1

### Patch Changes

- fc205d7: Restore browser regression coverage with isolated test configuration, query-safe API stubs, and CI checks that reject skipped tests.
- 58241d3: Refactor season loading, draft timers/version handling, and Lambda modules behind behavior tests. Prevent stale season owners and game-recovery stalls, stop abandoned socket reconnects, and add disconnected draft polling. Commit game results, champion transitions, and defense counters atomically so retries cannot lose statistics. Add API/scheduler contracts, disposable DynamoDB transaction and closeout tests, broader Cypress coverage, and verified Lambda packaging.

## 2.4.0

### Minor Changes

- 555c50a: Close out Season 2 with season champion updates:
  - make season champion rendering dynamic based on highest title defenses (with champion-team-owner tie-break)
  - add season winner artwork wiring for season-over champion view
  - add SeasonChampionFlash component with animations and sound effects
  - add AWS operator script for season closeout and championship awards
  - skip Cypress E2E tests pending fix for AWS deployment issues

## 2.3.1

### Patch Changes

- c1828fc: Only render the Home page `Goal Scorers` sections while a game is live.
  This hides pregame scorer blocks that previously displayed before puck drop.

## 2.3.0

### Minor Changes

- d2d9448: Add live goal scorer tracking to the Home page matchup view.

  This introduces per-team scorer lists for live and final game states, aggregates multi-goal scorers, and includes updated unit plus Cypress coverage for scorer rendering and edge cases.

## 2.2.0

### Minor Changes

- 1bb6421: Add a head-to-head section on player profile pages that shows opponent avatars with per-opponent win-loss records, including tie/no-game handling and avatar state mapping (angry/happy/sad).

  This also adds deterministic head-to-head aggregation logic, extends profile data loading with season players for ownership inference, and adds unit plus Cypress coverage for the new profile behavior.

### Patch Changes

- 7afdb73: Add GitHub Actions automation to auto-enable merge for `changeset-release/main` release PRs so version bump PRs merge automatically after required checks pass.

## 2.1.1

### Patch Changes

- 2fedbed: Perform a dependency security maintenance pass by upgrading lockfile-resolved packages and pinning vulnerable transitive packages (`cross-spawn`, `serialize-javascript`) to patched versions. This reduces audit findings to remaining moderate issues tied to Vue CLI webpack tooling.

## 2.1.0

### Minor Changes

- b707db9: Add player profile trend snapshot analytics and improve profile page layout consistency/mobile responsiveness.

### Patch Changes

- 1ed8879: Fix GitHub Actions workflow stability by correcting issue release-tag workflow YAML parsing and preventing release-versioning hard failures when repository PR creation is restricted for `GITHUB_TOKEN`.

All notable changes to this project are tracked in this file.

The format follows Keep a Changelog and Semantic Versioning.

## 2.0.0 - 2026-03-16

### Added

- Season-aware data contracts across API and UI (`season/meta`, champion history, selector-driven reads).
- Champion timeline and "What's Next" home surfaces with owner/date context.
- Player profile trend analytics (recent form, best team, weakest matchup) and stronger profile states.
- Unit test harness with Vitest plus PR unit-test workflow.
- Changesets-based release automation and issue release label governance.
- Footer app version display linked to changelog visibility.

### Changed

- Homepage data orchestration moved into composables for cleaner state flow.
- Draft experience improved with better realtime handling and optimistic concurrency support.
- Asset strategy updated toward remote-hosted images with local fallback behavior.
- CI/test pipeline hardened (Cypress install/cache, PR checks, workflow guardrails).

### Fixed

- Local fallback behavior for season contract endpoints to avoid noisy local failures.
- Team ownership hydration fallbacks for missing player-team mappings.
- Multiple home/profile loading and error-state edge cases.

## 1.0.0 - 2024-10-04

This version is backfilled from commit history as a best-effort summary of the pre-September foundation.

### Added

- Initial Vue 3 + Vuetify + Tailwind app foundation with routing and page structure.
- AWS-backed API/Lambda integration for champion, game state, players, and records.
- Core game experience: home champion flow, standings, player profiles, and game details.
- Draft workflow foundation with websocket-driven updates and participant/admin interactions.
- Theme and presentation work (light/dark, avatars, custom logos, responsive UI refinements).
- Cypress end-to-end testing setup with fixtures and CI integration.

### Changed

- Check-game Lambda evolved into adaptive scheduling/finalization behavior with stronger observability.
- Frontend data fetching progressively shifted from local/static assumptions to API contracts.
- App structure and services refactored over time for maintainability and safer data handling.

### Fixed

- Champion/game-day edge cases, matchup reset behavior, and mirror-match handling.
- API/CORS/error handling improvements across frontend and Lambda responses.
- UI resilience and polish improvements across home, standings, profile, and draft views.
