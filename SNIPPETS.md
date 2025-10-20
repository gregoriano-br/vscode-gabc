# Gregorio Snippets

This document describes the code snippets available for Gregorio (`.gabc`) Gregorian chant notation files.

## Available Snippets

The following snippets are available when editing `.gabc` files:

### Liturgical Markup Snippets

| Snippet | Trigger | Output | Description |
|---------|---------|---------|-------------|
| **Antiphon Response** | `a/.` | `<sp>A/</sp>.` | Insert antiphon response markup |
| **Colored Antiphon Response** | `ca/.` | `<c><sp>A/</sp>.</c>` | Insert colored antiphon response markup |
| **Responsory Response** | `r/.` | `<sp>R/</sp>.` | Insert responsory response markup |
| **Colored Responsory Response** | `cr/.` | `<c><sp>R/</sp>.</c>` | Insert colored responsory response markup |
| **Verse** | `v/.` | `<sp>V/</sp>.` | Insert verse markup |
| **Colored Verse** | `cv/.` | `<c><sp>V/</sp>.</c>` | Insert colored verse markup |

### Special Symbols Snippets

| Snippet | Trigger | Output | Description |
|---------|---------|---------|-------------|
| **Colored Plus** | `c+` | `<c>+</c>` | Insert colored plus sign |
| **Colored Asterisk** | `c*` | `<c>*</c>` | Insert colored asterisk |
| **Special Tilde** | `\~` | `<sp>~</sp>` | Insert special tilde markup |
| **Colored Special Tilde** | `c\~` | `<c><sp>~</sp></c>` | Insert colored special tilde markup |
| **Special Dash** | `\-` | `<sp>-</sp>` | Insert special dash markup |
| **Special Backslash** | `\\` | `<sp>\</sp>` | Insert special backslash markup |
| **Special Ampersand** | `\&` | `<sp>&</sp>` | Insert special ampersand markup |
| **Special Hash** | `\#` | `<sp>#</sp>` | Insert special hash markup |
| **Special Underscore** | `\_` | `<sp>_</sp>` | Insert special underscore markup |

### Verbatim Markup Snippets

| Snippet | Trigger | Output | Description |
|---------|---------|---------|-------------|
| **Verbatim Open Parenthesis** | `\(` | `<v>(</v>` | Insert verbatim opening parenthesis |
| **Verbatim Close Parenthesis** | `\)` | `<v>)</v>` | Insert verbatim closing parenthesis |
| **Verbatim Open Bracket** | `\[` | `<v>[</v>` | Insert verbatim opening bracket |
| **Verbatim Close Bracket** | `\]` | `<v>]</v>` | Insert verbatim closing bracket |
| **Colored Verbatim Open Parenthesis** | `c\(` | `<c><v>(</v></c>` | Insert colored verbatim opening parenthesis |
| **Colored Verbatim Close Parenthesis** | `c\)` | `<c><v>)</v></c>` | Insert colored verbatim closing parenthesis |
| **Colored Verbatim Open Bracket** | `c\[` | `<c><v>[</v></c>` | Insert colored verbatim opening bracket |
| **Colored Verbatim Close Bracket** | `c\]` | `<c><v>]</v></c>` | Insert colored verbatim closing bracket |

## How to Use Snippets

1. **Open a GABC file** - Snippets only work in files with the `.gabc` extension
2. **Type the trigger** - Start typing one of the trigger sequences (e.g., `a/.`)
3. **Select from autocomplete** - VS Code will show the snippet in the autocomplete menu
4. **Press Tab or Enter** - The snippet will be inserted at the cursor position

### Example Usage

**Typing:** `a/.` + Tab/Enter
**Result:** `<sp>A/</sp>.`

**Typing:** `cv/.` + Tab/Enter  
**Result:** `<c><sp>V/</sp>.</c>`

**Typing:** `c+` + Tab/Enter
**Result:** `<c>+</c>`

**Typing:** `\~` + Tab/Enter
**Result:** `<sp>~</sp>`

**Typing:** `c\~` + Tab/Enter
**Result:** `<c><sp>~</sp></c>`

**Typing:** `\-` + Tab/Enter
**Result:** `<sp>-</sp>`

**Typing:** `\&` + Tab/Enter
**Result:** `<sp>&</sp>`

**Typing:** `\(` + Tab/Enter
**Result:** `<v>(</v>`

**Typing:** `c\]` + Tab/Enter
**Result:** `<c><v>]</v></c>`

## Snippet Categories

### Basic Liturgical Responses
- `a/.` - Antiphon response
- `r/.` - Responsory response  
- `v/.` - Verse

### Colored Liturgical Responses
- `ca/.` - Colored antiphon response
- `cr/.` - Colored responsory response
- `cv/.` - Colored verse

### Special Symbols
- `c+` - Colored plus sign
- `c*` - Colored asterisk
- `\~` - Special tilde
- `c\~` - Colored special tilde
- `\-` - Special dash
- `\\` - Special backslash
- `\&` - Special ampersand
- `\#` - Special hash
- `\_` - Special underscore

### Verbatim Markup
- `\(` - Verbatim opening parenthesis
- `\)` - Verbatim closing parenthesis
- `\[` - Verbatim opening bracket
- `\]` - Verbatim closing bracket
- `c\(` - Colored verbatim opening parenthesis
- `c\)` - Colored verbatim closing parenthesis
- `c\[` - Colored verbatim opening bracket
- `c\]` - Colored verbatim closing bracket

## GABC Context

These snippets generate standard GABC markup for liturgical elements:

- `<sp>` tags create special formatting for liturgical abbreviations
- `<c>` tags add color formatting (typically red in printed editions)
- The `/` character indicates the standard abbreviation format
- The `.` provides proper punctuation

## Integration with Other Features

These snippets work alongside other Gregorio extension features:

- **Markup Commands** - Use `Ctrl+Alt+C` to add color markup to existing text
- **Syntax Highlighting** - Snippets generate properly highlighted GABC markup
- **Preview** - Generated markup will render correctly in the Gregorio preview

## Technical Notes

- Snippets are automatically available in `.gabc` files
- No additional configuration required
- Snippets appear in VS Code's IntelliSense autocomplete
- Supports standard VS Code snippet navigation and placeholders