const fs = require('fs');
const path = require('path');

function loadGrammar(baseDir) {
  // default to repository root relative to this helper (test/helpers)
  const repoRoot = baseDir || path.join(__dirname, '..', '..');
  const file = path.join(repoRoot, 'syntaxes', 'gabc.tmLanguage.json');
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function tryCompile(src) {
  try {
    new RegExp('^' + src);
    return true;
  } catch (e) {
    return false;
  }
}

function heuristicSample(src) {
  if (!src) return 'a1';
  // header-like
  if (src.indexOf(':') !== -1 && src.indexOf(';') !== -1) return 'Title: Value;';
  // escaped-letter sequences like \\[a-zA-Z@]+ -> \alpha
  if (src.indexOf('[a-zA-Z@]+') !== -1 && src.indexOf('\\') !== -1) return '\\alpha';
  // simple class
  const cls = /\[([^\]]+)\]/.exec(src);
  if (cls) {
    const body = cls[1];
    const range = /([a-zA-Z0-9])-/.exec(body);
    if (range) return range[1];
    const first = body.replace(/^[^a-zA-Z0-9]*/, '')[0];
    if (first) return first;
  }
  if (/\\d|\[0-9\]|\[1-9\]/.test(src)) return '1';
  // punctuation
  const punct = /(::|,|;|:|\.|@|\+|\-|\/|%)/.exec(src);
  if (punct) return punct[1] || punct[0];
  return 'a1';
}

function validatePattern(grammar, repoName, index = 0) {
  const repo = grammar.repository || {};
  const block = repo[repoName];
  if (!block || !block.patterns || !block.patterns[index]) throw new Error('pattern not found: ' + repoName + '[' + index + ']');
  const p = block.patterns[index];
  const src = p.match || p.begin || p.end;
  if (!src) throw new Error('no src for pattern');
  if (!tryCompile(src)) throw new Error('pattern failed to compile: ' + src);
  const sample = heuristicSample(src);
  const rx = new RegExp('^' + src);
  const ok = rx.test(sample);
  return { compiled: true, sample, ok, src, pattern: p };
}

function validatePatternWithSample(grammar, repoName, index = 0, sampleOverride) {
  const repo = grammar.repository || {};
  const block = repo[repoName];
  if (!block || !block.patterns || !block.patterns[index]) throw new Error('pattern not found: ' + repoName + '[' + index + ']');
  const p = block.patterns[index];
  const src = p.match || p.begin || p.end;
  if (!src) throw new Error('no src for pattern');
  if (!tryCompile(src)) throw new Error('pattern failed to compile: ' + src);
  const sample = sampleOverride || heuristicSample(src);
  const rx = new RegExp('^' + src);
  const ok = rx.test(sample);
  return { compiled: true, sample, ok, src, pattern: p };
}

function buildNabcAllSample(grammar) {
  const repo = (grammar.repository && grammar.repository['nabc-neumes'] && grammar.repository['nabc-neumes'].patterns) || [];
  function sampleFromMatch(match) {
    if (!match) return '';
    let s = match;
    // common replacements to produce a literal sample
    // remove non-capturing groups and anchors
    s = s.replace(/\\/g, '');
    s = s.replace(/\^|\$|\\b/g, '');
    // replace character classes with representative chars
    s = s.replace(/\[GMS>~-\]/g, 'S');
    s = s.replace(/\[0-9\-9\]/g, '1');
    s = s.replace(/\[1-9\]/g, '1');
    s = s.replace(/\[0-9\]/g, '1');
    s = s.replace(/\[a-zA-Z0-9\]/g, 'a');
    s = s.replace(/\[a-zA-Z@\]\+/g, 'a');
    s = s.replace(/\[a-zA-Z@\]/g, 'a');
    s = s.replace(/\[a-z\-\]/g, 'a');
    s = s.replace(/\[a-np\]/g, 'a');
    // replace grouped sequences like ([GMS>~-][1-9]?)? -> S2
    s = s.replace(/\(\[GMS>~-\]\[1-9\]\?\)\?/g, 'S2');
    s = s.replace(/\(\[GMS>~-\]\[1-9\]\?\)/g, 'S2');
    s = s.replace(/\(h\[a-np\]\)\?/g, 'ha');
    s = s.replace(/\(h\[a-np\]\)/g, 'ha');
    // replace optional quantifiers ? and + and * with single representative
    s = s.replace(/\?/g, '');
    s = s.replace(/\+/g, '');
    s = s.replace(/\*/g, '');
    // replace parentheses
    s = s.replace(/\(|\)/g, '');
    // replace common tokens like [GMS>~-] with S
    s = s.replace(/\[GMS>~-\]/g, 'S');
    // replace remaining character classes with first char
    s = s.replace(/\[([^\]]+)\]/g, function(_, body) { return body.replace(/[^a-zA-Z0-9]/g, '')[0] || 'a'; });
    // replace escaped digits or d with 1
    s = s.replace(/\\d/g, '1');
    // remove meta characters like ^ $ . ? + * etc
    s = s.replace(/[\^$.*+?()[\]{}|\\]/g, '');
    return s;
  }
  const parts = repo.map(p => sampleFromMatch(p.match || p.begin || p.end)).filter(Boolean);
  return parts.join('');
}

module.exports = { loadGrammar, tryCompile, heuristicSample, validatePattern, validatePatternWithSample, buildNabcAllSample };
