// lsp-client.js
// Gregorio LSP Client for VS Code Extension

const path = require('path');
const vscode = require('vscode');
const { LanguageClient, TransportKind } = require('vscode-languageclient/node');

let client;

/**
 * Activate the LSP client
 * @param {vscode.ExtensionContext} context 
 */
function activateLSPClient(context) {
    // Path to the gregorio-lsp server
    const serverModule = findServerModule();
    
    if (!serverModule) {
        vscode.window.showWarningMessage(
            'Gregorio LSP server not found. Install gregorio-lsp for advanced features.'
        );
        return;
    }

    // Debug options for the server
    const debugOptions = { execArgv: ['--nolazy', '--inspect=6009'] };

    // Server options: run the server in Node.js
    const serverOptions = {
        run: { module: serverModule, transport: TransportKind.ipc },
        debug: {
            module: serverModule,
            transport: TransportKind.ipc,
            options: debugOptions
        }
    };

    // Client options: document selector and synchronization settings
    const clientOptions = {
        documentSelector: [{ scheme: 'file', language: 'gabc' }],
        synchronize: {
            // Notify the server about file changes to '.gabc' files in the workspace
            fileEvents: vscode.workspace.createFileSystemWatcher('**/*.gabc')
        },
        initializationOptions: {
            // Pass configuration to the server
            maxNumberOfProblems: vscode.workspace.getConfiguration('gregorioLsp').get('maxNumberOfProblems', 1000),
            enableSemanticValidation: vscode.workspace.getConfiguration('gregorioLsp').get('enableSemanticValidation', true),
            enableNabcLinesValidation: vscode.workspace.getConfiguration('gregorioLsp').get('enableNabcLinesValidation', true),
            strictAlternationChecking: vscode.workspace.getConfiguration('gregorioLsp').get('strictAlternationChecking', true),
            enableQuilismaValidation: vscode.workspace.getConfiguration('gregorioLsp').get('enableQuilismaValidation', true)
        }
    };

    // Create the language client
    client = new LanguageClient(
        'gregorioLsp',
        'Gregorio Language Server',
        serverOptions,
        clientOptions
    );

    // Start the client (this will also launch the server)
    client.start();

    // Register configuration change listener
    context.subscriptions.push(
        vscode.workspace.onDidChangeConfiguration(e => {
            if (e.affectsConfiguration('gregorioLsp')) {
                // Restart the client when configuration changes
                restartClient();
            }
        })
    );

    // Add status bar item for LSP status
    const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 99);
    statusBarItem.text = '$(check) Gregorio LSP';
    statusBarItem.tooltip = 'Gregorio Language Server is active';
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);

    // Update status bar on client state changes
    client.onDidChangeState(event => {
        if (event.newState === 2) { // Running
            statusBarItem.text = '$(check) Gregorio LSP';
            statusBarItem.color = undefined;
        } else if (event.newState === 1) { // Starting
            statusBarItem.text = '$(sync~spin) Gregorio LSP';
            statusBarItem.color = undefined;
        } else { // Stopped
            statusBarItem.text = '$(warning) Gregorio LSP';
            statusBarItem.color = new vscode.ThemeColor('statusBarItem.warningForeground');
        }
    });

    console.log('Gregorio LSP client activated');
}

/**
 * Find the gregorio-lsp server module
 * Tries multiple possible locations
 */
function findServerModule() {
    const possiblePaths = [
        // In development: adjacent gregorio-lsp project
        path.resolve(__dirname, '../gregorio-lsp/out/server.js'),
        
        // Installed as dependency
        path.resolve(__dirname, 'node_modules/gregorio-lsp/out/server.js'),
        
        // Global installation
        path.resolve(__dirname, '../../gregorio-lsp/out/server.js'),
    ];

    for (const modulePath of possiblePaths) {
        try {
            if (require('fs').existsSync(modulePath)) {
                console.log(`Found Gregorio LSP server at: ${modulePath}`);
                return modulePath;
            }
        } catch (error) {
            // Continue to next path
        }
    }

    return null;
}

/**
 * Restart the LSP client
 */
async function restartClient() {
    if (client) {
        await client.stop();
        await client.start();
        vscode.window.showInformationMessage('Gregorio LSP restarted');
    }
}

/**
 * Deactivate the LSP client
 */
async function deactivateLSPClient() {
    if (!client) {
        return undefined;
    }
    return client.stop();
}

module.exports = {
    activateLSPClient,
    deactivateLSPClient,
    restartClient
};
