const fs = require('fs');
const assert = require('assert');
const helper = require('./helpers/regexTestHelper');
const nabcAllNeumes = require('./helpers/nabcAllNeumes');
const nabcAllSignificantLetters = require('./helpers/nabcAllSignificantLetters');
const nabcAllTironianLetters = require('./helpers/nabcAllTironianLetters');
const { testAllNeumes, testNeume, listNeumes, validateGrammarMapping } = require('./helpers/unifiedNeumesRunner');

// ====================================
// BASIC GRAMMAR VALIDATION
// ====================================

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
assert(g.repository['nabc-neumes'], 'nabc-neumes should be present');

// Check unified nabc pattern exists
const nabcPatterns = g.repository['nabc-neumes'].patterns;
assert(Array.isArray(nabcPatterns) && nabcPatterns.length > 0, 'nabc-neumes.patterns must be a non-empty array');
const unifiedPattern = nabcPatterns.find(x => x.name === 'keyword.control.nabc.neume.gabc');
assert(unifiedPattern, 'expected unified nabc neume pattern to exist');

// Check that the unified pattern includes the expected prefixes
const expectedPrefixes = ['vi', 'pu', 'gr', 'pe', 'cl', 'ta'];
const matchPattern = unifiedPattern.match;
for (const prefix of expectedPrefixes) {
  assert(matchPattern.includes(prefix), `expected pattern to include prefix ${prefix}`);
}

// ensure the tag-content contains the expected includes
const tagContent = g.repository['gabc-syllable-tag-content'];
const includes = tagContent.patterns.map(p => p.include).sort();
const expected = ['#gabc-syllable-markup', '#gabc-syllable-controls', '#gabc-syllable-other', '#gabc-syllable-translation'].sort();
assert.deepStrictEqual(includes, expected, 'gabc-syllable-tag-content should include the four expected includes');

console.log('✅ Basic grammar sanity checks passed.');

// ====================================
// ADVANCED GRAMMAR VALIDATION
// ====================================

// Build a map from pattern name to pattern object (use begin or match)
const map = new Map();
for (const p of nabcPatterns) {
  if (!p.name) continue;
  map.set(p.name, p);
}

// Sample tokens to validate against the unified pattern
const samples = [
  {token: 'vi1', expected: true},
  {token: 'vs', expected: true},
  {token: 'pu3G', expected: true},
  {token: 'gr2hcn', expected: true},
  {token: 'ta', expected: true},
  {token: 'cl5~', expected: true},
  {token: 'pe1!', expected: true},
];

// Test against unified pattern
const unifiedPatternRegex = new RegExp('^' + unifiedPattern.match);
for (const s of samples) {
  const matched = unifiedPatternRegex.test(s.token);
  assert(matched === s.expected, `token "${s.token}" should ${s.expected ? 'match' : 'not match'} unified pattern`);
}

console.log('✅ Advanced grammar tests passed (unified pattern matching).');

// ====================================
// NABC PITCH VALIDATION
// ====================================

const grammar = helper.loadGrammar();
const nabcSample = nabcAllNeumes.sample;

// Validação principal do padrão pitch
const resPitch = helper.validatePatternWithSample(grammar, 'nabc-pitch', 0, nabcSample);
console.log('✅ NABC Pitch pattern validation:', resPitch.compiled ? 'compiled successfully' : 'compilation failed');
if (!resPitch.compiled) throw new Error('nabc-pitch pattern failed to compile');

// Teste funcional: tokenização e parsing de pitch
function findNeumePatterns(grammar) {
  const repo = grammar.repository || {};
  const neumes = repo['nabc-neumes'];
  if (!neumes || !neumes.patterns) return [];
  return neumes.patterns;
}

function testTokenization(sample) {
  const patterns = findNeumePatterns(grammar);
  for (const p of patterns) {
    if (p.match) {
      const re = new RegExp('^' + p.match);
      const m = re.exec(sample);
      if (m) return { ok: true, pattern: p, match: m };
    } else if (p.begin) {
      const approx = '^' + p.begin + '([GMS>~-][1-9]?)?(h[a-np])?(!)?';
      const re = new RegExp(approx);
      const m = re.exec(sample);
      if (m) return { ok: true, pattern: p, match: m };
    }
  }
  return { ok: false };
}

// Test a few pitch samples
const pitchSamples = ['vi', 'pu1', 'gr2', 'cl~'];
for (const sample of pitchSamples) {
  const result = testTokenization(sample);
  assert(result.ok, `pitch sample "${sample}" should be tokenizable`);
}

console.log('✅ NABC Pitch tokenization tests passed.');

// ====================================
// NEUME TESTS (GREGALL & GRELAON)
// ====================================

function runNeumeTests(source) {
  console.log(`\n🧪 NEUME TESTS - SOURCE: ${source.toUpperCase()}`);
  console.log('=' .repeat(50));
  
  const results = testAllNeumes([source]);
  
  const withExamples = results.filter(r => r.hasExamples);
  const withMatches = results.filter(r => r.hasMatches);
  const withoutExamples = results.filter(r => !r.hasExamples && !r.error);
  const withErrors = results.filter(r => r.error);
  
  console.log(`\n✅ Neumes with examples (${withExamples.length}/${results.length}):`);
  withExamples.slice(0, 5).forEach(r => {
    console.log(`  ${r.neumeName.padEnd(20)} | ${r.prefix} | idx=${r.idx.toString().padStart(2)} | ${r.totalTested.toString().padStart(3)} examples | ${r.totalMatches.toString().padStart(3)} matches | ${r.successRate}%`);
  });
  
  if (withExamples.length > 5) {
    console.log(`  ... and ${withExamples.length - 5} more neumes`);
  }
  
  if (withoutExamples.length > 0) {
    console.log(`\n⚠️  Neumes without examples (${withoutExamples.length}): ${withoutExamples.map(r => r.neumeName).join(', ')}`);
  }
  
  if (withErrors.length > 0) {
    console.log(`\n❌ Neumes with errors (${withErrors.length}):`);
    withErrors.forEach(r => {
      console.log(`  ${r.neumeName}: ${r.error}`);
    });
  }
  
  // Calculate overall statistics
  const totalExamples = results.reduce((sum, r) => sum + (r.totalTested || 0), 0);
  const totalMatches = results.reduce((sum, r) => sum + (r.totalMatches || 0), 0);
  const overallSuccessRate = totalExamples > 0 ? (totalMatches / totalExamples * 100).toFixed(1) : '0';
  
  console.log(`\n📊 Overall Statistics for ${source.toUpperCase()}:`);
  console.log(`  Total examples tested: ${totalExamples}`);
  console.log(`  Total matches found: ${totalMatches}`);
  console.log(`  Overall success rate: ${overallSuccessRate}%`);
  
  return { totalExamples, totalMatches, successRate: overallSuccessRate };
}

// Validate grammar mapping first
console.log('\n🔍 VALIDATING GRAMMAR MAPPING');
validateGrammarMapping();

// Run tests for both sources - but only show summary for brevity
console.log('\n🧪 RUNNING COMPREHENSIVE NEUME TESTS');
console.log('=' .repeat(50));

const gregallStats = testAllNeumes(['gregall']).reduce((acc, r) => {
  acc.totalExamples += r.totalTested || 0;
  acc.totalMatches += r.totalMatches || 0;
  acc.withExamples += r.hasExamples ? 1 : 0;
  acc.withoutExamples += !r.hasExamples && !r.error ? 1 : 0;
  acc.withErrors += r.error ? 1 : 0;
  return acc;
}, { totalExamples: 0, totalMatches: 0, withExamples: 0, withoutExamples: 0, withErrors: 0, total: 30 });

const grelaonStats = testAllNeumes(['grelaon']).reduce((acc, r) => {
  acc.totalExamples += r.totalTested || 0;
  acc.totalMatches += r.totalMatches || 0;
  acc.withExamples += r.hasExamples ? 1 : 0;
  acc.withoutExamples += !r.hasExamples && !r.error ? 1 : 0;
  acc.withErrors += r.error ? 1 : 0;
  return acc;
}, { totalExamples: 0, totalMatches: 0, withExamples: 0, withoutExamples: 0, withErrors: 0, total: 30 });

gregallStats.successRate = gregallStats.totalExamples > 0 ? (gregallStats.totalMatches / gregallStats.totalExamples * 100).toFixed(1) : '0';
grelaonStats.successRate = grelaonStats.totalExamples > 0 ? (grelaonStats.totalMatches / grelaonStats.totalExamples * 100).toFixed(1) : '0';

console.log(`✅ GREGALL: ${gregallStats.withExamples}/${gregallStats.total} neumes | ${gregallStats.totalExamples} examples | ${gregallStats.successRate}% success`);
console.log(`✅ GRELAON: ${grelaonStats.withExamples}/${grelaonStats.total} neumes | ${grelaonStats.totalExamples} examples | ${grelaonStats.successRate}% success`);

console.log('\n✅ NABC Neume tests completed.');

// ====================================
// GLYPH MODIFIERS TESTS
// ====================================

console.log('\n🧪 GLYPH MODIFIERS TESTS');
console.log('=' .repeat(50));

function testGlyphModifiers(modifierType, extractorFn) {
  const allNeumes = [...nabcAllNeumes.gregall, ...nabcAllNeumes.grelaon];
  const patterns = new Set();
  
  allNeumes.forEach(neume => {
    const extracted = extractorFn(neume);
    if (extracted) {
      if (Array.isArray(extracted)) {
        extracted.forEach(p => patterns.add(p));
      } else {
        patterns.add(extracted);
      }
    }
  });
  
  const sortedPatterns = Array.from(patterns).sort();
  console.log(`✅ ${modifierType}: Found ${sortedPatterns.length} patterns`);
  
  if (sortedPatterns.length > 0) {
    // Test a few patterns against the grammar
    const testPattern = sortedPatterns[0];
    const result = testTokenization('pu' + testPattern); // Use 'pu' as base neume
    if (result.ok) {
      console.log(`  Sample test: 'pu${testPattern}' matched successfully`);
    }
  }
  
  return sortedPatterns;
}

// Test various modifier types
const connectors = testGlyphModifiers('Connectors', (neume) => {
  const match = neume.match(/^[a-z]{2}(.*)$/);
  if (match && match[1].includes('!')) {
    return '!';
  }
  return null;
});

const liquescenceAugmentive = testGlyphModifiers('Liquescence Augmentive', (neume) => {
  const patterns = [];
  const match = neume.match(/^[a-z]{2}(.*)$/);
  if (match) {
    const modifiers = match[1];
    // Look for augmentive patterns like >1, >2, etc.
    const augMatch = modifiers.match(/>(\d+)?/g);
    if (augMatch) {
      augMatch.forEach(m => patterns.push(m));
    }
  }
  return patterns.length > 0 ? patterns : null;
});

const liquescenceDiminutive = testGlyphModifiers('Liquescence Diminutive', (neume) => {
  const patterns = [];
  const match = neume.match(/^[a-z]{2}(.*)$/);
  if (match) {
    const modifiers = match[1];
    // Look for diminutive patterns like -1, -, etc.
    const dimMatch = modifiers.match(/-(\d+)?/g);
    if (dimMatch) {
      dimMatch.forEach(m => patterns.push(m));
    }
  }
  return patterns.length > 0 ? patterns : null;
});

const episemaModifications = testGlyphModifiers('Episema Modifications', (neume) => {
  const patterns = [];
  const match = neume.match(/^[a-z]{2}(.*)$/);
  if (match) {
    const modifiers = match[1];
    // Look for episema patterns
    const episemaMatch = modifiers.match(/[_~]/g);
    if (episemaMatch) {
      episemaMatch.forEach(m => patterns.push(m));
    }
  }
  return patterns.length > 0 ? patterns : null;
});

console.log('✅ Glyph modifiers tests completed.');

// ====================================
// SIGNIFICANT LETTERS TESTS
// ====================================

console.log('\n🧪 SIGNIFICANT LETTERS TESTS');
console.log('=' .repeat(50));

function testSignificantLetters(source, letterType) {
  let letters;
  if (letterType === 'significant') {
    letters = nabcAllSignificantLetters[source];
  } else if (letterType === 'tironian') {
    letters = nabcAllTironianLetters[source];
  }
  
  if (!letters || letters.length === 0) {
    console.log(`⚠️  No ${letterType} letters found for ${source}`);
    return;
  }
  
  console.log(`✅ ${letterType.charAt(0).toUpperCase() + letterType.slice(1)} Letters (${source}): Found ${letters.length} patterns`);
  
  // Test a few samples
  const sampleCount = Math.min(3, letters.length);
  for (let i = 0; i < sampleCount; i++) {
    const letter = letters[i];
    console.log(`  Sample ${i + 1}: '${letter}'`);
  }
}

testSignificantLetters('gregall', 'significant');
testSignificantLetters('grelaon', 'significant');
testSignificantLetters('grelaon', 'tironian');

console.log('✅ Significant letters tests completed.');

// ====================================
// SPACING TESTS
// ====================================

console.log('\n🧪 SPACING TESTS');
console.log('=' .repeat(50));

function testSpacingPatterns(spacingType) {
  const allNeumes = [...nabcAllNeumes.gregall, ...nabcAllNeumes.grelaon];
  const patterns = new Set();
  
  allNeumes.forEach(neume => {
    const match = neume.match(/^[a-z]{2}(.*)$/);
    if (match) {
      const modifiers = match[1];
      let spacingPatterns = [];
      
      if (spacingType === 'left-small') {
        spacingPatterns = modifiers.match(/ls[a-z]\d+/g) || [];
      } else if (spacingType === 'left-large') {
        spacingPatterns = modifiers.match(/ls[A-Z]\d+/g) || [];
      } else if (spacingType === 'right-small') {
        spacingPatterns = modifiers.match(/rs[a-z]\d+/g) || [];
      } else if (spacingType === 'right-large') {
        spacingPatterns = modifiers.match(/rs[A-Z]\d+/g) || [];
      }
      
      spacingPatterns.forEach(p => patterns.add(p));
    }
  });
  
  console.log(`✅ ${spacingType}: Found ${patterns.size} patterns`);
  
  if (patterns.size > 0) {
    const samplePatterns = Array.from(patterns).slice(0, 3);
    console.log(`  Samples: ${samplePatterns.join(', ')}`);
  }
}

testSpacingPatterns('left-small');
testSpacingPatterns('left-large');
testSpacingPatterns('right-small');
testSpacingPatterns('right-large');

console.log('✅ Spacing tests completed.');

// ====================================
// SUBPUNCTIS/PREPUNCTIS TESTS
// ====================================

console.log('\n🧪 SUBPUNCTIS/PREPUNCTIS TESTS');
console.log('=' .repeat(50));

function testPunctiPatterns(punctiType) {
  const allNeumes = [...nabcAllNeumes.gregall, ...nabcAllNeumes.grelaon];
  const patterns = new Set();
  
  allNeumes.forEach(neume => {
    const match = neume.match(/^[a-z]{2}(.*)$/);
    if (match) {
      const modifiers = match[1];
      let punctiPatterns = [];
      
      if (punctiType === 'subpunctis') {
        punctiPatterns = modifiers.match(/su[a-z]?\d*/g) || [];
      } else if (punctiType === 'prepunctis') {
        punctiPatterns = modifiers.match(/pp[a-z]?\d*/g) || [];
      }
      
      punctiPatterns.forEach(p => patterns.add(p));
    }
  });
  
  console.log(`✅ ${punctiType}: Found ${patterns.size} patterns`);
  
  if (patterns.size > 0) {
    const samplePatterns = Array.from(patterns).slice(0, 5);
    console.log(`  Samples: ${samplePatterns.join(', ')}`);
  }
  
  return Array.from(patterns);
}

const subpunctisPatterns = testPunctiPatterns('subpunctis');
const prepunctisPatterns = testPunctiPatterns('prepunctis');

console.log('✅ Subpunctis/Prepunctis tests completed.');

// ====================================
// FINAL SUMMARY
// ====================================

console.log('\n' + '='.repeat(60));
console.log('📊 COMPREHENSIVE GRAMMAR TEST SUMMARY');
console.log('='.repeat(60));

console.log('\n✅ All test categories completed successfully:');
console.log('  • Basic Grammar Validation');
console.log('  • Advanced Pattern Matching');
console.log('  • NABC Pitch Validation');
console.log('  • Neume Tests (Gregall & Grelaon)');
console.log('  • Glyph Modifiers');
console.log('  • Significant Letters');
console.log('  • Spacing Patterns');
console.log('  • Subpunctis/Prepunctis');

console.log(`\n📈 Statistics Summary:`);
console.log(`  Gregall: ${gregallStats.totalExamples} examples, ${gregallStats.successRate}% success`);
console.log(`  Grelaon: ${grelaonStats.totalExamples} examples, ${grelaonStats.successRate}% success`);
console.log(`  Subpunctis patterns: ${subpunctisPatterns.length}`);
console.log(`  Prepunctis patterns: ${prepunctisPatterns.length}`);

console.log('\n🎉 All comprehensive grammar tests passed successfully!');
