# Bundled LSP Server

This directory contains the Gregorio Language Server as a Git submodule.

## About

The `server/` directory is a Git submodule pointing to the [gregorio-lsp](https://github.com/AISCGre-BR/gregorio-lsp) repository. This allows the VS Code extension to bundle the LSP server and keep it synchronized with upstream changes.

## Setup

The server is automatically compiled when you install the extension's dependencies:

```bash
npm install
```

This will:
1. Install extension dependencies
2. Initialize and update the submodule
3. Install server dependencies
4. Compile the server

## Manual Operations

### Update to latest server version

```bash
npm run update-server
```

This will:
1. Fetch the latest changes from the gregorio-lsp repository
2. Recompile the server

### Compile server only

```bash
npm run compile:server
```

### Watch mode for development

```bash
npm run watch:server
```

## Configuration

By default, the extension uses the bundled server. You can configure this in VS Code settings:

- **Use bundled server** (default):
  ```json
  {
    "gregorioLsp.serverPath": "bundled"
  }
  ```

- **Use external server**:
  ```json
  {
    "gregorioLsp.serverPath": "external",
    "gregorioLsp.externalServerPath": "/path/to/gregorio-lsp/out/server.js"
  }
  ```

## Architecture

```
vscode-gregorio/
├── lsp-client.js          # LSP client implementation
├── server/                # Git submodule → gregorio-lsp
│   ├── src/              # Server source code
│   ├── out/              # Compiled server (ignored by git)
│   ├── package.json      # Server dependencies
│   └── tsconfig.json     # TypeScript configuration
└── main.js               # Extension entry point
```

## Submodule Commands

### Clone repository with submodule

```bash
git clone --recurse-submodules https://github.com/AISCGre-BR/vscode-gregorio.git
```

### Initialize submodule in existing clone

```bash
git submodule init
git submodule update
```

### Update submodule to specific commit

```bash
cd server
git checkout main
git pull origin main
cd ..
git add server
git commit -m "chore: update bundled LSP server"
```

## Troubleshooting

### Server not found

If the extension can't find the server:

1. Check that the submodule is initialized:
   ```bash
   git submodule status
   ```

2. Compile the server:
   ```bash
   npm run compile:server
   ```

3. Check that `server/out/server.js` exists

### Submodule not updating

```bash
git submodule update --init --recursive --remote
npm run compile:server
```

## Development

When developing both the extension and the server:

1. **For extension changes**: Edit files in the root directory
2. **For server changes**: 
   - Option A: Edit files in `server/` and commit to a fork
   - Option B: Work in a separate clone of gregorio-lsp and use external server configuration

## Related

- [gregorio-lsp repository](https://github.com/AISCGre-BR/gregorio-lsp)
- [Git Submodules Documentation](https://git-scm.com/book/en/v2/Git-Tools-Submodules)
