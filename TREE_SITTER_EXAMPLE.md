# 🌳 Tree-sitter Integration - Example Implementation

Este documento mostra um exemplo completo de como integrar tree-sitter no `main.js`.

## 📝 Exemplo de Integração

```javascript
// main.js (exemplo de integração)

const vscode = require('vscode');
const fs = require('fs');
const path = require('path');
const { activateLSPClient } = require('./lsp-client');

// NOVO: Importar tree-sitter providers
const { activateTreeSitterProviders } = require('./tree-sitter-provider');

const activePanels = new Map();

function activate(context) {
    console.log('Activating Gregorio GABC extension...');

    // 1. Ativar LSP Client (já existente)
    try {
        activateLSPClient(context);
        console.log('✅ Gregorio LSP integration activated');
    } catch (error) {
        console.warn('⚠️  Failed to activate Gregorio LSP:', error);
    }

    // 2. NOVO: Ativar Tree-sitter Providers
    try {
        activateTreeSitterProviders(context);
        console.log('✅ Tree-sitter providers activated');
    } catch (error) {
        console.warn('⚠️  Tree-sitter providers unavailable:', error.message);
        console.log('📝 Extension will use TextMate grammar fallback');
        // Não quebra funcionalidade - TextMate continua funcionando
    }

    // 3. Status bar (já existente)
    let statusBarItem = vscode.window.createStatusBarItem(
        vscode.StatusBarAlignment.Right,
        100
    );
    context.subscriptions.push(statusBarItem);

    // ... resto do código existente
}

function deactivate() {
    // Cleanup será feito automaticamente pelos subscriptions
}

module.exports = {
    activate,
    deactivate
};
```

## 🎯 Pontos de Integração

### 1. Imports
```javascript
const { activateTreeSitterProviders } = require('./tree-sitter-provider');
```

### 2. Activation
```javascript
activateTreeSitterProviders(context);
```

### 3. Error Handling
```javascript
try {
    activateTreeSitterProviders(context);
} catch (error) {
    // Fallback gracioso - TextMate continua funcionando
    console.warn('Tree-sitter not available:', error);
}
```

## 📊 Fluxo de Ativação

```
Extension Activation
        │
        ├─► Activate LSP Client
        │   ├─► Start LSP server
        │   └─► Register LSP features
        │
        ├─► Activate Tree-sitter Providers (NOVO)
        │   ├─► Check if tree-sitter available
        │   ├─► Register Semantic Tokens Provider
        │   ├─► Register Document Symbol Provider
        │   └─► Register Folding Range Provider
        │
        └─► Register Extension Commands
            ├─► Preview command
            ├─► Convert ligatures
            └─► Restart LSP
```

## 🔄 Ordem de Prioridade para Highlighting

1. **Semantic Tokens** (tree-sitter) - mais específico
2. **TextMate Grammar** - fallback universal
3. **LSP Semantic Tokens** - validação adicional

VS Code automaticamente mescla os três para melhor resultado!

## 🧪 Como Testar

### 1. Instalar Dependências
```bash
cd vscode-gregorio
npm install tree-sitter
npm link tree-sitter-gregorio  # ou npm install ../tree-sitter-gregorio
```

### 2. Adicionar ao main.js
```javascript
// Adicionar após activateLSPClient()
const { activateTreeSitterProviders } = require('./tree-sitter-provider');
activateTreeSitterProviders(context);
```

### 3. Compilar e Testar
```bash
npm run compile
# Press F5 para Extension Development Host
```

### 4. Verificar no Output
```
Extension Host → Output

✅ Gregorio GABC extension activated
✅ Gregorio LSP integration activated  
✅ Tree-sitter providers activated
   - Semantic tokens provider registered
   - Document symbol provider registered
   - Folding range provider registered
```

### 5. Testar Features

**a) Semantic Highlighting:**
```gabc
name: Test;
%%
Ky(f)ri(gh)e.
```
- `f`, `gh` devem ter cores diferentes de `Ky`, `ri`, `e`
- Mais preciso que TextMate

**b) Document Outline (Ctrl+Shift+O):**
```
📁 Headers
  ├─ 📝 name
  └─ 📝 other headers
📁 Music
```

**c) Code Folding:**
```gabc
name: Test;    ← Click no gutter para dobrar
mode: VI;      
%%             
Kyrie.         ← Click no gutter para dobrar
```

**d) Smart Selection (Shift+Alt+Right):**
```
Ky(f)ri(gh)e
    ^
    f       ← 1x
   (f)      ← 2x
   (f)ri    ← 3x
```

## ⚙️ Configuração Recomendada

### settings.json (para desenvolvimento)
```json
{
  "gregorioLsp.enabled": true,
  "gregorioLsp.useTreeSitter": true,
  "gregorioLsp.trace.server": "verbose",
  "editor.semanticHighlighting.enabled": true,
  "editor.foldingStrategy": "auto"
}
```

## 🐛 Debugging

### Ver se tree-sitter está carregado
```javascript
// tree-sitter-provider.js
console.log('Tree-sitter-gregorio loaded:', !!gregorioLanguage);
```

### Ver parsing do documento
```javascript
const tree = this.parser.parse(text);
console.log('AST:', tree.rootNode.toString());
```

### Ver tokens gerados
```javascript
provideDocumentSemanticTokens(document) {
    const tokens = builder.build();
    console.log('Generated tokens:', tokens.data.length);
    return tokens;
}
```

## 🎨 Customização de Cores

### Adicionar ao theme (ou settings.json)
```json
{
  "editor.semanticTokenColorCustomizations": {
    "[Default Dark+]": {
      "enabled": true,
      "rules": {
        "namespace": "#4EC9B0",      // Headers
        "class": "#4FC1FF",           // Neumes
        "enum": "#B5CEA8",            // Pitches
        "function": "#DCDCAA",        // NABC glyphs
        "variable": "#9CDCFE",        // Text
        "string": "#CE9178",          // Header values
        "comment": "#6A9955",         // Comments
        "keyword": "#C586C0"          // Clefs, bars
      }
    }
  }
}
```

## 📦 Próximos Passos

1. ✅ Criar `tree-sitter-provider.js`
2. ✅ Criar documentação (este arquivo)
3. [ ] Integrar no `main.js`
4. [ ] Adicionar ao `package.json` (dependências + config)
5. [ ] Publicar `tree-sitter-gregorio` no npm
6. [ ] Testar em Extension Development Host
7. [ ] Criar testes automatizados
8. [ ] Atualizar CHANGELOG.md
9. [ ] Criar PR para feat/tree-sitter-integration

---

**Próxima ação recomendada:** Atualizar `main.js` para incluir `activateTreeSitterProviders(context)`
