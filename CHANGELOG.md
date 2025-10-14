# Change Log

All notable changes to the "vscode-gabc" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [Unreleased]

- Initial release

### Changed

- Consolidated repetitive NABC neume regexes and restored per-prefix scopes: replaced a large set of nearly-identical patterns with maintainable per-prefix rules that reuse a common suffix (glyph modifiers and pitch). This improves maintainability while preserving per-neume scopes for theming and tooling.

### Added

- Introduced a reusable repository block `gabc-syllable-tag-content` to remove duplicated `patterns` arrays across syllable markup tags.
- Added automated grammar sanity tests (`test/grammar.test.js` and `test/grammar.advanced.test.js`) to validate the presence of key patterns and real example matching for NABC/GABC constructs.