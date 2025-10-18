// tree-sitter-provider.js
// Semantic highlighting and code intelligence using tree-sitter-gregorio

const vscode = require('vscode');
const path = require('path');
const fs = require('fs');

let Parser = null;
let gregorioLanguage = null;
let parserInstance = null;

/**
 * Semantic token types following VS Code's standard
 */
const tokenTypes = [
    'namespace',    // 0: headers
    'class',        // 1: neume types
    'enum',         // 2: pitch letters
    'function',     // 3: NABC glyphs
    'variable',     // 4: text content
    'string',       // 5: header values
    'comment',      // 6: comments
    'keyword',      // 7: special symbols (clefs, bars)
    'operator',     // 8: modifiers
    'parameter'     // 9: pitch descriptors
];

const tokenModifiers = [
    'declaration',
    'readonly',
    'static',
    'deprecated'
];

/**
 * Legend for semantic tokens
 */
const legend = new vscode.SemanticTokensLegend(tokenTypes, tokenModifiers);

/**
 * Try to load tree-sitter and tree-sitter-gregorio
 */
function loadTreeSitter() {
    if (Parser && gregorioLanguage) {
        return true; // Already loaded
    }

    const config = vscode.workspace.getConfiguration('gregorioTreeSitter');
    const enabled = config.get('enabled', true);

    if (!enabled) {
        console.log('Tree-sitter disabled by user configuration');
        return false;
    }

    try {
        // Load tree-sitter
        Parser = require('tree-sitter');
        console.log('✅ tree-sitter loaded');
    } catch (error) {
        console.warn('⚠️  tree-sitter not available:', error.message);
        return false;
    }

    // Try to load tree-sitter-gregorio from multiple locations
    const externalPath = config.get('externalPath', '');
    const bundledPath = config.get('bundledPath', 'parser');
    
    const possiblePaths = [];
    
    // Priority 1: External path (if configured)
    if (externalPath) {
        possiblePaths.push(externalPath);
    }
    
    // Priority 2: Bundled parser
    const bundledAbsPath = path.join(__dirname, bundledPath);
    possiblePaths.push(bundledAbsPath);
    
    // Priority 3: Node modules
    possiblePaths.push('tree-sitter-gregorio');
    possiblePaths.push('../tree-sitter-gregorio');
    
    for (const modulePath of possiblePaths) {
        try {
            gregorioLanguage = require(modulePath);
            console.log(`✅ tree-sitter-gregorio loaded from: ${modulePath}`);
            
            // Initialize parser
            parserInstance = new Parser();
            parserInstance.setLanguage(gregorioLanguage);
            console.log('✅ Tree-sitter parser initialized');
            
            return true;
        } catch (error) {
            console.log(`   Tried ${modulePath}: ${error.message}`);
            continue;
        }
    }

    console.warn('⚠️  tree-sitter-gregorio not found in any location');
    console.warn('   Tried:', possiblePaths.join(', '));
    
    if (externalPath) {
        vscode.window.showWarningMessage(
            `Tree-sitter-gregorio not found at: ${externalPath}. Using TextMate fallback.`,
            'Open Settings'
        ).then(selection => {
            if (selection === 'Open Settings') {
                vscode.commands.executeCommand('workbench.action.openSettings', 'gregorioTreeSitter');
            }
        });
    }
    
    return false;
}

/**
 * Semantic tokens provider using tree-sitter
 */
class GABCSemanticTokensProvider {
    provideDocumentSemanticTokens(document) {
        if (!parserInstance) {
            // Tree-sitter not available, return empty tokens
            return new vscode.SemanticTokens(new Uint32Array(0));
        }

        try {
            const text = document.getText();
            const tree = parserInstance.parse(text);
            
            const builder = new vscode.SemanticTokensBuilder(legend);
            
            // Walk the tree and emit tokens
            this.walkTree(tree.rootNode, builder, document);
            
            return builder.build();
        } catch (error) {
            console.error('Error providing semantic tokens:', error);
            return new vscode.SemanticTokens(new Uint32Array(0));
        }
    }

    /**
     * Walk the syntax tree and build semantic tokens
     */
    walkTree(node, builder, document) {
        // Map node types to token types
        const nodeTypeToToken = {
            // Headers
            'header_field': 'namespace',
            'header_name': 'namespace',
            'header_value': 'string',
            
            // Comments
            'comment': 'comment',
            'line_comment': 'comment',
            
            // Text and notation
            'syllable_text': 'variable',
            'text': 'variable',
            'music_notation': 'class',
            'notation': 'class',
            
            // Pitches
            'pitch': 'enum',
            'pitch_letter': 'enum',
            
            // Modifiers
            'neume_modifier': 'operator',
            'modifier': 'operator',
            'alteration': 'operator',
            
            // NABC
            'nabc_glyph': 'function',
            'nabc_line': 'function',
            'nabc_descriptor': 'function',
            'nabc_pitch': 'parameter',
            'nabc_pitch_number': 'parameter',
            
            // Special symbols
            'clef': 'keyword',
            'bar': 'keyword',
            'separator': 'keyword'
        };

        const tokenType = nodeTypeToToken[node.type];
        
        if (tokenType && !node.hasError() && node.childCount === 0) {
            // Only emit tokens for leaf nodes without errors
            try {
                const startPos = document.positionAt(node.startIndex);
                const length = node.endIndex - node.startIndex;
                const line = startPos.line;
                const char = startPos.character;
                
                const tokenTypeIdx = tokenTypes.indexOf(tokenType);
                if (tokenTypeIdx >= 0 && length > 0) {
                    builder.push(line, char, length, tokenTypeIdx, 0);
                }
            } catch (error) {
                // Skip invalid positions
                console.warn('Invalid token position:', error.message);
            }
        }

        // Recursively process children
        for (const child of node.children) {
            this.walkTree(child, builder, document);
        }
    }
}

/**
 * Document symbol provider using tree-sitter
 */
class GABCDocumentSymbolProvider {
    provideDocumentSymbols(document) {
        if (!parserInstance) {
            return [];
        }

        try {
            const text = document.getText();
            const tree = parserInstance.parse(text);
            const symbols = [];

            // Find headers section
            const headers = this.findNode(tree.rootNode, 'headers');
            if (headers) {
                const headerSymbol = new vscode.DocumentSymbol(
                    'Headers',
                    '',
                    vscode.SymbolKind.Namespace,
                    this.nodeToRange(headers, document),
                    this.nodeToRange(headers, document)
                );
                
                // Add individual headers as children
                for (const child of headers.children) {
                    if (child.type === 'header_field') {
                        const name = this.getHeaderName(child);
                        const value = this.getHeaderValue(child);
                        
                        if (name) {
                            const symbol = new vscode.DocumentSymbol(
                                name,
                                value || '',
                                vscode.SymbolKind.Property,
                                this.nodeToRange(child, document),
                                this.nodeToRange(child, document)
                            );
                            
                            headerSymbol.children.push(symbol);
                        }
                    }
                }
                
                if (headerSymbol.children.length > 0) {
                    symbols.push(headerSymbol);
                }
            }

            // Find music section
            const music = this.findNode(tree.rootNode, 'music_section');
            if (music) {
                const musicSymbol = new vscode.DocumentSymbol(
                    'Music',
                    '',
                    vscode.SymbolKind.Module,
                    this.nodeToRange(music, document),
                    this.nodeToRange(music, document)
                );
                
                symbols.push(musicSymbol);
            }

            return symbols;
        } catch (error) {
            console.error('Error providing document symbols:', error);
            return [];
        }
    }

    findNode(node, type) {
        if (node.type === type) {
            return node;
        }
        for (const child of node.children) {
            const found = this.findNode(child, type);
            if (found) return found;
        }
        return null;
    }

    getHeaderName(headerNode) {
        try {
            const nameNode = headerNode.childForFieldName('name') || 
                           headerNode.children.find(c => c.type === 'header_name');
            return nameNode ? nameNode.text : '';
        } catch {
            return '';
        }
    }

    getHeaderValue(headerNode) {
        try {
            const valueNode = headerNode.childForFieldName('value') || 
                            headerNode.children.find(c => c.type === 'header_value');
            return valueNode ? valueNode.text : '';
        } catch {
            return '';
        }
    }

    nodeToRange(node, document) {
        try {
            const start = document.positionAt(node.startIndex);
            const end = document.positionAt(node.endIndex);
            return new vscode.Range(start, end);
        } catch {
            return new vscode.Range(0, 0, 0, 0);
        }
    }
}

/**
 * Folding range provider using tree-sitter
 */
class GABCFoldingRangeProvider {
    provideFoldingRanges(document) {
        if (!parserInstance) {
            return [];
        }

        try {
            const text = document.getText();
            const tree = parserInstance.parse(text);
            const ranges = [];

            // Fold headers section
            const headers = this.findNode(tree.rootNode, 'headers');
            if (headers) {
                const start = document.positionAt(headers.startIndex).line;
                const end = document.positionAt(headers.endIndex).line;
                if (end > start) {
                    ranges.push(new vscode.FoldingRange(start, end, vscode.FoldingRangeKind.Region));
                }
            }

            // Fold music section
            const music = this.findNode(tree.rootNode, 'music_section');
            if (music) {
                const start = document.positionAt(music.startIndex).line;
                const end = document.positionAt(music.endIndex).line;
                if (end > start) {
                    ranges.push(new vscode.FoldingRange(start, end, vscode.FoldingRangeKind.Region));
                }
            }

            return ranges;
        } catch (error) {
            console.error('Error providing folding ranges:', error);
            return [];
        }
    }

    findNode(node, type) {
        if (node.type === type) {
            return node;
        }
        for (const child of node.children) {
            const found = this.findNode(child, type);
            if (found) return found;
        }
        return null;
    }
}

/**
 * Selection range provider for smart selection
 */
class GABCSelectionRangeProvider {
    provideSelectionRanges(document, positions) {
        if (!parserInstance) {
            return [];
        }

        try {
            const text = document.getText();
            const tree = parserInstance.parse(text);
            
            return positions.map(position => {
                const offset = document.offsetAt(position);
                let node = tree.rootNode.descendantForIndex(offset, offset);
                
                const ranges = [];
                
                // Build chain of selection ranges from leaf to root
                while (node) {
                    const range = new vscode.Range(
                        document.positionAt(node.startIndex),
                        document.positionAt(node.endIndex)
                    );
                    
                    const selectionRange = new vscode.SelectionRange(range);
                    
                    if (ranges.length > 0) {
                        selectionRange.parent = ranges[ranges.length - 1];
                    }
                    
                    ranges.push(selectionRange);
                    node = node.parent;
                }
                
                return ranges[0] || new vscode.SelectionRange(new vscode.Range(position, position));
            });
        } catch (error) {
            console.error('Error providing selection ranges:', error);
            return [];
        }
    }
}

/**
 * Activate tree-sitter providers
 */
function activateTreeSitterProviders(context) {
    console.log('Attempting to activate tree-sitter providers...');
    
    if (!loadTreeSitter()) {
        console.log('Tree-sitter providers not activated (not available or disabled)');
        return;
    }

    try {
        // Register semantic tokens provider
        const semanticTokensProvider = new GABCSemanticTokensProvider();
        context.subscriptions.push(
            vscode.languages.registerDocumentSemanticTokensProvider(
                { language: 'gabc' },
                semanticTokensProvider,
                legend
            )
        );
        console.log('✅ Semantic tokens provider registered');

        // Register document symbol provider (for outline)
        const documentSymbolProvider = new GABCDocumentSymbolProvider();
        context.subscriptions.push(
            vscode.languages.registerDocumentSymbolProvider(
                { language: 'gabc' },
                documentSymbolProvider
            )
        );
        console.log('✅ Document symbol provider registered');

        // Register folding range provider
        const foldingRangeProvider = new GABCFoldingRangeProvider();
        context.subscriptions.push(
            vscode.languages.registerFoldingRangeProvider(
                { language: 'gabc' },
                foldingRangeProvider
            )
        );
        console.log('✅ Folding range provider registered');

        // Register selection range provider (smart selection)
        const selectionRangeProvider = new GABCSelectionRangeProvider();
        context.subscriptions.push(
            vscode.languages.registerSelectionRangeProvider(
                { language: 'gabc' },
                selectionRangeProvider
            )
        );
        console.log('✅ Selection range provider registered');

        console.log('🌳 Tree-sitter providers activated successfully');
        
        vscode.window.showInformationMessage(
            '🌳 Gregorio tree-sitter providers activated!',
            'Learn More'
        ).then(selection => {
            if (selection === 'Learn More') {
                vscode.env.openExternal(vscode.Uri.parse(
                    'https://github.com/AISCGre-BR/vscode-gregorio/blob/main/TREE_SITTER_INTEGRATION.md'
                ));
            }
        });
    } catch (error) {
        console.error('❌ Failed to activate tree-sitter providers:', error);
        vscode.window.showWarningMessage(
            `Failed to activate tree-sitter: ${error.message}`
        );
    }
}

/**
 * Reload tree-sitter configuration
 */
function reloadTreeSitter(context) {
    console.log('Reloading tree-sitter configuration...');
    
    // Reset state
    Parser = null;
    gregorioLanguage = null;
    parserInstance = null;
    
    // Reactivate
    activateTreeSitterProviders(context);
}

module.exports = {
    activateTreeSitterProviders,
    reloadTreeSitter,
    legend
};
