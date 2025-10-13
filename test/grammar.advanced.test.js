const fs = require('fs');
const assert = require('assert');

const raw = fs.readFileSync('./syntaxes/gabc.tmLanguage.json', 'utf8');
const g = JSON.parse(raw);

const nabcPatterns = g.repository['nabc-neums'].patterns;
assert(Array.isArray(nabcPatterns), 'nabc-neums.patterns must be an array');

// Build a map from short prefix name (first two letters) to pattern object (begin)
const map = new Map();
for (const p of nabcPatterns) {
  if (!p.name || !p.begin) continue;
  // prefix like "vi" from begin: "vi[1-9]?"
  const m = /^([a-z]{2})/.exec(p.begin);
  if (m) map.set(m[1], p);
}

// sample tokens to validate against the JS equivalent of the begin patterns
const samples = [
  {token: 'vi1', prefix: 'vi'},
  {token: 'vs', prefix: 'vs'},
  {token: 'pu3G', prefix: 'pu'},
  {token: 'gr2hcn', prefix: 'gr'},
  {token: 'ta', prefix: 'ta'},
  {token: 'cl5~', prefix: 'cl'},
  {token: 'pe1! ', prefix: 'pe'},
];

for (const s of samples) {
  const p = map.get(s.prefix);
  assert(p, `pattern for prefix ${s.prefix} must exist`);
  // convert the TextMate begin pattern to a JS regex (approx): remove escapes for readability
  const begin = p.begin;
  // create a simple regex by anchoring at start
  const rx = new RegExp('^' + begin);
  const matched = rx.test(s.token);
  assert(matched, `token "${s.token}" should match begin pattern "${begin}"`);
}

console.log('Advanced grammar tests passed (basic begin-pattern matching).');
