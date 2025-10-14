
const helper = require('../../helpers/regexTestHelper');
const nabcAllNeumes = require('../../helpers/nabcAllNeumes');

console.log('🧪 TESTING PREPUNCTIS (pp) PATTERNS');
console.log('==================================\n');

const grammar = helper.loadGrammar();
const prepunctisPattern = grammar.repository['nabc-subpunctis-prepunctis'].patterns[0]; // índice 0 para prepunctis
const regex = new RegExp(prepunctisPattern.match);

console.log('Pattern:', prepunctisPattern.match);
console.log('Extracting all pp patterns from nabcAllNeumes...\n');

// Extrair todos os padrões pp únicos de ambas as fontes
const allExamples = [...nabcAllNeumes.gregall, ...nabcAllNeumes.grelaon];
const ppPatterns = new Set();

allExamples.forEach(ex => {
  const matches = ex.match(/pp[a-z]*[0-9]/g);
  if (matches) matches.forEach(m => ppPatterns.add(m));
});

const sortedPatterns = Array.from(ppPatterns).sort();
console.log(`Found ${sortedPatterns.length} unique pp patterns in nabcAllNeumes.js\n`);

let totalTested = 0;
let totalMatched = 0;

// Testar cada padrão encontrado
sortedPatterns.forEach(pattern => {
  const match = regex.test(pattern);
  totalTested++;
  
  if (match) {
    totalMatched++;
    console.log(`✅ ${pattern} - MATCH`);
  } else {
    console.log(`❌ ${pattern} - NO MATCH`);
  }
});

console.log('\n📊 SUMMARY - PREPUNCTIS PATTERNS:');
console.log('=================================');
console.log(`Total patterns tested: ${totalTested}`);
console.log(`Total matches found: ${totalMatched}`);
console.log(`Success rate: ${((totalMatched / totalTested) * 100).toFixed(1)}%`);

if (totalMatched === totalTested) {
  console.log('🎉 All prepunctis patterns validated successfully!');
} else {
  console.log('⚠️  Some patterns did not match - may need grammar adjustment.');
}