# Change Log

All notable changes to the "vscode-gabc" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [1.3.0] - 2025-10-18

### Added

- **Tree-sitter Integration**: Integrated with `tree-sitter-gregorio` for enhanced editor experience
  - Semantic highlighting with context awareness (GABC vs NABC)
  - Document symbols provider (outline view with headers and music sections)
  - Code folding provider (structural folding based on syntax tree)
  - Smart selection provider (expand selection intelligently)
  - Error recovery (continues highlighting even with syntax errors)
- **Bundled Tree-sitter Parser**: tree-sitter-gregorio included as Git submodule (`parser/`)
  - No external installation required for most users
  - Automatic compilation on install
  - Update command: `npm run update-parser`
- **New Command**: "GABC: Reload Tree-sitter Parser" for configuration refresh
- **Configuration Options**: Three new settings under "Gregorio Tree-sitter"
  - `gregorioTreeSitter.enabled`: Enable/disable tree-sitter features
  - `gregorioTreeSitter.bundledPath`: Path to bundled parser (default: "parser")
  - `gregorioTreeSitter.externalPath`: Path to external parser (for development)
- **Documentation**:
  - `TREE_SITTER_INTEGRATION.md`: Complete integration guide with technical details
  - `TREE_SITTER_COMPARISON.md`: Visual comparison of TextMate vs Tree-sitter
  - `TREE_SITTER_EXAMPLE.md`: Implementation examples and testing guide
  - `PARSER_README.md`: Submodule management and troubleshooting
  - Updated `LSP_INTEGRATION.md` with tree-sitter information
- **Hybrid Architecture**: TextMate + Tree-sitter working together
  - TextMate provides universal fallback
  - Tree-sitter enhances with semantic features
  - VS Code automatically merges both for best experience

### Changed

- Extended `main.js` to activate tree-sitter providers
- Added `tree-sitter` dependency (v0.21.0)
- Updated `.gitignore` to exclude parser build artifacts
- Enhanced compile scripts to include parser compilation
- Improved extension activation logging with clearer status messages

## [1.2.0] - 2025-10-17

### Added

- **Language Server Protocol (LSP) Integration**: Integrated with `gregorio-lsp` for advanced language features
  - Real-time semantic validation of GABC/NABC files
  - Header validation with error checking
  - NABC-lines alternation validation
  - Quilisma validation with glyph break suggestions
  - Intelligent diagnostics (errors, warnings, information)
  - Status bar indicator for LSP status
- **Bundled LSP Server**: gregorio-lsp included as Git submodule
  - No external dependencies required
  - Automatic compilation on install
  - Update command: `npm run update-server`
- **New Command**: "GABC: Restart Language Server" for troubleshooting
- **Configuration Options**: Nine new settings under "Gregorio LSP"
  - `enabled`: Enable/disable LSP entirely
  - `serverPath`: Choose between bundled or external server
  - `externalServerPath`: Path to external server (when using external)
  - `maxNumberOfProblems`: Control diagnostic limit
  - `enableSemanticValidation`: Toggle validation
  - `enableNabcLinesValidation`: Toggle NABC alternation checks
  - `strictAlternationChecking`: Error vs warning mode
  - `enableQuilismaValidation`: Toggle quilisma checks
  - `trace.server`: Debug communication with server
- **Documentation**: 
  - `LSP_INTEGRATION.md`: Complete setup and usage guide
  - `SERVER_README.md`: Submodule management documentation

### Changed

- Updated extension activation to include LSP client initialization
- Enhanced deactivation to properly cleanup LSP resources
- Added `vscode-languageclient` dependency (v9.0.1)
- LSP server discovery now prioritizes bundled server
- Configuration-driven server selection (bundled vs external)
- Added graceful fallback when external server not found

## [Unreleased]

- Initial release

### Changed

- Consolidated repetitive NABC neume regexes and restored per-prefix scopes: replaced a large set of nearly-identical patterns with maintainable per-prefix rules that reuse a common suffix (glyph modifiers and pitch). This improves maintainability while preserving per-neume scopes for theming and tooling.

### Added

- Introduced a reusable repository block `gabc-syllable-tag-content` to remove duplicated `patterns` arrays across syllable markup tags.
- Added automated grammar sanity tests (`test/grammar.test.js` and `test/grammar.advanced.test.js`) to validate the presence of key patterns and real example matching for NABC/GABC constructs.