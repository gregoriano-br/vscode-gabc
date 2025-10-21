# 🌳 Tree-sitter Parser Submodule

Este documento explica como gerenciar o submodule `tree-sitter-gregorio` no vscode-gregorio.

## 📋 O que é o Parser Submodule?

O diretório `parser/` contém o [tree-sitter-gregorio](https://github.com/AISCGre-BR/tree-sitter-gregorio) como um Git submodule, fornecendo:

- **Semantic highlighting** preciso
- **Document symbols** (outline view)
- **Code folding** estrutural
- **Smart selection** (Shift+Alt+Right)
- **Error recovery** robusto

## 🚀 Quick Start

### Para Usuários

Nada a fazer! O parser é compilado automaticamente durante `npm install`.

### Para Desenvolvedores

```bash
# Clonar repositório com submodules
git clone --recurse-submodules https://github.com/AISCGre-BR/vscode-gregorio.git

# Ou se já clonou sem --recurse-submodules
git submodule update --init --recursive

# Compilar parser
npm run compile:parser

# Atualizar para última versão
npm run update-parser
```

## 📦 Configuração

### 1. Habilitar/Desabilitar Tree-sitter

```json
{
  "gregorioTreeSitter.enabled": true  // default: true
}
```

### 2. Usar Parser Bundled (Padrão)

```json
{
  "gregorioTreeSitter.bundledPath": "parser"  // relative to extension root
}
```

O parser bundled é automaticamente incluído na extensão. **Recomendado para usuários finais**.

### 3. Usar Parser Externo (Desenvolvimento)

```json
{
  "gregorioTreeSitter.externalPath": "/home/user/dev/tree-sitter-gregorio"
}
```

Útil durante desenvolvimento do parser. A extensão tentará carregar nesta ordem:

1. **External path** (se configurado)
2. **Bundled path** (padrão: `parser/`)
3. **Node modules** (`node_modules/tree-sitter-gregorio`)

## 🔧 Operações Comuns

### Atualizar Parser para Última Versão

```bash
npm run update-parser
```

Ou manualmente:

```bash
cd parser
git pull origin main
cd ..
npm run compile:parser
```

### Compilar Parser Manualmente

```bash
cd parser
npm install
npm run build  # or: tree-sitter generate
```

### Trocar para Branch Específico do Parser

```bash
cd parser
git checkout feature-branch
cd ..
npm run compile:parser
```

### Verificar Versão do Parser

```bash
cd parser
git log -1 --oneline
```

### Resetar Parser para Versão Original

```bash
git submodule update --init --force parser
npm run compile:parser
```

## 🏗️ Arquitetura

```
vscode-gregorio/
├── parser/                    ← Git submodule
│   ├── grammar.js            ← Grammar definition
│   ├── src/
│   │   ├── parser.c          ← Generated parser
│   │   └── tree_sitter/
│   ├── package.json
│   └── node_modules/         ← Ignored by git
│
├── tree-sitter-provider.js   ← VS Code integration
├── main.js                   ← Extension entry point
└── package.json              ← Extension manifest
```

## 📝 Scripts NPM

| Script | Descrição |
|--------|-----------|
| `npm run compile:parser` | Compila o parser bundled |
| `npm run watch:parser` | Recompila quando grammar.js muda |
| `npm run update-parser` | Atualiza submodule + recompila |
| `npm install` | Compila automaticamente via `postinstall` |

## 🧪 Testando Mudanças no Parser

### 1. Fazer mudanças no grammar.js

```bash
cd parser
vim grammar.js  # ou seu editor favorito
```

### 2. Regenerar parser

```bash
npm run build
npm test  # rodar testes do parser
```

### 3. Testar na extensão

```bash
cd ..
# Pressionar F5 no VS Code para Extension Development Host
# Abrir arquivo .gabc
# Verificar highlighting e outline
```

### 4. Reload tree-sitter (sem reiniciar extensão)

- Pressionar `Ctrl+Shift+P`
- Digitar "GABC: Reload Tree-sitter Parser"
- Ou reiniciar Extension Development Host (Ctrl+R)

## 🐛 Troubleshooting

### Parser não carrega

**Sintoma:** No Output, vê `tree-sitter-gregorio not found in any location`

**Solução:**

```bash
# Verificar se submodule está inicializado
git submodule status

# Se não inicializado (linha começa com -)
git submodule update --init parser

# Compilar
npm run compile:parser
```

### Mudanças no grammar.js não têm efeito

**Sintoma:** Mudei `grammar.js` mas highlighting não muda

**Solução:**

```bash
cd parser
npm run build  # Regenerar parser
cd ..

# No VS Code
# Ctrl+Shift+P → "GABC: Reload Tree-sitter Parser"
```

### Erro "Cannot find module 'tree-sitter'"

**Sintoma:** Erro ao ativar extensão

**Solução:**

```bash
# Instalar dependência
npm install

# Se ainda não funcionar
npm install tree-sitter
```

### Parser está em estado inconsistente

**Sintoma:** Errors estranhos ao compilar

**Solução:**

```bash
# Reset completo
cd parser
git clean -fdx  # ⚠️  Remove TODOS arquivos não rastreados
git reset --hard HEAD
cd ..
npm run compile:parser
```

### Conflito de versões do parser

**Sintoma:** Extensão usa versão antiga mesmo após update

**Solução:**

```bash
# No VS Code
# Ctrl+Shift+P → "Developer: Reload Window"

# Ou
# Ctrl+Shift+P → "GABC: Reload Tree-sitter Parser"
```

## 🔄 Workflow de Desenvolvimento

### Cenário 1: Desenvolvimento só da extensão

```bash
# Usar parser bundled (padrão)
# Nada a fazer!
```

### Cenário 2: Desenvolvimento do parser em paralelo

```bash
# 1. Configurar external path
# settings.json:
{
  "gregorioTreeSitter.externalPath": "/path/to/tree-sitter-gregorio"
}

# 2. Trabalhar no parser
cd /path/to/tree-sitter-gregorio
vim grammar.js
npm run build
npm test

# 3. Testar na extensão (sem recompilar!)
# Ctrl+Shift+P → "GABC: Reload Tree-sitter Parser"
```

### Cenário 3: Atualizar parser bundled após mudanças

```bash
# 1. Commitar mudanças no tree-sitter-gregorio
cd /path/to/tree-sitter-gregorio
git add .
git commit -m "feat: improve NABC detection"
git push

# 2. Atualizar submodule no vscode-gregorio
cd /path/to/vscode-gregorio
npm run update-parser

# 3. Commitar referência atualizada
git add parser
git commit -m "chore: update tree-sitter-gregorio to v1.x.x"
git push
```

## 📊 Estado do Parser

Você pode verificar se o parser está ativo abrindo um arquivo `.gabc` e verificando:

1. **Output Panel** (View → Output → Gregorio GABC):
   ```
   ✅ tree-sitter loaded
   ✅ tree-sitter-gregorio loaded from: /path/to/parser
   ✅ Tree-sitter parser initialized
   ✅ Semantic tokens provider registered
   ✅ Document symbol provider registered
   ✅ Folding range provider registered
   ✅ Selection range provider registered
   ```

2. **Outline View** (Ctrl+Shift+O):
   - Deve mostrar "Headers" e "Music"

3. **Code Folding**:
   - Ícones de folding nas gutters

4. **Semantic Highlighting**:
   - Cores mais precisas que TextMate

## 🎯 Configurações Recomendadas

### Para Desenvolvimento

```json
{
  // Usar parser externo durante desenvolvimento
  "gregorioTreeSitter.enabled": true,
  "gregorioTreeSitter.externalPath": "/home/dev/tree-sitter-gregorio",
  
  // Habilitar semantic highlighting
  "editor.semanticHighlighting.enabled": true,
  
  // Verbose logging
  "gregorioLsp.trace.server": "verbose"
}
```

### Para Produção/Usuários

```json
{
  // Usar parser bundled (default)
  "gregorioTreeSitter.enabled": true,
  "gregorioTreeSitter.bundledPath": "parser",
  
  // Sem external path
  "editor.semanticHighlighting.enabled": true
}
```

### Para Desabilitar Tree-sitter

```json
{
  "gregorioTreeSitter.enabled": false
}
```

A extensão continuará funcionando com TextMate Grammar.

## 📚 Recursos

- [Tree-sitter Documentation](https://tree-sitter.github.io/tree-sitter/)
- [tree-sitter-gregorio Repository](https://github.com/AISCGre-BR/tree-sitter-gregorio)
- [TREE_SITTER_INTEGRATION.md](./TREE_SITTER_INTEGRATION.md) - Detalhes técnicos
- [Git Submodules Tutorial](https://git-scm.com/book/en/v2/Git-Tools-Submodules)

## 🤝 Contribuindo

Para melhorar o parser:

1. Fazer fork do [tree-sitter-gregorio](https://github.com/AISCGre-BR/tree-sitter-gregorio)
2. Criar branch feature
3. Fazer mudanças em `grammar.js`
4. Adicionar testes em `test/corpus/`
5. Testar com `npm test`
6. Abrir PR

Para testar mudanças do parser na extensão:

1. Usar `gregorioTreeSitter.externalPath` apontando para seu fork
2. Fazer mudanças no parser
3. Recarregar com "GABC: Reload Tree-sitter Parser"
4. Validar highlighting, outline, etc.

---

**Última atualização:** 18 de outubro de 2025  
**Versão do parser:** main branch (atualizar quando versionar)
