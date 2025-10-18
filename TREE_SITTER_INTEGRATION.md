# 🌳 Tree-sitter Integration Guide

Este documento explica como integrar o `tree-sitter-gregorio` com a extensão `vscode-gregorio`.

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Vantagens da Integração](#vantagens-da-integração)
3. [Arquitetura](#arquitetura)
4. [Implementação](#implementação)
5. [Configuração](#configuração)
6. [Comparação com TextMate](#comparação-com-textmate)
7. [Roadmap](#roadmap)

---

## 🎯 Visão Geral

A integração tree-sitter oferece **parsing estrutural** do GABC/NABC, indo além do regex-based highlighting do TextMate Grammar.

### O que é Tree-sitter?

- **Parser incremental** de alta performance
- Gera **Abstract Syntax Tree (AST)** precisa
- Suporta **error recovery** (parsing com erros)
- Usado por: GitHub, Neovim, Atom, etc.

### Status Atual

| Componente | Status | Detalhes |
|------------|--------|----------|
| tree-sitter-gregorio | ✅ Implementado | Grammar completa com NABC |
| vscode-gregorio | 🔶 Parcial | TextMate Grammar |
| gregorio-lsp | 🔶 Parcial | Tenta carregar tree-sitter |
| Semantic Highlighting | ❌ Pendente | Novo provider necessário |

---

## 🎁 Vantagens da Integração

### 1. **Syntax Highlighting Semântico**

#### TextMate (Atual)
```json
// Regex-based, pode confundir contextos
{
  "match": "\\b(vi|pu|ta)\\b",
  "name": "entity.name.type.nabc"
}
```

**Problemas:**
- ❌ `vi` em GABC vs `vi1h` em NABC (ambiguidade)
- ❌ Difícil distinguir contextos
- ❌ Performance em arquivos grandes

#### Tree-sitter (Proposto)
```javascript
// AST-based, entende estrutura
node.type === 'nabc_glyph' && node.parent.type === 'nabc_line'
```

**Vantagens:**
- ✅ Contexto completo (sabe se está em NABC ou GABC)
- ✅ Sem ambiguidades
- ✅ Parsing incremental (rápido em edições)

### 2. **Code Folding Inteligente**

```gabc
name: Kyrie;                    ┐
office-part: Ordinary;          │ ← Pode dobrar seção headers
mode: VI;                       │
%%                              ┘
                                ┐
Ky(f)ri(gh)e.                   │ ← Pode dobrar seção music
                                ┘
```

### 3. **Document Outline (Symbols)**

**Outline View:**
```
📁 Headers
  ├─ 📝 name: "Kyrie"
  ├─ 📝 office-part: "Ordinary"
  └─ 📝 mode: "VI"
📁 Music
  ├─ 🎵 Syllable: "Ky(f)"
  ├─ 🎵 Syllable: "ri(gh)"
  └─ 🎵 Syllable: "e."
```

### 4. **Seleção Estrutural (Smart Selection)**

Pressionar `Shift+Alt+Right` expande seleção:
```
Ky(f)ri(gh)e
  ^          ← cursor
  ^^^        ← 1x: seleciona pitch 'f'
  ^^^^       ← 2x: seleciona notação '(f)'
  ^^^^^^^^^^  ← 3x: seleciona sílaba inteira
```

### 5. **Validação Sintática Instantânea**

```gabc
name: Kyrie
office-part Ordinary;    ← ❌ Erro: falta ':'
%%
Ky(f)ri(gh)e.
```

Tree-sitter detecta erro **antes** do LSP processar.

---

## 🏗️ Arquitetura

### Arquitetura Atual (v1.2.0)

```
┌─────────────────────────────────┐
│     VS Code Extension           │
│  ┌──────────────────────────┐   │
│  │ TextMate Grammar         │   │ ← Syntax highlighting
│  │ (gabc.tmLanguage.json)   │   │
│  └──────────────────────────┘   │
└─────────────────┬───────────────┘
                  │ LSP Protocol
┌─────────────────▼───────────────┐
│      Gregorio LSP Server        │
│  ┌──────────────────────────┐   │
│  │ Regex Parser             │   │ ← Validação semântica
│  │ (gabc-parser.ts)         │   │
│  └──────────────────────────┘   │
└─────────────────────────────────┘
```

### Arquitetura Proposta (v1.3.0+)

```
┌─────────────────────────────────────────────┐
│          VS Code Extension                  │
│  ┌──────────────────────────────────────┐   │
│  │ TextMate Grammar                     │   │ ← Fallback básico
│  │ (gabc.tmLanguage.json)              │   │
│  └──────────────────────────────────────┘   │
│                                              │
│  ┌──────────────────────────────────────┐   │
│  │ Tree-sitter Providers (NOVO)        │   │
│  ├─────────────────────────────────────┤   │
│  │ • Semantic Tokens                    │   │ ← Highlighting avançado
│  │ • Document Symbols                   │   │ ← Outline view
│  │ • Folding Ranges                     │   │ ← Code folding
│  │ • Selection Ranges                   │   │ ← Smart selection
│  └──────────────────────────────────────┘   │
└─────────────────┬───────────────────────────┘
                  │ LSP Protocol
┌─────────────────▼───────────────────────────┐
│         Gregorio LSP Server                 │
│  ┌──────────────────────────────────────┐   │
│  │ Tree-sitter Parser                   │   │ ← AST parsing
│  │ (tree-sitter-gregorio)              │   │
│  ├─────────────────────────────────────┤   │
│  │ • Semantic validation                │   │
│  │ • NABC detection                     │   │
│  │ • Cross-reference checking           │   │
│  └──────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
```

**Benefícios:**
- ✅ **Client-side**: Semantic highlighting rápido (sem latência LSP)
- ✅ **Server-side**: Validação profunda reutiliza AST
- ✅ **Fallback**: TextMate continua funcionando se tree-sitter falhar
- ✅ **Progressive enhancement**: Adiciona features sem quebrar existentes

---

## 🛠️ Implementação

### Passo 1: Adicionar Dependência

```bash
cd vscode-gregorio
npm install tree-sitter tree-sitter-gregorio --save
```

**Nota:** O `tree-sitter-gregorio` precisa ser publicado no npm primeiro, ou pode ser linkado localmente:

```bash
cd ../tree-sitter-gregorio
npm link

cd ../vscode-gregorio
npm link tree-sitter-gregorio
```

### Passo 2: Ativar Providers no `main.js`

```javascript
// main.js
const { activateTreeSitterProviders } = require('./tree-sitter-provider');

function activate(context) {
    console.log('Activating Gregorio GABC extension...');

    // Existing LSP activation
    activateLSPClient(context);

    // NEW: Activate tree-sitter providers
    try {
        activateTreeSitterProviders(context);
        console.log('Tree-sitter providers activated');
    } catch (error) {
        console.warn('Tree-sitter providers unavailable:', error.message);
        // Fallback to TextMate-only (não quebra funcionalidade)
    }

    // ... rest of activation
}
```

### Passo 3: Configurar Semantic Tokens (package.json)

```json
{
  "contributes": {
    "semanticTokenTypes": [
      {
        "id": "nabcGlyph",
        "description": "NABC glyph descriptor"
      }
    ],
    "semanticTokenModifiers": [
      {
        "id": "pitch",
        "description": "Pitch-specific token"
      }
    ],
    "semanticTokenScopes": [
      {
        "scopes": {
          "nabcGlyph": ["entity.name.type.nabc"],
          "pitch": ["constant.numeric.pitch"]
        }
      }
    ]
  }
}
```

### Passo 4: Melhorar LSP Server (gregorio-lsp)

O LSP server já tenta carregar tree-sitter. Vamos garantir que funcione:

```typescript
// gabc-parser.ts (gregorio-lsp)
import Parser from 'tree-sitter';

export class GABCParser {
    private parser: Parser | null = null;
    private language: any = null;

    constructor() {
        try {
            const Gregorio = require('tree-sitter-gregorio');
            this.parser = new Parser();
            this.parser.setLanguage(Gregorio);
            console.log('✅ Tree-sitter parser loaded successfully');
        } catch (error) {
            console.warn('⚠️  Tree-sitter not available, using regex fallback');
            this.parser = null;
        }
    }

    parse(text: string): ParseResult {
        if (this.parser) {
            // Use tree-sitter
            const tree = this.parser.parse(text);
            return this.convertTreeToParseResult(tree);
        } else {
            // Fallback to regex
            return this.regexParse(text);
        }
    }

    private convertTreeToParseResult(tree: Parser.Tree): ParseResult {
        // Convert tree-sitter AST to internal format
        // ...
    }
}
```

---

## ⚙️ Configuração

### Adicionar Settings (package.json)

```json
{
  "contributes": {
    "configuration": {
      "properties": {
        "gregorioLsp.useTreeSitter": {
          "type": "boolean",
          "default": true,
          "description": "Use tree-sitter for semantic highlighting (recommended)"
        },
        "gregorioLsp.treeSitterPath": {
          "type": "string",
          "default": "",
          "description": "Path to tree-sitter-gregorio module (leave empty for auto-detect)"
        }
      }
    }
  }
}
```

### Fallback Behavior

```javascript
// tree-sitter-provider.js
function activateTreeSitterProviders(context) {
    const config = vscode.workspace.getConfiguration('gregorioLsp');
    
    if (!config.get('useTreeSitter')) {
        console.log('Tree-sitter disabled by user configuration');
        return;
    }

    if (!gregorioLanguage) {
        console.log('Tree-sitter not available, using TextMate fallback');
        return;
    }

    // Activate providers...
}
```

---

## 📊 Comparação: TextMate vs Tree-sitter

| Feature | TextMate Grammar | Tree-sitter | Ambos |
|---------|------------------|-------------|-------|
| **Syntax Highlighting** | ✅ Básico | ✅✅ Semântico | ✅✅ Híbrido |
| **Performance** | ⚠️ Pode degradar | ✅ Incremental | ✅ |
| **Context Awareness** | ❌ Limitado | ✅✅ Completo | ✅✅ |
| **Error Recovery** | ❌ Quebra | ✅ Continua | ✅ |
| **Code Folding** | ⚠️ Regex-based | ✅ AST-based | ✅✅ |
| **Document Outline** | ❌ | ✅ | ✅ |
| **Smart Selection** | ❌ | ✅ | ✅ |
| **Compatibilidade** | ✅✅ Universal | ⚠️ Requer binário | ✅ Fallback |

**Conclusão:** Use **ambos** para melhor experiência!

---

## 🚀 Roadmap

### Fase 1: Foundation (v1.3.0)
- [x] Criar `tree-sitter-provider.js`
- [ ] Adicionar dependência tree-sitter
- [ ] Testar semantic highlighting básico
- [ ] Documentar integração

### Fase 2: Enhanced Features (v1.4.0)
- [ ] Document symbols provider
- [ ] Folding ranges provider
- [ ] Selection ranges provider
- [ ] Hover information usando AST

### Fase 3: Advanced Integration (v1.5.0)
- [ ] Code actions (quick fixes)
- [ ] Rename refactoring
- [ ] Find references
- [ ] Call hierarchy (nota → NABC)

### Fase 4: Performance (v2.0.0)
- [ ] WASM compilation
- [ ] Web extension support
- [ ] Incremental parsing optimization
- [ ] Benchmark vs TextMate

---

## 🔧 Troubleshooting

### Tree-sitter não carrega

**Problema:** `Cannot find module 'tree-sitter-gregorio'`

**Solução:**
```bash
# Opção 1: Link local
cd tree-sitter-gregorio && npm link
cd vscode-gregorio && npm link tree-sitter-gregorio

# Opção 2: Publicar no npm
cd tree-sitter-gregorio
npm publish

# Opção 3: Instalar do GitHub
npm install AISCGre-BR/tree-sitter-gregorio
```

### Performance issues

**Problema:** Extension lenta com tree-sitter

**Solução:**
1. Verificar se parsing incremental está ativo
2. Limitar tamanho máximo de arquivo
3. Desabilitar para arquivos grandes:

```javascript
const MAX_FILE_SIZE = 100000; // 100KB

function provideDocumentSemanticTokens(document) {
    if (document.getText().length > MAX_FILE_SIZE) {
        console.warn('File too large, skipping tree-sitter');
        return new vscode.SemanticTokens(new Uint32Array(0));
    }
    // ... normal processing
}
```

### Semantic tokens não aparecem

**Problema:** Cores não mudam com semantic highlighting

**Solução:**
1. Verificar se tema suporta semantic tokens
2. Adicionar ao `settings.json`:

```json
{
  "editor.semanticHighlighting.enabled": true,
  "editor.semanticTokenColorCustomizations": {
    "enabled": true,
    "rules": {
      "nabcGlyph": "#569cd6",
      "pitch": "#4ec9b0"
    }
  }
}
```

---

## 📚 Recursos

- [Tree-sitter Documentation](https://tree-sitter.github.io/tree-sitter/)
- [VS Code Semantic Highlighting](https://code.visualstudio.com/api/language-extensions/semantic-highlight-guide)
- [tree-sitter-gregorio Grammar](../tree-sitter-gregorio/grammar.js)
- [gregorio-lsp Parser](../gregorio-lsp/src/parser/gabc-parser.ts)

---

## 🤝 Contribuindo

Para melhorar a integração tree-sitter:

1. Testar com arquivos GABC complexos
2. Identificar casos onde TextMate é melhor
3. Otimizar mapeamento AST → Semantic Tokens
4. Adicionar mais node types ao provider

---

**Última atualização:** 18 de outubro de 2025
