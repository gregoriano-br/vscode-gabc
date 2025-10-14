const helper = require('../../helpers/regexTestHelper');
const nabcAllNeumes = require('../../helpers/nabcAllNeumes');

// Extrair todos os modificadores de letra presentes nos dados
const allNeumes = [...nabcAllNeumes.gregall, ...nabcAllNeumes.grelaon];
const letterPatterns = new Set();

allNeumes.forEach(neume => {
  const match = neume.match(/^[a-z]{2}(.*)$/);
  if (match) {
    const modifiersStr = match[1];
    const letterMatch = modifiersStr.match(/[nqtuvwxyz]/g);
    if (letterMatch) {
      letterMatch.forEach(m => letterPatterns.add(m));
    }
  }
});

const letters = Array.from(letterPatterns).sort();
console.log(`Testing ${letters.length} letter modification patterns from nabcAllNeumes.js`);

const grammar = helper.loadGrammar();
let successCount = 0;

letters.forEach(letter => {
  const testPattern = `vi${letter}`;
  const res = helper.validatePatternWithSample(grammar, 'nabc-neumes', 0, [testPattern]);
  
  if (res.ok) {
    successCount++;
    console.log(`✓ '${letter}' pattern matched`);
  } else {
    console.log(`✗ '${letter}' pattern failed to match`);
  }
});

console.log(`\nSummary: ${successCount}/${letters.length} letter modification patterns validated successfully`);
if (successCount === letters.length) {
  console.log('✓ All letter modification patterns from nabcAllNeumes.js are supported by the grammar');
} else {
  console.log('✗ Some letter modification patterns are not supported by the grammar');
}
