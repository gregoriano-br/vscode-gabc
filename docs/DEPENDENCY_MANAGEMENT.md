# Dependency Management Strategy

## Overview

This document describes the dependency management strategy for `vscode-gregorio`, specifically how it handles the integration of `gregorio-lsp` and `tree-sitter-gregorio`.

## Previous Strategy (Submodules)

Previously, dependencies were managed as Git submodules:

```bash
git submodule update --remote server
git submodule update --remote parser
```

**Problems:**
- Always pulled the latest commit from main branch
- No version pinning or release tracking
- Difficult to reproduce builds
- Submodule state not clear in version control

## New Strategy (Release Tags)

Dependencies are now installed via automated scripts that fetch the **latest tagged release** from GitHub:

```bash
npm run install-deps
```

**Benefits:**
- ✅ Uses semantic versioned releases
- ✅ Reproducible builds
- ✅ Clear version tracking
- ✅ Automatic fallback to main if no releases exist
- ✅ Reduces repository size (no submodule metadata)

## Installation Process

### Automatic Installation

When you run `npm install`, the `postinstall` script automatically:

1. Fetches the latest release tag for each dependency via GitHub API
2. Clones the specific tagged version (or main branch if no tags exist)
3. Compiles the LSP server (TypeScript → JavaScript)
4. Generates and compiles the tree-sitter parser

### Manual Installation

You can manually trigger installation:

```bash
# Install both dependencies
npm run install-deps

# Or install individually
npm run compile:server
npm run compile:parser
```

## Scripts

### install-deps.js

Located in `scripts/install-deps.js`, this Node.js script:

- Queries GitHub API for latest releases
- Clones repositories at specific versions
- Removes `.git` directories to reduce size
- Compiles both server and parser
- Provides colored console output for clarity

### install-deps.sh

Located in `scripts/install-deps.sh`, this Bash script provides the same functionality with shell commands. Useful for environments where Node.js scripting is limited.

## Version Tracking

### Current Versions

To check installed versions:

```bash
# Check server version
cd server && git describe --tags --always

# Check parser version  
cd parser && git describe --tags --always
```

### Updating Dependencies

To update to the latest releases:

```bash
# Update both
npm run install-deps

# Or use the update scripts
npm run update-server
npm run update-parser
```

The `update-*` scripts will:
1. Fetch latest tags from remote
2. Checkout the most recent tag
3. Recompile the dependency

## For Developers

### Creating Releases

When creating a new release in `gregorio-lsp` or `tree-sitter-gregorio`:

1. Tag the release with semantic versioning:
   ```bash
   git tag v1.0.0
   git push origin v1.0.0
   ```

2. Create a GitHub release from the tag

3. Users will automatically get the new version on next `npm install`

### Testing Pre-release Versions

To test unreleased changes:

```bash
# Temporarily install from main branch
cd server
git fetch origin
git checkout main
git pull
cd ..
npm run compile:server
```

Or modify `scripts/install-deps.js` to use a specific branch/commit:

```javascript
// Change this line for testing
const serverVersion = 'feature-branch-name';
```

## Fallback Behavior

If no release tags exist (e.g., for newly created repositories), the installation script automatically falls back to the `main` branch:

```
⚠ No releases found, using main branch
```

This ensures the extension can always be built, even before the first release is tagged.

## CI/CD Integration

The installation process is CI/CD friendly:

- No interactive prompts
- Automatic error handling
- Clear exit codes (0 = success, 1 = failure)
- Comprehensive logging

Example GitHub Actions workflow:

```yaml
- name: Install dependencies
  run: npm install
  
- name: Verify installation
  run: |
    test -d server/out
    test -d parser/build
```

## Troubleshooting

### Installation fails

```bash
# Clean and retry
rm -rf server parser node_modules
npm install
```

### Want to pin specific versions

Modify `scripts/install-deps.js`:

```javascript
// Pin to specific versions
const serverVersion = 'v1.2.0';
const parserVersion = 'v0.5.0';
```

### GitHub API rate limiting

If you hit rate limits, you can use a GitHub token:

```javascript
https.get(url, {
    headers: { 
        'User-Agent': 'vscode-gregorio-installer',
        'Authorization': `token ${process.env.GITHUB_TOKEN}`
    }
}, ...)
```

## Comparison with Other Strategies

| Strategy | Pros | Cons | Our Choice |
|----------|------|------|------------|
| **Submodules** | Git-native, easy to update | No version control, always latest | ❌ No |
| **npm packages** | Standard, versioned | Requires publishing to npm | ❌ Not yet |
| **Bundled code** | Simple, no network | Large repo, hard to update | ❌ No |
| **Release tags** | Versioned, reproducible, flexible | Custom scripts needed | ✅ **Yes** |

## Future Improvements

Potential enhancements:

1. **npm packages**: Publish `gregorio-lsp` and `tree-sitter-gregorio` to npm registry
2. **Version pinning**: Add `dependencies-version.json` to lock specific versions
3. **Caching**: Cache downloaded releases to speed up reinstalls
4. **Integrity checks**: Verify downloaded code with checksums

## Related Files

- `scripts/install-deps.js` - Main installation script (Node.js)
- `scripts/install-deps.sh` - Alternative installation script (Bash)
- `package.json` - npm scripts configuration
- `.gitmodules` - ⚠️ Can be removed (no longer using submodules)

## Migration from Submodules

If you have an existing installation with submodules:

```bash
# Remove submodules
git submodule deinit -f server parser
rm -rf .git/modules/server .git/modules/parser
git rm -f server parser
rm -rf server parser

# Install with new strategy
npm install
```

Then commit the changes:

```bash
git add .gitmodules package.json scripts/
git commit -m "chore: migrate from submodules to release-based installation"
```
