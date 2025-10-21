# Migrating from Git Submodules to Release-Based Installation

This guide explains how to migrate the vscode-gregorio project from Git submodules to the new release-based installation strategy.

## Why Migrate?

### Previous Strategy (Submodules)
- ❌ Always pulls latest commit (unstable)
- ❌ No version control
- ❌ Difficult to reproduce builds
- ❌ Complex Git state management

### New Strategy (Release Tags)
- ✅ Uses semantic versioned releases
- ✅ Reproducible builds
- ✅ Automatic fallback to main branch
- ✅ Simpler Git workflow

## Migration Steps

### Step 1: Backup Current State (Optional)

If you want to preserve your current submodule state:

```bash
# Save current submodule commits
cd server && git log --oneline -1 > ../server-commit.txt
cd ../parser && git log --oneline -1 > ../parser-commit.txt
cd ..
```

### Step 2: Remove Submodules

```bash
# Deinitialize submodules
git submodule deinit -f server parser

# Remove submodule entries from .git/modules
rm -rf .git/modules/server .git/modules/parser

# Remove submodule directories from Git index
git rm -f server parser

# Delete actual directories (they'll be recreated by npm install)
rm -rf server parser
```

### Step 3: Remove .gitmodules

```bash
# Remove the submodules configuration file
rm .gitmodules

# Or if you have other submodules, just remove the entries:
# Edit .gitmodules and delete the [submodule "server"] and [submodule "parser"] sections
```

### Step 4: Update .gitignore

The `.gitignore` file has already been updated to ignore the `server/` and `parser/` directories entirely, since they're now downloaded during installation.

Verify it contains:

```gitignore
# Dependencies installed via scripts (not submodules)
server/
parser/
```

### Step 5: Commit the Changes

```bash
# Stage all changes
git add .gitmodules .gitignore package.json scripts/

# Commit the migration
git commit -m "chore: migrate from Git submodules to release-based dependency installation

- Remove server and parser submodules
- Add install-deps.js script for automatic dependency installation
- Update package.json scripts to use new installation method
- Dependencies now installed from latest GitHub releases
- Fallback to main branch if no releases exist

Benefits:
- Reproducible builds with version pinning
- Simpler Git workflow
- Automatic compilation on npm install
- Clear version tracking

Breaking change: Run 'npm install' to download dependencies
"
```

### Step 6: Install Dependencies

```bash
# This will download and compile both dependencies
npm install
```

The `postinstall` hook will automatically run `scripts/install-deps.js`.

### Step 7: Verify Installation

```bash
# Check that directories exist
ls -la server parser

# Verify server is compiled
test -d server/out && echo "✓ Server compiled" || echo "✗ Server not compiled"

# Verify parser is compiled
test -d parser/build && echo "✓ Parser compiled" || echo "✗ Parser not compiled"
```

### Step 8: Push Changes

```bash
# Push to remote
git push origin feat/lsp-integration

# Or if on main:
git push origin main
```

## What Happens Next?

### For Other Developers

When other developers pull your changes, they need to:

```bash
# Pull the latest changes
git pull origin feat/lsp-integration

# Install dependencies (this triggers the new installation process)
npm install
```

Their old `server/` and `parser/` submodule directories will be automatically ignored by Git and replaced with the downloaded versions.

### For CI/CD

Update your CI/CD pipelines to remove submodule initialization:

**Before:**
```yaml
- name: Checkout with submodules
  uses: actions/checkout@v3
  with:
    submodules: recursive
```

**After:**
```yaml
- name: Checkout
  uses: actions/checkout@v3

- name: Install dependencies
  run: npm install
```

## Rollback (If Needed)

If you need to rollback to submodules:

```bash
# Restore .gitmodules
git checkout HEAD~1 .gitmodules

# Re-add submodules
git submodule add https://github.com/AISCGre-BR/gregorio-lsp.git server
git submodule add https://github.com/AISCGre-BR/tree-sitter-gregorio.git parser

# Initialize and update
git submodule update --init --recursive

# Commit
git commit -m "chore: rollback to Git submodules"
```

## Troubleshooting

### "fatal: No url found for submodule path 'server'"

This means Git still has submodule references. Complete Step 2 again:

```bash
git rm -f server parser
rm -rf .git/modules/server .git/modules/parser
```

### Directories exist but Git shows them as modified

Remove and reinstall:

```bash
rm -rf server parser
npm install
```

### npm install fails to download dependencies

Check that you have:
- Git installed and accessible
- Internet connection
- Required build tools (C++ compiler for tree-sitter)

Try manual installation:

```bash
node scripts/install-deps.js
```

### Want to keep submodules in another branch

Create a `legacy-submodules` branch before migrating:

```bash
git checkout -b legacy-submodules
git push origin legacy-submodules
git checkout feat/lsp-integration
# Continue with migration
```

## Comparison

| Aspect | Submodules | Release-Based |
|--------|------------|---------------|
| Setup | `git submodule update` | `npm install` |
| Version | Latest commit | Tagged release |
| Updates | `git submodule update --remote` | `npm run update-server` |
| State | Tracked in Git | Installed locally |
| CI/CD | Requires submodule checkout | Standard npm install |
| Size | Metadata in repo | Downloaded on demand |

## Questions?

- Check [DEPENDENCY_MANAGEMENT.md](DEPENDENCY_MANAGEMENT.md) for the full strategy
- See [scripts/README.md](../scripts/README.md) for script documentation
- Open an issue on GitHub if you encounter problems

## Related Changes

This migration involved changes to:

- ✅ `.gitmodules` - Removed submodule entries
- ✅ `.gitignore` - Ignore downloaded dependencies
- ✅ `package.json` - Updated scripts for new installation
- ✅ `scripts/install-deps.js` - New installation script
- ✅ `scripts/install-deps.sh` - Alternative bash script
- ✅ Documentation - Updated guides and READMEs

All changes are tracked in the migration commit.
