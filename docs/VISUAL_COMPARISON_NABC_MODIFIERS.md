# Visual Comparison: NABC Glyph Modifiers Scope Change

## Quick Reference

| Modifier | Descrição | Exemplo | Escopo |
|----------|-----------|---------|--------|
| **S** | Significative Letter | `viS`, `viS1` | `constant.character.escape.glyph.nabc.gabc` |
| **G** | Glyph Variant | `puG`, `puG2` | `constant.character.escape.glyph.nabc.gabc` |
| **M** | Modifier | `taM`, `taM3` | `constant.character.escape.glyph.nabc.gabc` |
| **-** | Hyphen | `gr-`, `gr-4` | `constant.character.escape.glyph.nabc.gabc` |
| **>** | Direction/Emphasis | `cl>`, `cl>5` | `constant.character.escape.glyph.nabc.gabc` |
| **~** | Ornament/Vibration | `pe~`, `pe~6` | `constant.character.escape.glyph.nabc.gabc` |

---

## Scope Change Summary

### Before (❌ Incorrect)
```json
"constant.regexp.modifier.glyph.nabc.gabc"
```
**Problem**: Suggests regex modifier, not glyph modifier

### After (✅ Correct)
```json
"constant.character.escape.glyph.nabc.gabc"
```
**Benefit**: Semantic accuracy - modifiers "escape" default neume behavior

---

## Visual Examples

### Example 1: All 6 Modifiers

```gabc
(c4) To(d|viS viG viM vi- vi> vi~)dos(e|pu)modifiers.(f|ta) (::)
```

**Highlighting**:
- `vi` → 🟣 Magenta (keyword.control.neume.nabc)
- `S`, `G`, `M`, `-`, `>`, `~` → 🔵 Cyan (constant.character.escape)
- `pu`, `ta` → 🟣 Magenta (keyword.control.neume.nabc)

---

### Example 2: Modifiers with Numeric Suffixes

```gabc
(c4) Ký(d|viS0)ri(e|viS1)e(f|viS2) e(g|viS3)lé(h|viS4)i(g|viS5)son.(f|viS6) (::)
```

**Highlighting**:
- `vi` → 🟣 Magenta (keyword.control.neume.nabc)
- `S0`, `S1`, `S2`, `S3`, `S4`, `S5`, `S6` → 🔵 Cyan (constant.character.escape)

---

### Example 3: Multiple Modifiers in One Snippet

```gabc
(c4) Com(d|viS puG taM)plexo(e|gr- cl> pe~)texto.(f|vi) (::)
```

**Highlighting**:
- `vi`, `pu`, `ta` → 🟣 Magenta (neumes)
- `S`, `G`, `M` → 🔵 Cyan (modifiers)
- `gr`, `cl`, `pe` → 🟣 Magenta (neumes)
- `-`, `>`, `~` → 🔵 Cyan (modifiers)

---

### Example 4: Laon Neumes with Modifiers

```gabc
(c4) Laon:(d|niS)ni(e|niG)com(f|niM)todos(g|ni-)os(h|ni>)modif(i|ni~)iers.(j|ni) (::)
```

**Highlighting**:
- `ni` → 🟣 Magenta (Laon neume)
- `S`, `G`, `M`, `-`, `>`, `~` → 🔵 Cyan (modifiers)

---

## Pattern Breakdown

### Regex Pattern
```regex
([SGM\->~][0-9]?|[0-9])
```

### What It Captures

| Pattern | Description | Examples |
|---------|-------------|----------|
| `[SGM\->~]` | One of 6 modifier types | `S`, `G`, `M`, `-`, `>`, `~` |
| `[0-9]?` | Optional numeric suffix | `0`, `1`, `2`, ... `9` (or nothing) |
| `[0-9]` | Just a number (alternative) | `0`, `1`, `2`, ... `9` |

### Examples Matched

✅ `S` → Modifier S  
✅ `S1` → Modifier S variant 1  
✅ `G2` → Modifier G variant 2  
✅ `M` → Modifier M  
✅ `-4` → Modifier - variant 4  
✅ `>` → Modifier >  
✅ `~9` → Modifier ~ variant 9  
✅ `0` → Just number 0 (no letter)  
✅ `5` → Just number 5 (no letter)  

---

## All 33 Neumes with Modifiers

### St. Gall Neumes (31)

```gabc
% Row 1
(c4) vi(d|viS) pu(e|puG) ta(f|taM) gr(g|gr-) cl(h|cl>) (::)

% Row 2
(c4) pe(d|pe~) po(e|poS1) to(f|toG2) ci(g|ciM3) sc(h|sc-4) (::)

% Row 3
(c4) pf(d|pf>5) sf(e|sf~6) tr(f|trS) st(g|stG) ds(h|dsM) (::)

% Row 4
(c4) ts(d|ts-) tg(e|tg>) bv(f|bv~) tv(g|tvS1) pr(h|prG2) (::)

% Row 5
(c4) pi(d|piM3) vs(e|vs-4) or(f|or>5) sa(g|sa~6) pq(h|pqS) (::)

% Row 6
(c4) ql(d|qlG) qi(e|qiM) pt(f|pt-) ni(g|ni>) un(h|un~) oc(i|ocS1) (::)
```

### Laon Neumes (2)

```gabc
(c4) Laon:(d|niS niG niM ni- ni> ni~) e(e|ocS ocG ocM oc- oc> oc~) aqui.(f|vi) (::)
```

---

## Color Scheme Examples

### Dark Theme (Typical)

| Element | Scope | Color |
|---------|-------|-------|
| Neume code (`vi`, `pu`, `ta`) | `keyword.control.neume.nabc` | 🟣 Magenta `#C586C0` |
| Modifier (`S`, `G`, `M`) | `constant.character.escape` | 🔵 Cyan `#4EC9B0` |
| Syllable text (`Ký-ri-e`) | `string.unquoted.text.gabc` | ⚪ White `#D4D4D4` |

### Light Theme (Typical)

| Element | Scope | Color |
|---------|-------|-------|
| Neume code (`vi`, `pu`, `ta`) | `keyword.control.neume.nabc` | 🟣 Purple `#AF00DB` |
| Modifier (`S`, `G`, `M`) | `constant.character.escape` | 🔵 Blue `#0000FF` |
| Syllable text (`Ký-ri-e`) | `string.unquoted.text.gabc` | ⚫ Black `#000000` |

**Note**: Actual colors depend on theme. Examples above are from VS Code default themes.

---

## Implementation Details

### TextMate Grammar Structure

```json
{
  "name": "nabc-neume-pattern",
  "begin": "\\b(vi|pu|ta|gr|...)([SGM\\->~][0-9]?|[0-9])?",
  "beginCaptures": {
    "1": {
      "name": "keyword.control.neume.nabc.gabc",
      "comment": "31 St. Gall + 2 Laon neume codes"
    },
    "2": {
      "name": "constant.character.escape.glyph.nabc.gabc",
      "comment": "6 modifier types (S,G,M,-,>,~) + optional number 0-9"
    }
  },
  "end": "(?=[\\s|()])",
  "patterns": [
    {
      "include": "#nabc-elements"
    }
  ]
}
```

### Capture Groups Explained

**Group 1**: `(vi|pu|ta|gr|...)`
- **Purpose**: Match neume code
- **Scope**: `keyword.control.neume.nabc.gabc`
- **Color**: 🟣 Magenta/Purple
- **Count**: 33 neumes total (31 St. Gall + 2 Laon)

**Group 2**: `([SGM\->~][0-9]?|[0-9])?`
- **Purpose**: Match glyph modifier + optional number
- **Scope**: `constant.character.escape.glyph.nabc.gabc` ← **CHANGED**
- **Color**: 🔵 Cyan/Blue
- **Count**: 6 modifier types × 10 variants = 60+ combinations

---

## Testing Checklist

### Basic Modifiers
- [x] S modifier without number
- [x] G modifier without number
- [x] M modifier without number
- [x] - modifier without number
- [x] > modifier without number
- [x] ~ modifier without number

### Numeric Variants
- [x] S0, S1, S2, ... S9 (10 variants)
- [x] G0, G1, G2, ... G9 (10 variants)
- [x] M0, M1, M2, ... M9 (10 variants)
- [x] -0, -1, -2, ... -9 (10 variants)
- [x] >0, >1, >2, ... >9 (10 variants)
- [x] ~0, ~1, ~2, ... ~9 (10 variants)

### All Neumes
- [x] 31 St. Gall neumes with modifiers
- [x] 2 Laon neumes with modifiers

### Edge Cases
- [x] Modifier immediately followed by parenthesis
- [x] Modifier with number 0 (zero)
- [x] Just number without modifier letter
- [x] Multiple modifiers in one snippet
- [x] Modifiers with spacing between neumes

---

## Compatibility Matrix

| Feature | Status | Notes |
|---------|--------|-------|
| VS Code v1.80+ | ✅ Supported | TextMate grammar |
| Dark themes | ✅ Full support | Cyan escape color |
| Light themes | ✅ Full support | Blue escape color |
| High contrast | ✅ Full support | Theme-dependent |
| Tree-sitter | ⚠️ Separate | Different parser |
| Gregorio compiler | ✅ Compatible | No syntax changes |

---

## Performance Impact

### Before Change
- **Regex**: `([SGM\->~][0-9]?|[0-9])?`
- **Scope**: `constant.regexp.modifier.glyph.nabc.gabc`
- **Performance**: Baseline

### After Change
- **Regex**: `([SGM\->~][0-9]?|[0-9])?` ← **UNCHANGED**
- **Scope**: `constant.character.escape.glyph.nabc.gabc`
- **Performance**: Identical (only scope name changed)

**Conclusion**: Zero performance impact. Only semantic improvement.

---

## Summary

### What Changed
- ❌ Old scope: `constant.regexp.modifier.glyph.nabc.gabc`
- ✅ New scope: `constant.character.escape.glyph.nabc.gabc`

### Why It Changed
1. Semantic accuracy: Modifiers "escape" default neume behavior
2. Visual consistency: Escape color appropriate for modifiers
3. Standard compliance: Aligns with TextMate conventions

### What Didn't Change
- ✅ Regex pattern (identical)
- ✅ Neume codes (still 33 total)
- ✅ Modifier types (still 6 types)
- ✅ Numeric variants (still 0-9)
- ✅ Performance (zero impact)

### Files Updated
1. ✅ `syntaxes/gabc.tmLanguage.json` (1 line changed)
2. ✅ `examples/nabc-modifiers-test.gabc` (created, 180+ lines)
3. ✅ `docs/NABC_GLYPH_MODIFIERS_HIGHLIGHTING.md` (created, 330+ lines)
4. ✅ `docs/CHANGELOG_NABC_MODIFIERS.md` (created, 180+ lines)
5. ✅ `docs/VISUAL_COMPARISON_NABC_MODIFIERS.md` (this file)

---

**Version**: vscode-gregorio v1.3.0+  
**Branch**: syntax-bootstrap  
**Date**: 2024  
**Author**: Systematic TextMate scope refinement
