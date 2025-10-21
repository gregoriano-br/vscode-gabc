# Herança de Sintaxe LaTeX em Arquivos GABC

## Visão Geral

Este documento descreve como a extensão **vscode-gregorio** herda o realce de sintaxe LaTeX de extensões externas (como **LaTeX Workshop**) em elementos de arquivos `.gabc` que suportam comandos LaTeX.

## Configuração Necessária

Para que a herança de sintaxe funcione corretamente, três componentes são necessários:

### 1. Configuração no `package.json`

A propriedade `embeddedLanguages` informa ao VS Code que certos escopos contêm código LaTeX:

```json
"grammars": [
  {
    "language": "gabc",
    "scopeName": "source.gabc",
    "path": "./syntaxes/gabc.tmLanguage.json",
    "embeddedLanguages": {
      "meta.embedded.latex.gabc": "tex",
      "meta.embedded.inline.tex": "tex"
    }
  }
]
```

**Função**: Mapeia escopos GABC para a linguagem `tex`, permitindo que extensões LaTeX injetem sua gramática.

---

### 2. Patterns com `contentName` na Gramática

#### a) Tag `<v>...</v>` (LaTeX Verbatim)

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

**Função**: 
- `contentName: "source.tex"` → Marca o conteúdo como código LaTeX
- `include: "text.tex.latex"` → Inclui gramática LaTeX de extensões externas

---

#### b) Comandos LaTeX Inline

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

**Função**:
- Captura comandos como `\textbf{...}`, `\textit{...}`, etc.
- `include: "text.tex.latex#braces"` → Herda realce de argumentos entre chaves

---

### 3. Inclusão nos Cabeçalhos LaTeX

Os 7 cabeçalhos que suportam LaTeX incluem os patterns de herança:

```json
{
  "name": "meta.header.with-latex.gabc",
  "begin": "^\\s*(name|annotation|commentary|office-part|transcriber|user-notes|bibliography)\\s*(:)\\s*",
  "patterns": [
    {
      "include": "#latex-verbatim"
    },
    {
      "include": "#latex-inline-command"
    }
  ]
}
```

---

## Elementos GABC com Suporte LaTeX

### 1. Tag `<v>...</v>` (LaTeX Verbatim)

**Descrição**: Código LaTeX completo entre tags, com suporte total à gramática LaTeX.

**Sintaxe**:
```gabc
name: Título com <v>\textbf{LaTeX verbatim}</v>;
```

**Exemplos**:

```gabc
% Formatação básica
name: Kyrie <v>\textbf{XVII}</v>;
annotation: Com <v>\textit{itálico}</v>;

% Comandos aninhados
commentary: <v>\textcolor{red}{\textbf{Vermelho e negrito}}</v>;

% Ambientes LaTeX
user-notes: <v>
\begin{itemize}
  \item Primeiro item
  \item Segundo item
\end{itemize}
</v>;
```

**Realce Esperado**:
- Tags `<v>` e `</v>` → Punctuation (pontuação)
- Conteúdo → **Sintaxe LaTeX completa** (herdada de LaTeX Workshop)
- Comandos (`\textbf`, `\begin`, etc.) → Function (função LaTeX)
- Argumentos `{...}` → Brace matching (correspondência de chaves)

---

### 2. Comandos LaTeX Inline em Cabeçalhos

**Descrição**: Comandos LaTeX diretamente no valor do cabeçalho, sem tags.

**Sintaxe**:
```gabc
name: Título com \textbf{negrito} inline;
```

**Cabeçalhos Suportados** (7 total):
1. `name` - Nome da peça
2. `annotation` - Anotação
3. `commentary` - Comentário
4. `office-part` - Parte do ofício
5. `transcriber` - Transcritor
6. `user-notes` - Notas do usuário
7. `bibliography` - Bibliografia

**Exemplos**:

```gabc
% Formatação básica
name: Kyrie \textbf{XVII} - Tempo \textit{Ordinário};
annotation: Modo \textsc{viii} (Oitavo Modo);

% Comandos com argumentos
commentary: Texto com \textcolor{red}{vermelho};
office-part: \large Grande e \small pequeno;

% Comandos aninhados
transcriber: \textbf{\textit{Negrito e itálico}};

% Múltiplos comandos
user-notes: Com \textsuperscript{1} e \textsubscript{2};
bibliography: \cite{ref1} e \cite{ref2};
```

**Realce Esperado**:
- Backslash `\` → Punctuation (pontuação)
- Comando (`textbf`, `textit`, etc.) → **Function** (herdado de LaTeX)
- Argumentos `{...}` → **Brace matching** (herdado de LaTeX)

---

## Comandos LaTeX Comuns Suportados

### Formatação de Texto

| Comando | Descrição | Exemplo |
|---------|-----------|---------|
| `\textbf{...}` | Negrito | `\textbf{texto}` |
| `\textit{...}` | Itálico | `\textit{texto}` |
| `\textsc{...}` | Small Caps | `\textsc{texto}` |
| `\underline{...}` | Sublinhado | `\underline{texto}` |
| `\emph{...}` | Ênfase | `\emph{texto}` |

### Cor e Caixas

| Comando | Descrição | Exemplo |
|---------|-----------|---------|
| `\textcolor{cor}{...}` | Cor do texto | `\textcolor{red}{vermelho}` |
| `\colorbox{cor}{...}` | Fundo colorido | `\colorbox{yellow}{fundo}` |
| `\fcolorbox{borda}{fundo}{...}` | Caixa com borda | `\fcolorbox{red}{yellow}{caixa}` |
| `\fbox{...}` | Caixa simples | `\fbox{texto}` |

### Tamanho de Fonte

| Comando | Descrição |
|---------|-----------|
| `\tiny` | Minúsculo |
| `\small` | Pequeno |
| `\normalsize` | Normal |
| `\large` | Grande |
| `\Large` | Maior |
| `\LARGE` | Muito grande |
| `\huge` | Enorme |
| `\Huge` | Gigante |

### Scripts e Símbolos

| Comando | Descrição | Exemplo |
|---------|-----------|---------|
| `\textsuperscript{...}` | Sobrescrito | `texto\textsuperscript{1}` |
| `\textsubscript{...}` | Subscrito | `H\textsubscript{2}O` |
| `\LaTeX` | Logo LaTeX | `\LaTeX` |
| `\TeX` | Logo TeX | `\TeX` |
| `\copyright` | Copyright © | `\copyright` |
| `\texttrademark` | Trademark ™ | `\texttrademark` |

### Espaçamento

| Comando | Descrição |
|---------|-----------|
| `\,` | Espaço fino |
| `\;` | Espaço médio |
| `\quad` | Espaço largo |
| `\qquad` | Espaço muito largo |
| `~` | Espaço não-quebrável |

### Ambientes (apenas em `<v>...</v>`)

| Ambiente | Descrição |
|----------|-----------|
| `\begin{itemize}...\end{itemize}` | Lista não numerada |
| `\begin{enumerate}...\end{enumerate}` | Lista numerada |
| `\begin{center}...\end{center}` | Centralizado |
| `\begin{tabular}...\end{tabular}` | Tabela |
| `\begin{minipage}...\end{minipage}` | Minipage |

---

## Exemplos Práticos

### Exemplo 1: Formatação Simples

```gabc
name: Kyrie \textbf{XVII};
annotation: Modo \textsc{viii};
commentary: Da missa \textit{De Angelis};
%%
(c4) Ký(d)ri(e)e(f) e(g)lé(f)i(e)son.(d) (::)
```

**Realce**:
- `\textbf`, `\textsc`, `\textit` → **Function** (laranja/amarelo)
- `{XVII}`, `{viii}`, `{De Angelis}` → **Arguments** (verde claro)

---

### Exemplo 2: LaTeX Verbatim com Ambiente

```gabc
name: Sanctus XVIII;
user-notes: <v>
\begin{itemize}
  \item Fonte: \emph{Graduale Romanum} 1961
  \item Modo: \textsc{viii}
  \item Tipo: \textbf{Festivo}
\end{itemize}
</v>;
%%
(c4) Sanc(f)tus.(g) (::)
```

**Realce**:
- `<v>` e `</v>` → Tags (azul)
- `\begin`, `\end`, `\item` → **Commands** (herdado de LaTeX)
- `\emph`, `\textsc`, `\textbf` → **Functions** (herdado de LaTeX)
- Argumentos → **Brace matching** (herdado de LaTeX)

---

### Exemplo 3: Comandos Aninhados

```gabc
name: \fbox{\textcolor{red}{\textbf{Título Complexo}}};
annotation: \textcolor{blue}{\textit{\textsc{Modo viii}}};
%%
(c4) Ký(d)ri(e)e.(f) (::)
```

**Realce**:
- Cada comando → **Function** (laranja/amarelo)
- Cada `{...}` → **Brace matching** (correspondência visual)
- Aninhamento → **Indentation guides** (guias visuais)

---

## Verificação da Herança

### 1. Extensão LaTeX Instalada

Para herança completa, instale uma extensão LaTeX como:
- **LaTeX Workshop** (James Yu) - Recomendado
- **LaTeX Utilities**
- **LaTeX Language Support**

### 2. Teste de Funcionalidade

Crie um arquivo `.gabc` com:

```gabc
name: Teste \textbf{negrito} e \textit{itálico};
annotation: Com <v>\textcolor{red}{vermelho}</v>;
%%
(c4) Te(f)ste.(g) (::)
```

**Verificar**:
- ✅ `\textbf`, `\textit`, `\textcolor` devem ter cor de **função** (laranja/amarelo)
- ✅ `{...}` devem ter **correspondência de chaves** (matching highlights)
- ✅ Passar mouse sobre comando deve mostrar **tooltip** do LaTeX (se LaTeX Workshop estiver instalado)
- ✅ Autocompletar comandos LaTeX deve funcionar

---

## Limitações e Considerações

### 1. Dependência de Extensão Externa

**Herança Total**: Requer extensão LaTeX instalada (LaTeX Workshop, etc.)
- ✅ Com extensão: Realce completo, tooltips, autocompletar
- ⚠️ Sem extensão: Realce básico (apenas nomes de comandos)

### 2. Contexto Limitado

**LaTeX Inline**: Não tem contexto completo do LaTeX
- ❌ Comandos personalizados (sem preâmbulo)
- ❌ Pacotes especiais
- ✅ Comandos padrão do LaTeX

**LaTeX Verbatim (`<v>...</v>`)**: Contexto mais completo
- ✅ Ambientes LaTeX
- ✅ Comandos aninhados profundos
- ⚠️ Ainda sem preâmbulo global

### 3. Performance

**Arquivos Grandes**: Herança de gramática pode impactar performance
- Recomendação: Limitar uso de LaTeX complexo em arquivos muito grandes
- Preferir comandos simples em cabeçalhos

---

## Troubleshooting

### Problema 1: LaTeX não é destacado

**Causa**: Extensão LaTeX não instalada

**Solução**:
1. Instalar **LaTeX Workshop** do Marketplace
2. Recarregar VS Code
3. Reabrir arquivo `.gabc`

---

### Problema 2: Chaves não correspondem

**Causa**: Aninhamento incorreto ou falta de fechamento

**Solução**:
```gabc
❌ name: \textbf{negrito \textit{itálico};
✅ name: \textbf{negrito \textit{itálico}};
```

---

### Problema 3: Comando não reconhecido

**Causa**: Comando específico de pacote LaTeX

**Solução**:
- Usar apenas comandos padrão do LaTeX
- Evitar comandos de pacotes especializados

---

## Implementação Técnica

### Injection Points

A herança funciona através de **injection points**:

1. **VS Code detecta** `meta.embedded.latex.gabc` com `embeddedLanguages`
2. **LaTeX Workshop injeta** sua gramática em `source.tex`
3. **Resultado**: Realce LaTeX completo dentro do GABC

### Fluxo de Parsing

```
arquivo.gabc
  ↓ (parser GABC)
header-value
  ↓ (detecta \textbf)
meta.embedded.inline.tex
  ↓ (contentName: source.tex)
[INJECTION POINT]
  ↓ (LaTeX Workshop)
text.tex.latex
  ↓ (realce LaTeX)
\textbf → support.function.latex
{...} → punctuation.definition.brace.latex
```

---

## Arquivo de Teste

`examples/latex-syntax-inheritance-test.gabc`

**Conteúdo**:
- 10 seções de teste
- 70+ exemplos de comandos LaTeX
- Comandos simples e complexos
- Ambientes LaTeX
- Aninhamento profundo

**Como usar**:
1. Abrir arquivo no VS Code
2. Instalar LaTeX Workshop
3. Verificar realce de sintaxe
4. Testar autocompletar (Ctrl+Espaço)

---

## Referências

### Documentação VS Code
- [Language Grammar](https://code.visualstudio.com/api/language-extensions/syntax-highlight-guide)
- [Embedded Languages](https://code.visualstudio.com/api/language-extensions/syntax-highlight-guide#embedded-languages)
- [Injection Grammars](https://code.visualstudio.com/api/language-extensions/syntax-highlight-guide#injection-grammars)

### Extensões LaTeX
- [LaTeX Workshop](https://marketplace.visualstudio.com/items?itemName=James-Yu.latex-workshop)
- [LaTeX Utilities](https://marketplace.visualstudio.com/items?itemName=tecosaur.latex-utilities)

### Gregorio Project
- [Gregorio Documentation](http://gregorio-project.github.io/)
- [GABC Notation](http://gregorio-project.github.io/gabc/)

---

## Conclusão

A herança de sintaxe LaTeX em arquivos GABC proporciona:

1. ✅ **Realce Completo**: Comandos LaTeX totalmente destacados
2. ✅ **Autocompletar**: Sugestões de comandos LaTeX
3. ✅ **Tooltips**: Documentação inline dos comandos
4. ✅ **Brace Matching**: Correspondência visual de chaves
5. ✅ **Consistência**: Mesmo realce que arquivos `.tex`

**Configuração Necessária**:
- `embeddedLanguages` no `package.json` ✅
- `contentName: "source.tex"` na gramática ✅
- `include: "text.tex.latex"` nos patterns ✅
- Extensão LaTeX instalada (recomendado) ⚠️

**Data de Implementação**: 18 de outubro de 2025  
**Versão**: vscode-gregorio v1.3.0+  
**Branch**: syntax-bootstrap
