# Installation Scripts

This directory contains scripts for managing vscode-gregorio dependencies.

## Scripts

### install-deps.js (Recommended)

Node.js script that installs `gregorio-lsp` and `tree-sitter-gregorio` from their latest GitHub releases.

**Usage:**
```bash
node scripts/install-deps.js
# or
npm run install-deps
```

**Features:**
- Queries GitHub API for latest release tags
- Falls back to main branch if no releases exist
- Automatic compilation of server and parser
- Colored console output
- Cross-platform (Windows, macOS, Linux)

### install-deps.sh (Alternative)

Bash script with the same functionality as `install-deps.js`.

**Usage:**
```bash
bash scripts/install-deps.sh
```

**When to use:**
- CI/CD environments without Node.js
- Shell scripting workflows
- Debugging installation issues

## How It Works

1. **Fetch latest release**: Queries GitHub API for the latest tagged release
2. **Clone repository**: Downloads the specific version using `git clone --depth 1 --branch <tag>`
3. **Cleanup**: Removes `.git` directory to reduce size
4. **Compile**: Runs compilation commands for each dependency
   - Server: `npm install && npm run compile` (TypeScript → JavaScript)
   - Parser: `npx tree-sitter generate && npm install` (Grammar → C parser)

## Version Strategy

The scripts use **semantic versioned releases**:

- **With releases**: Downloads the latest tag (e.g., `v1.2.0`)
- **Without releases**: Falls back to `main` branch

This ensures:
- ✅ Reproducible builds
- ✅ Version tracking
- ✅ Stability (tagged releases are tested)

## Automatic Execution

These scripts run automatically during:

```bash
npm install       # Triggers postinstall hook
npm run compile   # Explicit compilation
```

## Manual Execution

You can run scripts manually:

```bash
# Install everything
npm run install-deps

# Install individually
npm run compile:server
npm run compile:parser

# Update to latest releases
npm run update-server
npm run update-parser
```

## Troubleshooting

### Script fails with "command not found"

Make scripts executable:
```bash
chmod +x scripts/install-deps.sh scripts/install-deps.js
```

### GitHub API rate limit

The scripts use unauthenticated requests (60/hour limit). If you hit the limit, wait an hour or use a GitHub token:

```bash
export GITHUB_TOKEN="your-token-here"
node scripts/install-deps.js
```

Then modify `install-deps.js` to use the token in the Authorization header.

### Dependencies fail to compile

Clean and retry:
```bash
rm -rf server parser node_modules
npm install
```

Check that you have required tools:
- Node.js 14+
- npm 6+
- Git
- C++ compiler (for tree-sitter native bindings)

## For Contributors

When modifying these scripts:

1. **Test both scripts**: Ensure `.js` and `.sh` have same behavior
2. **Update documentation**: Keep this README and `DEPENDENCY_MANAGEMENT.md` in sync
3. **Handle errors gracefully**: Use try-catch and proper exit codes
4. **Provide clear output**: Users should understand what's happening

## Related Documentation

- [DEPENDENCY_MANAGEMENT.md](../docs/DEPENDENCY_MANAGEMENT.md) - Complete dependency strategy documentation
- [LSP_INTEGRATION.md](../LSP_INTEGRATION.md) - LSP server integration guide
- [TREE_SITTER_INTEGRATION.md](../TREE_SITTER_INTEGRATION.md) - Parser integration guide
