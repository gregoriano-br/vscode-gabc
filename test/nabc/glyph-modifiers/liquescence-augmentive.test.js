const helper = require('../../helpers/regexTestHelper');
const nabcAllNeumes = require('../../helpers/nabcAllNeumes');

// Extrair todos os modificadores de liquescência aumentativa presentes nos dados
const allNeumes = [...nabcAllNeumes.gregall, ...nabcAllNeumes.grelaon];
const augmentivePatterns = new Set();

allNeumes.forEach(neume => {
  const match = neume.match(/^[a-z]{2}(.*)$/);
  if (match) {
    const modifiersStr = match[1];
    const augMatch = modifiersStr.match(/>[1-9]?/g);
    if (augMatch) {
      augMatch.forEach(m => augmentivePatterns.add(m));
    }
  }
});

const augmentives = Array.from(augmentivePatterns).sort();
console.log(`Testing ${augmentives.length} augmentive liquescence patterns from nabcAllNeumes.js`);

const grammar = helper.loadGrammar();
let successCount = 0;

augmentives.forEach(augmentive => {
  const testPattern = `vi${augmentive}`;
  const res = helper.validatePatternWithSample(grammar, 'nabc-neumes', 0, [testPattern]);
  
  if (res.ok) {
    successCount++;
    console.log(`✓ '${augmentive}' pattern matched`);
  } else {
    console.log(`✗ '${augmentive}' pattern failed to match`);
  }
});

console.log(`\nSummary: ${successCount}/${augmentives.length} augmentive liquescence patterns validated successfully`);
if (successCount === augmentives.length) {
  console.log('✓ All augmentive liquescence patterns from nabcAllNeumes.js are supported by the grammar');
} else {
  console.log('✗ Some augmentive liquescence patterns are not supported by the grammar');
}
