const fs = require('fs');
const assert = require('assert');

const file = './syntaxes/gabc.tmLanguage.json';
const raw = fs.readFileSync(file, 'utf8');
let g;
try {
  g = JSON.parse(raw);
} catch (e) {
  console.error('JSON parse error:', e.message);
  process.exit(2);
}

// Basic checks
assert(g.repository, 'repository should exist');
assert(g.repository['gabc-syllable-tag-content'], 'gabc-syllable-tag-content should be present');
assert(g.repository['nabc-neums'], 'nabc-neums should be present');

// Check per-prefix nabc patterns exist (spot-check a few)
const nabcPatterns = g.repository['nabc-neums'].patterns;
assert(Array.isArray(nabcPatterns) && nabcPatterns.length > 0, 'nabc-neums.patterns must be a non-empty array');
const prefixes = ['keyword.control.nabc.virga.gabc', 'keyword.control.nabc.punctum.gabc', 'keyword.control.nabc.gravis.gabc'];
for (const p of prefixes) {
  const found = nabcPatterns.find(x => x.name === p);
  assert(found, `expected nabc pattern ${p} to exist`);
}

// ensure the tag-content contains the expected includes
const tagContent = g.repository['gabc-syllable-tag-content'];
const includes = tagContent.patterns.map(p => p.include).sort();
const expected = ['#gabc-syllable-markup', '#gabc-syllable-controls', '#gabc-syllable-other', '#gabc-syllable-translation'].sort();
assert.deepStrictEqual(includes, expected, 'gabc-syllable-tag-content should include the four expected includes');

console.log('All grammar sanity checks passed.');
