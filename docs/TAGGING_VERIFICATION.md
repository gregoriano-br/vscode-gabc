# Post-Tagging Verification Checklist

Use this checklist to verify that the v0.1.0 tags were successfully deployed and are working correctly.

## ✅ Tags Published

- [ ] **gregorio-lsp v0.1.0**
  - [ ] Tag exists: `git ls-remote --tags https://github.com/AISCGre-BR/gregorio-lsp.git | grep v0.1.0`
  - [ ] Tag is annotated: Has commit message
  - [ ] Accessible on GitHub: https://github.com/AISCGre-BR/gregorio-lsp/releases/tag/v0.1.0

- [ ] **tree-sitter-gregorio v0.1.0**
  - [ ] Tag exists: `git ls-remote --tags https://github.com/AISCGre-BR/tree-sitter-gregorio.git | grep v0.1.0`
  - [ ] Tag is annotated: Has commit message
  - [ ] Accessible on GitHub: https://github.com/AISCGre-BR/tree-sitter-gregorio/releases/tag/v0.1.0

## ✅ Scripts Updated

- [ ] **install-deps.js**
  - [ ] Has `getLatestTag()` function
  - [ ] Falls back: releases → tags → main
  - [ ] Tested and working

- [ ] **install-deps.sh**
  - [ ] Has tag detection logic
  - [ ] Same fallback mechanism
  - [ ] Executable permissions set

## ✅ Installation Test

Run this test to verify tag detection:

```bash
cd /path/to/vscode-gregorio
rm -rf server parser
node scripts/install-deps.js
```

Expected output:
```
Checking latest release for gregorio-lsp...
⚠ No releases found, checking for tags...
✓ Found latest tag: v0.1.0

Checking latest release for tree-sitter-gregorio...
⚠ No releases found, checking for tags...
✓ Found latest tag: v0.1.0
```

Verification:
- [ ] Script detects v0.1.0 tags (not "main")
- [ ] Server compiles successfully
- [ ] Parser compiles successfully
- [ ] `server/out/server.js` exists
- [ ] `parser/build/Release/tree_sitter_gregorio_binding.node` exists

## ✅ Version Verification

```bash
cat server/package.json | grep version
cat parser/package.json | grep version
```

Expected:
- [ ] Server version: `"version": "0.1.0"`
- [ ] Parser version: `"version": "0.1.0"`

## ✅ Documentation

- [ ] **TAGGING_STRATEGY.md** created
  - [ ] Documents v0.1.0 tags
  - [ ] Explains fallback mechanism
  - [ ] Includes troubleshooting

- [ ] **Documentation consistency**
  - [ ] DEPENDENCY_MANAGEMENT.md references tags
  - [ ] NEXT_STEPS.md updated
  - [ ] README.md explains versioning (if applicable)

## ✅ Git History

- [ ] **vscode-gregorio commits**
  - [ ] afc5c08: Scripts with tag support
  - [ ] 29fafd1: TAGGING_STRATEGY.md documentation
  - [ ] All pushed to feat/lsp-integration

- [ ] **gregorio-lsp commits**
  - [ ] 794b5b1: NABC pattern improvements
  - [ ] v0.1.0 tag pushed

- [ ] **tree-sitter-gregorio commits**
  - [ ] 38aab61: Pitch modifier composite tokens
  - [ ] v0.1.0 tag pushed

## ✅ API Verification

Test GitHub API endpoints:

```bash
# Should return tag info
curl -s https://api.github.com/repos/AISCGre-BR/gregorio-lsp/tags | grep -A 3 '"name": "v0.1.0"'

# Should return 404 (no formal releases yet)
curl -s https://api.github.com/repos/AISCGre-BR/gregorio-lsp/releases/latest | grep "Not Found"
```

- [ ] Tags endpoint returns v0.1.0
- [ ] Releases endpoint returns 404 (expected)

## ✅ Clean Install Test

Test on a clean clone (or clean environment):

```bash
git clone https://github.com/AISCGre-BR/vscode-gregorio.git /tmp/test-vscode-gregorio
cd /tmp/test-vscode-gregorio
git checkout feat/lsp-integration
npm install
```

Verification:
- [ ] Installation completes without errors
- [ ] Detects v0.1.0 tags
- [ ] Compiles both dependencies
- [ ] Extension loads in VS Code

## ✅ Functionality Test

- [ ] **LSP Server**
  - [ ] Server starts without errors
  - [ ] Provides diagnostics
  - [ ] Hover information works
  - [ ] Completions work

- [ ] **Tree-sitter Parser**
  - [ ] Parser loads successfully
  - [ ] Syntax highlighting works
  - [ ] No parsing errors on valid GABC files

## 🔍 Troubleshooting

If any checks fail, refer to:

- **Installation issues**: See `docs/DEPENDENCY_MANAGEMENT.md`
- **Tag detection issues**: See `docs/TAGGING_STRATEGY.md`
- **Migration issues**: See `docs/MIGRATION_FROM_SUBMODULES.md`
- **General issues**: See `scripts/README.md`

## 📊 Summary

When all items are checked:

✅ **Tags deployed successfully**
✅ **Scripts detect tags correctly**
✅ **Installation working**
✅ **Documentation complete**
✅ **Ready for production use**

---

## Quick Verification Commands

Run these commands for a fast verification:

```bash
# Check tags exist on GitHub
git ls-remote --tags https://github.com/AISCGre-BR/gregorio-lsp.git | grep v0.1.0
git ls-remote --tags https://github.com/AISCGre-BR/tree-sitter-gregorio.git | grep v0.1.0

# Test installation
cd vscode-gregorio
rm -rf server parser
npm install

# Verify versions
cat server/package.json | grep '"version"'
cat parser/package.json | grep '"version"'

# Verify compilation
test -f server/out/server.js && echo "✓ Server OK"
test -f parser/build/Release/tree_sitter_gregorio_binding.node && echo "✓ Parser OK"
```

Expected result: All commands succeed, versions are 0.1.0, both files exist.

---

**Date completed**: _______________
**Verified by**: _______________
**Status**: ⬜ Passed ⬜ Failed ⬜ Needs attention
