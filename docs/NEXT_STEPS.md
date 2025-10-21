# Next Steps After Migration

This document outlines recommended next steps after successfully migrating from Git submodules to release-tag-based dependency installation.

## ✅ Migration Complete

The project has been successfully migrated to use release-tag-based installation instead of Git submodules. All functionality has been tested and verified.

### What Changed

- **Removed**: Git submodules (`.gitmodules`, `server/`, `parser/`)
- **Added**: Installation scripts (`install-deps.js`, `install-deps.sh`)
- **Updated**: npm scripts for automatic dependency management
- **Documented**: Comprehensive guides in `docs/`

### Current State

- ✅ Dependencies install automatically via `npm install`
- ✅ Fallback to `main` branch when no releases exist
- ✅ Both Node.js and Bash scripts available
- ✅ Server and parser compile successfully
- ✅ Extension loads and works correctly

## 🔍 Immediate Actions (Recommended)

### 1. Create First Releases

Now that the infrastructure is ready, create tagged releases for both dependencies:

#### For gregorio-lsp

```bash
cd /path/to/gregorio-lsp
git tag -a v0.1.0 -m "Initial release - Basic LSP functionality"
git push origin v0.1.0
```

#### For tree-sitter-gregorio

```bash
cd /path/to/tree-sitter-gregorio
git tag -a v1.0.0 -m "Initial release - Complete GABC/NABC grammar"
git push origin v1.0.0
```

**Benefits:**
- Installation scripts will automatically use these versions
- Users get stable, tested code instead of `main` branch
- Version tracking becomes meaningful

### 2. Test Tag-Based Installation

After creating releases, test that the scripts correctly fetch them:

```bash
# In vscode-gregorio
rm -rf server parser
npm install

# Should see:
# ✓ Found latest release: v0.1.0
# ✓ Found latest release: v1.0.0
```

### 3. Update CI/CD Pipelines

If you have GitHub Actions or other CI/CD:

**Remove** submodule initialization:
```yaml
# OLD - Remove this
- name: Checkout with submodules
  uses: actions/checkout@v3
  with:
    submodules: recursive
```

**Use** standard npm installation:
```yaml
# NEW - Use this
- name: Checkout
  uses: actions/checkout@v3

- name: Install dependencies
  run: npm install
```

### 4. Test on Other Machines

Verify the installation works on clean environments:

```bash
# Clone fresh copy
git clone https://github.com/AISCGre-BR/vscode-gregorio.git
cd vscode-gregorio
git checkout feat/lsp-integration

# Install (should download and compile everything)
npm install

# Verify
ls -la server/out parser/build
```

### 5. Update Main README

Add a section explaining the new dependency management:

```markdown
## Installation

### For Users

Install the extension from VS Code marketplace. Dependencies are automatically downloaded and compiled.

### For Developers

1. Clone the repository:
   ```bash
   git clone https://github.com/AISCGre-BR/vscode-gregorio.git
   cd vscode-gregorio
   ```

2. Install dependencies (automatically downloads server and parser):
   ```bash
   npm install
   ```

3. Open in VS Code:
   ```bash
   code .
   ```

4. Press F5 to launch the extension in debug mode.

### Dependency Management

This extension uses release-tag-based installation for `gregorio-lsp` and `tree-sitter-gregorio`. 
See [DEPENDENCY_MANAGEMENT.md](docs/DEPENDENCY_MANAGEMENT.md) for details.

**Update dependencies:**
```bash
npm run update-server  # Updates LSP server
npm run update-parser  # Updates parser
```

**Manual installation:**
```bash
node scripts/install-deps.js  # Node.js
bash scripts/install-deps.sh  # Bash alternative
```
```

## 📝 Long-Term Improvements

### 1. Publish to npm Registry

Consider publishing `gregorio-lsp` and `tree-sitter-gregorio` to npm:

```bash
# In each repo
npm publish
```

Then in `vscode-gregorio/package.json`:

```json
{
  "dependencies": {
    "gregorio-lsp": "^0.1.0",
    "tree-sitter-gregorio": "^1.0.0"
  }
}
```

**Benefits:**
- Standard npm workflow
- Automatic version management
- npm's CDN for faster downloads
- Better integration with other tools

### 2. Version Pinning

Create a `package-versions.json` to lock specific versions:

```json
{
  "server": {
    "repo": "AISCGre-BR/gregorio-lsp",
    "version": "v0.1.0",
    "commit": "c11ee79"
  },
  "parser": {
    "repo": "AISCGre-BR/tree-sitter-gregorio",
    "version": "v1.0.0",
    "commit": "d3f4692"
  }
}
```

Update `install-deps.js` to read this file for production builds.

### 3. Caching

Implement local caching to avoid re-downloading:

```javascript
const cacheDir = path.join(__dirname, '.dependency-cache');
const cacheKey = `${repo}-${version}`;

if (fs.existsSync(path.join(cacheDir, cacheKey))) {
  console.log('✓ Using cached version');
  // Copy from cache
} else {
  // Download and cache
}
```

### 4. Integrity Verification

Add SHA256 checksums to verify downloads:

```javascript
const crypto = require('crypto');

function verifyChecksum(filePath, expectedHash) {
  const hash = crypto.createHash('sha256');
  const data = fs.readFileSync(filePath);
  hash.update(data);
  return hash.digest('hex') === expectedHash;
}
```

### 5. Automated Testing

Add tests for installation scripts:

```javascript
// test/install-deps.test.js
describe('install-deps.js', () => {
  it('should fetch latest release', async () => {
    const version = await getLatestRelease('AISCGre-BR', 'gregorio-lsp');
    expect(version).toMatch(/^v?\d+\.\d+\.\d+$|main$/);
  });

  it('should compile server successfully', async () => {
    await compileServer();
    expect(fs.existsSync('server/out/server.js')).toBe(true);
  });
});
```

### 6. GitHub Actions Workflow

Create `.github/workflows/test-installation.yml`:

```yaml
name: Test Dependency Installation

on:
  push:
    branches: [main, feat/lsp-integration]
  pull_request:

jobs:
  test-install:
    runs-on: ${{ matrix.os }}
    strategy:
      matrix:
        os: [ubuntu-latest, macos-latest, windows-latest]
        node-version: [18, 20, 22]

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node-version }}

      - name: Install dependencies
        run: npm install

      - name: Verify server
        run: test -f server/out/server.js && echo "✓ Server OK" || exit 1

      - name: Verify parser
        run: test -f parser/build/Release/tree_sitter_gregorio_binding.node && echo "✓ Parser OK" || exit 1

      - name: Test update commands
        run: |
          npm run update-server
          npm run update-parser
```

## 🎯 Success Metrics

Track these metrics to measure the success of the migration:

- ✅ Installation time (should be faster with --depth 1 clones)
- ✅ Repository size (should be smaller without submodule metadata)
- ✅ CI/CD reliability (no more submodule sync issues)
- ✅ Developer onboarding time (simpler setup)
- ✅ Build reproducibility (version-locked releases)

## 📚 Documentation Updates Needed

Update these documents when making changes:

- [x] `README.md` - Add installation instructions
- [ ] `CONTRIBUTING.md` - Update developer setup
- [ ] `LSP_INTEGRATION.md` - Update LSP server installation notes
- [ ] `TREE_SITTER_INTEGRATION.md` - Update parser installation notes
- [ ] Extension marketplace listing - Update installation instructions

## 🔗 Related Resources

- [DEPENDENCY_MANAGEMENT.md](DEPENDENCY_MANAGEMENT.md) - Complete strategy guide
- [MIGRATION_FROM_SUBMODULES.md](MIGRATION_FROM_SUBMODULES.md) - Migration instructions
- [scripts/README.md](../scripts/README.md) - Script documentation
- [GitHub Releases API](https://docs.github.com/en/rest/releases) - API documentation
- [Semantic Versioning](https://semver.org/) - Version numbering standard

## ❓ Questions?

If you encounter issues or have questions:

1. Check the [DEPENDENCY_MANAGEMENT.md](DEPENDENCY_MANAGEMENT.md) troubleshooting section
2. Review [MIGRATION_FROM_SUBMODULES.md](MIGRATION_FROM_SUBMODULES.md) for migration-specific issues
3. Open an issue on GitHub with:
   - Your OS and Node.js version
   - Output of `npm install`
   - Contents of `server/` and `parser/` directories

## 🎉 Congratulations!

You've successfully migrated to a modern, version-controlled dependency management system. This will make development, CI/CD, and distribution much simpler going forward.

**Next:** Create those first releases and test the full workflow! 🚀
