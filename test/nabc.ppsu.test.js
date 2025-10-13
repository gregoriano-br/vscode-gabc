const fs = require('fs');
const path = require('path');

function loadGrammar() {
  const file = path.join(__dirname, '..', 'syntaxes', 'gabc.tmLanguage.json');
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function findRepo(grammar, name) {
  return (grammar.repository || {})[name];
}

function testPPorSU(sample) {
  const grammar = loadGrammar();
  const repo = grammar.repository || {};
  const subpunctis = findRepo(grammar, 'nabc-subpunctis-prepunctis');
  if (!subpunctis || !subpunctis.patterns) return { ok: false, reason: 'no-patterns' };

  // Look for a pattern with match starting with pp or su
  for (const p of subpunctis.patterns) {
    if (!p.match) continue;
    const re = new RegExp('^' + p.match);
    const m = re.exec(sample);
    if (m) return { ok: true, pattern: p, match: m, grammar };
  }
  return { ok: false };
}

const samples = ['ppt4', 'pp t4'.replace(' ', ''), 'sut3', 'su t3'.replace(' ', '')];
const grammar = loadGrammar();
for (const s of samples) {
  const res = testPPorSU(s);
  if (!res.ok) {
    console.error('NO MATCH for', s, 'reason=', res.reason);
    process.exit(2);
  }
  console.log('MATCH OK for', s, 'pattern=', res.pattern.match, 'captured=', res.match);

  // Check capture group 1 (the optional modifier) was tokenized via nabc-glyph-modifiers
  // In grammar, captures often use patterns includes: capture 1 should include #nabc-glyph-modifiers
  const cap1 = res.pattern.captures && res.pattern.captures['1'];
  if (!cap1) {
    console.error('No capture 1 for', s);
    process.exit(2);
  }
  const hasInclude = cap1.patterns && cap1.patterns.some(p => p.include === '#nabc-glyph-modifiers');
  if (!hasInclude) {
    console.error('Capture 1 for', s, 'does NOT include #nabc-glyph-modifiers');
    process.exit(2);
  }

  // Finally, ensure the actual matched modifier (if present) corresponds to an entry in nabc-glyph-modifiers
  const modifiersRepo = findRepo(grammar, 'nabc-glyph-modifiers');
  const modifierText = res.match[1] || '';
  if (modifierText) {
    // Validate modifierText matches at least one modifier pattern
    let matched = false;
    for (const m of modifiersRepo.patterns) {
      const mr = new RegExp('^' + m.match + '$');
      if (mr.test(modifierText)) { matched = true; break; }
    }
    if (!matched) {
      console.error('Modifier', modifierText, 'did not match any nabc-glyph-modifiers entry');
      process.exit(2);
    }
    console.log('Modifier', modifierText, 'validated against nabc-glyph-modifiers');
  } else {
    console.log('No explicit modifier present in sample', s, '(ok if optional)');
  }
}

console.log('All pp/su tests passed');
process.exit(0);
