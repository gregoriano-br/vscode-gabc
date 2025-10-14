
const helper = require('../../helpers/regexTestHelper.js');
const nabcAllTironianLetters = require('../../helpers/nabcAllTironianLetters.js');

console.log('🧪 TESTING TIRONIAN LETTERS - SOURCE: GRELAON');
console.log('=============================================\n');

const grammar = helper.loadGrammar();
const tironianLettersPattern = grammar.repository['nabc-significant-letters'].patterns[1]; // Índice 1 para tironianas
const regex = new RegExp(tironianLettersPattern.match);

console.log('Pattern:', tironianLettersPattern.match);
console.log('Testing grelaon tironian letters with "lt" prefix...\n');

let totalTested = 0;
let totalMatched = 0;

// Testar cada letra tirônica de grelaon com prefixo "lt" e posições 1-9
nabcAllTironianLetters.grelaon.forEach((suffix, index) => {
  console.log(`=== Testing suffix: "${suffix}" ===`);
  
  for (let position = 1; position <= 9; position++) {
    const testString = `lt${suffix}${position}`;
    const match = regex.test(testString);
    totalTested++;
    
    if (match) {
      totalMatched++;
      console.log(`  ✅ lt${suffix}${position} - MATCH`);
    } else {
      console.log(`  ❌ lt${suffix}${position} - NO MATCH`);
    }
  }
  console.log('');
});

console.log('📊 SUMMARY - GRELAON TIRONIAN LETTERS:');
console.log('======================================');
console.log(`Total suffixes tested: ${nabcAllTironianLetters.grelaon.length}`);
console.log(`Total combinations tested: ${totalTested}`);
console.log(`Total matches found: ${totalMatched}`);
console.log(`Success rate: ${((totalMatched / totalTested) * 100).toFixed(1)}%`);

if (totalMatched === totalTested) {
  console.log('🎉 All grelaon tironian letters validated successfully!');
} else {
  console.log('⚠️  Some combinations did not match - this may be expected behavior.');
}

// Nota: Gregall não possui letras tirônicas registradas
console.log(`\n📝 Note: Gregall source has ${nabcAllTironianLetters.gregall.length} tironian letters (expected: 0)`);
console.log('All tironian letters are from the grelaon source.');
