// Test file for GABC ligature conversion commands
// This file validates the conversion between ligatures and <sp> tags

const assert = require('assert');

console.log('=== GABC Ligature Conversion Test Suite ===\n');

function convertLigaturesToTags(text) {
    // Find header (ends at line containing only '%%')
    const headerRegex = /^([\s\S]*?\n)\s*%%\s*\n/;
    const headerMatch = text.match(headerRegex);
    const headerEnd = headerMatch ? headerMatch[0].length : 0;
    const before = text.slice(0, headerEnd);
    const after = text.slice(headerEnd);
    return before + after
        .replace(/æ/g, '<sp>ae</sp>')
        .replace(/ǽ/g, "<sp>'ae</sp>")
        .replace(/œ/g, '<sp>oe</sp>');
}

function convertTagsToLigatures(text) {
    // Find header (ends at line containing only '%%')
    const headerRegex = /^([\s\S]*?\n)\s*%%\s*\n/;
    const headerMatch = text.match(headerRegex);
    const headerEnd = headerMatch ? headerMatch[0].length : 0;
    const before = text.slice(0, headerEnd);
    const after = text.slice(headerEnd);
    return before + after
        .replace(/<sp>ae<\/sp>/g, 'æ')
        .replace(/<sp>'ae<\/sp>/g, 'ǽ')
        .replace(/<sp>oe<\/sp>/g, 'œ');
}

let passedTests = 0;
let totalTests = 0;

function runTest(testName, testFunction) {
    totalTests++;
    console.log(`Test ${totalTests}: ${testName}`);
    try {
        testFunction();
        console.log('  ✓ PASS');
        passedTests++;
    } catch (error) {
        console.log(`  ✗ FAIL - ${error.message}`);
    }
}

// Test cases
const basicInput = `name: Test Chant;
office-part: antiphon;
%%
Sanctæ ǽterna œconomia`;

const basicExpectedTags = `name: Test Chant;
office-part: antiphon;
%%
Sanct<sp>ae</sp> <sp>'ae</sp>terna <sp>oe</sp>conomia`;

const headerWithLigature = `name: Æterna vita;
office-part: antiphon;
%%
Normal body æ`;

const complexInput = `name: Test;
transcriber: User;
%%
(c4) Æ-ter-nam (g) ha-be-æ-bo (f) vi-œ-tam, (h) al-le-lú-ǽ-ia. (g.) (::)`;

// Test 1: Basic ligature to tag conversion
runTest('Basic ligature to tag conversion', () => {
    const result = convertLigaturesToTags(basicInput);
    assert.strictEqual(result, basicExpectedTags);
});

// Test 2: Basic tag to ligature conversion
runTest('Basic tag to ligature conversion', () => {
    const result = convertTagsToLigatures(basicExpectedTags);
    assert.strictEqual(result, basicInput);
});

// Test 3: Header preservation - ligatures in header should not be converted
runTest('Header preservation during conversion', () => {
    const result = convertLigaturesToTags(headerWithLigature);
    assert(result.includes('name: Æterna vita;'), 'Header ligature should be preserved');
    assert(result.includes('Normal body <sp>ae</sp>'), 'Body ligature should be converted');
});

// Test 4: Complex GABC with musical notation
runTest('Complex GABC with musical notation', () => {
    const result = convertLigaturesToTags(complexInput);
    // Should convert ligatures in syllables but preserve musical notation
    // Note: Capital Æ should remain as is since it's a proper Latin character
    assert(result.includes('Æ-ter-nam'), 'Should preserve capital Æ in Æterna');
    assert(result.includes('be-<sp>ae</sp>-bo'), 'Should convert æ in habeæbo');
    assert(result.includes('vi-<sp>oe</sp>-tam'), 'Should convert œ in vitam');
    assert(result.includes('lú-<sp>\'ae</sp>-ia'), 'Should convert ǽ in alleluia');
    assert(result.includes('(c4)'), 'Should preserve clef notation');
    assert(result.includes('(g)'), 'Should preserve note notation');
});

// Test 5: Round-trip conversion integrity
runTest('Round-trip conversion integrity', () => {
    const step1 = convertLigaturesToTags(complexInput);
    const step2 = convertTagsToLigatures(step1);
    assert.strictEqual(step2, complexInput, 'Round-trip should return to original');
});

// Test 6: Header detection regex
runTest('Header detection with %% separator', () => {
    const headerRegex = /^([\s\S]*?\n)\s*%%\s*\n/;
    const match = basicInput.match(headerRegex);
    assert(match !== null, 'Should match header pattern');
    
    const headerEnd = match[0].length;
    const header = basicInput.slice(0, headerEnd);
    const body = basicInput.slice(headerEnd);
    
    assert(header.includes('%%'), 'Header should include %% separator');
    assert(body.startsWith('Sanctæ'), 'Body should start with chant text');
});

console.log(`\n=== Test Results ===`);
console.log(`Passed: ${passedTests}/${totalTests}`);
console.log(`Success Rate: ${Math.round((passedTests / totalTests) * 100)}%`);

if (passedTests === totalTests) {
    console.log('🎉 All ligature conversion tests passed!');
} else {
    console.log('❌ Some ligature conversion tests failed');
    process.exit(1);
}

console.log('\n=== Ligature Conversion Tests Complete ===');
