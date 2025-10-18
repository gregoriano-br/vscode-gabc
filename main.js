// main.js

const vscode = require('vscode');
const fs = require('fs');
const path = require('path');
const { activateLSPClient } = require('./lsp-client');
const { activateTreeSitterProviders, reloadTreeSitter } = require('./tree-sitter-provider');

// This Map will store references to your active webview panels
// keyed by the URI of the GABC document they are previewing.
const activePanels = new Map();

/**
 * This function is called when your extension is activated.
 * Activation events are defined in package.json (e.g., onLanguage:gabc, onCommand:...)
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
    console.log('Activating Gregorio GABC extension...');

    // Activate LSP client for advanced language features
    try {
        activateLSPClient(context);
        console.log('✅ Gregorio LSP integration activated');
    } catch (error) {
        console.warn('⚠️  Failed to activate Gregorio LSP:', error);
        // Continue with basic extension functionality
    }

    // Activate tree-sitter providers for semantic highlighting and code intelligence
    try {
        activateTreeSitterProviders(context);
        console.log('✅ Tree-sitter providers activation attempted');
    } catch (error) {
        console.warn('⚠️  Failed to activate tree-sitter providers:', error);
        console.log('📝 Extension will use TextMate grammar fallback');
        // Continue with TextMate grammar only
    }

    // Status bar item for NABC extension indication
    let statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    context.subscriptions.push(statusBarItem);

    // Function to update status bar based on GABC content
    function updateStatusBar() {
        const editor = vscode.window.activeTextEditor;
        if (!editor || editor.document.languageId !== 'gabc') {
            statusBarItem.hide();
            return;
        }

        const text = editor.document.getText();
        const hasNabcExtension = checkForNabcExtension(text);
        
        if (hasNabcExtension) {
            statusBarItem.text = "GABC (with NABC extension)";
            statusBarItem.show();
        } else {
            statusBarItem.hide();
        }
    }

    // Helper function to check for NABC extension in header
    function checkForNabcExtension(text) {
        // Find header (ends at line containing only '%%')
        const headerRegex = /^([\s\S]*?\n)\s*%%\s*\n/;
        const headerMatch = text.match(headerRegex);
        if (!headerMatch) return false;
        
        const header = headerMatch[1];
        // Check if header contains a line starting with "nabc-lines"
        return /^nabc-lines:/m.test(header);
    }

    // Update status bar when active editor changes
    vscode.window.onDidChangeActiveTextEditor(updateStatusBar, null, context.subscriptions);
    
    // Update status bar when document content changes
    vscode.workspace.onDidChangeTextDocument(event => {
        if (event.document === vscode.window.activeTextEditor?.document) {
            updateStatusBar();
        }
    }, null, context.subscriptions);

    // Initial status bar update
    updateStatusBar();

    // Command: Restart LSP Server
    let restartLspServer = vscode.commands.registerCommand('gabc.restartLspServer', async () => {
        const { restartClient } = require('./lsp-client');
        try {
            await restartClient();
            vscode.window.showInformationMessage('Gregorio Language Server restarted successfully.');
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to restart Language Server: ${error.message}`);
        }
    });
    context.subscriptions.push(restartLspServer);

    // Command: Reload Tree-sitter Parser
    let reloadTreeSitterCmd = vscode.commands.registerCommand('gabc.reloadTreeSitter', async () => {
        try {
            reloadTreeSitter(context);
            vscode.window.showInformationMessage('Tree-sitter parser reloaded successfully.');
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to reload tree-sitter: ${error.message}`);
        }
    });
    context.subscriptions.push(reloadTreeSitterCmd);

    // Command: Convert ligatures to <sp> tags (except header)
    let convertLigaturesToTags = vscode.commands.registerCommand('gabc.convertLigaturesToTags', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor || editor.document.languageId !== 'gabc') {
            vscode.window.showInformationMessage('Please open a GABC file to use this command.');
            return;
        }
        const doc = editor.document;
        const fullText = doc.getText();
        // Find header (ends at line containing only '%%')
        const headerRegex = /^([\s\S]*?\n)\s*%%\s*\n/;
        const headerMatch = fullText.match(headerRegex);
        const headerEnd = headerMatch ? headerMatch[0].length : 0;
        const before = fullText.slice(0, headerEnd);
        const after = fullText.slice(headerEnd);
        // Replace ligatures in body only
        const replaced = after
            .replace(/æ/g, '<sp>ae</sp>')
            .replace(/ǽ/g, "<sp>'ae</sp>")
            .replace(/œ/g, '<sp>oe</sp>');
        await editor.edit(editBuilder => {
            editBuilder.replace(new vscode.Range(doc.positionAt(headerEnd), doc.positionAt(fullText.length)), replaced);
        });
        vscode.window.showInformationMessage('Ligatures converted to <sp> tags.');
    });
    context.subscriptions.push(convertLigaturesToTags);

    // Command: Convert <sp> tags to ligatures (except header)
    let convertTagsToLigatures = vscode.commands.registerCommand('gabc.convertTagsToLigatures', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor || editor.document.languageId !== 'gabc') {
            vscode.window.showInformationMessage('Please open a GABC file to use this command.');
            return;
        }
        const doc = editor.document;
        const fullText = doc.getText();
        // Find header (ends at line containing only '%%')
        const headerRegex = /^([\s\S]*?\n)\s*%%\s*\n/;
        const headerMatch = fullText.match(headerRegex);
        const headerEnd = headerMatch ? headerMatch[0].length : 0;
        const before = fullText.slice(0, headerEnd);
        const after = fullText.slice(headerEnd);
        // Replace tags in body only
        const replaced = after
            .replace(/<sp>ae<\/sp>/g, 'æ')
            .replace(/<sp>'ae<\/sp>/g, 'ǽ')
            .replace(/<sp>oe<\/sp>/g, 'œ');
        await editor.edit(editBuilder => {
            editBuilder.replace(new vscode.Range(doc.positionAt(headerEnd), doc.positionAt(fullText.length)), replaced);
        });
        vscode.window.showInformationMessage('<sp> tags converted to ligatures.');
    });
    context.subscriptions.push(convertTagsToLigatures);
    console.log('Your "GABC Gregorian Chant Notation" extension is now active!');

    // Register the command that will show the GABC preview.
    // The command ID here MUST match the "command" field in package.json's "commands" and "menus" sections.
    let disposable = vscode.commands.registerCommand('gabcsviewer.showGabcsPreview', () => {
        // Get the currently active text editor
        const editor = vscode.window.activeTextEditor;

        // Check if there's an active editor and if it's a GABC file
        if (!editor || editor.document.languageId !== 'gabc') {
            vscode.window.showInformationMessage('Please open a GABC file to see the preview.');
            return; // Exit if not a GABC file
        }

        const gabcText = editor.document.getText();
        const metadata = parseGabcMetadata(gabcText); // Extract metadata

        // Get the URI of the currently open GABC document
        const documentUri = editor.document.uri.toString();

        // Check if a panel for this document already exists
        let panel = activePanels.get(documentUri);

        if (panel) {
            // If the panel exists, just reveal it (bring it to the front)
            panel.reveal(vscode.ViewColumn.Two); // Show in the second column
        } else {
            // If no panel exists for this document, create a new one
            panel = vscode.window.createWebviewPanel(
                'gabcsPreview', // Internal ID for the webview type
                `Preview: ${editor.document.fileName}`, // Title displayed to the user
                vscode.ViewColumn.Two, // Where to show the panel (e.g., beside the current editor)
                {
                    enableScripts: true // Set to true if your HTML will use JavaScript
                }
            );

            // Store the newly created panel in our map
            activePanels.set(documentUri, panel);

            // Set up a listener for when the panel is closed by the user
            panel.onDidDispose(() => {
                // Remove the panel from our map when it's disposed
                activePanels.delete(documentUri);
            }, null, context.subscriptions);
        }

        // Update the webview's HTML content with the current GABC file's text and metadata
        panel.webview.html = getWebviewContent(context, gabcText, metadata);
    });

    // Add the disposable (the command registration) to the extension's subscriptions.
    // This ensures it's properly disposed of when the extension is deactivated.
    context.subscriptions.push(disposable);

    // Optional: Add a listener to update the preview automatically when the GABC file changes
    vscode.workspace.onDidChangeTextDocument(event => {
        if (event.document.languageId === 'gabc') {
            const documentUri = event.document.uri.toString();
            const panel = activePanels.get(documentUri);
            if (panel) {
                const gabcText = event.document.getText();
                const metadata = parseGabcMetadata(gabcText);
                // If a preview panel exists for the modified document, update its content
                panel.webview.html = getWebviewContent(context, gabcText, metadata);
            }
        }
    });

    // Command: Transpose Region Up
    // Transposes all notes inside parentheses up by one diatonic step
    let transposeUp = vscode.commands.registerCommand('gabc.transposeRegionUp', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor || editor.document.languageId !== 'gabc') {
            vscode.window.showInformationMessage('Please open a GABC file to use this command.');
            return;
        }
        const selection = editor.selection;
        const text = editor.document.getText(selection);
        if (!text) {
            vscode.window.showInformationMessage('Select a region to transpose.');
            return;
        }
        // Transpose notes up, handling cyclic transitions: m->n, n->p, p->a
        const transposed = text.replace(/\(([^)]+)\)/g, (match, notes) => {
            return '(' + notes.replace(/[a-npA-NP]/g, c => {
                // Lowercase
                if (c === 'n') return 'p';
                if (c === 'p') return 'a';
                // Uppercase
                if (c === 'N') return 'P';
                if (c === 'P') return 'A';
                // Default: next char
                return String.fromCharCode(c.charCodeAt(0) + 1);
            }) + ')';
        });
        editor.edit(editBuilder => {
            editBuilder.replace(selection, transposed);
        });
    });
    context.subscriptions.push(transposeUp);

    // Command: Transpose Region Down
    // Transposes all notes inside parentheses down by one diatonic step
    let transposeDown = vscode.commands.registerCommand('gabc.transposeRegionDown', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor || editor.document.languageId !== 'gabc') {
            vscode.window.showInformationMessage('Please open a GABC file to use this command.');
            return;
        }
        const selection = editor.selection;
        const text = editor.document.getText(selection);
        if (!text) {
            vscode.window.showInformationMessage('Select a region to transpose.');
            return;
        }
        // Transpose notes down, handling cyclic transitions: a->p, p->n, n->m
        const transposed = text.replace(/\(([^)]+)\)/g, (match, notes) => {
            return '(' + notes.replace(/[a-npA-NP]/g, c => {
                // Lowercase
                if (c === 'a') return 'p';
                if (c === 'p') return 'n';
                // Uppercase
                if (c === 'A') return 'P';
                if (c === 'P') return 'N';
                // Default: previous char
                return String.fromCharCode(c.charCodeAt(0) - 1);
            }) + ')';
        });
        editor.edit(editBuilder => {
            editBuilder.replace(selection, transposed);
        });
    });
    context.subscriptions.push(transposeDown);

    // Command: Fill Empty Parentheses
    // Fills all empty parentheses in the selection with a user-provided note
    let fillParens = vscode.commands.registerCommand('gabc.fillParens', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor || editor.document.languageId !== 'gabc') {
            vscode.window.showInformationMessage('Please open a GABC file to use this command.');
            return;
        }
        const selection = editor.selection;
        const text = editor.document.getText(selection);
        if (!text) {
            vscode.window.showInformationMessage('Select a region to fill.');
            return;
        }
        const note = await vscode.window.showInputBox({ prompt: 'Note to fill empty parentheses with', value: 'g' });
        if (!note) {
            vscode.window.showInformationMessage('No note provided.');
            return;
        }
        const filled = text.replace(/\(\)/g, `(${note})`);
        editor.edit(editBuilder => {
            editBuilder.replace(selection, filled);
        });
    });
    context.subscriptions.push(fillParens);

    // MARKUP COMMANDS
    // Command: Add Bold Markup to Syllables
    // Adds <b></b> tags to each syllable in the selected region
    let addBoldMarkup = vscode.commands.registerCommand('gabc.addBoldMarkup', async () => {
        addMarkupToSyllables(editor => editor, '<b>', '</b>');
    });
    context.subscriptions.push(addBoldMarkup);

    // Command: Add Italic Markup to Syllables
    // Adds <i></i> tags to each syllable in the selected region
    let addItalicMarkup = vscode.commands.registerCommand('gabc.addItalicMarkup', async () => {
        addMarkupToSyllables(editor => editor, '<i>', '</i>');
    });
    context.subscriptions.push(addItalicMarkup);

    // Command: Add Color Markup to Syllables
    // Adds <c></c> tags to each syllable in the selected region
    let addColorMarkup = vscode.commands.registerCommand('gabc.addColorMarkup', async () => {
        addMarkupToSyllables(editor => editor, '<c>', '</c>');
    });
    context.subscriptions.push(addColorMarkup);

    // Command: Add Small Caps Markup to Syllables
    // Adds <sc></sc> tags to each syllable in the selected region
    let addSmallCapsMarkup = vscode.commands.registerCommand('gabc.addSmallCapsMarkup', async () => {
        addMarkupToSyllables(editor => editor, '<sc>', '</sc>');
    });
    context.subscriptions.push(addSmallCapsMarkup);

    // Command: Add Underline Markup to Syllables
    // Adds <ul></ul> tags to each syllable in the selected region
    let addUnderlineMarkup = vscode.commands.registerCommand('gabc.addUnderlineMarkup', async () => {
        addMarkupToSyllables(editor => editor, '<ul>', '</ul>');
    });
    context.subscriptions.push(addUnderlineMarkup);

    // Command: Add Teletype Markup to Syllables
    // Adds <tt></tt> tags to each syllable in the selected region
    let addTeletypeMarkup = vscode.commands.registerCommand('gabc.addTeletypeMarkup', async () => {
        addMarkupToSyllables(editor => editor, '<tt>', '</tt>');
    });
    context.subscriptions.push(addTeletypeMarkup);

    // Command: Remove All Markup from Syllables
    // Removes all markup tags from syllables in the selected region
    let removeAllMarkup = vscode.commands.registerCommand('gabc.removeAllMarkup', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor || editor.document.languageId !== 'gabc') {
            vscode.window.showInformationMessage('Please open a GABC file to use this command.');
            return;
        }

        const selection = editor.selection;
        const text = editor.document.getText(selection);
        if (!text) {
            vscode.window.showInformationMessage('Select a region to remove markup from.');
            return;
        }

        // Remove all common GABC markup tags
        const cleanedText = text.replace(/<\/?(?:b|i|c|sc|ul|tt|v|r|alt)>/g, '');

        await editor.edit(editBuilder => {
            editBuilder.replace(selection, cleanedText);
        });

        vscode.window.showInformationMessage('Markup removed from selected syllables.');
    });
    context.subscriptions.push(removeAllMarkup);
}

/**
 * Helper function to add markup tags to syllables in the selected region
 * @param {Function} getEditor Function that returns the active text editor
 * @param {string} openTag The opening markup tag (e.g., '<b>')
 * @param {string} closeTag The closing markup tag (e.g., '</b>')
 */
function addMarkupToSyllables(getEditor, openTag, closeTag) {
    const editor = vscode.window.activeTextEditor;
    if (!editor || editor.document.languageId !== 'gabc') {
        vscode.window.showInformationMessage('Please open a GABC file to use this command.');
        return;
    }

    const selection = editor.selection;
    const text = editor.document.getText(selection);
    if (!text) {
        vscode.window.showInformationMessage('Select a region to add markup to.');
        return;
    }

    // Split text into syllables (separated by spaces, but preserve musical notation in parentheses)
    // Pattern matches: word characters, hyphens, parentheses with contents, and various GABC symbols
    const syllablePattern = /[^\s]+(?:\([^)]*\))*[^\s]*/g;
    
    const markedUpText = text.replace(syllablePattern, (syllable) => {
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

    editor.edit(editBuilder => {
        editBuilder.replace(selection, markedUpText);
    });

    const tagName = openTag.replace(/<|>/g, '');
    vscode.window.showInformationMessage(`Added ${tagName} markup to selected syllables.`);
}

/**
 * Helper function to parse GABC metadata.
 * @param {string} gabcText The raw text content of the GABC file.
 * @returns {{name: string, transcriber: string}} An object containing extracted metadata.
 */
function parseGabcMetadata(gabcText) {
    const metadata = {
        name: '',
        transcriber: ''
    };

    // Regex to capture 'name: VALUE;'
    const nameMatch = gabcText.match(/^name:\s*(.*?);/m); // [16]
    if (nameMatch && nameMatch[1]) {
        metadata.name = nameMatch[1].trim();
    }

    // Regex to capture 'transcriber: VALUE;'
    const transcriberMatch = gabcText.match(/^transcriber:\s*(.*?);/m); // [16]
    if (transcriberMatch && transcriberMatch[1]) {
        metadata.transcriber = transcriberMatch[1].trim();
    }

    return metadata;
}

/**
 * Helper function to generate the HTML content for the webview.
 * @param {vscode.ExtensionContext} context The extension context.
 * @param {string} gabcContent The raw text content of the GABC file.
 * @param {{name: string, transcriber: string}} metadata The extracted metadata.
 */
function getWebviewContent(context, gabcContent, metadata) {
    const nameHtml = metadata.name ? `${metadata.name}` : '';
    const transcriberHtml = metadata.transcriber ? `${metadata.transcriber}` : '';
    const gabcForUrl = encodeURIComponent(gabcContent);

    const htmlPath = path.join(context.extensionPath, 'preview', 'index.html');
    let htmlContent = fs.readFileSync(htmlPath, 'utf8');

    // Replace placeholders in the HTML
    htmlContent = htmlContent
        .replace('${nameHtml}', nameHtml)
        .replace('${transcriberHtml}', transcriberHtml)
        .replace('${gabcForUrl}', gabcForUrl);

    return htmlContent;
}

/**
 * Basic utility to escape HTML characters from the GABC content.
 * This is crucial to prevent the GABC text from being interpreted as HTML tags
 * and to ensure it's a valid JavaScript string literal.
 * Specifically, we need to escape backticks, which are used for template literals.
 * @param {string} unsafe The string to escape.
 * @returns {string} The HTML-escaped and JavaScript-string-safe string.
 */
function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&") // Escape ampersands first!
        .replace(/</g, "<")
        .replace(/>/g, ">")
        .replace(/"/g, "\"")
        .replace(/'/g, "'")
        .replace(/`/g, "\\`")
        // Replace <sp>V/</sp>. and <sp>R/</sp>. with <sp>V/</sp> and <sp>R/</sp> respectively
        .replace(/<sp>(V|R)\/<\/sp>\./g, '<sp>$1/</sp>') // [1, 3, 5, 6, 8, 12]
        // Replace <nlba> and </nlba> with empty string
        .replace(/<\/?nlba>/g, '') // [1, 3, 5, 6, 8, 12]
        ;
}

/**
 * This function is called when your extension is deactivated.
 * Use it for any cleanup if necessary.
 */
async function deactivate() {
    // Deactivate LSP client
    const { deactivateLSPClient } = require('./lsp-client');
    try {
        await deactivateLSPClient();
        console.log('Gregorio LSP client deactivated');
    } catch (error) {
        console.warn('Error deactivating LSP client:', error);
    }
    
    // In this specific example, our panels are disposed via onDidDispose,
    // so explicit cleanup here for them is not strictly necessary.
    // However, if you had other long-running resources, you'd clean them up here.
}

module.exports = {
    activate,
    deactivate
}