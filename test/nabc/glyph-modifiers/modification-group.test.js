const helper = require('../../helpers/regexTestHelper');
const nabcAllNeumes = require('../../helpers/nabcAllNeumes');

// Extrair todos os modificadores de grupo presentes nos dados
const allNeumes = [...nabcAllNeumes.gregall, ...nabcAllNeumes.grelaon];
const groupPatterns = new Set();

allNeumes.forEach(neume => {
  const match = neume.match(/^[a-z]{2}(.*)$/);
  if (match) {
    const modifiersStr = match[1];
    const groupMatch = modifiersStr.match(/G[1-9]?/g);
    if (groupMatch) {
      groupMatch.forEach(m => groupPatterns.add(m));
    }
  }
});

const groups = Array.from(groupPatterns).sort();
console.log(`Testing ${groups.length} group modification patterns from nabcAllNeumes.js`);

const grammar = helper.loadGrammar();
let successCount = 0;

groups.forEach(group => {
  const testPattern = `vi${group}`;
  const res = helper.validatePatternWithSample(grammar, 'nabc-neumes', 0, [testPattern]);
  
  if (res.ok) {
    successCount++;
    console.log(`✓ '${group}' pattern matched`);
  } else {
    console.log(`✗ '${group}' pattern failed to match`);
  }
});

console.log(`\nSummary: ${successCount}/${groups.length} group modification patterns validated successfully`);
if (successCount === groups.length) {
  console.log('✓ All group modification patterns from nabcAllNeumes.js are supported by the grammar');
} else {
  console.log('✗ Some group modification patterns are not supported by the grammar');
}
