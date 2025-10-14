Refactor grammar: consolidate NABC patterns and deduplicate syllable tag content

- Replace repeated NABC neume regexes with per-prefix rules that reuse a common suffix for glyph modifiers and pitch. Preserves per-neume scopes for theming.
- Add `gabc-syllable-tag-content` repository block and replace repeated `patterns` arrays across syllable markup tags to reduce duplication.
- Add automated grammar sanity tests (basic and advanced) to validate presence of key patterns and begin-pattern matching for NABC tokens.
- Update CHANGELOG with entry describing the change.
