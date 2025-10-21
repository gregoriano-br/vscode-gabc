# Integrate Gregorio Language Server Protocol (LSP)

## 🎯 Overview

This PR adds comprehensive Language Server Protocol (LSP) integration to the VS Code GABC extension, enabling advanced language features for GABC/NABC files.

## ✨ Features Added

### Core LSP Integration
- ✅ LSP client implementation (`lsp-client.js`)
- ✅ Automatic server discovery (development, package, global)
- ✅ Graceful degradation when server not found
- ✅ Status bar indicator for LSP connection
- ✅ Configuration change detection and auto-restart

### Validation Features
- ✅ **Real-time semantic validation** of GABC/NABC files
- ✅ **Header validation** with error checking
- ✅ **NABC-lines alternation validation** for adiastematic neumes
- ✅ **Quilisma validation** with two types of diagnostics:
  - Information: Glyph break suggestions (`!` before quilisma)
  - Warning: Ascending motion validation
- ✅ **Intelligent diagnostics** (errors, warnings, information)

### User Interface
- ✅ New command: "GABC: Restart Language Server"
- ✅ Status bar shows LSP connection state:
  - ✓ Gregorio LSP (running)
  - ⟳ Gregorio LSP (starting)
  - ⚠ Gregorio LSP (stopped/error)

### Configuration
Five new settings under "Gregorio LSP":

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `maxNumberOfProblems` | number | 1000 | Maximum diagnostics to report |
| `enableSemanticValidation` | boolean | true | Enable semantic validation |
| `enableNabcLinesValidation` | boolean | true | Enable NABC alternation checks |
| `strictAlternationChecking` | boolean | true | Treat alternation errors as errors (vs warnings) |
| `enableQuilismaValidation` | boolean | true | Enable quilisma validation |

## 📁 Files Changed

### New Files
- `lsp-client.js` - LSP client implementation with auto-discovery
- `LSP_INTEGRATION.md` - Complete setup and usage documentation

### Modified Files
- `main.js` - Integrated LSP activation/deactivation
- `package.json` - Added configuration section, dependencies, and commands
- `package-lock.json` - Updated with new dependencies
- `CHANGELOG.md` - Documented v1.2.0 changes

## 🔧 Technical Details

### Server Discovery
The client searches for `gregorio-lsp` in order:
1. `../gregorio-lsp/out/server.js` (development setup)
2. `node_modules/gregorio-lsp/out/server.js` (package)
3. `../../gregorio-lsp/out/server.js` (global)

### Dependencies
- Added: `vscode-languageclient@^9.0.1`

### Activation
- LSP client activates on `onLanguage:gabc` event
- Integrates seamlessly with existing extension features
- No impact on performance when server not found

## 📚 Documentation

### LSP_INTEGRATION.md includes:
- Overview of features
- Setup instructions (development & NPM)
- Configuration reference
- Feature details with examples
- Diagnostic codes reference
- Troubleshooting guide
- Development guide

### Example Usage

#### Quilisma Validation
```gabc
% Information: suggests glyph break
Text(gwh). (::)
% Suggested: Text(g!wh). (::)

% Warning: quilisma should ascend
Bad(gwf). (::)
% OK: h > g (ascending)
Good(gwh). (::)
```

#### NABC-lines Validation
```gabc
nabc-lines: 1;
%%
Ky(f)ri(gh)e. (::)        % GABC - OK
vi1h pu2g Kyrie           % NABC - OK
Chri(g)ste. (::)          % GABC - OK
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] Extension activates without LSP server
- [ ] Extension activates with LSP server
- [ ] Status bar shows correct LSP state
- [ ] Diagnostics appear for invalid GABC
- [ ] Quilisma suggestions work correctly
- [ ] NABC-lines validation works
- [ ] Configuration changes apply
- [ ] Restart command works
- [ ] No performance degradation

### Test Files
Use existing test files:
- `examples/*.gabc` - Various GABC examples
- Create test files with quilisma for validation testing

## 🔗 Related Work

### Depends On
- **gregorio-lsp** (v0.1.0+)
  - Commits: `c5a56f4`, `610c547`, `c11ee79`
  - Features: NABC detection, quilisma validation, documentation

### Integration Points
- Works with existing syntax highlighting
- Compatible with preview feature
- Extends existing commands

## 📈 Version

- Previous: v1.1.0
- Current: v1.2.0

## 🎯 Next Steps

After this PR is merged:
1. Publish updated extension to VS Code Marketplace
2. Publish `gregorio-lsp` as NPM package
3. Update documentation with installation links
4. Add integration tests
5. Implement code actions for quick fixes
6. Add auto-completion and hover providers

## 🚧 Draft Status

This PR is in **draft** mode for:
- Testing with real-world GABC files
- Verifying LSP server discovery
- Gathering feedback on configuration options
- Performance validation
- Documentation review

## 📝 Checklist

- [x] Code implements LSP client
- [x] Configuration section added
- [x] Documentation complete
- [x] CHANGELOG updated
- [x] Version bumped
- [x] No breaking changes
- [ ] Manual testing complete
- [ ] Ready for review

## 💬 Feedback Welcome

Please test the integration and provide feedback on:
- LSP feature usability
- Configuration options
- Documentation clarity
- Performance impact
- Edge cases or bugs

---

**Related Issues:** N/A (new feature)
**Related PRs:** N/A
**Dependencies:** gregorio-lsp repository
