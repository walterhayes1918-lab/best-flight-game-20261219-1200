# STORM POST — 7 islands, fragile cargo, one dive key

[![make.fun](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/walterhayes1918-lab/best-flight-game-20261219-1200/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/walterhayes1918-lab/best-flight-game-20261219-1200/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

You are the mail pilot of a red-and-cream seaplane carrying fragile cargo —
glass bottles, love letters, machine parts — across seven islands before
sunset. One key flies the plane: **hold** Space (or mouse) to dive and gain
speed, **release** to climb on momentum, riding slopes and thermals the way
Tiny Wings taught us. Steer with **A/D** or the mouse.

Every island leg forks at two painted rings, with the exact price carved on
buoy signs before you commit:

- **Storm ring** — 18 seconds faster, 6 fuel cheaper, but cargo takes
  −12% and up, worse for glass and letters, worse in wide rain.
- **Clear ring** — cargo safe and the sunny harbor tips and refuels you,
  but the detour burns 9 more fuel and 18 more seconds of daylight.

Fuel, cargo integrity and the sunset clock are three brass gauges in the
cockpit sill; altitude, speed and heading sit on a riveted brass plate.
Any of the three hitting zero ends the route. At island docks you may fit
**one** upgrade in the plane's single fitting slot — spare tank (+25 fuel,
40c), padded crate (cargo damage halved, 40c), or light propeller
(speed +10%, 35c) — never all three. Weather changes daily: tailwind,
headwind, wide rain, calm morning.

Deliver all seven islands for the score: deliveries, cargo kept, fuel and
daylight left.

## Play

Open `game/index.html` in a desktop browser (offline, no network requests).
Deterministic modes: `?seed=7`, `?shot=1..4` frozen scenes, `?autotest`
runs the balance harness. Headless checks: `node tools/verify.mjs`.

## Balance evidence

30 seeds, three policies: always-storm 33% wins, always-clear 23%,
cargo-aware routing 60%. Removing storm cargo damage (ablation) makes
always-storm win 97% — the cargo rule is what makes the fork a choice.

MIT licensed. Painted plane and seascape assets were generated for this
build; all code is original.
