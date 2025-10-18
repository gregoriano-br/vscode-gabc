# Gregorio LSP Integration

This document describes the integration of the Gregorio Language Server Protocol (LSP) and Tree-sitter parser with the VS Code GABC extension.

## Overview

The VS Code GABC extension now includes two powerful analysis systems:

### 1. Language Server (LSP)

Provides advanced language features:

- ✅ **Real-time semantic validation** of GABC/NABC files
- ✅ **Intelligent diagnostics** with error, warning, and information messages
- ✅ **NABC-lines alternation validation** for adiastematic neumes
- ✅ **Quilisma validation** with glyph break suggestions and ascending motion checks
- ✅ **Header validation** for required fields and valid values
- 🔜 **Auto-completion** for headers and notation elements
- 🔜 **Hover information** with detailed documentation
- 🔜 **Code actions** for automatic fixes

### 2. Tree-sitter Parser

Provides enhanced editor experience:

- ✅ **Semantic highlighting** (context-aware syntax highlighting)
- ✅ **Document symbols** (outline view with headers and music sections)
- ✅ **Code folding** (structural folding of headers and music)
- ✅ **Smart selection** (expand selection based on syntax tree)
- ✅ **Error recovery** (continues highlighting even with syntax errors)

**Both systems work together:** Tree-sitter provides fast client-side features (highlighting, outline), while LSP provides deep semantic validation. See [TREE_SITTER_INTEGRATION.md](./TREE_SITTER_INTEGRATION.md) for details.

## Setup

### Prerequisites

1. VS Code GABC extension installed
2. `gregorio-lsp` server available (see Installation below)

### Installation

The extension comes with a **bundled LSP server** included as a Git submodule. No additional installation is required!

#### Option 1: Use Bundled Server (Default - Recommended)

The bundled server is automatically compiled when you install the extension:

```bash
# Clone with submodules
git clone --recurse-submodules https://github.com/AISCGre-BR/vscode-gregorio.git
cd vscode-gregorio

# Install dependencies (automatically compiles bundled server)
npm install
```

If you already cloned without submodules:

```bash
# Initialize submodule
git submodule init
git submodule update

# Install and compile
npm install
```

**Configuration (default):**
```json
{
  "gregorioLsp.serverPath": "bundled"
}
```

#### Option 2: Use External Server (Development)

For development or testing custom server versions:

```bash
# Clone server separately
git clone https://github.com/AISCGre-BR/gregorio-lsp.git

# Build the server
cd gregorio-lsp
npm install
npm run compile
```

**Configuration:**
```json
{
  "gregorioLsp.serverPath": "external",
  "gregorioLsp.externalServerPath": "/absolute/path/to/gregorio-lsp/out/server.js"
}
```

#### Option 3: Disable LSP

To use the extension without LSP features:

```json
{
  "gregorioLsp.enabled": false
}
```

## Configuration

Access settings via: **File > Preferences > Settings** (or **Code > Settings** on macOS)

Search for "Gregorio LSP" to see all available options:

### Available Settings

#### `gregorioLsp.enabled`
- **Type**: `boolean`
- **Default**: `true`
- **Description**: Enable or disable the Gregorio Language Server

#### `gregorioLsp.serverPath`
- **Type**: `string`
- **Default**: `"bundled"`
- **Options**: `"bundled"`, `"external"`
- **Description**: Select which LSP server to use
  - `bundled`: Use the bundled LSP server (default, recommended)
  - `external`: Use an external LSP server (specify path in externalServerPath)

#### `gregorioLsp.externalServerPath`
- **Type**: `string`
- **Default**: `""`
- **Description**: Path to external Gregorio LSP server (e.g., `/path/to/gregorio-lsp/out/server.js`). Only used when serverPath is `"external"`.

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

#### `gregorioLsp.trace.server`
- **Type**: `string`
- **Default**: `"off"`
- **Options**: `"off"`, `"messages"`, `"verbose"`
- **Description**: Traces the communication between VS Code and the language server (for debugging)

### Example Configurations

#### Default Configuration (Bundled Server)

```json
{
  "gregorioLsp.enabled": true,
  "gregorioLsp.serverPath": "bundled",
  "gregorioLsp.enableSemanticValidation": true,
  "gregorioLsp.enableQuilismaValidation": true,
  "gregorioLsp.strictAlternationChecking": true,
  "gregorioLsp.maxNumberOfProblems": 1000
}
```

#### Development Configuration (External Server)

```json
{
  "gregorioLsp.enabled": true,
  "gregorioLsp.serverPath": "external",
  "gregorioLsp.externalServerPath": "/home/user/projects/gregorio-lsp/out/server.js",
  "gregorioLsp.trace.server": "verbose",
  "gregorioLsp.enableSemanticValidation": true
}
```

#### Minimal Configuration (LSP Disabled)

```json
{
  "gregorioLsp.enabled": false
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

## Tree-sitter Configuration

The extension includes **tree-sitter-gregorio** as a bundled parser for enhanced editor features.

### Available Settings

#### `gregorioTreeSitter.enabled`
- **Type:** `boolean`
- **Default:** `true`
- **Description:** Enable tree-sitter semantic highlighting and code intelligence

#### `gregorioTreeSitter.bundledPath`
- **Type:** `string`
- **Default:** `"parser"`
- **Description:** Path to bundled tree-sitter-gregorio (relative to extension root)

#### `gregorioTreeSitter.externalPath`
- **Type:** `string`
- **Default:** `""`
- **Description:** Path to external tree-sitter-gregorio installation (leave empty for bundled)

### Tree-sitter Features

When enabled, tree-sitter provides:

1. **Semantic Highlighting**: Context-aware syntax highlighting that understands GABC vs NABC context
2. **Document Outline** (Ctrl+Shift+O): Hierarchical view of headers and music sections
3. **Code Folding**: Fold headers and music sections based on syntax tree structure
4. **Smart Selection** (Shift+Alt+Right): Expand selection intelligently based on syntax nodes

### Configuration Examples

#### Use Bundled Parser (Default)
```json
{
  "gregorioTreeSitter.enabled": true,
  "gregorioTreeSitter.bundledPath": "parser"
}
```

#### Use External Parser (Development)
```json
{
  "gregorioTreeSitter.enabled": true,
  "gregorioTreeSitter.externalPath": "/home/dev/tree-sitter-gregorio"
}
```

#### Disable Tree-sitter
```json
{
  "gregorioTreeSitter.enabled": false
}
```

The extension will fall back to TextMate grammar (still works, but with fewer features).

### Commands

- **GABC: Reload Tree-sitter Parser**: Reload parser configuration without restarting VS Code

See [PARSER_README.md](./PARSER_README.md) for detailed submodule management and [TREE_SITTER_INTEGRATION.md](./TREE_SITTER_INTEGRATION.md) for technical details.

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
