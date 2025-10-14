const helper = require('../../helpers/regexTestHelper.js');
const nabcAllSignificantLetters = require('../../helpers/nabcAllSignificantLetters.js');

console.log('🧪 TESTING SIGNIFICANT LETTERS - SOURCE: GRELAON');
console.log('===============================================\n');

const grammar = helper.loadGrammar();
const significantLettersPattern = grammar.repository['nabc-significant-letters'].patterns[0];
const regex = new RegExp(significantLettersPattern.match);

console.log('Pattern:', significantLettersPattern.match);
console.log('Testing grelaon significant letters with "ls" prefix...\n');

let totalTested = 0;
let totalMatched = 0;

// Testar cada letra significante de grelaon com prefixo "ls" e posições 1-9
nabcAllSignificantLetters.grelaon.forEach((suffix, index) => {
  console.log(`=== Testing suffix: "${suffix}" ===`);
  
  for (let position = 1; position <= 9; position++) {
    const testString = `ls${suffix}${position}`;
    const match = regex.test(testString);
    totalTested++;
    
    if (match) {
      totalMatched++;
      console.log(`  ✅ ls${suffix}${position} - MATCH`);
    } else {
      console.log(`  ❌ ls${suffix}${position} - NO MATCH`);
    }
  }
  console.log('');
});

console.log('📊 SUMMARY - GRELAON SIGNIFICANT LETTERS:');
console.log('=========================================');
console.log(`Total suffixes tested: ${nabcAllSignificantLetters.grelaon.length}`);
console.log(`Total combinations tested: ${totalTested}`);
console.log(`Total matches found: ${totalMatched}`);
console.log(`Success rate: ${((totalMatched / totalTested) * 100).toFixed(1)}%`);

if (totalMatched === totalTested) {
  console.log('🎉 All grelaon significant letters validated successfully!');
} else {
  console.log('⚠️  Some combinations did not match - this may be expected behavior.');
}