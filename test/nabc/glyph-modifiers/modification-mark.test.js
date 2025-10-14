const helper = require('../../helpers/regexTestHelper');
const nabcAllNeumes = require('../../helpers/nabcAllNeumes');

// Extrair todos os modificadores de marca presentes nos dados
const allNeumes = [...nabcAllNeumes.gregall, ...nabcAllNeumes.grelaon];
const markPatterns = new Set();

allNeumes.forEach(neume => {
  const match = neume.match(/^[a-z]{2}(.*)$/);
  if (match) {
    const modifiersStr = match[1];
    const markMatch = modifiersStr.match(/S[1-9]?/g);
    if (markMatch) {
      markMatch.forEach(m => markPatterns.add(m));
    }
  }
});

const marks = Array.from(markPatterns).sort();
console.log(`Testing ${marks.length} mark modification patterns from nabcAllNeumes.js`);

const grammar = helper.loadGrammar();
let successCount = 0;

marks.forEach(mark => {
  const testPattern = `vi${mark}`;
  const res = helper.validatePatternWithSample(grammar, 'nabc-neumes', 0, [testPattern]);
  
  if (res.ok) {
    successCount++;
    console.log(`✓ '${mark}' pattern matched`);
  } else {
    console.log(`✗ '${mark}' pattern failed to match`);
  }
});

console.log(`\nSummary: ${successCount}/${marks.length} mark modification patterns validated successfully`);
if (successCount === marks.length) {
  console.log('✓ All mark modification patterns from nabcAllNeumes.js are supported by the grammar');
} else {
  console.log('✗ Some mark modification patterns are not supported by the grammar');
}
