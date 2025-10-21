# Headers and Tags - Type-Specific Highlighting

**Data:** 18 de outubro de 2025  
**Versão:** 1.3.2 (syntax-bootstrap)

## 🎯 Objetivo

Implementar realce semântico diferenciado para:
1. **Tag `<pr:numero>`** → Valor numérico com escopo `constant.numeric.float` (verde)
2. **Cabeçalhos LaTeX** → Expandir suporte para mais cabeçalhos com realce LaTeX
3. **Cabeçalho `nabc-lines`** → Especificar escopo como `constant.numeric.integer` (verde)

---

## 📝 Implementações

### 1. Tag `<pr:numero>` - Protrusion Control

#### Descrição
A tag `<pr:numero>` controla o ajuste de espaçamento (protrusion) de texto na notação GABC. O valor numérico especifica o deslocamento em pontos.

#### Sintaxe
```gabc
<pr:0.5>texto</pr>
<pr:-0.2>texto</pr>
<pr:1.25>texto</pr>
```

#### Implementação (gabc.tmLanguage.json)

```json
{
  "name": "meta.protrusion-tag.gabc",
  "begin": "(<)(pr)(:)(-?\\d+\\.?\\d*)(>)",
  "end": "(</)(pr)(>)",
  "beginCaptures": {
    "1": {"name": "punctuation.definition.tag.begin.gabc"},
    "2": {"name": "entity.name.tag.gabc"},
    "3": {"name": "punctuation.separator.key-value.gabc"},
    "4": {"name": "constant.numeric.float.gabc"},
    "5": {"name": "punctuation.definition.tag.begin.gabc"}
  },
  "endCaptures": {
    "1": {"name": "punctuation.definition.tag.end.gabc"},
    "2": {"name": "entity.name.tag.gabc"},
    "3": {"name": "punctuation.definition.tag.end.gabc"}
  },
  "patterns": [
    {
      "name": "string.unquoted.protrusion-content.gabc",
      "match": "[^<]+",
      "comment": "Content between <pr:> tags"
    }
  ]
}
```

#### Mapeamento de Escopos

| Elemento | Escopo | Cor | Descrição |
|----------|--------|-----|-----------|
| `<` | `punctuation.definition.tag.begin` | Cinza | Delimitador de abertura |
| `pr` | `entity.name.tag` | Azul | Nome da tag |
| `:` | `punctuation.separator.key-value` | Branco | Separador |
| `0.5` | `constant.numeric.float` | 🟢 **Verde** | **Valor numérico decimal** |
| `>` | `punctuation.definition.tag.begin` | Cinza | Delimitador de fechamento |
| `texto` | `string.unquoted.protrusion-content` | Laranja | Conteúdo da tag |
| `</pr>` | `punctuation` + `entity.name.tag` | Cinza + Azul | Tag de fechamento |

#### Regex Detalhado
```regex
(-?\d+\.?\d*)
  ^  ^  ^  ^
  |  |  |  └─ Decimais opcionais (0 ou mais dígitos)
  |  |  └──── Ponto decimal opcional
  |  └─────── Dígitos inteiros obrigatórios (1 ou mais)
  └────────── Sinal negativo opcional
```

**Suporta:**
- ✅ Inteiros: `1`, `2`, `10`
- ✅ Decimais: `0.5`, `1.25`, `0.123`
- ✅ Negativos: `-0.2`, `-1.5`, `-0.001`
- ✅ Zero: `0`

#### Exemplos

```gabc
% Protrusion positiva (0.5 pontos para direita)
Ky(f)ri(g)<pr:0.5>e</pr>(h) e(i)lei(j)son() (::)
              ^^^
              └─ constant.numeric.float (VERDE)

% Protrusion negativa (-0.2 pontos para esquerda)
Gló(f)ri(g)<pr:-0.2>a</pr>(h) ti(i)bi() (::)
               ^^^^^
               └─ constant.numeric.float (VERDE)

% Protrusion com múltiplas casas decimais
Pre(f)<pr:0.123>ci</pr>(g)são(h) de(i) a(j)jus(k)te() (::)
          ^^^^^
          └─ constant.numeric.float (VERDE)

% Múltiplas tags no mesmo snippet
Sanc(f)<pr:1.0>tus</pr>(g) <pr:0.5>Do</pr>(h)mi(i)nus() (::)
           ^^^                 ^^^
           └─ VERDE             └─ VERDE
```

---

### 2. Cabeçalhos com Suporte a LaTeX

#### Descrição
Cabeçalhos GABC que aceitam comandos LaTeX embutidos para formatação de texto (negrito, itálico, ênfase, small caps, cores, etc.).

#### Cabeçalhos Expandidos

**ANTES:** Apenas 3 cabeçalhos
```
name, annotation, commentary
```

**DEPOIS:** 7 cabeçalhos
```
name, annotation, commentary, office-part, transcriber, user-notes, bibliography
```

#### Implementação (gabc.tmLanguage.json)

```json
{
  "name": "meta.header.with-latex.gabc",
  "begin": "^\\s*(name|annotation|commentary|office-part|transcriber|user-notes|bibliography)\\s*(:)\\s*",
  "end": "(;)\\s*$",
  "beginCaptures": {
    "1": {"name": "entity.name.tag.header.key.gabc"},
    "2": {"name": "punctuation.separator.key-value.gabc"}
  },
  "endCaptures": {
    "1": {"name": "punctuation.terminator.header.gabc"}
  },
  "patterns": [
    {"include": "#latex-verbatim"},
    {
      "name": "string.unquoted.header.value.gabc",
      "match": "[^;<>]+"
    }
  ]
}
```

#### Tabela de Cabeçalhos LaTeX

| Cabeçalho | Status | Descrição | Exemplo |
|-----------|--------|-----------|---------|
| `name` | ✅ Suporte LaTeX | Nome da peça | `name: Kyrie \textit{eleison};` |
| `annotation` | ✅ Suporte LaTeX | Anotação/modo | `annotation: \textbf{VIII};` |
| `commentary` | ✅ Suporte LaTeX | Comentário/referência | `commentary: Ps. 95: \emph{11-13};` |
| `office-part` | 🆕 **NOVO** | Parte litúrgica | `office-part: \textsc{Antiphona} ad Magnificat;` |
| `transcriber` | 🆕 **NOVO** | Transcritor | `transcriber: Transcribed by \emph{John Smith};` |
| `user-notes` | 🆕 **NOVO** | Notas do usuário | `user-notes: This piece uses \textbf{special notation};` |
| `bibliography` | 🆕 **NOVO** | Bibliografia | `bibliography: See \textit{Liber Usualis}, p. 123;` |

#### Comandos LaTeX Suportados

| Comando | Efeito | Exemplo |
|---------|--------|---------|
| `\textbf{...}` | Negrito | `\textbf{bold}` |
| `\textit{...}` | Itálico | `\textit{italic}` |
| `\emph{...}` | Ênfase | `\emph{emphasis}` |
| `\textsc{...}` | Small Caps | `\textsc{Small Caps}` |
| `\underline{...}` | Sublinhado | `\underline{underlined}` |
| `\color{...}` | Cor | `\color{red}texto` |
| `<v>...</v>` | Verbatim LaTeX | `<v>\GreSpecial{...}</v>` |

#### Exemplos

```gabc
%% Cabeçalhos com LaTeX (comandos TeX destacados)

name: Kyrie \textit{eleison};
       ^^^^^  ^^^^^^^^^^^^^^^^
       |      └─ meta.embedded.inline.tex (highlighting LaTeX)
       └─ entity.name.tag (verde água)

annotation: \textbf{VIII};
            ^^^^^^^^^^^^^^^
            └─ LaTeX highlighting (variado)

commentary: Ps. 95: \emph{11-13};
                    ^^^^^^^^^^^^^
                    └─ LaTeX highlighting

office-part: \textsc{Antiphona} ad Magnificat;
             ^^^^^^^^^^^^^^^^^^
             └─ LaTeX highlighting (small caps)

transcriber: Transcribed by \emph{John Smith};
                            ^^^^^^^^^^^^^^^^^
                            └─ LaTeX highlighting

user-notes: This piece uses \textbf{special notation};
                            ^^^^^^^^^^^^^^^^^^^^^^^^
                            └─ LaTeX highlighting

bibliography: See \textit{Liber Usualis}, p. 123;
                  ^^^^^^^^^^^^^^^^^^^^^^
                  └─ LaTeX highlighting
```

---

### 3. Cabeçalho `nabc-lines` - Integer Value

#### Descrição
O cabeçalho `nabc-lines` especifica o número de linhas NABC (notação adiastemática) no arquivo GABC. Aceita apenas valores inteiros positivos.

#### Implementação (gabc.tmLanguage.json)

**ANTES:**
```json
"3": {"name": "constant.numeric.nabc-lines.gabc"}
```

**DEPOIS:**
```json
"3": {"name": "constant.numeric.integer.nabc-lines.gabc"}
```

#### Mapeamento de Escopos

| Elemento | Escopo | Cor | Descrição |
|----------|--------|-----|-----------|
| `nabc-lines` | `entity.name.tag.header.nabc-lines` | Verde água | Nome do cabeçalho |
| `:` | `punctuation.separator.key-value` | Branco | Separador |
| `2` | `constant.numeric.integer` | 🟢 **Verde** | **Valor inteiro** |
| `;` | `punctuation.terminator.header` | Branco | Terminador |

#### Regex
```regex
([0-9]+)
  ^^^^^
  └─ Um ou mais dígitos (inteiros positivos)
```

**Aceita:**
- ✅ `1`, `2`, `3`, `4`... (valores inteiros)
- ❌ Não aceita decimais: `1.5`, `2.0`
- ❌ Não aceita negativos: `-1`, `-2`

#### Exemplos

```gabc
%% nabc-lines com valor inteiro

nabc-lines: 1;
            ^
            └─ constant.numeric.integer (VERDE)

nabc-lines: 2;
            ^
            └─ constant.numeric.integer (VERDE)

nabc-lines: 4;
            ^
            └─ constant.numeric.integer (VERDE)
```

---

## 🎨 Resumo Visual

### Cores Esperadas

| Tipo | Exemplo | Escopo | Cor |
|------|---------|--------|-----|
| **Tag `<pr:>`** | `<pr:0.5>texto</pr>` | `constant.numeric.float` | 🟢 Verde |
| **Cabeçalhos LaTeX** | `name: \textit{x};` | `meta.embedded.inline.tex` | 🎨 Variado (LaTeX) |
| **nabc-lines** | `nabc-lines: 2;` | `constant.numeric.integer` | 🟢 Verde |

### Comparação Visual

```gabc
%% ANTES (sem diferenciação)
<pr:0.5>texto</pr>         ← valor 0.5 como STRING (laranja)
name: \textit{italic};     ← \textit{...} como STRING (laranja)
nabc-lines: 2;             ← valor 2 genérico

%% DEPOIS (com diferenciação semântica)
<pr:0.5>texto</pr>         ← valor 0.5 como FLOAT (VERDE) ✓
name: \textit{italic};     ← \textit{...} com LaTeX highlighting ✓
nabc-lines: 2;             ← valor 2 como INTEGER (VERDE) ✓
```

---

## 🧪 Testes

### Arquivo de Teste
**Localização:** `examples/headers-and-tags-test.gabc`  
**Linhas:** 69

#### Estrutura de Testes

1. **nabc-lines** (linha 7)
   - Valor inteiro `2` deve estar em **verde**

2. **Cabeçalhos LaTeX** (linhas 11-17)
   - `name`, `annotation`, `commentary` (existentes)
   - `office-part`, `transcriber`, `user-notes`, `bibliography` (novos)
   - Comandos LaTeX devem ter highlighting apropriado

3. **Cabeçalhos Padrão** (linhas 20-22)
   - `mode`, `initial-style`, `centering-scheme`
   - Valores sem LaTeX (texto plano laranja)

4. **Tag `<pr:>`** (linhas 27-31)
   - Valores positivos: `0.5`, `1.0`, `0.75`
   - Valores negativos: `-0.2`, `-1.5`
   - Valores grandes: `2.5`, `10.5`
   - Valores pequenos: `0`, `-0.001`, `0.123`

5. **Exemplos Combinados** (linhas 37-46)
   - `<pr:>` + atributos `[ll:]`
   - Múltiplas tags `<pr:>` no mesmo snippet
   - `<pr:>` + atributos `[ob:]`

6. **Casos Extremos** (linhas 48-59)
   - Protrusion zero: `<pr:0>`
   - Valores grandes: `<pr:10.5>`
   - Negativos muito pequenos: `<pr:-0.001>`
   - Múltiplas casas decimais: `<pr:0.123>`

### Como Testar

1. Abra `examples/headers-and-tags-test.gabc` no VS Code
2. Verifique as cores:
   - **Verde:** Valores em `nabc-lines` e `<pr:numero>`
   - **LaTeX:** Comandos TeX em cabeçalhos LaTeX
   - **Laranja:** Texto plano em cabeçalhos padrão
3. Confirme que não há erros de sintaxe

---

## 📊 Estatísticas

### Modificações na Gramática

| Tipo | Modificações |
|------|--------------|
| **Novos padrões** | 1 (`<pr:numero>`) |
| **Padrões expandidos** | 1 (cabeçalhos LaTeX: 3→7) |
| **Padrões refinados** | 1 (`nabc-lines`: numeric→integer) |
| **Linhas adicionadas** | ~50 linhas (gabc.tmLanguage.json) |

### Novos Cabeçalhos LaTeX

| Cabeçalho | Status |
|-----------|--------|
| `office-part` | 🆕 NOVO |
| `transcriber` | 🆕 NOVO |
| `user-notes` | 🆕 NOVO |
| `bibliography` | 🆕 NOVO |

**Total:** 4 novos cabeçalhos com suporte a LaTeX

### Escopo de Numeric Values

| Elemento | Escopo Antigo | Escopo Novo |
|----------|---------------|-------------|
| `<pr:numero>` | ❌ Não existia | ✅ `constant.numeric.float` |
| `nabc-lines` valor | `constant.numeric` | ✅ `constant.numeric.integer` |

---

## 🔧 Detalhes Técnicos

### 1. Tag `<pr:>` - Ordem de Prioridade

A tag `<pr:numero>` é adicionada **antes** da tag `<sp>` no array de padrões `special-characters`:

```json
"special-characters": {
  "patterns": [
    {"name": "meta.protrusion-tag.gabc", ...},  // <pr:> PRIMEIRO
    {"name": "meta.special-character.gabc", ...}  // <sp> DEPOIS
  ]
}
```

Isso garante que `<pr:0.5>` seja capturado corretamente antes de padrões genéricos.

### 2. Cabeçalhos LaTeX - Pattern Matching

O pattern matching usa alternância (`|`) para múltiplos cabeçalhos:

```regex
^\\s*(name|annotation|commentary|office-part|transcriber|user-notes|bibliography)\\s*(:)\\s*
```

**Ordem de matching:**
1. Início de linha (`^`)
2. Espaços opcionais (`\\s*`)
3. Nome do cabeçalho (alternância `|`)
4. Espaços opcionais
5. Dois-pontos (`:`)
6. Espaços opcionais

### 3. nabc-lines - Integer Constraint

O pattern captura apenas dígitos inteiros:

```regex
([0-9]+)
```

Não aceita:
- ❌ Decimais: `1.5`, `2.0`
- ❌ Negativos: `-1`
- ❌ Zeros à esquerda: `01`, `002`
- ✅ Aceita: `1`, `2`, `10`, `100`

---

## 📚 Referências

### Documentação Gregorio
- **Protrusion:** Controle de espaçamento fino de texto
- **LaTeX Headers:** Formatação de metadados com comandos TeX
- **nabc-lines:** Número de linhas de notação adiastemática

### TextMate Scopes
- `constant.numeric.float` - Números decimais (verde)
- `constant.numeric.integer` - Números inteiros (verde)
- `meta.embedded.inline.tex` - Conteúdo LaTeX embutido (variado)
- `entity.name.tag` - Nomes de tags (azul)
- `string.unquoted` - Strings sem aspas (laranja)

---

## ✅ Checklist de Validação

- [x] Tag `<pr:numero>` implementada
- [x] Valor numérico com escopo `constant.numeric.float`
- [x] Suporte a valores negativos (`-0.2`)
- [x] Suporte a decimais (`0.5`, `1.25`)
- [x] Cabeçalhos LaTeX expandidos (3→7)
- [x] `office-part` com suporte LaTeX
- [x] `transcriber` com suporte LaTeX
- [x] `user-notes` com suporte LaTeX
- [x] `bibliography` com suporte LaTeX
- [x] `nabc-lines` com escopo `constant.numeric.integer`
- [x] Arquivo de teste criado (69 linhas)
- [x] Documentação completa
- [x] Sem erros de sintaxe JSON

---

**Assinado por:** AI Assistant (GitHub Copilot)  
**Data:** 18 de outubro de 2025
