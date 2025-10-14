const { testAllNeumes, testNeume, listNeumes, validateGrammarMapping } = require('../../helpers/unifiedNeumesRunner');

// Executes tests using only 'grelaon' examples
function runAll() {
  console.log('🧪 NEUME TESTS - SOURCE: GRELAON\n');
  validateGrammarMapping();
  const results = testAllNeumes(['grelaon']);
  
  // Generate consolidated summary
  console.log('\n📊 CONSOLIDATED SUMMARY - GRELAON');
  console.log('=' .repeat(60));
  
  const withExamples = results.filter(r => r.hasExamples);
  const withMatches = results.filter(r => r.hasMatches);
  const withoutExamples = results.filter(r => !r.hasExamples && !r.error);
  const withErrors = results.filter(r => r.error);
  
  console.log(`\n✅ Neumes with examples (${withExamples.length}/${results.length}):`);
  withExamples.forEach(r => {
    console.log(`  ${r.neumeName.padEnd(20)} | ${r.prefix} | idx=${r.idx.toString().padStart(2)} | ${r.totalTested.toString().padStart(3)} examples | ${r.totalMatches.toString().padStart(3)} matches | ${r.successRate}%`);
  });
  
  if (withoutExamples.length > 0) {
    console.log(`\n⚠️  Neumes without examples (${withoutExamples.length}):`);
    withoutExamples.forEach(r => {
      console.log(`  ${r.neumeName.padEnd(20)} | ${r.prefix} | idx=${r.idx.toString().padStart(2)} | no examples available`);
    });
  }
  
  if (withErrors.length > 0) {
    console.log(`\n❌ Neumes with errors (${withErrors.length}):`);
    withErrors.forEach(r => {
      console.log(`  ${r.neumeName.padEnd(20)} | ERROR: ${r.error}`);
    });
  }
  
  console.log(`\n📈 GENERAL STATISTICS (GRELAON):`);
  console.log(`  Total neumes: ${results.length}`);
  console.log(`  With examples: ${withExamples.length} (${(withExamples.length/results.length*100).toFixed(1)}%)`);
  console.log(`  With matches: ${withMatches.length} (${(withMatches.length/results.length*100).toFixed(1)}%)`);
  console.log(`  Without examples: ${withoutExamples.length} (${(withoutExamples.length/results.length*100).toFixed(1)}%)`);
  console.log(`  With errors: ${withErrors.length} (${(withErrors.length/results.length*100).toFixed(1)}%)`);
  
  const totalExamples = results.reduce((sum, r) => sum + (r.totalTested || 0), 0);
  const totalMatches = results.reduce((sum, r) => sum + (r.totalMatches || 0), 0);
  console.log(`  Total examples processed: ${totalExamples}`);
  console.log(`  Total matches found: ${totalMatches}`);
  console.log(`  Overall success rate: ${totalExamples > 0 ? (totalMatches/totalExamples*100).toFixed(1) : '0'}%`);
  
  return results;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args[0] === '--neume' && args[1]) {
    testNeume(args[1], ['grelaon']);
  } else if (args[0] === '--list') {
    listNeumes();
  } else {
    runAll();
  }
}

module.exports = { runAll };
