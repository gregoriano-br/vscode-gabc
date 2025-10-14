// Test file for NABC extension detection in status bar
// This file validates the detection of NABC extension in GABC headers

console.log('=== GABC NABC Extension Detection Test Suite ===\n');

// Helper function to check for NABC extension (same logic as main.js)
function checkForNabcExtension(text) {
    // Find header (ends at line containing only '%%')
    const headerRegex = /^([\s\S]*?\n)\s*%%\s*\n/;
    const headerMatch = text.match(headerRegex);
    if (!headerMatch) return false;
    
    const header = headerMatch[1];
    // Check if header contains a line starting with "nabc-lines"
    return /^nabc-lines:/m.test(header);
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

// Test case 1: GABC file without NABC extension
const gabcWithoutNabc = `name: Test Chant;
office-part: antiphon;
transcriber: Test User;
%%
(c4) Ký-ri-e (g) e-lé-i-son. (f.) (::)`;

// Test case 2: GABC file with NABC extension
const gabcWithNabc = `name: Test Chant;
office-part: antiphon;
nabc-lines: 1;
transcriber: Test User;
%%
(c4) Ký-ri-e (g) e-lé-i-son. (f.) (::)`;

// Test case 3: GABC file with nabc-lines in different position
const gabcWithNabcDifferentPosition = `name: Test Chant;
nabc-lines: 2;
office-part: antiphon;
transcriber: Test User;
%%
(c4) Ký-ri-e (g) e-lé-i-son. (f.) (::)`;

// Test case 4: GABC file with nabc-lines in body (should not trigger)
const gabcWithNabcInBody = `name: Test Chant;
office-part: antiphon;
transcriber: Test User;
%%
(c4) Ký-ri-e (g) nabc-lines: should not trigger (f.) (::)`;

// Test case 5: GABC file with nabc-lines commented or in different format
const gabcWithNabcVariations = `name: Test Chant;
office-part: antiphon;
nabc-lines: auto;
transcriber: Test User;
%%
(c4) Ký-ri-e (g) e-lé-i-son. (f.) (::)`;

// Test case 6: File without proper header separator
const gabcWithoutHeader = `(c4) Ký-ri-e (g) e-lé-i-son. (f.) (::)`;

// Run tests
runTest('GABC without NABC extension', () => {
    const result = checkForNabcExtension(gabcWithoutNabc);
    if (result !== false) {
        throw new Error(`Expected false, got ${result}`);
    }
});

runTest('GABC with NABC extension', () => {
    const result = checkForNabcExtension(gabcWithNabc);
    if (result !== true) {
        throw new Error(`Expected true, got ${result}`);
    }
});

runTest('GABC with NABC in different header position', () => {
    const result = checkForNabcExtension(gabcWithNabcDifferentPosition);
    if (result !== true) {
        throw new Error(`Expected true, got ${result}`);
    }
});

runTest('GABC with nabc-lines in body (should not trigger)', () => {
    const result = checkForNabcExtension(gabcWithNabcInBody);
    if (result !== false) {
        throw new Error(`Expected false, got ${result}`);
    }
});

runTest('GABC with NABC variations', () => {
    const result = checkForNabcExtension(gabcWithNabcVariations);
    if (result !== true) {
        throw new Error(`Expected true, got ${result}`);
    }
});

runTest('File without proper header', () => {
    const result = checkForNabcExtension(gabcWithoutHeader);
    if (result !== false) {
        throw new Error(`Expected false, got ${result}`);
    }
});

runTest('Header regex validation', () => {
    const headerRegex = /^([\s\S]*?\n)\s*%%\s*\n/;
    
    // Should match valid header
    const match1 = gabcWithNabc.match(headerRegex);
    if (!match1) {
        throw new Error('Should match valid GABC header');
    }
    
    // Should not match file without %%
    const match2 = gabcWithoutHeader.match(headerRegex);
    if (match2) {
        throw new Error('Should not match file without %% separator');
    }
});

runTest('NABC line regex validation', () => {
    const nabcRegex = /^nabc-lines:/m;
    
    const testHeader = `name: Test;
nabc-lines: 1;
office-part: antiphon;`;
    
    if (!nabcRegex.test(testHeader)) {
        throw new Error('Should match nabc-lines field in header');
    }
    
    const testBodyText = `Some text with nabc-lines: in middle
  nabc-lines: indented, should not match`;
    
    if (nabcRegex.test(testBodyText)) {
        throw new Error('Should not match indented nabc-lines');
    }
});

console.log(`\n=== Test Results ===`);
console.log(`Passed: ${passedTests}/${totalTests}`);
console.log(`Success Rate: ${Math.round((passedTests / totalTests) * 100)}%`);

if (passedTests === totalTests) {
    console.log('🎉 All NABC extension detection tests passed!');
} else {
    console.log('❌ Some NABC extension detection tests failed');
    process.exit(1);
}

console.log('\n=== NABC Extension Detection Tests Complete ===');