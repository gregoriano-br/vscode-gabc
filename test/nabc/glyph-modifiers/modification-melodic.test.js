const helper = require('../../helpers/regexTestHelper');
const nabcAllNeumes = require('../../helpers/nabcAllNeumes');

// Extrair todos os modificadores melódicos presentes nos dados
const allNeumes = [...nabcAllNeumes.gregall, ...nabcAllNeumes.grelaon];
const melodicPatterns = new Set();

allNeumes.forEach(neume => {
  const match = neume.match(/^[a-z]{2}(.*)$/);
  if (match) {
    const modifiersStr = match[1];
    const melodicMatch = modifiersStr.match(/M[1-9]?/g);
    if (melodicMatch) {
      melodicMatch.forEach(m => melodicPatterns.add(m));
    }
  }
});

const melodics = Array.from(melodicPatterns).sort();
console.log(`Testing ${melodics.length} melodic modification patterns from nabcAllNeumes.js`);

const grammar = helper.loadGrammar();
let successCount = 0;

melodics.forEach(melodic => {
  const testPattern = `vi${melodic}`;
  const res = helper.validatePatternWithSample(grammar, 'nabc-neumes', 0, [testPattern]);
  
  if (res.ok) {
    successCount++;
    console.log(`✓ '${melodic}' pattern matched`);
  } else {
    console.log(`✗ '${melodic}' pattern failed to match`);
  }
});

console.log(`\nSummary: ${successCount}/${melodics.length} melodic modification patterns validated successfully`);
if (successCount === melodics.length) {
  console.log('✓ All melodic modification patterns from nabcAllNeumes.js are supported by the grammar');
} else {
  console.log('✗ Some melodic modification patterns are not supported by the grammar');
}
