# Guia Rápido: Herança de Sintaxe LaTeX

## ✅ Configuração Completa Implementada

A extensão **vscode-gregorio** agora suporta herança completa de sintaxe LaTeX de extensões externas!

---

## 📋 O Que Foi Implementado

### 1. ✅ Configuração no `package.json`

```json
"embeddedLanguages": {
  "meta.embedded.latex.gabc": "tex",
  "meta.embedded.inline.tex": "tex"
}
```

**Função**: Informa ao VS Code que esses escopos contêm código LaTeX.

---

### 2. ✅ Pattern LaTeX Verbatim (`<v>...</v>`)

```json
{
  "name": "meta.embedded.latex.gabc",
  "contentName": "source.tex",
  "begin": "(<v>)",
  "end": "(</v>)",
  "patterns": [
    {
      "include": "text.tex.latex"
    }
  ]
}
```

**Função**: Herda gramática LaTeX completa dentro de tags `<v>...</v>`.

---

### 3. ✅ Pattern LaTeX Inline

```json
{
  "name": "meta.embedded.inline.tex",
  "contentName": "source.tex",
  "begin": "(\\\\)([a-zA-Z@]+)",
  "end": "(?=[^a-zA-Z@{\\s]|;|$)",
  "patterns": [
    {
      "include": "text.tex.latex#braces"
    }
  ]
}
```

**Função**: Herda realce de comandos LaTeX inline como `\textbf{...}`.

---

### 4. ✅ Cabeçalhos com Suporte LaTeX (7 total)

```
name, annotation, commentary, office-part, 
transcriber, user-notes, bibliography
```

Todos incluem herança de LaTeX inline e verbatim.

---

## 🎯 Como Usar

### Exemplo 1: LaTeX Inline

```gabc
name: Kyrie \textbf{XVII};
annotation: Modo \textsc{viii};
commentary: Missa \textit{De Angelis};
%%
```

**Resultado**: `\textbf`, `\textsc`, `\textit` serão destacados com sintaxe LaTeX completa.

---

### Exemplo 2: LaTeX Verbatim

```gabc
name: Sanctus XVIII;
user-notes: <v>
\begin{itemize}
  \item Fonte: \emph{Graduale}
  \item Modo: \textsc{viii}
\end{itemize}
</v>;
%%
```

**Resultado**: Todo o conteúdo entre `<v>` e `</v>` terá sintaxe LaTeX completa.

---

## 🔧 Extensão LaTeX Recomendada

Para herança **total**, instale:

### LaTeX Workshop (James Yu)

**Instalação**:
1. Abrir VS Code
2. Ir para Extensions (Ctrl+Shift+X)
3. Buscar "LaTeX Workshop"
4. Clicar em "Install"

**Com LaTeX Workshop** você terá:
- ✅ Realce de sintaxe completo
- ✅ Autocompletar comandos
- ✅ Tooltips com documentação
- ✅ Correspondência de chaves (brace matching)
- ✅ Validação de sintaxe LaTeX

---

## 📝 Comandos LaTeX Suportados

### Formatação Básica

| Comando | Descrição |
|---------|-----------|
| `\textbf{...}` | Negrito |
| `\textit{...}` | Itálico |
| `\textsc{...}` | Small Caps |
| `\underline{...}` | Sublinhado |
| `\emph{...}` | Ênfase |

### Cor

| Comando | Descrição |
|---------|-----------|
| `\textcolor{cor}{...}` | Texto colorido |
| `\colorbox{cor}{...}` | Fundo colorido |
| `\fbox{...}` | Caixa com borda |

### Tamanho

```
\tiny \small \normalsize \large \Large \LARGE \huge \Huge
```

### Scripts

| Comando | Descrição |
|---------|-----------|
| `\textsuperscript{...}` | Sobrescrito |
| `\textsubscript{...}` | Subscrito |

---

## 🧪 Teste Rápido

Crie um arquivo `teste.gabc`:

```gabc
name: Teste \textbf{negrito} e \textit{itálico};
annotation: Com <v>\textcolor{red}{vermelho}</v>;
%%
(c4) Te(f)ste.(g) (::)
```

**Verifique**:
1. ✅ `\textbf`, `\textit`, `\textcolor` têm cor de função (laranja/amarelo)
2. ✅ `{...}` têm correspondência visual (brace matching)
3. ✅ Passar mouse mostra tooltip (com LaTeX Workshop)

---

## 📊 Comparação: Antes vs Depois

### ❌ ANTES (sem herança)

```gabc
name: Título \textbf{texto};
```

**Realce**:
- `\textbf` → Cor genérica (branco/cinza)
- `{texto}` → Sem matching
- Sem tooltip

---

### ✅ DEPOIS (com herança)

```gabc
name: Título \textbf{texto};
```

**Realce**:
- `\textbf` → **Cor de função LaTeX** (laranja/amarelo)
- `{texto}` → **Brace matching** visual
- **Tooltip** ao passar mouse
- **Autocompletar** ao digitar `\te...`

---

## 📁 Arquivos Modificados

### 1. `package.json`
- ✅ Adicionado `embeddedLanguages`

### 2. `syntaxes/gabc.tmLanguage.json`
- ✅ Pattern `latex-verbatim` com `contentName: "source.tex"`
- ✅ Pattern `latex-inline-command` com herança
- ✅ Cabeçalhos incluem ambos os patterns

### 3. Criados
- ✅ `examples/latex-syntax-inheritance-test.gabc` (teste)
- ✅ `docs/LATEX_SYNTAX_INHERITANCE.md` (documentação)
- ✅ `docs/QUICK_GUIDE_LATEX_INHERITANCE.md` (este guia)

---

## 🎨 Cores Esperadas (tema escuro)

| Elemento | Escopo | Cor |
|----------|--------|-----|
| Comando (`\textbf`) | `support.function.latex` | 🟠 Laranja/Amarelo |
| Argumento (`{...}`) | `punctuation.brace.latex` | ⚪ Branco |
| Conteúdo | Varia | Varia |

---

## ⚠️ Notas Importantes

### 1. Extensão LaTeX Opcional

- ✅ **Com extensão**: Realce completo + autocompletar + tooltips
- ⚠️ **Sem extensão**: Realce básico (apenas nomes de comandos)

### 2. Apenas Comandos Padrão

- ✅ Comandos padrão LaTeX: `\textbf`, `\emph`, etc.
- ❌ Comandos de pacotes específicos: `\mycmd`, etc. (sem preâmbulo)

### 3. Performance

- ✅ Arquivos pequenos/médios: Sem impacto
- ⚠️ Arquivos muito grandes: Pode haver leve impacto

---

## 🔗 Links Úteis

### Documentação
- [LATEX_SYNTAX_INHERITANCE.md](./LATEX_SYNTAX_INHERITANCE.md) - Documentação completa
- [Gregorio Project](http://gregorio-project.github.io/)

### Extensões
- [LaTeX Workshop](https://marketplace.visualstudio.com/items?itemName=James-Yu.latex-workshop)

### Arquivo de Teste
- [latex-syntax-inheritance-test.gabc](../examples/latex-syntax-inheritance-test.gabc)

---

## ✅ Checklist de Verificação

- [x] `embeddedLanguages` configurado no `package.json`
- [x] Pattern `latex-verbatim` com `contentName: "source.tex"`
- [x] Pattern `latex-inline-command` implementado
- [x] Cabeçalhos incluem patterns LaTeX
- [x] Arquivo de teste criado
- [x] Documentação completa
- [x] Guia rápido criado

---

## 🎉 Conclusão

A herança de sintaxe LaTeX está **100% implementada** e pronta para uso!

**Para aproveitar totalmente**:
1. ✅ Instalar LaTeX Workshop
2. ✅ Recarregar VS Code
3. ✅ Abrir arquivo `.gabc`
4. ✅ Testar comandos LaTeX

**Data**: 18 de outubro de 2025  
**Versão**: vscode-gregorio v1.3.0+  
**Status**: ✅ Completo
