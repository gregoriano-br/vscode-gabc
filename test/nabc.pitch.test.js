const fs = require('fs');
const path = require('path');

function loadGrammar() {
  const file = path.join(__dirname, '..', 'syntaxes', 'gabc.tmLanguage.json');
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function findNeumPatterns(grammar) {
  const repo = grammar.repository || {};
  const neums = repo['nabc-neums'];
  if (!neums || !neums.patterns) return [];
  return neums.patterns;
}

function testTokenization(sample) {
  const grammar = loadGrammar();
  const patterns = findNeumPatterns(grammar);

  // We'll try to match the sample string against each neum "match" (or begin+patterns) entry.
  for (const p of patterns) {
    if (p.match) {
      // allow prefix match (neum may be followed by other tokens like 'ls...')
      const re = new RegExp('^' + p.match);
      const m = re.exec(sample);
      if (m) return { ok: true, pattern: p, match: m };
    } else if (p.begin) {
      // approximate as before but allow trailing content
      const approx = '^' + p.begin + '([GMS>~-][1-9]?)?(h[a-np])?(!)?';
      const re = new RegExp(approx);
      const m = re.exec(sample);
      if (m) return { ok: true, pattern: p, match: m, approx };
    }
  }
  return { ok: false };
}

const sample = 'pqhclse4';
const grammar = loadGrammar();
const repo = grammar.repository || {};
const res = testTokenization(sample);
if (res.ok) {
  console.log('MATCH OK');
  if (res.pattern.match) console.log('matched pattern.match =', res.pattern.match);
  if (res.pattern.begin) console.log('matched pattern.begin =', res.pattern.begin);
  if (res.approx) console.log('approx used =', res.approx);
  if (res.match) console.log('captured groups =', res.match);
  // Additionally, if the neum match captured a pitch group, validate it against nabc-pitch
  // when neum patterns use captures, group 2 is typically the pitch (h...)
  const pitchGroup = res.match && res.match[2] ? res.match[2] : null;
  if (pitchGroup) {
    console.log('pitch group captured by neum =', pitchGroup);
    const pitchRepo = repo['nabc-pitch'];
    if (!pitchRepo || !pitchRepo.patterns || !pitchRepo.patterns[0] || !pitchRepo.patterns[0].match) {
      console.error('nabc-pitch pattern not found');
      process.exit(2);
    }
    const pitchMatchPattern = '^' + pitchRepo.patterns[0].match;
    const pitchRe = new RegExp(pitchMatchPattern);
    const pitchRes = pitchRe.exec(pitchGroup);
    console.log('nabc-pitch regex =', pitchRepo.patterns[0].match);
    if (!pitchRes) {
      console.error('nabc-pitch did NOT match pitchGroup');
      process.exit(2);
    }
    console.log('nabc-pitch captured =', pitchRes);
    // expected pitchRes groups: [ full, 'h' function, letter argument ]
    if (pitchRes[1] !== 'h' || !/^[a-np]$/.test(pitchRes[2])) {
      console.error('Unexpected pitch groups', pitchRes[1], pitchRes[2]);
      process.exit(2);
    }
    console.log('Pitch parsing OK (h function,', pitchRes[2], 'argument)');
  }

  // Now check the remainder after the neum match for significant-letters (ls...) and modifiers
  const consumed = res.match && res.match[0] ? res.match[0].length : 0;
  const remainder = sample.slice(consumed);
  console.log('remainder after neum match =', JSON.stringify(remainder));

  // grammar and repo already defined at top-level
  const sig = repo['nabc-significant-letters'];
  if (!sig || !sig.patterns || sig.patterns.length === 0) {
    console.error('nabc-significant-letters not found in grammar');
    process.exit(2);
  }
  const sigMatch = sig.patterns[0].match; // e.g. "ls([a-z]+)([1-9])"
  const sigRe = new RegExp('^' + sigMatch);
  const sigRes = sigRe.exec(remainder);
  if (!sigRes) {
    console.error('Significant-letters did NOT match remainder');
    process.exit(2);
  }
  console.log('significant-letters captured =', sigRes);
  // now groups are: [ full, 'ls' (function), letters, number ]
  const func = sigRes[1];
  const letters = sigRes[2];
  const number = sigRes[3];
  if (func === 'ls' && letters === 'e' && number === '4') {
    console.log('Significant-letter parsing OK (ls function, e argument, 4 number)');
    process.exit(0);
  } else {
    console.error('Unexpected significant-letters groups', func, letters, number);
    process.exit(2);
  }
} else {
  console.error('NO MATCH');
  process.exit(2);
}
