const helper = require('../../helpers/regexTestHelper');
const nabcAllNeumes = require('../../helpers/nabcAllNeumes');

// Extrair todos os modificadores de liquescência diminutiva presentes nos dados
const allNeumes = [...nabcAllNeumes.gregall, ...nabcAllNeumes.grelaon];
const diminutivePatterns = new Set();

allNeumes.forEach(neume => {
  const match = neume.match(/^[a-z]{2}(.*)$/);
  if (match) {
    const modifiersStr = match[1];
    const dimMatch = modifiersStr.match(/~[1-9]?/g);
    if (dimMatch) {
      dimMatch.forEach(m => diminutivePatterns.add(m));
    }
  }
});

const diminutives = Array.from(diminutivePatterns).sort();
console.log(`Testing ${diminutives.length} diminutive liquescence patterns from nabcAllNeumes.js`);

const grammar = helper.loadGrammar();
let successCount = 0;

diminutives.forEach(diminutive => {
  const testPattern = `vi${diminutive}`;
  const res = helper.validatePatternWithSample(grammar, 'nabc-neumes', 0, [testPattern]);
  
  if (res.ok) {
    successCount++;
    console.log(`✓ '${diminutive}' pattern matched`);
  } else {
    console.log(`✗ '${diminutive}' pattern failed to match`);
  }
});

console.log(`\nSummary: ${successCount}/${diminutives.length} diminutive liquescence patterns validated successfully`);
if (successCount === diminutives.length) {
  console.log('✓ All diminutive liquescence patterns from nabcAllNeumes.js are supported by the grammar');
} else {
  console.log('✗ Some diminutive liquescence patterns are not supported by the grammar');
}
