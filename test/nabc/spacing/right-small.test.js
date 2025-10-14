const helper = require('../helpers/regexTestHelper');
const nabcSample = require('../helpers/nabcAllSamples').sample;
const grammar = helper.loadGrammar();
const res = helper.validatePatternWithSample(grammar, 'nabc-spacing', 24, nabcSample);
console.log('compiled:', res.compiled, 'sample:', res.sample, 'ok:', res.ok);
if (res.ok) {
  console.log('pattern matches heuristic sample');
} else {
  console.log('pattern compiled but heuristic sample did not match (ok - compile-only)');
}
