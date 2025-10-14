// Test file for GABC markup commands
// This file validates that the markup functionality works correctly

// Note: This test runs independently of VS Code environment

/**
 * Test helper function to simulate markup addition
 * @param {string} inputText The input GABC text
 * @param {string} openTag Opening markup tag
 * @param {string} closeTag Closing markup tag
 * @returns {string} The text with markup applied
 */
function testMarkupApplication(inputText, openTag, closeTag) {
    const syllablePattern = /[^\s]+(?:\([^)]*\))*[^\s]*/g;
    
    return inputText.replace(syllablePattern, (syllable) => {
        // Skip if syllable is already wrapped in the same markup
        const escapedOpenTag = openTag.replace(/[<>]/g, '\\$&');
        const escapedCloseTag = closeTag.replace(/[<>]/g, '\\$&');
        const alreadyMarkedPattern = new RegExp(`^${escapedOpenTag}.*${escapedCloseTag}$`);
        
        if (alreadyMarkedPattern.test(syllable)) {
            return syllable; // Already has this markup, don't add again
        }
        
        // Don't add markup to syllables that are just musical notation or punctuation
        if (/^[\(\),\.:\|;\-\s]+$/.test(syllable)) {
            return syllable;
        }
        
        return `${openTag}${syllable}${closeTag}`;
    });
}

/**
 * Test helper function to simulate markup removal
 * @param {string} inputText The input GABC text with markup
 * @returns {string} The text with all markup removed
 */
function testMarkupRemoval(inputText) {
    return inputText.replace(/<\/?(?:b|i|c|sc|ul|tt|v|r|alt)>/g, '');
}

// Test cases
const testCases = [
    {
        name: "Basic syllable markup",
        input: "Ký(f)ri(gfg)e(h.) e(ixjvIH'GhvF'E)lé(ghg')i(g)son.(f.)",
        expectedBold: "<b>Ký(f)ri(gfg)e(h.)</b> <b>e(ixjvIH'GhvF'E)lé(ghg')i(g)son.(f.)</b>",
        expectedItalic: "<i>Ký(f)ri(gfg)e(h.)</i> <i>e(ixjvIH'GhvF'E)lé(ghg')i(g)son.(f.)</i>"
    },
    {
        name: "Multiple syllables with spacing",
        input: "Sanctus Sanctus Sanctus",
        expectedBold: "<b>Sanctus</b> <b>Sanctus</b> <b>Sanctus</b>",
        expectedItalic: "<i>Sanctus</i> <i>Sanctus</i> <i>Sanctus</i>"
    },
    {
        name: "Mixed text and musical notation",
        input: "Do(c)mi(d)nus vo(f)bis(g)cum.(h)",
        expectedBold: "<b>Do(c)mi(d)nus</b> <b>vo(f)bis(g)cum.(h)</b>",
        expectedItalic: "<i>Do(c)mi(d)nus</i> <i>vo(f)bis(g)cum.(h)</i>"
    }
];

// Run tests
console.log('=== GABC Markup Commands Test Suite ===\n');

testCases.forEach((testCase, index) => {
    console.log(`Test ${index + 1}: ${testCase.name}`);
    console.log(`Input: ${testCase.input}`);
    
    // Test bold markup
    const boldResult = testMarkupApplication(testCase.input, '<b>', '</b>');
    const boldPassed = boldResult === testCase.expectedBold;
    console.log(`Bold markup: ${boldPassed ? '✓ PASS' : '✗ FAIL'}`);
    if (!boldPassed) {
        console.log(`  Expected: ${testCase.expectedBold}`);
        console.log(`  Got:      ${boldResult}`);
    }
    
    // Test italic markup
    const italicResult = testMarkupApplication(testCase.input, '<i>', '</i>');
    const italicPassed = italicResult === testCase.expectedItalic;
    console.log(`Italic markup: ${italicPassed ? '✓ PASS' : '✗ FAIL'}`);
    if (!italicPassed) {
        console.log(`  Expected: ${testCase.expectedItalic}`);
        console.log(`  Got:      ${italicResult}`);
    }
    
    // Test markup removal
    const markedUpText = testMarkupApplication(testCase.input, '<b>', '</b>');
    const cleanedResult = testMarkupRemoval(markedUpText);
    const cleanPassed = cleanedResult === testCase.input;
    console.log(`Markup removal: ${cleanPassed ? '✓ PASS' : '✗ FAIL'}`);
    if (!cleanPassed) {
        console.log(`  Expected: ${testCase.input}`);
        console.log(`  Got:      ${cleanedResult}`);
    }
    
    console.log('');
});

// Test duplicate markup prevention
console.log('Test: Duplicate markup prevention');
const alreadyBold = '<b>Sanctus</b>';
const duplicateResult = testMarkupApplication(alreadyBold, '<b>', '</b>');
const duplicatePassed = duplicateResult === alreadyBold;
console.log(`Duplicate prevention: ${duplicatePassed ? '✓ PASS' : '✗ FAIL'}`);
if (!duplicatePassed) {
    console.log(`  Expected: ${alreadyBold}`);
    console.log(`  Got:      ${duplicateResult}`);
}

console.log('\n=== Test Suite Complete ===');