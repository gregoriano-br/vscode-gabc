const helper = require('../../helpers/regexTestHelper');
const nabcAllNeumes = require('../../helpers/nabcAllNeumes');

// Extrair todos os modificadores de episema presentes nos dados
const allNeumes = [...nabcAllNeumes.gregall, ...nabcAllNeumes.grelaon];
const episemaPatterns = new Set();

allNeumes.forEach(neume => {
  const match = neume.match(/^[a-z]{2}(.*)$/);
  if (match) {
    const modifiersStr = match[1];
    const episemaMatch = modifiersStr.match(/-[1-9]?/g);
    if (episemaMatch) {
      episemaMatch.forEach(m => episemaPatterns.add(m));
    }
  }
});

const episemas = Array.from(episemaPatterns).sort();
console.log(`Testing ${episemas.length} episema modification patterns from nabcAllNeumes.js`);

const grammar = helper.loadGrammar();
let successCount = 0;

episemas.forEach(episema => {
  const testPattern = `vi${episema}`;
  const res = helper.validatePatternWithSample(grammar, 'nabc-neumes', 0, [testPattern]);
  
  if (res.ok) {
    successCount++;
    console.log(`✓ '${episema}' pattern matched`);
  } else {
    console.log(`✗ '${episema}' pattern failed to match`);
  }
});

console.log(`\nSummary: ${successCount}/${episemas.length} episema modification patterns validated successfully`);
if (successCount === episemas.length) {
  console.log('✓ All episema modification patterns from nabcAllNeumes.js are supported by the grammar');
} else {
  console.log('✗ Some episema modification patterns are not supported by the grammar');
}
