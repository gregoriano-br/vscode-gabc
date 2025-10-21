# Git Tagging Strategy for Dependencies

This document explains how version tagging works for the vscode-gregorio extension and its dependencies.

## Overview

The vscode-gregorio extension uses a **tag-based versioning strategy** for its dependencies:
- `gregorio-lsp` (Language Server)
- `tree-sitter-gregorio` (Parser)

This allows version control without requiring formal GitHub Releases, providing flexibility while maintaining semantic versioning.

## Current Version: v0.1.0

As of October 21, 2025, both dependencies are tagged at version **v0.1.0**.

### gregorio-lsp v0.1.0
- **Repository**: https://github.com/AISCGre-BR/gregorio-lsp
- **Tag**: v0.1.0
- **Commit**: 794b5b1
- **Date**: October 21, 2025

**Features:**
- Semantic validation of GABC/NABC files
- nabc-lines header alternation pattern validation
- Cross-reference validation between headers and notation
- Real-time diagnostics and error reporting
- Auto-completion for GABC/NABC elements
- Hover information and documentation
- Integration with tree-sitter-gregorio parser
- Improved NABC pattern detection

### tree-sitter-gregorio v0.1.0
- **Repository**: https://github.com/AISCGre-BR/tree-sitter-gregorio
- **Tag**: v0.1.0
- **Commit**: 38aab61
- **Date**: October 21, 2025

**Features:**
- Complete GABC notation grammar
- NABC annotations support (glyph descriptors, modifiers, pitch descriptors)
- Header parsing (standard and extended headers)
- Syllable and word structure
- Musical notation (neumes, clefs, custos)
- Text formatting (above-lines, translation, special characters)
- LaTeX-style markup commands
- Alternation patterns support
- Pitch+modifier composite tokens

## How It Works

### Installation Process

1. **Check for GitHub Releases** (formal releases with binaries/notes)
   ```
   GET https://api.github.com/repos/AISCGre-BR/{repo}/releases/latest
   ```

2. **Fallback to Git Tags** (if no releases exist)
   ```
   GET https://api.github.com/repos/AISCGre-BR/{repo}/tags
   ```

3. **Fallback to Main Branch** (if no tags exist)
   ```
   Clone from main branch
   ```

### Current Behavior

Since we're using **tags without formal releases**, the installation process:

```
Checking latest release for gregorio-lsp...
⚠ No releases found, checking for tags...
✓ Found latest tag: v0.1.0
```

This is the **expected and correct behavior**. Tags provide version pinning without the overhead of creating formal releases.

## Creating New Tags

### For Dependency Maintainers

When you want to create a new version:

```bash
# In gregorio-lsp or tree-sitter-gregorio
git tag -a v0.2.0 -m "v0.2.0 - Description of changes

- Feature 1
- Feature 2
- Bug fix 3"

git push origin v0.2.0
```

### Semantic Versioning

Follow [Semantic Versioning 2.0.0](https://semver.org/):

- **MAJOR** (v1.0.0, v2.0.0): Breaking changes
- **MINOR** (v0.1.0, v0.2.0): New features, backward compatible
- **PATCH** (v0.1.1, v0.1.2): Bug fixes, backward compatible

### Tag Naming Convention

- Use `v` prefix: `v0.1.0`, `v1.0.0`, `v2.1.3`
- Annotated tags (with `-a` flag) for version tags
- Include descriptive commit message explaining changes

## Updating Dependencies in vscode-gregorio

### Automatic Updates

The installation scripts automatically fetch the latest tag:

```bash
# In vscode-gregorio
npm install
# Or explicitly:
node scripts/install-deps.js
```

### Manual Updates

Force update to latest version:

```bash
npm run update-server  # Updates gregorio-lsp
npm run update-parser  # Updates tree-sitter-gregorio
```

### Version Pinning

To pin to a specific version, modify the scripts to use a fixed version instead of calling `getLatestRelease()`. This is recommended for production releases.

## Tags vs Releases

### Git Tags (Current Strategy)
✅ Lightweight and simple
✅ No extra GitHub UI needed
✅ Semantic versioning supported
✅ Automatic detection by scripts
✅ Works offline (once cloned)
⚠️ No release notes UI on GitHub
⚠️ No binary attachments

### GitHub Releases (Future Option)
✅ Rich release notes with markdown
✅ Binary attachments (optional)
✅ Visible in GitHub UI
✅ Notification to watchers
⚠️ More overhead to create
⚠️ Requires GitHub web interface or API

## Migration Path

### Current State (Tags Only)
```
gregorio-lsp:          v0.1.0 (tag)
tree-sitter-gregorio:  v0.1.0 (tag)
vscode-gregorio:       Uses latest tags automatically
```

### When to Create Releases

Consider creating formal GitHub Releases when:
- You want detailed release notes visible on GitHub
- You need to attach compiled binaries
- You want to notify repository watchers
- The project reaches stable v1.0.0

### Creating a Release from Existing Tag

You can retroactively create a release from an existing tag:

1. Go to GitHub repository
2. Click "Releases" → "Draft a new release"
3. Select existing tag (e.g., v0.1.0)
4. Add release notes
5. Publish release

The installation scripts will then prefer the release over the tag.

## Verification

### Check Current Versions

```bash
cd /path/to/vscode-gregorio

# Check installed versions
cat server/package.json | grep version
cat parser/package.json | grep version

# Expected output:
# "version": "0.1.0",
```

### Test Tag Detection

```bash
# Remove dependencies
rm -rf server parser

# Reinstall (should detect tags)
node scripts/install-deps.js

# Should see:
# ✓ Found latest tag: v0.1.0
```

## Version History

| Date | Version | Repository | Commit | Notes |
|------|---------|------------|--------|-------|
| 2025-10-21 | v0.1.0 | gregorio-lsp | 794b5b1 | Initial tagged version |
| 2025-10-21 | v0.1.0 | tree-sitter-gregorio | 38aab61 | Initial tagged version |

## Troubleshooting

### "No tags found, using main branch"

This means:
- No tags exist in the repository, OR
- GitHub API is not accessible, OR
- Network connectivity issue

**Solution**: Check that tags exist:
```bash
git ls-remote --tags https://github.com/AISCGre-BR/gregorio-lsp.git
git ls-remote --tags https://github.com/AISCGre-BR/tree-sitter-gregorio.git
```

### Wrong version installed

**Solution**: Force reinstall:
```bash
rm -rf server parser
npm install
```

### Want to use specific version

Modify `scripts/install-deps.js`:
```javascript
// Instead of:
const serverVersion = await getLatestRelease('AISCGre-BR', 'gregorio-lsp');

// Use:
const serverVersion = 'v0.1.0';  // Pin to specific version
```

## Best Practices

### For Dependency Maintainers

1. **Always tag commits that are ready for consumption**
2. **Use semantic versioning strictly**
3. **Write descriptive tag messages**
4. **Test before tagging**
5. **Never delete or move tags** (breaks reproducibility)

### For Extension Maintainers

1. **Test with latest tags before release**
2. **Document which dependency versions you tested with**
3. **Consider pinning versions for stable releases**
4. **Keep TAGGING_STRATEGY.md updated**

## Related Documentation

- [DEPENDENCY_MANAGEMENT.md](DEPENDENCY_MANAGEMENT.md) - Complete dependency strategy
- [NEXT_STEPS.md](NEXT_STEPS.md) - Recommended actions after migration
- [Semantic Versioning](https://semver.org/) - Version numbering standard
- [GitHub Tags API](https://docs.github.com/en/rest/git/tags) - API documentation

## Future Considerations

### v1.0.0 Milestone

When reaching v1.0.0 stable:
- Consider creating formal GitHub Releases
- Add CHANGELOG.md to each repository
- Set up automated release notes generation
- Consider publishing to npm registry

### Automated Tagging

Consider GitHub Actions workflow for automated tagging:
```yaml
name: Auto Tag on Version Bump
on:
  push:
    paths:
      - 'package.json'
    branches:
      - main

jobs:
  tag:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Get version
        id: version
        run: echo "version=$(jq -r .version package.json)" >> $GITHUB_OUTPUT
      - name: Create tag
        run: |
          git tag -a "v${{ steps.version.outputs.version }}" -m "Auto-tagged v${{ steps.version.outputs.version }}"
          git push origin "v${{ steps.version.outputs.version }}"
```

## Summary

✅ **Tags provide version control without release overhead**  
✅ **Scripts automatically detect and use latest tags**  
✅ **Semantic versioning enables clear communication**  
✅ **Reproducible builds with pinned versions**  
✅ **Migration path to releases when needed**

Current status: **v0.1.0 tags successfully deployed and tested** 🎉
