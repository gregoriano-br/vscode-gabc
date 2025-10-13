const fs = require('fs');
const assert = require('assert');

const raw = fs.readFileSync('./syntaxes/gabc.tmLanguage.json', 'utf8');
const g = JSON.parse(raw);

const nabcPatterns = g.repository['nabc-neums'].patterns;
assert(Array.isArray(nabcPatterns), 'nabc-neums.patterns must be an array');

// Build a map from pattern name to pattern object (use begin or match)
const map = new Map();
for (const p of nabcPatterns) {
  if (!p.name) continue;
  map.set(p.name, p);
}

// sample tokens to validate against the JS equivalent of the begin/match patterns
const samples = [
  {token: 'vi1', patternName: 'keyword.control.nabc.virga.gabc'},
  {token: 'vs', patternName: 'keyword.control.nabc.virga.strata.gabc'},
  {token: 'pu3G', patternName: 'keyword.control.nabc.punctum.gabc'},
  {token: 'gr2hcn', patternName: 'keyword.control.nabc.gravis.gabc'},
  {token: 'ta', patternName: 'keyword.control.nabc.tractulus.gabc'},
  {token: 'cl5~', patternName: 'keyword.control.nabc.clivis.gabc'},
  {token: 'pe1!', patternName: 'keyword.control.nabc.pes.gabc'},
];

for (const s of samples) {
  const p = map.get(s.patternName);
  assert(p, `pattern ${s.patternName} must exist`);
  const patternSource = p.begin || p.match;
  assert(patternSource, `pattern ${s.patternName} must have begin or match`);
  const rx = new RegExp('^' + patternSource);
  const matched = rx.test(s.token);
  assert(matched, `token "${s.token}" should match pattern "${patternSource}" for ${s.patternName}`);
}

console.log('Advanced grammar tests passed (basic begin-pattern matching).');
