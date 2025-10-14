const helper = require('../../helpers/regexTestHelper');
const nabcAllNeumes = require('../../helpers/nabcAllNeumes');

console.log('🧪 TESTING SUBPUNCTIS (su) PATTERNS');
console.log('===================================\n');

const grammar = helper.loadGrammar();
const subpunctisPattern = grammar.repository['nabc-subpunctis-prepunctis'].patterns[1]; // índice 1 para subpunctis
const regex = new RegExp(subpunctisPattern.match);

console.log('Pattern:', subpunctisPattern.match);
console.log('Extracting all su patterns from nabcAllNeumes...\n');

// Extrair todos os padrões su únicos de ambas as fontes
const allExamples = [...nabcAllNeumes.gregall, ...nabcAllNeumes.grelaon];
const suPatterns = new Set();

allExamples.forEach(ex => {
  const matches = ex.match(/su[a-z]*[0-9]/g);
  if (matches) matches.forEach(m => suPatterns.add(m));
});

const sortedPatterns = Array.from(suPatterns).sort();
console.log(`Found ${sortedPatterns.length} unique su patterns in nabcAllNeumes.js\n`);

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

console.log('\n📊 SUMMARY - SUBPUNCTIS PATTERNS:');
console.log('=================================');
console.log(`Total patterns tested: ${totalTested}`);
console.log(`Total matches found: ${totalMatched}`);
console.log(`Success rate: ${((totalMatched / totalTested) * 100).toFixed(1)}%`);

if (totalMatched === totalTested) {
  console.log('🎉 All subpunctis patterns validated successfully!');
} else {
  console.log('⚠️  Some patterns did not match - may need grammar adjustment.');
}
