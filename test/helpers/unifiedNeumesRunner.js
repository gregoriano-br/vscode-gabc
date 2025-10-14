const runNeumeTest = require('./neumeTestHelper');
const helper = require('./regexTestHelper');

// Complete mapping of all neumes based on unified grammar pattern
const neumeMapping = {
  'virga': { prefix: 'vi', idx: 0 },
  'virga-strata': { prefix: 'vs', idx: 1 },
  'punctum': { prefix: 'pu', idx: 2 },
  'gravis': { prefix: 'gr', idx: 3 },
  'tractulus': { prefix: 'ta', idx: 4 },
  'climacus': { prefix: 'cl', idx: 5 },
  'pes': { prefix: 'pe', idx: 6 },
  'pes-quassus': { prefix: 'pq', idx: 7 },
  'pes-stratus': { prefix: 'pt', idx: 8 },
  'porrectus': { prefix: 'po', idx: 9 },
  'porrectus-flexus': { prefix: 'pf', idx: 10 },
  'torculus': { prefix: 'to', idx: 11 },
  'torculus-resupinus': { prefix: 'tr', idx: 12 },
  'clivis': { prefix: 'ci', idx: 13 },
  'scandicus': { prefix: 'sc', idx: 14 },
  'scandicus-flexus': { prefix: 'sf', idx: 15 },
  'stropha': { prefix: 'st', idx: 16 },
  'distropha': { prefix: 'ds', idx: 17 },
  'tristropha': { prefix: 'ts', idx: 18 },
  'trigonus': { prefix: 'tg', idx: 19 },
  'bivirga': { prefix: 'bv', idx: 20 },
  'trivirga': { prefix: 'tv', idx: 21 },
  'pressus-maior': { prefix: 'pr', idx: 22 },
  'pressus-minor': { prefix: 'pi', idx: 23 },
  'oriscus': { prefix: 'or', idx: 24 },
  'salicus': { prefix: 'sa', idx: 25 },
  'pes-quilisma-3-loops': { prefix: 'ql', idx: 26 },
  'pes-quilisma-2-loops': { prefix: 'qi', idx: 27 },
  'uncinus': { prefix: 'un', idx: 28 },
  'oriscus-clivis': { prefix: 'oc', idx: 29 }
};

function testNeume(neumeName, sources) {
  if (!neumeMapping[neumeName]) {
    throw new Error(`Neume '${neumeName}' not found in mapping`);
  }
  const { prefix, idx } = neumeMapping[neumeName];
  console.log(`\n=== Testing neume: ${neumeName} ===`);
  console.log(`Prefix: '${prefix}', Index: ${idx}`);

  const originalLog = console.log;
  let totalTested = 0;
  let totalMatches = 0;
  console.log = (...args) => {
    const message = args.join(' ');
    if (message.startsWith('Total examples tested:')) {
      totalTested = parseInt(message.split(': ')[1]);
    } else if (message.startsWith('Total matches found:')) {
      totalMatches = parseInt(message.split(': ')[1]);
    }
    originalLog(...args);
  };

  runNeumeTest({ prefix, idx, sources });
  console.log = originalLog;

  return {
    neumeName,
    prefix,
    idx,
    totalTested,
    totalMatches,
    hasExamples: totalTested > 0,
    hasMatches: totalMatches > 0,
    successRate: totalTested > 0 ? (totalMatches / totalTested * 100).toFixed(1) : '0'
  };
}

function testAllNeumes(sources) {
  console.log('🧪 RUNNING ALL NEUMES TEST\n');
  const results = [];
  for (const neumeName of Object.keys(neumeMapping)) {
    try {
      const result = testNeume(neumeName, sources);
      results.push(result);
    } catch (error) {
      console.error(`❌ Error testing ${neumeName}: ${error.message}`);
      results.push({ neumeName, error: error.message, hasExamples: false, hasMatches: false });
    }
  }
  return results;
}

function validateGrammarMapping() {
  console.log('\n🔍 VALIDATING GRAMMAR INTEGRITY');
  console.log('='.repeat(50));
  const grammar = helper.loadGrammar();
  const repo = grammar.repository['nabc-neumes'];
  const grammarPatterns = repo.patterns;
  console.log(`Patterns in grammar: ${grammarPatterns.length}`);
  console.log(`Neumes in mapping: ${Object.keys(neumeMapping).length}`);
  
  // Check if the unified pattern exists
  const unifiedPattern = grammarPatterns.find(p => p.name === 'keyword.control.nabc.neume.gabc');
  if (!unifiedPattern) {
    console.log(`❌ Unified NABC neume pattern not found in grammar`);
    return;
  }
  
  console.log(`✅ Unified NABC neume pattern found`);
  
  // Check if all prefixes are in the unified pattern
  const patternMatch = unifiedPattern.match;
  const missingPrefixes = [];
  Object.entries(neumeMapping).forEach(([name, { prefix }]) => {
    if (!patternMatch.includes(prefix)) {
      missingPrefixes.push({ name, prefix });
    }
  });
  
  if (missingPrefixes.length > 0) {
    console.log(`❌ Prefixes missing from unified pattern:`);
    missingPrefixes.forEach(({ name, prefix }) => {
      console.log(`  ${name}: prefix '${prefix}' not found in pattern`);
    });
  } else {
    console.log(`✅ All neume prefixes are included in the unified pattern`);
  }
}

function listNeumes() {
  console.log('📋 AVAILABLE NEUMES FOR TESTING:\n');
  const entries = Object.entries(neumeMapping);
  entries.forEach(([name, { prefix, idx }]) => {
    console.log(`  ${name.padEnd(20)} | ${prefix} | idx=${idx.toString().padStart(2)}`);
  });
  console.log(`\nTotal: ${entries.length} neumes available`);
}

function findNeumes(criteria) {
  console.log(`🔍 Searching for: "${criteria}"\n`);
  const results = Object.entries(neumeMapping).filter(([name, { prefix, idx }]) => {
    return name.toLowerCase().includes(criteria.toLowerCase()) ||
      prefix.toLowerCase() === criteria.toLowerCase() ||
      idx.toString() === criteria;
  });
  if (results.length === 0) {
    console.log('❌ No neume found');
    return [];
  }
  console.log(`✅ Found ${results.length} neume(s):`);
  results.forEach(([name, { prefix, idx }]) => {
    console.log(`  • ${name.padEnd(22)} | prefix='${prefix}' | idx=${idx}`);
  });
  return results.map(([name]) => name);
}

function compareNeumes(neume1, neume2, sources) {
  console.log(`🔄 COMPARING NEUMES: ${neume1} vs ${neume2}\n`);
  const result1 = testNeume(neume1, sources);
  const result2 = testNeume(neume2, sources);
  console.log('\n📊 COMPARISON:');
  console.log('='.repeat(60));
  console.log(`Neume              | ${neume1.padEnd(15)} | ${neume2.padEnd(15)}`);
  console.log(`Prefix             | ${result1.prefix.padEnd(15)} | ${result2.prefix.padEnd(15)}`);
  console.log(`Index              | ${result1.idx.toString().padEnd(15)} | ${result2.idx.toString().padEnd(15)}`);
  console.log(`Examples tested    | ${result1.totalTested.toString().padEnd(15)} | ${result2.totalTested.toString().padEnd(15)}`);
  console.log(`Matches found      | ${result1.totalMatches.toString().padEnd(15)} | ${result2.totalMatches.toString().padEnd(15)}`);
  console.log(`Success rate       | ${result1.successRate.padEnd(15)}% | ${result2.successRate.padEnd(15)}%`);
  return { result1, result2 };
}

module.exports = {
  testNeume,
  testAllNeumes,
  validateGrammarMapping,
  neumeMapping,
  listNeumes,
  findNeumes,
  compareNeumes
};
