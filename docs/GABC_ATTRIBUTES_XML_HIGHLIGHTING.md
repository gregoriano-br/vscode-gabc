# GABC Attributes - XML-like Highlighting with Type-Specific Scopes

## 📋 Visão Geral

Os atributos GABC agora usam um esquema de realce de sintaxe similar a atributos XML, com **diferenciação semântica por tipo de valor**: números inteiros, decimais, conteúdo LaTeX e texto genérico. O "bracket matching" (correspondência de parênteses) é desativado automaticamente nos valores dos atributos.

## 🎨 Esquema de Cores por Tipo

### 1. Atributos Booleanos (0 ou 1)

**Atributos:** `ob`, `ub`, `ocb`, `ocba`

```gabc
[ob:1]  [ub:0]  [ocb:1]  [ocba:0]
    ^       ^        ^         ^
    └─ constant.numeric.integer (VERDE)
```

| Elemento | Escopo TextMate | Aparência | Descrição |
|----------|-----------------|-----------|-----------|
| `ob` | `entity.other.attribute-name` | Verde água | Nome do atributo |
| `:` | `punctuation.separator.key-value` | Branco | Separador |
| `1` ou `0` | `constant.numeric.integer`<br>`constant.character.escape` | **VERDE** | Valor numérico inteiro |

**Exemplos:**
```gabc
Braces(f[ob:1]g[ob:0]h[ub:1]i[ub:0])test() (::)
Curly(j[ocb:1]k[ocba:0])braces() (::)
```

---

### 2. Atributos Posicionais (inteiros)

**Atributos:** `oll`, `ull`, `oslur`, `uslur`

```gabc
[oll:1]  [ull:2]  [oslur:3]  [uslur:4]
     ^       ^          ^          ^
     └─ constant.numeric.integer (VERDE)
```

| Elemento | Escopo TextMate | Aparência | Descrição |
|----------|-----------------|-----------|-----------|
| `oll` | `entity.other.attribute-name` | Verde água | Nome do atributo |
| `:` | `punctuation.separator.key-value` | Branco | Separador |
| `1`, `2`... | `constant.numeric.integer`<br>`constant.character.escape` | **VERDE** | Posição numérica |

**Exemplos:**
```gabc
Over(f[oll:1]g[oll:2]h[oll:3])line() (::)
Slur(f[oslur:1]g[oslur:2])marks() (::)
```

---

### 3. Atributos Decimais (floats)

**Atributos:** `ll`, `oh`, `uh`

```gabc
[ll:0.5]  [oh:-0.2]  [uh:1.25]
    ^^^^      ^^^^^      ^^^^^
    └─ constant.numeric.float (VERDE)
```

| Elemento | Escopo TextMate | Aparência | Descrição |
|----------|-----------------|-----------|-----------|
| `ll` | `entity.other.attribute-name` | Verde água | Nome do atributo |
| `:` | `punctuation.separator.key-value` | Branco | Separador |
| `0.5`, `-0.2` | `constant.numeric.float`<br>`constant.character.escape` | **VERDE** | Valor decimal (suporta negativos) |

**Exemplos:**
```gabc
Line(f[ll:0.5]g[ll:1.0]h[ll:-0.5])length() (::)
Heights(i[oh:0.2]j[oh:-0.3]k[uh:0.5])test() (::)
```

---

### 4. Atributos LaTeX

**Atributos:** `nv`, `gv`, `ev`

```gabc
[nv:\textit{italic}]  [gv:\color{red}]  [ev:\hspace{2pt}]
    ^^^^^^^^^^^^^^^       ^^^^^^^^^^^^       ^^^^^^^^^^^^
    └─ meta.embedded.inline.tex (HIGHLIGHTING LATEX)
```

| Elemento | Escopo TextMate | Aparência | Descrição |
|----------|-----------------|-----------|-----------|
| `nv` | `entity.other.attribute-name` | Verde água | Nome do atributo |
| `:` | `punctuation.separator.key-value` | Branco | Separador |
| `\textit{...}` | `meta.embedded.inline.tex`<br>`constant.character.escape` | **LaTeX highlighting** | Conteúdo LaTeX embutido |

**Exemplos:**
```gabc
Note(f[nv:\textit{italic}]g[nv:\textbf{bold}])voice() (::)
Gabc(h[gv:\color{red}red]i[gv:\emph{emphasis}])voice() (::)
Extra(j[ev:\hspace{2pt}]k[ev:\vspace{1pt}])voice() (::)
```

---

### 5. Atributos de Texto (fallback genérico)

**Atributos:** Qualquer outro (ex: `alt`, `cs`)

```gabc
[alt:crescendo]  [cs:mf]
     ^^^^^^^^^       ^^
     └─ string.unquoted (LARANJA/VERMELHO)
```

| Elemento | Escopo TextMate | Aparência | Descrição |
|----------|-----------------|-----------|-----------|
| `alt` | `entity.other.attribute-name` | Verde água | Nome do atributo |
| `:` | `punctuation.separator.key-value` | Branco | Separador |
| `crescendo` | `string.unquoted.attribute-value`<br>`constant.character.escape` | Laranja/Vermelho | Valor textual genérico |

**Exemplos:**
```gabc
Text(f[alt:crescendo]g[cs:mf]h[cs:pp])attributes() (::)
```

---

## 🎯 Resumo de Mapeamento

| Atributo(s) | Tipo | Valor Aceito | Escopo do Valor | Cor |
|-------------|------|--------------|-----------------|-----|
| `ob`, `ub`, `ocb`, `ocba` | Booleano | `0` ou `1` | `constant.numeric.integer` | 🟢 Verde |
| `oll`, `ull`, `oslur`, `uslur` | Posicional | Inteiros (`1`, `2`, `3`...) | `constant.numeric.integer` | 🟢 Verde |
| `ll`, `oh`, `uh` | Ajuste | Decimais (`0.5`, `-0.2`, `1.25`) | `constant.numeric.float` | 🟢 Verde |
| `nv`, `gv`, `ev` | LaTeX | Comandos TeX (`\textit{...}`) | `meta.embedded.inline.tex` | 🎨 LaTeX |
| Outros (`alt`, `cs`...) | Texto | Qualquer string | `string.unquoted.attribute-value` | 🟠 Laranja |

---

## 🔧 Desativação do Paren Matching

### Problema Resolvido

**Antes:** O editor reclamava sobre caracteres não pareados dentro de valores de atributos:

```gabc
% ❌ ANTES: Editor mostra erro "missing closing brace"
Test(f[ocba:1{]g)ing()
           ^ ⚠️ Erro: { sem correspondente
```

**Depois:** O editor ignora caracteres especiais dentro dos valores:

```gabc
% ✅ DEPOIS: Sem erros, paren matching desativado
Test(f[ocba:1{]g)ing()
           ^ ✓ OK: caractere literal
```

### Como Funciona

O escopo duplo `string.unquoted.attribute-value.gabc constant.character.escape.gabc` informa ao editor que:

1. **`string.unquoted`** - O conteúdo é uma string (não código)
2. **`constant.character.escape`** - O conteúdo representa caracteres de escape/literais

O VS Code não aplica bracket matching em escopos do tipo `constant.character.escape` por padrão, pois trata o conteúdo como caracteres literais que não devem ser analisados estruturalmente.

Isso desativa automaticamente:
- ✅ Bracket matching: `{` `}`
- ✅ Parentheses matching: `(` `)`
- ✅ Square bracket matching: `[` `]`
- ✅ Quote matching: `"` `'`

### Teste de Bracket Matching

```gabc
% Chaves divididas entre notas - SEM WARNING
Split(e[ocba:1{])(ef[ocba:0}])test()

% Parênteses divididos - SEM WARNING  
Par(g[alt:(open])(hi[alt:close)])ens()

% Colchetes divididos - SEM WARNING
Squa(j[nbc:[open])(kl[nbc:close]])res()
```

## 📚 Tipos de Atributos Suportados

### 1. Choral Signs (Anotações de Performance)

```gabc
Ky(f[cs:crescendo]g[cs:forte])ri(h)e() (::)
     ^^             ^^
     └── Indicação de dinâmica
```

**Atributos:**
- `[cs:texto]` - Choral sign (sinal coral)
- `[cn:texto]` - Choral NABC

### 2. Braces (Agrupamentos Visuais)

```gabc
Gló(f[ob:1]g[ob:0]h[ub:1]i[ub:0])ri(j)a() (::)
      ^^^^^   ^^^^^   ^^^^^   ^^^^^
      └── Liga/desliga chaves decorativas
```

**Atributos:**
- `[ob:1|0]` - Overbrace (chave acima)
- `[ub:1|0]` - Underbrace (chave abaixo)
- `[ocb:1|0]` - Overcurly brace (chave curva acima)
- `[ocba:1|0]` - Overcurly brace with accent (chave curva com acento)

**Exemplo com caracteres especiais:**
```gabc
% Valor contém { - sem erro!
Test(f[ocba:1{]g[ocba:0}]h)ing() (::)
```

### 3. Numeric Adjustments (Ajustes Numéricos)

```gabc
Adjust(f[ll:0.5]g[oh:-0.2]h[uh:0.3])ment() (::)
         ^^^^^^^   ^^^^^^^^  ^^^^^^^^
         └── Valores numéricos (positivos/negativos)
```

**Atributos:**
- `[ll:valor]` - Stem length (comprimento de haste)
- `[oh:valor]` - Over horizontal episema adjustment
- `[uh:valor]` - Under horizontal episema adjustment

### 4. Positional Elements (Elementos Posicionais)

```gabc
Pos(f[oll:1]g[ull:2]h[oslur:1]i[uslur:2])ition() (::)
     ^^^^^^   ^^^^^^   ^^^^^^^^  ^^^^^^^^
     └── Posições e tipos de elementos
```

**Atributos:**
- `[oll:posição]` - Over ledger lines (linhas suplementares acima)
- `[ull:posição]` - Under ledger lines (linhas suplementares abaixo)
- `[oslur:tipo]` - Over slur (ligadura acima)
- `[uslur:tipo]` - Under slur (ligadura abaixo)

### 5. Above-Lines Text (Texto Acima da Pauta)

```gabc
Tex(f[alt:cresc.]g[translation:English]h)tual() (::)
     ^^^^^^^^^^^   ^^^^^^^^^^^^^^^^^^^^
     └── Texto exibido acima das notas
```

**Atributos:**
- `[alt:texto]` - Alternative text (texto alternativo)
- `[translation:texto]` - Translation (tradução)
- `[nbc:texto]` - NABC notation text
- `[ol:texto]` - Other lines text

**Exemplo com caracteres especiais:**
```gabc
% Valores contêm parênteses, chaves, colchetes - sem erros!
Tex(f[alt:(forte) {crescendo}]g[translation:[versão 2]])tual() (::)
```

### 6. Verbatim TeX (Código LaTeX Embutido)

```gabc
TeX(f[nv:\textit{italic}]g[gv:\color{red}]h)code() (::)
     ^^^^^^^^^^^^^^^^^^   ^^^^^^^^^^^^^^^
     └── Código LaTeX literal (pode conter qualquer coisa)
```

**Atributos:**
- `[nv:tex]` - Note-level verbatim TeX
- `[gv:tex]` - Glyph-level verbatim TeX
- `[ev:tex]` - Element-level verbatim TeX

**Exemplo com LaTeX complexo:**
```gabc
% LaTeX com chaves aninhadas - sem erros!
Com(f[nv:\textbf{\Large Dóminus}]g[gv:\color{red}\footnotesize])plex() (::)
```

### 7. Flags (Bandeiras Booleanas)

```gabc
No(f[nocustos]g)custos() (::)
     ^^^^^^^^^
     └── Atributo sem valor (apenas nome)
```

**Atributos:**
- `[nocustos]` - Suprime custos após a nota

## 🧪 Testes

### Arquivos de Teste

O workspace inclui múltiplos arquivos de teste:

1. **`examples/attribute-paren-matching-test.gabc`** - Teste de desativação de bracket matching
2. **`examples/attribute-types-test.gabc`** - Teste de diferenciação por tipo de valor

### attribute-types-test.gabc

Este arquivo demonstra o realce diferenciado por tipo de valor:

```gabc
%% INTEGER BOOLEAN ATTRIBUTES (0 or 1) - VERDE
Braces(f[ob:1]g[ob:0]h[ub:1]i[ub:0])test() (::)
Curly(j[ocb:1]k[ocba:0])braces() (::)

%% INTEGER POSITIONAL ATTRIBUTES (1, 2, 3...) - VERDE  
Over(f[oll:1]g[oll:2]h[oll:3])line() (::)
Slur(f[oslur:1]g[oslur:2])marks() (::)

%% FLOAT ATTRIBUTES (decimals and negatives) - VERDE
Line(f[ll:0.5]g[ll:1.0]h[ll:-0.5])length() (::)
Heights(i[oh:0.2]j[oh:-0.3]k[uh:0.5])test() (::)

%% LATEX ATTRIBUTES (nv, gv, ev) - LATEX HIGHLIGHTING
Note(f[nv:\textit{italic}]g[nv:\textbf{bold}])voice() (::)
Gabc(h[gv:\color{red}red]i[gv:\emph{emphasis}])voice() (::)
Extra(j[ev:\hspace{2pt}]k[ev:\vspace{1pt}])voice() (::)

%% TEXT ATTRIBUTES (generic fallback) - LARANJA
Text(f[alt:crescendo]g[cs:mf]h[cs:pp])attributes() (::)

%% COMBINED EXAMPLES
Full(f[ob:1][oll:2][ll:0.5][nv:\textit{x}][alt:text])combo() (::)
```

### Como Testar

1. Abra `examples/attribute-types-test.gabc` no VS Code
2. Verifique as cores de sintaxe por tipo:
   - � **Valores numéricos** (0, 1, 0.5, -0.2) - Verde (`constant.numeric`)
   - 🎨 **Valores LaTeX** (`\textit{...}`, `\color{...}`) - Highlighting LaTeX
   - 🟠 **Valores de texto** (`crescendo`, `mf`) - Laranja/Vermelho
   - 🟦 **Nomes de atributos** (todos) - Verde água/Ciano
3. Verifique que **NÃO há warnings** sobre caracteres não pareados

### Exemplos Específicos

```gabc
% Tipo 1: Booleano (0/1) - VERDE
Test(f[ob:1]g[ob:0])ing()
        ^      ^
        └─ constant.numeric.integer

% Tipo 2: Posicional (inteiros) - VERDE
Over(f[oll:1]g[oll:2]h[oll:3])line()
          ^      ^        ^
          └─ constant.numeric.integer

% Tipo 3: Decimal (floats) - VERDE
Line(f[ll:0.5]g[ll:-0.2]h[ll:1.25])length()
         ^^^      ^^^^^      ^^^^
         └─ constant.numeric.float

% Tipo 4: LaTeX - LATEX HIGHLIGHTING
Note(f[nv:\textit{italic}]g)voice()
         ^^^^^^^^^^^^^^^
         └─ meta.embedded.inline.tex

% Tipo 5: Texto genérico - LARANJA
Text(f[alt:crescendo]g[cs:mf])attr()
          ^^^^^^^^^     ^^
          └─ string.unquoted.attribute-value
```

### Validação de Cores

| Tipo | Exemplo | Escopo | Cor Esperada |
|------|---------|--------|--------------|
| Boolean | `[ob:1]` | `constant.numeric.integer` | 🟢 Verde |
| Position | `[oll:2]` | `constant.numeric.integer` | 🟢 Verde |
| Float | `[ll:0.5]` | `constant.numeric.float` | 🟢 Verde |
| Float negativo | `[oh:-0.2]` | `constant.numeric.float` | 🟢 Verde |
| LaTeX | `[nv:\textit{x}]` | `meta.embedded.inline.tex` | 🎨 Variado |
| Texto | `[alt:cresc.]` | `string.unquoted` | 🟠 Laranja |

% Teste 4: LaTeX complexo
TeX(f[nv:\textbf{\Large {Nested}}]g)code()
% ✓ Sem erro: chaves LaTeX são literais

% Teste 5: Múltiplos caracteres especiais
Mix(f[alt:{braces} (parens) [brackets]]g)ed()
% ✓ Sem erro: todos os caracteres são literais
```

## 🎯 Casos de Uso Reais

### Dinâmicas Musicais

```gabc
% Crescendo e decrescendo com chaves decorativas
Cre(f[ob:1][alt:cresc.]g[cs:mf]h[ob:0])scen(i)do() 
De(j[ob:1][alt:decresc.]k[cs:pp]l[ob:0])cres(m)cen(n)do() (::)
```

### Traduções Multilíngues

```gabc
% Tradução em inglês com pontuação especial
Dó(f[alt:Lord]g)mi(h[translation:O Lord (vocative)])nus() (::)
```

### Notação Complexa com LaTeX

```gabc
% Formatação especial com código TeX
Spe(f[nv:\textsc{Forte}]g[gv:\color{red}\large]h[nv:\textit{rit.}])cial() (::)
```

### Agrupamentos Visuais

```gabc
% Chaves para indicar frases musicais
Frase(f[ob:1]g h i[ob:0]) um(j) 
Frase(k[ob:1]l m n[ob:0]) dois() (::)
```

## 📖 Referências

### Documentação Oficial

- [Gregorio Project - Attributes](https://gregorio-project.github.io/gabc/details/attributes.html)
- [gregorio.nvim - SYNTAX_DEVELOPMENT.md](../../gregorio.nvim/docs/SYNTAX_DEVELOPMENT.md) (linhas 2720-2900)

### Implementação

- **Arquivo:** `syntaxes/gabc.tmLanguage.json`
- **Padrão:** `gabc-attributes`
- **Linhas:** 574-616

### Escopos TextMate

- `entity.other.attribute-name` - Nome do atributo
- `punctuation.separator.key-value` - Separador (:)
- `string.unquoted.attribute-value` - Valor (string)
- `meta.embedded.attribute-value` - Marcador de conteúdo embutido (desativa paren matching)
- `punctuation.definition.attribute` - Delimitadores ([])

## 🔄 Histórico de Mudanças

### v1.3.0 (18 de outubro de 2025)

**Antes:**
```json
{
  "name": "keyword.control.above-lines.gabc",
  "match": "alt:|translation:|nbc:|ob:|ol:"
}
```

**Depois:**
```json
{
  "name": "meta.attribute-with-value.gabc",
  "match": "([a-z]+)(:)([^\\]]*)",
  "captures": {
    "1": { "name": "entity.other.attribute-name.gabc" },
    "2": { "name": "punctuation.separator.key-value.gabc" },
    "3": { "name": "string.unquoted.attribute-value.gabc meta.embedded.attribute-value.gabc" }
  }
}
```

**Melhorias:**
- ✅ Esquema XML-like (entity + separator + string)
- ✅ Suporte a todos os atributos (não apenas above-lines)
- ✅ Paren matching desativado em valores
- ✅ Suporte a atributos sem valor (`[nocustos]`)
- ✅ Melhor compatibilidade com temas de cores

---

**Última atualização:** 18 de outubro de 2025
