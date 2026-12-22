// Stimuli for the Ewe production study: the 60 target words of the lab study
// ("Sample stimulus.csv"), each in the carrier sentence "Xlé ___ zí èvè".
// Twelve target consonants (b p gb kp g k t d s z ts dz) and five vowels.
// Every participant reads all 60 sentences twice: Part 1 (Normal) at a
// normal, comfortable speed and Part 2 (Fast) as fast as they can, each part
// in a new random order for every participant.
const VERSION = "rate-pilot-1";
const BLOCKS = ["Normal", "Fast"];
const CARRIER = (word) => `Xlé ${word} zí èvè`;

// num, target, word, place, type, voicing, vowel quality, vowel
// (the columns of the lab list, in the lab list's order). Do not edit by hand:
// the numbers are the lab study's stimulus numbers.
const ITEMS = [
  [1,  "b",  "súbú",  "Labial",      "Other",              "Voiced",    "High",     "u"],
  [2,  "b",  "fíbí",  "Labial",      "Other",              "Voiced",    "High",     "i"],
  [3,  "gb", "súgbú", "Labio-Velar", "Doubly-Articulated", "Voiced",    "High",     "u"],
  [4,  "gb", "xígbí", "Labio-Velar", "Doubly-Articulated", "Voiced",    "High",     "i"],
  [5,  "g",  "xúgú",  "Velar",       "Other",              "Voiced",    "High",     "u"],
  [6,  "g",  "fígí",  "Velar",       "Other",              "Voiced",    "High",     "i"],
  [7,  "p",  "súpú",  "Labial",      "Other",              "Voiceless", "High",     "u"],
  [8,  "p",  "fípí",  "Labial",      "Other",              "Voiceless", "High",     "i"],
  [9,  "kp", "súkpú", "Labio-Velar", "Doubly-Articulated", "Voiceless", "High",     "u"],
  [10, "kp", "síkpí", "Labio-Velar", "Doubly-Articulated", "Voiceless", "High",     "i"],
  [11, "k",  "xúkú",  "Velar",       "Other",              "Voiceless", "High",     "u"],
  [12, "k",  "xíkí",  "Velar",       "Other",              "Voiceless", "High",     "i"],
  [13, "b",  "xábá",  "Labial",      "Other",              "Voiced",    "Low",      "a"],
  [14, "gb", "xágbá", "Labio-Velar", "Doubly-Articulated", "Voiced",    "Low",      "a"],
  [15, "g",  "ságá",  "Velar",       "Other",              "Voiced",    "Low",      "a"],
  [16, "p",  "sápá",  "Labial",      "Other",              "Voiceless", "Low",      "a"],
  [17, "kp", "sákpá", "Labio-Velar", "Doubly-Articulated", "Voiceless", "Low",      "a"],
  [18, "k",  "xáká",  "Velar",       "Other",              "Voiceless", "Low",      "a"],
  [19, "b",  "sóbó",  "Labial",      "Other",              "Voiced",    "Mid-high", "o"],
  [20, "b",  "sébé",  "Labial",      "Other",              "Voiced",    "Mid-high", "e"],
  [21, "gb", "fógbó", "Labio-Velar", "Doubly-Articulated", "Voiced",    "Mid-high", "o"],
  [22, "gb", "fégbé", "Labio-Velar", "Doubly-Articulated", "Voiced",    "Mid-high", "e"],
  [23, "g",  "xógó",  "Velar",       "Other",              "Voiced",    "Mid-high", "o"],
  [24, "g",  "ségé",  "Velar",       "Other",              "Voiced",    "Mid-high", "e"],
  [25, "p",  "xópó",  "Labial",      "Other",              "Voiceless", "Mid-high", "o"],
  [26, "p",  "xépé",  "Labial",      "Other",              "Voiceless", "Mid-high", "e"],
  [27, "kp", "xókpó", "Labio-Velar", "Doubly-Articulated", "Voiceless", "Mid-high", "o"],
  [28, "kp", "sékpé", "Labio-Velar", "Doubly-Articulated", "Voiceless", "Mid-high", "e"],
  [29, "k",  "sókó",  "Velar",       "Other",              "Voiceless", "Mid-high", "o"],
  [30, "k",  "féké",  "Velar",       "Other",              "Voiceless", "Mid-high", "e"],
  [31, "t",  "sátá",  "Alveolar",    "Other",              "Voiceless", "Low",      "a"],
  [32, "dz", "xádzá", "Alveolar",    "Affricate",          "Voiced",    "Low",      "a"],
  [33, "ts", "sátsá", "Alveolar",    "Affricate",          "Voiceless", "Low",      "a"],
  [34, "s",  "xásá",  "Alveolar",    "Other",              "Voiceless", "Low",      "a"],
  [35, "z",  "sázá",  "Alveolar",    "Other",              "Voiced",    "Low",      "a"],
  [36, "d",  "xádá",  "Alveolar",    "Other",              "Voiced",    "Low",      "a"],
  [37, "ts", "xítsí", "Alveolar",    "Affricate",          "Voiceless", "High",     "i"],
  [38, "t",  "xítí",  "Alveolar",    "Other",              "Voiceless", "High",     "i"],
  [39, "d",  "sídí",  "Alveolar",    "Other",              "Voiced",    "High",     "i"],
  [40, "s",  "xísí",  "Alveolar",    "Other",              "Voiceless", "High",     "i"],
  [41, "dz", "xídzí", "Alveolar",    "Affricate",          "Voiced",    "High",     "i"],
  [42, "z",  "sízí",  "Alveolar",    "Other",              "Voiced",    "High",     "i"],
  [43, "s",  "súsú",  "Alveolar",    "Other",              "Voiceless", "High",     "u"],
  [44, "z",  "súzú",  "Alveolar",    "Other",              "Voiced",    "High",     "u"],
  [45, "ts", "fútsú", "Alveolar",    "Affricate",          "Voiceless", "High",     "u"],
  [46, "dz", "súdzú", "Alveolar",    "Affricate",          "Voiced",    "High",     "u"],
  [47, "d",  "súdú",  "Alveolar",    "Other",              "Voiced",    "High",     "u"],
  [48, "t",  "sútú",  "Alveolar",    "Other",              "Voiceless", "High",     "u"],
  [49, "s",  "xésé",  "Alveolar",    "Other",              "Voiceless", "Mid-high", "e"],
  [50, "z",  "fézé",  "Alveolar",    "Other",              "Voiced",    "Mid-high", "e"],
  [51, "ts", "sétsé", "Alveolar",    "Affricate",          "Voiceless", "Mid-high", "e"],
  [52, "dz", "xédzé", "Alveolar",    "Affricate",          "Voiced",    "Mid-high", "e"],
  [53, "t",  "fété",  "Alveolar",    "Other",              "Voiceless", "Mid-high", "e"],
  [54, "z",  "sézé",  "Alveolar",    "Other",              "Voiced",    "Mid-high", "e"],
  [55, "dz", "sódzó", "Alveolar",    "Affricate",          "Voiced",    "Mid-high", "o"],
  [56, "t",  "sótó",  "Alveolar",    "Other",              "Voiceless", "Mid-high", "o"],
  [57, "s",  "sósó",  "Alveolar",    "Other",              "Voiceless", "Mid-high", "o"],
  [58, "ts", "sótsó", "Alveolar",    "Affricate",          "Voiceless", "Mid-high", "o"],
  [59, "d",  "sódó",  "Alveolar",    "Other",              "Voiced",    "Mid-high", "o"],
  [60, "z",  "fózó",  "Alveolar",    "Other",              "Voiced",    "Mid-high", "o"]
];

// Phonemic coding of the target consonant, for the data file.
const TARGETS = {
  b:  { ipa: "b",           manner: "stop" },
  p:  { ipa: "p",           manner: "stop" },
  gb: { ipa: "\u0261\u0361b", manner: "stop" },
  kp: { ipa: "k\u0361p",    manner: "stop" },
  g:  { ipa: "\u0261",      manner: "stop" },
  k:  { ipa: "k",           manner: "stop" },
  t:  { ipa: "t",           manner: "stop" },
  d:  { ipa: "d",           manner: "stop" },
  s:  { ipa: "s",           manner: "fricative" },
  z:  { ipa: "z",           manner: "fricative" },
  ts: { ipa: "t\u0361s",    manner: "affricate" },
  dz: { ipa: "d\u0361z",    manner: "affricate" }
};

function makeItem(row) {
  const [num, target, word, place, ctype, voicing, vquality, vowel] = row;
  const T = TARGETS[target];
  if (!T) throw new Error("Unknown target consonant: " + target);
  return {
    num: num, target: target, word: word, sentence: CARRIER(word),
    place: place, ctype: ctype, voicing: voicing, vowel_quality: vquality, vowel: vowel,
    target_ipa: T.ipa, manner: T.manner
  };
}

// Practice and sound-check sentences, chosen by the researcher (2026-12-21):
// sáhá for the sound check, xílí and náká for practice, written with the same
// high tones as the study words. They are never saved and are not in the list.
const practiceItem = (word) => ({ num: 0, target: "", word: word, sentence: CARRIER(word) });
const CHECK_ITEM = practiceItem("sáhá");
const PRACTICE_ITEMS = ["xílí", "náká"].map(practiceItem);

// ---------------------------------------------------------------- orders
// A small seeded random generator, so any participant's order can be rebuilt
// from the seed saved with their data (or tried with ?seed=12345).
function mulberry32(seed) {
  return function () {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PARAMS = new URLSearchParams(window.location.search);
const ORDER_SEED = (() => {
  const given = PARAMS.get("seed");
  if (given && /^\d+$/.test(given)) return Number(given) >>> 0;
  return crypto.getRandomValues(new Uint32Array(1))[0];
})();

// Practice runs only: ?test&short=5 uses 5 items of the list in each part,
// so a trial run takes a few minutes instead of 120 sentences. The items are
// taken one per target consonant in turn (so even 2 items differ in target).
const SHORT = (() => {
  const n = PARAMS.get("short");
  return PARAMS.has("test") && n && /^\d+$/.test(n) ? Math.max(1, Math.min(ITEMS.length, Number(n))) : 0;
})();
function shortList(n) {
  const byTarget = {};
  ITEMS.forEach((row) => { (byTarget[row[1]] = byTarget[row[1]] || []).push(row); });
  const out = [];
  while (out.length < n) {
    Object.keys(byTarget).forEach((t) => { if (out.length < n && byTarget[t].length) out.push(byTarget[t].shift()); });
  }
  return out;
}

// Rules for every order: the same target consonant never comes twice in a
// row, and the same word is never read twice in a row. Both hold across the
// break between the parts as well.
function fits(prev, next) {
  if (!prev) return true;
  if (prev.target === next.target) return false;
  if (prev.word === next.word) return false;
  return true;
}

function makeOrder(items, prev, rand) {
  for (let attempt = 0; attempt < 1000; attempt++) {
    const left = items.slice(), out = [];
    let last = prev;
    while (left.length) {
      const ok = left.filter((it) => fits(last, it));
      if (!ok.length) break;
      const pick = ok[Math.floor(rand() * ok.length)];
      left.splice(left.indexOf(pick), 1);
      out.push(pick);
      last = pick;
    }
    if (out.length === items.length) return out;
  }
  // Only a tiny ?short list can make the rules impossible: then shuffle freely.
  const left = items.slice(), out = [];
  while (left.length) out.push(left.splice(Math.floor(rand() * left.length), 1)[0]);
  return out;
}

const TRIALS = [];
(() => {
  const rand = mulberry32(ORDER_SEED);
  const items = (SHORT ? shortList(SHORT) : ITEMS).map(makeItem);
  let prev = null;
  BLOCKS.forEach((rate, b) => {
    makeOrder(items, prev, rand).forEach((it, t) => TRIALS.push(Object.assign({}, it, {
      block: b + 1,
      rate: rate,
      position: t + 1,
      order: TRIALS.length + 1,
      trial_id: `${rate[0]}_T${String(t + 1).padStart(2, "0")}`,
      order_seed: ORDER_SEED
    })));
    prev = TRIALS[TRIALS.length - 1];
  });
})();
