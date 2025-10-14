const helper = require('../../helpers/regexTestHelper');
const nabcAllNeumes = require('../../helpers/nabcAllNeumes');

// Extrair todos os conectores presentes nos dados
const allNeumes = [...nabcAllNeumes.gregall, ...nabcAllNeumes.grelaon];
const connectorPatterns = new Set();

allNeumes.forEach(neume => {
  const match = neume.match(/^[a-z]{2}(.*)$/);
  if (match) {
    const modifiersStr = match[1];
    if (modifiersStr.includes('!')) {
      connectorPatterns.add('!');
    }
  }
});

const connectors = Array.from(connectorPatterns).sort();
console.log(`Testing ${connectors.length} connector patterns from nabcAllNeumes.js`);

const grammar = helper.loadGrammar();
let successCount = 0;

connectors.forEach(connector => {
  const testPattern = `vi${connector}`;
  const res = helper.validatePatternWithSample(grammar, 'nabc-neumes', 0, [testPattern]);
  
  if (res.ok) {
    successCount++;
    console.log(`✓ '${connector}' pattern matched`);
  } else {
    console.log(`✗ '${connector}' pattern failed to match`);
  }
});

console.log(`\nSummary: ${successCount}/${connectors.length} connector patterns validated successfully`);
if (successCount === connectors.length) {
  console.log('✓ All connector patterns from nabcAllNeumes.js are supported by the grammar');
} else {
  console.log('✗ Some connector patterns are not supported by the grammar');
}
