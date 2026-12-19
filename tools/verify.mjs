// Headless verification for STORM POST: core rules, strategy balance, ablation.
import { createRun, resolveLeg, buyUpgrade, simulate, strategyWinRates,
         FORK, ISLANDS } from "../game/logic.mjs";

let failures = 0;
function check(name, cond, detail = "") {
  console.log(`${cond ? "PASS" : "FAIL"} ${name} ${detail}`);
  if (!cond) failures++;
}

// Fork costs are the exact numbers printed on the buoy signs.
check("storm saves 18s", FORK.storm.timeDelta === -18);
check("clear costs 18s", FORK.clear.timeDelta === 18);
check("storm cargo -12 base", FORK.storm.cargoDamage === 12);
check("clear fuel +9", FORK.clear.fuelDelta === 9);
check("seven islands", ISLANDS.length === 7);

// Determinism: same seed, same route and score.
const a = simulate(7, "smart"), b = simulate(7, "smart");
check("seeded determinism", a.score === b.score && a.route.join() === b.route.join(),
      `score=${a.score} route=${a.route.join(",")}`);

// A full run terminates with a verdict and a score.
check("run terminates", a.done === true && a.score > 0, `won=${a.won} delivered=${a.delivered}`);

// One fitting slot: second upgrade is refused.
const s = createRun(11); s.coins = 200;
check("first upgrade fits", buyUpgrade(s, "crate") === true);
check("second upgrade refused (cannot take all)", buyUpgrade(s, "tank") === false);

// Resources gate the win: draining fuel ends the run as a loss.
const d = createRun(5); d.fuel = 1;
resolveLeg(d, "clear", 0.5);
check("fuel exhaustion loses", d.done && !d.won, d.failReason);

// Strategy balance over 30 seeds: every policy wins sometimes, none dominates.
const seeds = Array.from({ length: 30 }, (_, i) => i + 1);
const rates = strategyWinRates(seeds);
for (const [name, r] of Object.entries(rates)) {
  console.log(`strategy ${name}: ${r.wins}/${r.total} wins (${(r.rate*100).toFixed(0)}%), avg score ${r.avgScore}`);
  check(`strategy ${name} in 20-80%`, r.rate >= 0.2 && r.rate <= 0.8);
}

// Ablation: removing storm cargo damage makes always-storm dominant,
// proving the cargo rule is what makes the fork a real choice.
const ablated = strategyWinRates(seeds, { ablateCargo: true });
console.log(`ablated (no cargo damage) storm: ${ablated.storm.wins}/${ablated.storm.total} (${(ablated.storm.rate*100).toFixed(0)}%)`);
check("ablation makes storm dominant", ablated.storm.rate > 0.8,
      `${(rates.storm.rate*100).toFixed(0)}% -> ${(ablated.storm.rate*100).toFixed(0)}%`);

console.log(failures ? `${failures} FAILURES` : "ALL CHECKS PASS");
process.exit(failures ? 1 : 0);
