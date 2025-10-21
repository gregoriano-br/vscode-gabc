# Gregorio Markup Commands

This document describes the markup commands available in the Gregorio extension for Gregorian chant notation.

## Overview

The markup commands allow you to automatically insert GABC markup tags around syllables in a selected region of text. Each command wraps individual syllables with opening and closing tags, making it easy to apply formatting to multiple syllables at once.

## Available Commands

### Basic Formatting Commands

| Command | Shortcut | Description | Tags Added |
|---------|----------|-------------|------------|
| **Add Bold Markup** | `Ctrl+Alt+B` | Makes syllables bold | `<b>syllable</b>` |
| **Add Italic Markup** | `Ctrl+Alt+I` | Makes syllables italic | `<i>syllable</i>` |
| **Add Color Markup** | `Ctrl+Alt+C` | Adds color formatting | `<c>syllable</c>` |
| **Add Small Caps** | `Ctrl+Alt+S` | Converts to small capitals | `<sc>syllable</sc>` |
| **Add Underline** | `Ctrl+Alt+U` | Underlines syllables | `<ul>syllable</ul>` |
| **Add Teletype** | `Ctrl+Alt+T` | Adds monospace/teletype formatting | `<tt>syllable</tt>` |

### Utility Commands

| Command | Shortcut | Description |
|---------|----------|-------------|
| **Remove All Markup** | `Ctrl+Alt+R` | Removes all markup tags from selected syllables |

## How to Use

1. **Open a GABC file** - The commands only work with files that have the `.gabc` extension
2. **Select text** - Highlight the syllables you want to format
3. **Apply command** - Use the keyboard shortcut or run the command from the Command Palette

### Example Usage

**Before:**
```gabc
Ký(f)ri(gfg)e(h.) e(ixjvIH'GhvF'E)lé(ghg')i(g)son.(f.)
```

**After applying Bold markup (Ctrl+Alt+B):**
```gabc
<b>Ký(f)ri(gfg)e(h.)</b> <b>e(ixjvIH'GhvF'E)lé(ghg')i(g)son.(f.)</b>
```

## Smart Features

### Syllable Detection
The commands intelligently detect syllables by:
- Preserving musical notation in parentheses `(notes)`
- Treating word parts separated by spaces as individual syllables
- Handling hyphenated words correctly
- Skipping pure punctuation marks

### Duplicate Prevention
- Commands won't add markup if syllables already have the same markup applied
- This prevents double-wrapping like `<b><b>text</b></b>`

### Musical Notation Preservation
- Musical notation in parentheses `(gfg)` is preserved within syllables
- Punctuation and spacing are maintained
- GABC-specific symbols are handled correctly

## Command Palette Access

All commands are also available through VS Code's Command Palette (`Ctrl+Shift+P`):

- `Gregorio: Add Bold Markup to Syllables`
- `Gregorio: Add Italic Markup to Syllables`
- `Gregorio: Add Color Markup to Syllables`
- `Gregorio: Add Small Caps Markup to Syllables`
- `Gregorio: Add Underline Markup to Syllables`
- `Gregorio: Add Teletype Markup to Syllables`
- `Gregorio: Remove All Markup from Syllables`

## Tips

1. **Select complete lines or sections** for best results
2. **Use Remove All Markup first** if you need to change existing formatting
3. **Test with a small selection** before applying to large sections
4. **Combine with existing transpose commands** for comprehensive editing

## Integration with Existing Commands

These markup commands work alongside the existing Gregorio extension features:

- **Transpose Region Up/Down** (`Ctrl+Alt+±`)
- **Fill Empty Parentheses** (`Ctrl+Alt+L`)
- **Gregorio Preview** (Editor toolbar button)

## Technical Notes

- Commands only activate when editing GABC files (`.gabc` extension)
- Selection is required - commands won't run without selected text
- Markup is applied per syllable, not per word or line
- Regular expressions are used for robust syllable detection