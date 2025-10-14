// Test file for GABC snippets
// This file validates that the snippets are configured correctly

const fs = require('fs');
const path = require('path');

/**
 * Test helper function to validate snippet structure
 * @param {object} snippet The snippet object to validate
 * @param {string} expectedPrefix The expected prefix trigger
 * @param {string} expectedBody The expected body output
 * @returns {boolean} True if snippet is valid
 */
function validateSnippet(snippet, expectedPrefix, expectedBody) {
    return snippet.prefix === expectedPrefix && 
           Array.isArray(snippet.body) && 
           snippet.body.length === 1 &&
           snippet.body[0] === expectedBody &&
           typeof snippet.description === 'string';
}

// Load snippets file
console.log('=== GABC Snippets Test Suite ===\n');

try {
    const snippetsPath = path.join(__dirname, '../snippets/gabc.json');
    const snippetsContent = fs.readFileSync(snippetsPath, 'utf8');
    const snippets = JSON.parse(snippetsContent);
    
    console.log('✓ Snippets file loaded successfully');
    console.log(`✓ Found ${Object.keys(snippets).length} snippets\n`);
    
    // Test cases for each snippet
    const testCases = [
        {
            name: 'Antiphon Response', key: 'Antiphon Response', expectedPrefix: 'a/.', expectedBody: '<sp>A/</sp>.'
        },
        { name: 'Colored Antiphon Response', key: 'Colored Antiphon Response', expectedPrefix: 'ca/.', expectedBody: '<c><sp>A/</sp>.</c>' },
        { name: 'Responsory Response', key: 'Responsory Response', expectedPrefix: 'r/.', expectedBody: '<sp>R/</sp>.' },
        { name: 'Colored Responsory Response', key: 'Colored Responsory Response', expectedPrefix: 'cr/.', expectedBody: '<c><sp>R/</sp>.</c>' },
        { name: 'Verse', key: 'Verse', expectedPrefix: 'v/.', expectedBody: '<sp>V/</sp>.' },
        { name: 'Colored Verse', key: 'Colored Verse', expectedPrefix: 'cv/.', expectedBody: '<c><sp>V/</sp>.</c>' },
        { name: 'Colored Plus', key: 'Colored Plus', expectedPrefix: 'c+', expectedBody: '<c>+</c>' },
        { name: 'Colored Asterisk', key: 'Colored Asterisk', expectedPrefix: 'c*', expectedBody: '<c>*</c>' },
        { name: 'Special Tilde', key: 'Special Tilde', expectedPrefix: '\\~', expectedBody: '<sp>~</sp>' },
        { name: 'Colored Special Tilde', key: 'Colored Special Tilde', expectedPrefix: 'c\\~', expectedBody: '<c><sp>~</sp></c>' },
        { name: 'Special Dash', key: 'Special Dash', expectedPrefix: '\\-', expectedBody: '<sp>-</sp>' },
        { name: 'Special Backslash', key: 'Special Backslash', expectedPrefix: '\\\\', expectedBody: '<sp>\\</sp>' },
        { name: 'Special Ampersand', key: 'Special Ampersand', expectedPrefix: '\\&', expectedBody: '<sp>&</sp>' },
        { name: 'Special Hash', key: 'Special Hash', expectedPrefix: '\\#', expectedBody: '<sp>#</sp>' },
        { name: 'Special Underscore', key: 'Special Underscore', expectedPrefix: '\\_', expectedBody: '<sp>_</sp>' },
        { name: 'Verbatim Open Paren', key: 'Verbatim Open Paren', expectedPrefix: '\\(', expectedBody: '<v>(</v>' },
        { name: 'Verbatim Close Paren', key: 'Verbatim Close Paren', expectedPrefix: '\\)', expectedBody: '<v>)</v>' },
        { name: 'Verbatim Open Bracket', key: 'Verbatim Open Bracket', expectedPrefix: '\\[', expectedBody: '<v>[</v>' },
        { name: 'Verbatim Close Bracket', key: 'Verbatim Close Bracket', expectedPrefix: '\\]', expectedBody: '<v>]</v>' },
        { name: 'Colored Verbatim Open Paren', key: 'Colored Verbatim Open Paren', expectedPrefix: 'c\\(', expectedBody: '<c><v>(</v></c>' },
        { name: 'Colored Verbatim Close Paren', key: 'Colored Verbatim Close Paren', expectedPrefix: 'c\\)', expectedBody: '<c><v>)</v></c>' },
        { name: 'Colored Verbatim Open Bracket', key: 'Colored Verbatim Open Bracket', expectedPrefix: 'c\\[', expectedBody: '<c><v>[</v></c>' },
        { name: 'Colored Verbatim Close Bracket', key: 'Colored Verbatim Close Bracket', expectedPrefix: 'c\\]', expectedBody: '<c><v>]</v></c>' },
        { name: 'LaTeX Verbatim', key: 'LaTeX Verbatim', expectedPrefix: 'v\\', expectedBody: '<v>\\$0</v>' }
    ];
    
    let passedTests = 0;
    let totalTests = testCases.length;
    
    testCases.forEach((testCase, index) => {
        console.log(`Test ${index + 1}: ${testCase.name}`);
        
        const snippet = snippets[testCase.key];
        if (!snippet) {
            console.log(`  ✗ FAIL - Snippet "${testCase.key}" not found`);
            return;
        }
        
        const isValid = validateSnippet(snippet, testCase.expectedPrefix, testCase.expectedBody);
        if (isValid) {
            console.log(`  ✓ PASS - Prefix: "${snippet.prefix}", Body: "${snippet.body[0]}"`);
            passedTests++;
        } else {
            console.log(`  ✗ FAIL - Invalid snippet structure`);
            console.log(`    Expected prefix: "${testCase.expectedPrefix}", got: "${snippet.prefix}"`);
            console.log(`    Expected body: "${testCase.expectedBody}", got: "${snippet.body ? snippet.body[0] : 'undefined'}"`);
        }
    });
    
    console.log(`\n=== Test Results ===`);
    console.log(`Passed: ${passedTests}/${totalTests}`);
    console.log(`Success Rate: ${Math.round((passedTests / totalTests) * 100)}%`);
    
    if (passedTests === totalTests) {
        console.log('🎉 All snippet tests passed!');
    } else {
        console.log('❌ Some snippet tests failed');
        process.exit(1);
    }
    
} catch (error) {
    console.error('✗ Error loading or parsing snippets file:', error.message);
    process.exit(1);
}

// Test package.json configuration
try {
    console.log('\n=== Package.json Configuration Test ===');
    
    const packagePath = path.join(__dirname, '../package.json');
    const packageContent = fs.readFileSync(packagePath, 'utf8');
    const packageJson = JSON.parse(packageContent);
    
    // Check if snippets contribution is present
    const hasSnippetsContribution = packageJson.contributes && 
                                   packageJson.contributes.snippets && 
                                   Array.isArray(packageJson.contributes.snippets);
    
    if (hasSnippetsContribution) {
        console.log('✓ Snippets contribution found in package.json');
        
        // Check if GABC snippets are configured
        const gabcSnippets = packageJson.contributes.snippets.find(s => 
            s.language === 'gabc' && s.path === './snippets/gabc.json'
        );
        
        if (gabcSnippets) {
            console.log('✓ GABC snippets properly configured');
        } else {
            console.log('✗ GABC snippets not properly configured');
            process.exit(1);
        }
    } else {
        console.log('✗ Snippets contribution not found in package.json');
        process.exit(1);
    }
    
} catch (error) {
    console.error('✗ Error testing package.json configuration:', error.message);
    process.exit(1);
}

console.log('\n=== All Tests Complete ===');