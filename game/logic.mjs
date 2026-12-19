// STORM POST — pure game logic, shared by the browser game and tools/verify.mjs.
// One dive key, seven islands, fragile cargo: every leg forks between a storm
// shortcut (fast, cheap, damages cargo) and a clear detour (safe, burns fuel
// and daylight). Momentum skill (diving slopes / riding thermals) is the only
// thing that makes either route affordable.

export const ISLANDS = [
  "Gull Rock", "Pine Harbor", "Salt Chapel", "Widow's Light",
  "Copper Cove", "Fog Bell", "Last Post",
];

export const CARGO = {
  glass:   { label: "Glass bottles", stormMul: 1.45, note: "shatters in rain" },
  letters: { label: "Love letters",  stormMul: 1.20, note: "ink runs when wet" },
  machine: { label: "Machine parts", stormMul: 0.70, note: "heavy, hates impacts" },
};
export const CARGO_KEYS = Object.keys(CARGO);

export const WEATHER = {
  tailwind: { label: "Tailwind",     timeMul: 0.94, fuelAdd: -1, stormMul: 1.0 },
  headwind: { label: "Headwind",     timeMul: 1.08, fuelAdd: 2,  stormMul: 1.0 },
  wideRain: { label: "Wide rain",    timeMul: 1.0,  fuelAdd: 0,  stormMul: 1.3 },
  calm:     { label: "Calm morning", timeMul: 1.0,  fuelAdd: 0,  stormMul: 1.0 },
};
export const WEATHER_KEYS = Object.keys(WEATHER);

export const UPGRADES = [
  { id: "tank",  label: "Spare tank",   cost: 40, desc: "+25 fuel now" },
  { id: "crate", label: "Padded crate", cost: 40, desc: "cargo damage halved" },
  { id: "prop",  label: "Light propeller", cost: 35, desc: "speed +10%, legs faster" },
];

// Exact fork costs, printed on the buoy signs in game.
export const FORK = {
  storm: { timeDelta: -18, fuelDelta: -6, cargoDamage: 12 },
  clear: { timeDelta: +18, fuelDelta: +9, cargoDamage: 12 },
};
export const BASE_LEG = { time: 42, fuel: 12 };
export const START = { fuel: 62, sunset: 385, cargo: 100, coins: 20 };

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createRun(seed) {
  const rng = mulberry32(seed);
  const legs = ISLANDS.map((island, i) => ({
    island,
    cargo: CARGO_KEYS[Math.floor(rng() * 3)],
    weather: WEATHER_KEYS[Math.floor(rng() * 4)],
    skillRoll: rng(),          // how kind the slopes/thermals are this leg
    stormRoll: rng(),          // extra storm damage roll
    scrapeRoll: rng(),         // impact / sea-skim risk roll
    gustRoll: rng(),           // crosswind gust event roll
    index: i,
  }));
  return {
    seed, legs, leg: 0,
    fuel: START.fuel, sunset: START.sunset, cargo: START.cargo, coins: START.coins,
    upgrades: [], route: [], delivered: 0, done: false, won: false, failReason: "",
    score: 0,
  };
}

// Resolve one leg. choice: "storm" | "clear". skill: 0..1 momentum play.
// opts.ablateCargo removes storm cargo damage (ablation check).
export function resolveLeg(state, choice, skill, opts = {}) {
  const leg = state.legs[state.leg];
  const fork = FORK[choice];
  const wx = WEATHER[leg.weather];
  const propMul = state.upgrades.includes("prop") ? 0.92 : 1;
  const momentum = 1.14 - 0.28 * skill;               // good diving saves time
  let time = (BASE_LEG.time + fork.timeDelta) * momentum * wx.timeMul * propMul;
  let fuel = BASE_LEG.fuel + fork.fuelDelta + wx.fuelAdd - skill * 5;
  if (choice === "clear") { fuel -= 7; time *= 0.90; } // sunny harbor refuel + thermals
  if (state.upgrades.includes("prop")) fuel -= 1;
  fuel = Math.max(3, fuel);

  let damage = 0;
  if (choice === "storm" && !opts.ablateCargo) {
    damage = fork.cargoDamage * CARGO[leg.cargo].stormMul * wx.stormMul
           + leg.stormRoll * 10;
    if (state.upgrades.includes("crate")) damage *= 0.5;
  }
  // Scraping the sea / a slope: likelier when momentum play is poor.
  let scrape = 0;
  if (leg.scrapeRoll < (1 - skill) * 0.35) {
    scrape = 4 + leg.scrapeRoll * 12;
    if (state.upgrades.includes("crate")) scrape *= 0.5;
    time += 4; fuel += 2;
  }
  damage += scrape + 2; // loading fragile cargo at every island dock
  if (leg.gustRoll < 0.32) { // crosswind gust: costs everyone, route or not
    time += 13; fuel += 5;
  }

  state.sunset -= time;
  state.fuel -= fuel;
  state.cargo -= damage;
  state.route.push(choice);
  const ev = { leg: state.leg, choice, time, fuel, damage, scrape,
               cargo: leg.cargo, weather: leg.weather };
  if (state.cargo <= 0) return finish(state, false, "cargo ruined", ev);
  if (state.fuel <= 0) return finish(state, false, "fuel exhausted", ev);
  if (state.sunset <= 0) return finish(state, false, "sunset caught you", ev);
  state.delivered += 1;
  state.coins += 14 + (choice === "clear" ? 10 : 0); // sunny harbors tip well
  state.leg += 1;
  if (state.leg >= ISLANDS.length) return finish(state, true, "all seven delivered", ev);
  return ev;
}

function finish(state, won, reason, ev) {
  state.done = true; state.won = won; state.failReason = reason;
  state.score = Math.max(0, Math.round(
    state.delivered * 1000 + state.cargo * 12 + state.fuel * 6
    + state.sunset * 2 + (won ? 2500 : 0)));
  return ev;
}

export function buyUpgrade(state, id) {
  const up = UPGRADES.find((u) => u.id === id);
  if (!up || state.upgrades.length >= 1 || state.coins < up.cost) return false; // one fitting slot: cannot take all
  state.coins -= up.cost;
  state.upgrades.push(id);
  if (id === "tank") state.fuel += 25;
  return true;
}

// Strategy policies for balance verification. Each returns {choice, upgrade}.
export const STRATEGIES = {
  storm: () => ({ choice: "storm", upgrade: ["crate", "prop", "tank"] }),
  clear: () => ({ choice: "clear", upgrade: ["tank", "prop", "crate"] }),
  smart: (state) => {
    const leg = state.legs[state.leg];
    const fragile = CARGO[leg.cargo].stormMul >= 1.2;
    const desperate = state.sunset < 150 || state.fuel < 34;
    return {
      choice: fragile && !desperate ? "clear" : "storm",
      upgrade: ["crate", "tank", "prop"],
    };
  },
};

export function simulate(seed, strategyName, opts = {}) {
  const state = createRun(seed);
  const policy = STRATEGIES[strategyName];
  const form = mulberry32(seed * 7919 + 13)(); // pilot form that day: run-level skill
  while (!state.done) {
    const leg = state.legs[state.leg];
    const skill = Math.min(1, Math.max(0, form * 0.75 + leg.skillRoll * 0.35));
    const { choice, upgrade } = policy(state);
    resolveLeg(state, choice, skill, opts);
    if (!state.done && upgrade) for (const u of [].concat(upgrade)) if (buyUpgrade(state, u)) break;
  }
  return state;
}

export function strategyWinRates(seeds, opts = {}) {
  const out = {};
  for (const name of Object.keys(STRATEGIES)) {
    let wins = 0, score = 0;
    for (const s of seeds) {
      const r = simulate(s, name, opts);
      if (r.won) wins += 1;
      score += r.score;
    }
    out[name] = { wins, total: seeds.length, rate: wins / seeds.length,
                  avgScore: Math.round(score / seeds.length) };
  }
  return out;
}
