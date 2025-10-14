
const helper = require('../../helpers/regexTestHelper.js');
const nabcAllSignificantLetters = require('../../helpers/nabcAllSignificantLetters.js');

console.log('🧪 TESTING SIGNIFICANT LETTERS - SOURCE: GREGALL');
console.log('===============================================\n');

const grammar = helper.loadGrammar();
const significantLettersPattern = grammar.repository['nabc-significant-letters'].patterns[0];
const regex = new RegExp(significantLettersPattern.match);

console.log('Pattern:', significantLettersPattern.match);
console.log('Testing gregall significant letters with "ls" prefix...\n');

let totalTested = 0;
let totalMatched = 0;

// Testar cada letra significante de gregall com prefixo "ls" e posições 1-9
nabcAllSignificantLetters.gregall.forEach((suffix, index) => {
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

console.log('📊 SUMMARY - GREGALL SIGNIFICANT LETTERS:');
console.log('=========================================');
console.log(`Total suffixes tested: ${nabcAllSignificantLetters.gregall.length}`);
console.log(`Total combinations tested: ${totalTested}`);
console.log(`Total matches found: ${totalMatched}`);
console.log(`Success rate: ${((totalMatched / totalTested) * 100).toFixed(1)}%`);

if (totalMatched === totalTested) {
  console.log('🎉 All gregall significant letters validated successfully!');
} else {
  console.log('⚠️  Some combinations did not match - this may be expected behavior.');
}
