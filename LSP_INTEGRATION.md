# Gregorio LSP Integration

This document describes the integration of the Gregorio Language Server Protocol (LSP) with the VS Code GABC extension.

## Overview

The VS Code GABC extension now includes optional integration with `gregorio-lsp`, providing advanced language features such as:

- ✅ **Real-time semantic validation** of GABC/NABC files
- ✅ **Intelligent diagnostics** with error, warning, and information messages
- ✅ **NABC-lines alternation validation** for adiastematic neumes
- ✅ **Quilisma validation** with glyph break suggestions and ascending motion checks
- ✅ **Header validation** for required fields and valid values
- 🔜 **Auto-completion** for headers and notation elements
- 🔜 **Hover information** with detailed documentation
- 🔜 **Code actions** for automatic fixes

## Setup

### Prerequisites

1. VS Code GABC extension installed
2. `gregorio-lsp` server available (see Installation below)

### Installation

#### Option 1: Development Setup (Recommended for Contributors)

Clone both repositories side-by-side:

```bash
# Clone repositories
git clone https://github.com/AISCGre-BR/vscode-gregorio.git
git clone https://github.com/AISCGre-BR/gregorio-lsp.git

# Build gregorio-lsp
cd gregorio-lsp
npm install
npm run compile

# The VS Code extension will automatically find the LSP server
```

#### Option 2: NPM Package (Coming Soon)

```bash
npm install -g gregorio-lsp
```

The extension will automatically detect the globally installed LSP server.

## Configuration

Access settings via: **File > Preferences > Settings** (or **Code > Settings** on macOS)

Search for "Gregorio LSP" to see all available options:

### Available Settings

#### `gregorioLsp.maxNumberOfProblems`
- **Type**: `number`
- **Default**: `1000`
- **Description**: Maximum number of problems to be reported by the language server

#### `gregorioLsp.enableSemanticValidation`
- **Type**: `boolean`
- **Default**: `true`
- **Description**: Enable complete semantic validation of GABC files

#### `gregorioLsp.enableNabcLinesValidation`
- **Type**: `boolean`
- **Default**: `true`
- **Description**: Enable NABC-lines alternation validation

#### `gregorioLsp.strictAlternationChecking`
- **Type**: `boolean`
- **Default**: `true`
- **Description**: Treat NABC-lines alternation errors as errors (true) or warnings (false)

#### `gregorioLsp.enableQuilismaValidation`
- **Type**: `boolean`
- **Default**: `true`
- **Description**: Enable quilisma usage validation (glyph break suggestions and ascending motion checks)

### Example Configuration

Add to your `settings.json`:

```json
{
  "gregorioLsp.enableSemanticValidation": true,
  "gregorioLsp.enableQuilismaValidation": true,
  "gregorioLsp.strictAlternationChecking": false,
  "gregorioLsp.maxNumberOfProblems": 500
}
```

## Features in Detail

### 1. Semantic Validation

The LSP validates GABC files for:
- Required headers (`name`, `office-part`, `mode`)
- Valid header values (e.g., mode must be 1-8 or I-VIII)
- Musical notation syntax
- Text-music correspondence

### 2. NABC-lines Validation

When `nabc-lines: 1` is set in the header:
- Validates alternation between GABC and NABC lines
- Ensures correct pattern: GABC → NABC → GABC → NABC
- Provides clear error messages for violations

**Example:**
```gabc
name: Kyrie;
nabc-lines: 1;
%%
Ky(f)ri(gh)e(h). (::)        % GABC line - OK
vi1h pu2g Kyrie NABC         % NABC line - OK
Chri(g)ste(h). (::)          % GABC line - OK
```

### 3. Quilisma Validation

Automatically detects quilisma usage (w/W modifier) and provides:

#### Glyph Break Suggestions (Information)
Suggests adding `!` before quilisma for better rendering:
```gabc
% Before
Text(gwh). (::)

% Suggested
Text(g!wh). (::)
```

#### Ascending Motion Validation (Warning)
Warns when quilisma is not followed by higher pitch:
```gabc
% Warning: f ≤ g (not ascending)
Text(gwf). (::)

% OK: h > g (ascending)
Text(gwh). (::)
```

### 4. Status Bar Integration

The extension shows LSP status in the status bar:
- **✓ Gregorio LSP** - Server running normally
- **⟳ Gregorio LSP** - Server starting
- **⚠ Gregorio LSP** - Server stopped or error

## Diagnostic Codes

The LSP generates diagnostics with specific codes for easy identification:

### Header Validation
- `missing-required-header` (Warning)
- `invalid-mode` (Error)
- `invalid-header-value` (Warning)

### NABC-lines Validation
- `nabc-lines-alternation-error` (Error/Warning)
- `invalid-nabc-lines-value` (Error)

### Quilisma Validation
- `quilisma-glyph-break` (Information)
- `quilisma-ascending-motion` (Warning)
- `quilisma-no-following-note` (Warning)

### Musical Notation
- `invalid-pitch` (Error)
- `invalid-neume-modifier` (Error)
- `invalid-nabc-glyph` (Error)

### Syllable Structure
- `syllable-no-text` (Information)
- `syllable-no-music` (Warning)

See [DIAGNOSTICS.md](https://github.com/AISCGre-BR/gregorio-lsp/blob/main/docs/DIAGNOSTICS.md) for complete reference.

## Troubleshooting

### LSP Server Not Found

If you see: **"Gregorio LSP server not found"**

1. Check that `gregorio-lsp` is installed and compiled
2. Verify the server paths in `lsp-client.js`
3. Check the Output panel: **View > Output** → Select "Gregorio Language Server"

### Server Not Starting

1. Check VS Code Developer Console: **Help > Toggle Developer Tools**
2. Look for error messages in the Console tab
3. Restart VS Code
4. Try reinstalling dependencies:
   ```bash
   cd vscode-gregorio
   npm install
   ```

### Disabling LSP Features

To disable specific features, update settings:

```json
{
  "gregorioLsp.enableSemanticValidation": false,
  "gregorioLsp.enableQuilismaValidation": false
}
```

To completely disable LSP integration, uninstall or move the `gregorio-lsp` server.

## Development

### Testing LSP Integration

1. Open the vscode-gregorio folder in VS Code
2. Press F5 to launch Extension Development Host
3. Open a `.gabc` file
4. Check status bar for "✓ Gregorio LSP"
5. Trigger diagnostics by typing invalid GABC

### Debugging

Enable LSP tracing in settings:

```json
{
  "gregorioLsp.trace.server": "verbose"
}
```

Check the Output panel for detailed logs.

## Related Projects

- [gregorio-lsp](https://github.com/AISCGre-BR/gregorio-lsp) - Language Server Protocol implementation
- [tree-sitter-gregorio](https://github.com/AISCGre-BR/tree-sitter-gregorio) - Tree-sitter grammar for GABC
- [gregorio.nvim](https://github.com/AISCGre-BR/gregorio.nvim) - Neovim plugin for GABC
- [gregorio-mode](https://github.com/AISCGre-BR/gregorio-mode) - Emacs mode for GABC

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Implement your changes with tests
4. Submit a pull request

## License

MIT License - See LICENSE file for details.
