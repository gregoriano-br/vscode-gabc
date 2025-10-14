Title: Refactor(grammar): consolidate NABC regexes and deduplicate syllable tag content

Description:

This PR refactors the TextMate grammar for GABC to reduce duplication and improve maintainability while preserving existing scopes.

Changes:
- Replace a large set of nearly-identical NABC neume regex patterns with per-prefix rules that reuse a common suffix (glyph modifiers & pitch). This restores per-neume scopes to allow fine-grained theming.
- Introduce `gabc-syllable-tag-content` as a reusable repository block and replace duplicated `patterns` arrays across syllable markup tags.
- Add automated tests (`test/grammar.test.js` and `test/grammar.advanced.test.js`) that validate grammar structure and basic token matching.
- Update CHANGELOG.md with notes about the change.

Why:
- Reduce maintenance overhead and risk of divergence between nearly identical patterns.
- Keep scope granularity for consumers who want to target specific neumes.

How to test:
1. Run the automated tests:
   - `node test/grammar.test.js`
   - `node test/grammar.advanced.test.js`
2. Load the extension in VS Code (Extension Development Host) and open `examples/sample.gabc` to verify syntax highlighting for GABC and NABC constructs.

Notes:
- The advanced tests simulate TextMate begin-pattern matching using JS regex; to test actual grammar rendering please run the extension host.
