
const helper = require('../../helpers/regexTestHelper');
const nabcSample = require('../../helpers/nabcAllSamples').sample;
const grammar = helper.loadGrammar();

// Testa os índices relevantes para right-large
const res = helper.validatePatternWithSample(grammar, 'nabc-spacing', 0, nabcSample);
console.log('index:', 0, 'compiled:', res.compiled, 'sample:', res.sample, 'ok:', res.ok);
if (res.ok) {
	console.log('pattern matches nabcAllSamples');
} else {
	console.log('pattern compiled but nabcAllSamples did not match (ok - compile-only)');
}
