# Change Log

All notable changes to the "vscode-gabc" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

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