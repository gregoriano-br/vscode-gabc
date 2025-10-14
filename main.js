// main.js

const vscode = require('vscode');
const fs = require('fs');
const path = require('path');

// This Map will store references to your active webview panels
// keyed by the URI of the GABC document they are previewing.
const activePanels = new Map();

/**
 * This function is called when your extension is activated.
 * Activation events are defined in package.json (e.g., onLanguage:gabc, onCommand:...)
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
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
function deactivate() {
    // In this specific example, our panels are disposed via onDidDispose,
    // so explicit cleanup here for them is not strictly necessary.
    // However, if you had other long-running resources, you'd clean them up here.
}

module.exports = {
    activate,
    deactivate
}