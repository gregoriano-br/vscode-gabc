# TextMate Scopes Reference for VS Code

Este documento lista todos os escopos (scopes) padrão do TextMate que podem ser usados para syntax highlighting no VS Code.

## 📚 Índice

1. [Comentários](#comentários)
2. [Constantes](#constantes)
3. [Entidades](#entidades)
4. [Palavras-chave](#palavras-chave)
5. [Marcação (Markup)](#marcação-markup)
6. [Meta](#meta)
7. [Armazenamento](#armazenamento)
8. [Strings](#strings)
9. [Suporte](#suporte)
10. [Variáveis](#variáveis)
11. [Inválido](#inválido)
12. [Pontuação](#pontuação)

---

## Comentários

Usados para comentários no código.

| Escopo | Descrição | Exemplo de Uso |
|--------|-----------|----------------|
| `comment` | Comentário genérico | Qualquer tipo de comentário |
| `comment.line` | Comentário de linha | `// comentário`, `# comentário` |
| `comment.line.double-slash` | Comentário com // | `// comentário C++/JS` |
| `comment.line.double-dash` | Comentário com -- | `-- comentário SQL/Lua` |
| `comment.line.number-sign` | Comentário com # | `# comentário Python/Shell` |
| `comment.line.percentage` | Comentário com % | `% comentário LaTeX/GABC` |
| `comment.block` | Comentário de bloco | `/* comentário */` |
| `comment.block.documentation` | Comentário de documentação | `/** JSDoc */`, `/// XML` |

---

## Constantes

Usados para valores constantes como números, caracteres especiais, booleanos.

| Escopo | Descrição | Exemplo de Uso |
|--------|-----------|----------------|
| `constant` | Constante genérica | Qualquer valor constante |
| `constant.numeric` | Número | `42`, `3.14`, `0xFF` |
| `constant.numeric.integer` | Número inteiro | `42`, `100` |
| `constant.numeric.float` | Número decimal | `3.14`, `2.718` |
| `constant.numeric.hex` | Número hexadecimal | `0xFF`, `0x1A2B` |
| `constant.numeric.octal` | Número octal | `0o755`, `0177` |
| `constant.numeric.binary` | Número binário | `0b1010`, `0b11110000` |
| `constant.character` | **Caractere literal** | `'a'`, notas GABC |
| `constant.character.escape` | Caractere de escape | `\n`, `\t`, `\\` |
| `constant.language` | Constante da linguagem | `true`, `false`, `null`, `nil` |
| `constant.language.boolean` | Booleano | `true`, `false` |
| `constant.language.null` | Nulo | `null`, `nil`, `None` |
| `constant.other` | Outras constantes | Símbolos, placeholders |
| `constant.regexp` | **Expressão regular** | Padrões regex, modifiers NABC |

**💡 Uso em GABC:**
- `constant.character` - Notas GABC (`[a-np]`, `[A-NP]`)
- `constant.regexp` - Modificadores de pitch NABC (`[SGM-><tilde>]`)

---

## Entidades

Usados para nomes de funções, classes, tipos, tags.

| Escopo | Descrição | Exemplo de Uso |
|--------|-----------|----------------|
| `entity` | Entidade genérica | Nome de algo definido |
| `entity.name` | Nome de entidade | Nome de função/classe |
| `entity.name.function` | Nome de função | `function foo()`, `def bar()` |
| `entity.name.type` | Nome de tipo | `class MyClass`, `struct Point` |
| `entity.name.class` | Nome de classe | `class MyClass` |
| `entity.name.interface` | Nome de interface | `interface IFoo` |
| `entity.name.struct` | Nome de struct | `struct Point` |
| `entity.name.enum` | Nome de enum | `enum Color` |
| `entity.name.trait` | Nome de trait | `trait Drawable` |
| `entity.name.namespace` | Nome de namespace | `namespace MyApp` |
| `entity.name.tag` | Nome de tag | `<div>`, `<h1>`, headers GABC |
| `entity.name.section` | Nome de seção | Títulos, seções |
| `entity.other` | Outras entidades | Atributos, propriedades |
| `entity.other.inherited-class` | Classe herdada | `extends BaseClass` |
| `entity.other.attribute-name` | Nome de atributo | Atributos HTML/XML |

**💡 Uso em GABC:**
- `entity.name.tag` - Headers, descritores NABC

---

## Palavras-chave

Usados para palavras-chave da linguagem.

| Escopo | Descrição | Exemplo de Uso |
|--------|-----------|----------------|
| `keyword` | Palavra-chave genérica | Qualquer keyword |
| `keyword.control` | **Controle de fluxo** | `if`, `else`, `for`, `while`, neumas NABC |
| `keyword.control.conditional` | Condicional | `if`, `else`, `switch`, `case` |
| `keyword.control.loop` | Loop | `for`, `while`, `do` |
| `keyword.control.return` | Retorno | `return`, `yield` |
| `keyword.control.import` | Importação | `import`, `from`, `require` |
| `keyword.control.export` | Exportação | `export`, `module.exports` |
| `keyword.control.flow` | Fluxo | `break`, `continue`, `goto` |
| `keyword.operator` | Operador | `+`, `-`, `*`, `/`, `&&`, `\|\|` |
| `keyword.operator.arithmetic` | Operador aritmético | `+`, `-`, `*`, `/` |
| `keyword.operator.logical` | Operador lógico | `&&`, `\|\|`, `!` |
| `keyword.operator.comparison` | Operador de comparação | `==`, `!=`, `<`, `>` |
| `keyword.operator.assignment` | Operador de atribuição | `=`, `+=`, `-=` |
| `keyword.other` | Outras keywords | Modificadores especiais |
| `keyword.declaration` | Declaração | `var`, `let`, `const`, `def` |

**💡 Uso em GABC:**
- `keyword.control` - Neumas NABC (vi, pu, ta, etc.)
- `keyword.control.bar` - Barras de separação

---

## Marcação (Markup)

Usados para linguagens de marcação como Markdown, HTML.

| Escopo | Descrição | Exemplo de Uso |
|--------|-----------|----------------|
| `markup.heading` | Cabeçalho | `# Título` em Markdown |
| `markup.bold` | Texto em negrito | `**bold**` em Markdown |
| `markup.italic` | Texto em itálico | `*italic*` em Markdown |
| `markup.underline` | Texto sublinhado | Texto com underline |
| `markup.strikethrough` | Texto tachado | `~~strikethrough~~` |
| `markup.quote` | Citação | `> quote` em Markdown |
| `markup.list` | Lista | `- item`, `1. item` |
| `markup.list.numbered` | Lista numerada | `1. item` |
| `markup.list.unnumbered` | Lista não numerada | `- item` |
| `markup.inline.raw` | Código inline | `` `code` `` em Markdown |
| `markup.raw` | Bloco de código | ` ``` code ``` ` |
| `markup.link` | Link | `[text](url)` |
| `markup.inserted` | Texto inserido | Diff: linhas adicionadas |
| `markup.deleted` | Texto deletado | Diff: linhas removidas |
| `markup.changed` | Texto modificado | Diff: linhas alteradas |

---

## Meta

Usados para informações meta sobre o código.

| Escopo | Descrição | Exemplo de Uso |
|--------|-----------|----------------|
| `meta` | Meta genérico | Contexto estrutural |
| `meta.class` | Definição de classe | Todo o bloco da classe |
| `meta.function` | Definição de função | Todo o bloco da função |
| `meta.method` | Definição de método | Todo o bloco do método |
| `meta.block` | Bloco de código | `{ ... }` |
| `meta.brace` | Chaves | `{`, `}` |
| `meta.bracket` | Colchetes | `[`, `]` |
| `meta.parens` | Parênteses | `(`, `)` |
| `meta.tag` | Tag completa | `<div>...</div>` |
| `meta.import` | Declaração de import | Linha inteira de import |
| `meta.preprocessor` | Preprocessador | `#include`, `#define` |
| `meta.declaration` | Declaração | Declaração de variável/função |
| `meta.embedded` | Código embutido | PHP em HTML, etc. |

**💡 Uso em GABC:**
- `meta.header` - Headers GABC
- `meta.notation` - Grupos de notação
- `meta.nabc` - Elementos NABC

---

## Armazenamento

Usados para tipos de dados e modificadores de armazenamento.

| Escopo | Descrição | Exemplo de Uso |
|--------|-----------|----------------|
| `storage` | Armazenamento genérico | Tipo de storage |
| `storage.type` | Tipo de dado | `int`, `string`, `void`, `class` |
| `storage.type.class` | Tipo classe | `class` |
| `storage.type.function` | Tipo função | `function`, `def` |
| `storage.type.primitive` | Tipo primitivo | `int`, `float`, `bool` |
| `storage.modifier` | Modificador | `public`, `private`, `static` |
| `storage.modifier.access` | Modificador de acesso | `public`, `private`, `protected` |
| `storage.modifier.static` | Modificador static | `static` |
| `storage.modifier.async` | Modificador async | `async`, `await` |

---

## Strings

Usados para strings e caracteres.

| Escopo | Descrição | Exemplo de Uso |
|--------|-----------|----------------|
| `string` | String genérica | Qualquer string |
| `string.quoted` | String entre aspas | `"text"`, `'text'` |
| `string.quoted.single` | String com aspas simples | `'text'` |
| `string.quoted.double` | String com aspas duplas | `"text"` |
| `string.quoted.triple` | String tripla | `"""text"""` |
| `string.unquoted` | String sem aspas | Texto livre |
| `string.interpolated` | String interpolada | `` `Hello ${name}` `` |
| `string.regexp` | String regex | `/pattern/` |
| `string.other` | Outras strings | Heredoc, raw strings |

**💡 Uso em GABC:**
- `string.unquoted` - Valores de headers
- `string.other` - Texto de tradução, lyrics

---

## Suporte

Usados para código de suporte fornecido pela linguagem ou framework.

| Escopo | Descrição | Exemplo de Uso |
|--------|-----------|----------------|
| `support` | Suporte genérico | Código da biblioteca |
| `support.function` | Função de suporte | `console.log()`, `print()` |
| `support.class` | Classe de suporte | Classes built-in |
| `support.type` | Tipo de suporte | Tipos built-in |
| `support.constant` | Constante de suporte | `Math.PI`, `Infinity` |
| `support.variable` | Variável de suporte | `window`, `document` |
| `support.module` | Módulo de suporte | Módulos built-in |
| `support.other` | Outro suporte | Outras APIs |

---

## Variáveis

Usados para variáveis, parâmetros, propriedades.

| Escopo | Descrição | Exemplo de Uso |
|--------|-----------|----------------|
| `variable` | Variável genérica | Qualquer variável |
| `variable.parameter` | **Parâmetro de função** | Parâmetros, modificadores GABC |
| `variable.parameter.function` | Parâmetro de função | `function foo(param)` |
| `variable.language` | Variável da linguagem | `this`, `self`, `super` |
| `variable.language.this` | This | `this` |
| `variable.language.super` | Super | `super` |
| `variable.other` | Outras variáveis | Variáveis customizadas |
| `variable.other.constant` | Constante variável | `const MY_CONST` |
| `variable.other.member` | Membro de classe | `this.property` |
| `variable.other.property` | Propriedade | `object.property` |
| `variable.other.readwrite` | Variável leitura/escrita | Variáveis mutáveis |
| `variable.other.readonly` | Variável apenas leitura | Variáveis imutáveis |

**💡 Uso em GABC:**
- `variable.parameter` - Modificadores de notas GABC (o, w, s, v, V, @, 0, 1, 2)
- `variable.parameter` - Acidentes (x, y, #)

---

## Inválido

Usados para código inválido ou depreciado.

| Escopo | Descrição | Exemplo de Uso |
|--------|-----------|----------------|
| `invalid` | Código inválido | Erro de sintaxe |
| `invalid.illegal` | Código ilegal | Sintaxe inválida |
| `invalid.deprecated` | Código depreciado | APIs antigas |
| `invalid.broken` | Código quebrado | Referências quebradas |

---

## Pontuação

Usados para pontuação e delimitadores.

| Escopo | Descrição | Exemplo de Uso |
|--------|-----------|----------------|
| `punctuation` | Pontuação genérica | Qualquer pontuação |
| `punctuation.definition` | Definição | Delimitadores de definição |
| `punctuation.definition.string` | Delimitador de string | `"`, `'` |
| `punctuation.definition.comment` | Delimitador de comentário | `//`, `/*`, `*/` |
| `punctuation.definition.tag` | Delimitador de tag | `<`, `>` |
| `punctuation.section` | Seção | Delimitadores de seção |
| `punctuation.section.embedded` | Seção embutida | `<?`, `?>` |
| `punctuation.separator` | Separador | `,`, `;`, `:` |
| `punctuation.separator.continuation` | Continuação | `\` no final da linha |
| `punctuation.terminator` | Terminador | `;` no final de statement |
| `punctuation.accessor` | Acessor | `.` em `object.property` |

**💡 Uso em GABC:**
- `punctuation.separator` - Pipes, vírgulas
- `punctuation.definition` - Delimitadores de notation

---

## 🎨 Mapeamento de Cores por Tema

Os escopos acima são mapeados para cores pelos temas do VS Code. Aqui estão as cores típicas:

### Dark+ (tema padrão escuro)
- `comment` → Verde acinzentado
- `constant.numeric` → Verde claro
- `constant.character` → Laranja
- `constant.regexp` → Vermelho escuro
- `keyword.control` → Roxo/Magenta
- `keyword.operator` → Cinza claro
- `entity.name.function` → Amarelo
- `entity.name.type` → Verde agua
- `entity.name.tag` → Azul
- `string` → Laranja avermelhado
- `variable.parameter` → Azul claro
- `invalid` → Vermelho com fundo

### Light+ (tema padrão claro)
- `comment` → Verde escuro
- `constant.numeric` → Verde escuro
- `constant.character` → Azul escuro
- `constant.regexp` → Vermelho
- `keyword.control` → Azul
- `keyword.operator` → Preto
- `entity.name.function` → Marrom
- `entity.name.type` → Verde escuro
- `entity.name.tag` → Azul escuro
- `string` → Vermelho
- `variable.parameter` → Azul claro
- `invalid` → Vermelho com fundo

---

## 📋 Escopos Usados em GABC/NABC

| Elemento | Escopo | Cor Típica (Dark+) |
|----------|--------|-------------------|
| **Notas GABC** | `constant.character` | 🟠 Laranja |
| **Neumas NABC** | `keyword.control` | 🟣 Roxo/Magenta |
| **Pitch modifiers NABC** | `constant.regexp` | 🔴 Vermelho escuro |
| **Modificadores GABC** | `variable.parameter` | 🔵 Azul claro |
| **Acidentes/Alterações** (x, y, #) | `entity.name.class` | 🟡 Amarelo |
| **Caracteres especiais** (<sp>) | `string.unquoted` | � Laranja avermelhado |
| **Fusão individual** (@) | `keyword.operator.fusion` | ⚪ Branco/Cinza |
| **Fusão coletiva** (@[]) | `entity.name.function.fusion` | 🟡 Amarelo |
| **Mudança de clave** (@) | `keyword.operator.clef` | ⚪ Branco/Cinza |
| **Nome de atributo** | `entity.other.attribute-name` | 🔵 Verde água/Ciano |
| **Valor de atributo** | `string.unquoted.attribute-value` | 🟠 Laranja avermelhado |
| **Separador atributo** (:) | `punctuation.separator.key-value` | ⚪ Branco/Cinza |
| Comentários | `comment.line.percentage` | 🟢 Verde acinzentado |
| Headers | `entity.name.tag` | 🔵 Azul |
| Strings (valores) | `string.unquoted` | 🟠 Laranja avermelhado |
| Números | `constant.numeric` | 🟢 Verde claro |
| Pontuação | `punctuation.*` | ⚪ Branco/Cinza |

### Atributos GABC (Estilo XML)

Os atributos GABC seguem um esquema similar a XML: `[nome:valor]`

```gabc
% Exemplo: [alt:texto com {chaves}]
Text(f[alt:crescendo]g[cs:forte])here()
       ^^^  ^^^^^^^^^
       |    └─ Valor (string, sem bracket matching)
       └────── Nome (entity, como em XML)
```

**Escopos de atributos:**
- `[` `]` → `punctuation.definition.attribute` (delimitadores)
- `nome` → `entity.other.attribute-name` (verde água, como atributos XML)
- `:` → `punctuation.separator.key-value` (separador)
- `valor` → `string.unquoted.attribute-value` + `constant.character.escape` (desativa bracket matching)

**Por que `constant.character.escape`?**
O VS Code não aplica bracket matching em escopos `constant.character.escape` porque trata o conteúdo como caracteres literais/escapados. Isso permite valores como `[ocba:1{]` sem warnings de brackets não pareados.

**Tipos de atributos suportados:**
- Above-lines: `alt`, `translation`, `nbc`, `ol`
- Braces: `ob`, `ub`, `ocb`, `ocba`
- Choral signs: `cs`, `cn`
- Numeric: `ll`, `oh`, `uh`
- Positional: `oll`, `ull`, `oslur`, `uslur`
- Verbatim TeX: `nv`, `gv`, `ev`
- Flags: `nocustos`

Ver [GABC_ATTRIBUTES_XML_HIGHLIGHTING.md](./GABC_ATTRIBUTES_XML_HIGHLIGHTING.md) para detalhes completos.

### Operador @ em GABC

O caractere `@` é usado em dois contextos diferentes no GABC, ambos com escopo `keyword.operator`:

#### 1. Fusão de Neumas

**Fusão individual** - Conecta notas sequencialmente:
```gabc
% @ como operador entre notas individuais
Fu(f@g@h)sion()
   ^ ^ operador (keyword.operator.fusion)
```

**Fusão coletiva** - Delimitadores de função:
```gabc
% @ como início de função de grupo
Col(@[fgh])lec(@[ijk])tive()
    ^^      ^^
    └─ entity.name.function.fusion (amarelo)
```

**Escopo:**
- Individual: `keyword.operator.fusion.gabc`
- Coletivo: `entity.name.function.fusion.gabc`

#### 2. Mudança de Clave

```gabc
% @ como operador de mudança de clave
Text(c4@c2) here(f3@cb4)
       ^          ^
       └─ keyword.operator.clef (branco/cinza)
```

**Escopo:** `keyword.operator.clef.gabc`

**Distinção:**
- **Fusão:** `@` aparece entre **notas musicais** (a-s, A-S)
- **Clave:** `@` aparece entre **identificadores de clave** (c1-c4, f3-f4, cb1-cb4)
- Ambos são operadores semanticamente corretos
- Contexto determina o tipo automaticamente

Ver [GABC_FUSIONS.md](./GABC_FUSIONS.md) para detalhes sobre fusões.

### Acidentes/Alterações

Acidentes musicais (alterações cromáticas) usam `entity.name.class`:

```gabc
% x=natural (bequadro), y=sharp (sustenido), #=sharp (sustenido)
Al(fxgyh#i)te(jxkyl#)ra(mxny)tions()
  ^^  ^^     ^^  ^^    ^^  ^
  └─ entity.name.class.alteration (amarelo)
```

**Escopo:** `entity.name.class.alteration.gabc`

**Por que `entity.name.class`?**
- Classes em linguagens OOP são destacadas em amarelo/dourado
- Acidentes modificam a "classe" da nota (natural, sustenido)
- Amarelo se destaca bem contra o laranja das notas
- Semântica: "nota `f` da classe `natural`", "nota `g` da classe `sharp`"

**Alterações suportadas:**
- `x` - Bequadro (natural) ♮
- `y` - Sustenido (sharp) ♯
- `#` - Sustenido (sharp) ♯ (alternativo)

### Caracteres Especiais (<sp>)

Conteúdo entre tags `<sp>...</sp>` usa `string.unquoted`:

```gabc
% Special characters for liturgical notation
Re<sp>R/</sp>spon(f)so<sp>V/</sp>rium()
   ^^^^^^^            ^^^^^^^
   └─ string.unquoted.special-character (laranja avermelhado)

% Latin ligatures
Sæ<sp>'ae</sp>cu(i)la() Pœ<sp>'oe</sp>ni(j)ten(k)ti(l)a()
   ^^^^^^^^^^              ^^^^^^^^^^
   └─ string.unquoted (laranja avermelhado)
```

**Escopo:** `string.unquoted.special-character.gabc`

**Por que `string.unquoted`?**
- Conteúdo é literalmente texto/string (códigos de caracteres)
- Não tem aspas, logo `unquoted` é apropriado
- Cor laranja avermelhada combina com outros valores de texto
- Tags `<sp>` e `</sp>` são `punctuation.definition.tag`

**Caracteres especiais suportados:**
- `R/` - Responsorium (℟)
- `V/` - Versus (℣)
- `A/` - Antiphona (A com círculo)
- `'ae` - Ligadura æ
- `'oe` - Ligadura œ

Ver documentação oficial do Gregorio para lista completa.

---

## 🔍 Como Testar Escopos

Para ver o escopo de um token específico no VS Code:

1. **Command Palette** (`Ctrl+Shift+P` ou `Cmd+Shift+P`)
2. Digite: `Developer: Inspect Editor Tokens and Scopes`
3. Clique em qualquer token no editor
4. Veja os escopos aplicados no painel

Ou use o atalho: `Ctrl+Shift+Alt+I` (Windows/Linux) ou `Cmd+Shift+Alt+I` (Mac)

---

## 📚 Referências

- [TextMate Language Grammars](https://macromates.com/manual/en/language_grammars)
- [VS Code Syntax Highlight Guide](https://code.visualstudio.com/api/language-extensions/syntax-highlight-guide)
- [Scope Naming Conventions](https://www.sublimetext.com/docs/scope_naming.html)
- [VS Code Theme Color Reference](https://code.visualstudio.com/api/references/theme-color)

---

## 💡 Dicas de Uso

1. **Seja específico**: Use o escopo mais específico possível (ex: `constant.character.pitch.lowercase.gabc` em vez de apenas `constant`)
2. **Hierarquia importa**: Escopos são hierárquicos - `constant.numeric.integer` herda estilização de `constant.numeric` e `constant`
3. **Teste em múltiplos temas**: Diferentes temas mapeiam escopos para cores diferentes
4. **Use convenções**: Siga as convenções do TextMate para melhor compatibilidade com temas existentes
5. **Documente**: Sempre adicione comentários explicando o propósito de cada escopo no `.tmLanguage.json`

---

**Última atualização:** 18 de outubro de 2025
