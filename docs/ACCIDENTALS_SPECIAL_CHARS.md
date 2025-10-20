# Acidentes e Caracteres Especiais - Novos Escopos

**Data:** 18 de outubro de 2025  
**Versão:** 1.3.0  
**Status:** ✅ Implementado

---

## 📋 Resumo das Mudanças

Dois elementos do GABC receberam novos escopos TextMate para melhor destaque visual:

1. **Acidentes/Alterações** (x, y, #) → `entity.name.class` (🟡 Amarelo)
2. **Caracteres especiais** (<sp>conteúdo</sp>) → `string.unquoted` (🟠 Laranja avermelhado)

---

## 🎵 Acidentes Musicais (Alterações)

### O que são Acidentes?

Acidentes ou alterações são símbolos que modificam a altura de uma nota:

- **`x`** - Bequadro (natural) ♮ - Cancela sustenido ou bemol anterior
- **`y`** - Sustenido (sharp) ♯ - Eleva a nota em um semitom
- **`#`** - Sustenido (sharp) ♯ - Forma alternativa

### Novo Escopo: `entity.name.class`

**Antes:** `variable.parameter.alteration.gabc` (🔵 Azul claro, apenas o acidente)  
**Depois:** `entity.name.class.alteration.gabc` (🟡 Amarelo, **nota + acidente juntos**)

### Sintaxe

**IMPORTANTE:** O escopo captura a **nota E o acidente juntos** como uma unidade:

```gabc
% Nota f com bequadro (fx capturado junto)
No(fx)ta()
   ^^
   └─ entity.name.class (f+x juntos em amarelo)

% Nota g com sustenido (gy capturado junto)
Su(gy)ste(h#)ni()do()
   ^^    ^^
   └─ entity.name.class (g+y e h+# em amarelo)

% Múltiplos acidentes - cada par nota+acidente é uma unidade
Se(fxgyh#ixjy)quên(kxlym#nxoy)cia()
   ^^^^^^ ^^^^      ^^^^^ ^^^^
   fx gy h# ix jy   kx ly m# nx oy
   └─ cada par nota+acidente em amarelo (entity.name.class)
```

### Exemplos Práticos

#### 1. Acidentes Básicos

```gabc
% Um acidente por nota
Be(fx)qua(gy)dro() e() sus(h#)te(ix)ni()do()
```

#### 2. Acidentes em Neumas Compostos

```gabc
% Podatus com acidentes
Po(fxgy)da(h#i)tus()

% Scandicus com acidentes
Scan(fxgyh#i)di(jxkylxm#)cus()
```

#### 3. Acidentes com Modificadores

```gabc
% Acidente + virga + mora
Com(fxv.)bi(gy~..)na(h#_')do()
   ^^^^     ^^^^^^    ^^^^^
   acidente + modificadores
```

#### 4. Acidentes em Fusões

```gabc
% Fusão individual com acidentes
Fu(fx@gy@h#)são() in(ix@jy@kx)di(ly@mx)vi(ny@ox)dual()

% Fusão coletiva com acidentes
Co(@[fxgyh#])le(@[ixjykxl#])ti(mx@[nyoxpy])va()
```

### Justificativa do Escopo

**Por que `entity.name.class`?**

1. **Semântica apropriada:**
   - Classes em OOP definem "tipos" ou "categorias"
   - Acidentes definem a "categoria cromática" da nota
   - Analogia: `f` (objeto) da classe `natural`, `g` da classe `sharp`

2. **Contraste visual:**
   - Notas: 🟠 Laranja (`constant.character`)
   - Acidentes: 🟡 Amarelo (`entity.name.class`)
   - Modificadores: 🔵 Azul claro (`variable.parameter`)
   - Cores distintas facilitam leitura

3. **Consistência com outras linguagens:**
   - Classes em Python, Java, C++: Amarelo
   - Tipos em TypeScript: Amarelo/dourado
   - Enums em Rust: Amarelo

### Comparação Visual

#### Dark+ Theme

```gabc
Al(fxgyh#i)te(jxkyl#)ra(mxny)tions()
   🟠   �🟡🟠     �🟡🟠
   fx gy h# i   jx ky l# (letra sem acidente)
   ^^^^^ ^^     ^^^^^ ^^     ^^^^
   │     │      │     │      │
   │     │      │     │      └── Pares nota+acidente (amarelo)
   │     │      │     └────────── Nota sem acidente (laranja)
   │     └─────────────────────── Nota sem acidente (laranja)
   └───────────────────────────── Pares nota+acidente (amarelo)
```

#### Light+ Theme

```gabc
Al(fxgyh#i)te(jxkyl#)ra(mxny)tions()
   🔵   �🟤🔵     �🟤🔵
   fx gy h# i   jx ky l# (letra sem acidente)
   ^^^^^ ^^     ^^^^^ ^^     ^^^^
   Pares nota+acidente (marrom/verde)
   Notas sem acidente (azul escuro)
```

**Nota importante:** Agora apenas os pares nota+acidente são capturados, não cada caractere isoladamente.

---

## 📝 Caracteres Especiais (<sp>)

### O que são Caracteres Especiais?

Tags `<sp>...</sp>` envolvem códigos que são renderizados como caracteres especiais na partitura:

- **Litúrgicos:** R/, V/, A/ (Responsorium, Versus, Antiphona)
- **Ligaduras:** 'ae, 'oe (æ, œ)
- **Outros:** Símbolos especiais do Gregorio

### Novo Escopo: `string.unquoted`

**Antes:** `constant.character.special.gabc` (🟠 Laranja)  
**Depois:** `string.unquoted.special-character.gabc` (🟠 Laranja avermelhado)

**Tags:** `punctuation.definition.tag.*.special.gabc` (⚪ Branco/Cinza)

### Sintaxe

```gabc
% Responsorium sign
Re<sp>R/</sp>spon(f)so(g)rium()
  ^^^^    ^^^^^ delimitadores (punctuation)
      ^^^^ conteúdo (string.unquoted)

% Versus sign
Ver<sp>V/</sp>sus(h)do(i)mi(j)ni()

% Ligaduras latinas
Sæ<sp>'ae</sp>cu(k)la() Pœ<sp>'oe</sp>ni(l)ten(m)ti(n)a()
```

### Exemplos Práticos

#### 1. Sinais Litúrgicos Básicos

```gabc
% Responsorium (℟)
Re<sp>R/</sp>spon(f)so(g)rium()

% Versus (℣)
Ver<sp>V/</sp>sus(h)do(i)mi(j)ni()

% Antiphona (Ⓐ)
An<sp>A/</sp>ti(k)pho(l)na()
```

#### 2. Ligaduras Latinas

```gabc
% æ (ae ligado)
Sæ<sp>'ae</sp>cu(m)la() sæ<sp>'ae</sp>cu(n)lo(o)rum()

% œ (oe ligado)
Pœ<sp>'oe</sp>na() cœ<sp>'oe</sp>li()
```

#### 3. Múltiplos Caracteres Especiais

```gabc
% Vários sinais em sequência
<sp>R/</sp>. In() prin<sp>'ae</sp>ci(f)pio() <sp>V/</sp>. In() il()lo() tem()po()re()
```

#### 4. Com Acidentes e Modificadores

```gabc
% Caracteres especiais + acidentes
Al<sp>R/</sp>le(fx)lu<sp>V/</sp>ia(gy) Dæ<sp>'ae</sp>o(h#)
```

### Estrutura de Highlight

```gabc
Text<sp>R/</sp>here()
    ^  ^  ^  ^  ^
    │  │  │  │  └──── Delimitador > fim (punctuation.definition.tag.end)
    │  │  │  └─────── Nome da tag 'sp' fim (entity.name.tag)
    │  │  └────────── Delimitador </ fim (punctuation.definition.tag.end)
    │  └───────────── Conteúdo R/ (string.unquoted)
    └──────────────── Delimitador < início (punctuation.definition.tag.begin)
       ^^
       └─────────── Nome da tag 'sp' início (entity.name.tag)
          ^
          └──────── Delimitador > início (punctuation.definition.tag.begin)
```

**Breakdown detalhado:**

| Parte | Texto | Escopo | Cor (Dark+) |
|-------|-------|--------|-------------|
| Abertura `<` | `<` | `punctuation.definition.tag.begin` | ⚪ Branco/Cinza |
| Nome da tag | `sp` | `entity.name.tag` | 🔵 **Azul claro** |
| Abertura `>` | `>` | `punctuation.definition.tag.begin` | ⚪ Branco/Cinza |
| Conteúdo | `R/` | `string.unquoted` | 🟠 Laranja avermelhado |
| Fechamento `</` | `</` | `punctuation.definition.tag.end` | ⚪ Branco/Cinza |
| Nome da tag | `sp` | `entity.name.tag` | 🔵 **Azul claro** |
| Fechamento `>` | `>` | `punctuation.definition.tag.end` | ⚪ Branco/Cinza |

### Justificativa do Escopo

**Por que `string.unquoted`?**

1. **Natureza do conteúdo:**
   - É literalmente texto (códigos de caracteres)
   - Não são elementos de sintaxe musical
   - Funcionam como "strings" de substituição

2. **Semântica de marcação:**
   - Similar a atributos HTML/XML sem aspas
   - Conteúdo entre tags de marcação
   - Não é código executável, é texto literal

3. **Consistência visual:**
   - Strings em outras linguagens: Laranja/vermelho
   - Valores de atributo GABC: `string.unquoted`
   - Mantém consistência no projeto

4. **Mudança do padrão:**
   - **Antes:** `constant.character.special` - Tratava como "caractere constante"
   - **Depois:** `string.unquoted` - Trata como "valor textual"
   - **Ganho:** Pattern mais genérico `.+` captura qualquer conteúdo

### Códigos Especiais Suportados

#### Sinais Litúrgicos

| Código | Significado | Símbolo |
|--------|-------------|---------|
| `R/` | Responsorium | ℟ |
| `V/` | Versus | ℣ |
| `A/` | Antiphona | Ⓐ |

#### Ligaduras Latinas

| Código | Resultado | Uso |
|--------|-----------|-----|
| `'ae` | æ | Sæcula, Ægypte |
| `'oe` | œ | Pœna, Cœlum |

#### Outros Caracteres

Consulte a [documentação oficial do Gregorio](https://gregorio-project.github.io/gabc/details/#special-characters) para lista completa.

---

## 🔧 Implementação TextMate

### 1. Acidentes (entity.name.class)

#### Pattern JSON

```json
"gabc-alterations": {
  "patterns": [
    {
      "name": "entity.name.class.alteration.gabc",
      "match": "[a-np-sA-NP-S][xy#]",
      "comment": "Alterations with pitch: gx (g+natural), fy (f+sharp), h# (h+sharp) - captures note+accidental together"
    }
  ]
}
```

**Pattern explicado:**
- `[a-np-sA-NP-S]` - Captura a **nota** (lowercase ou uppercase, excluindo 'o' e 'O' que são modificadores)
- `[xy#]` - Captura o **acidente** imediatamente após a nota
- **Resultado:** `fx`, `gy`, `h#` são capturados como uma unidade

#### Mudanças Realizadas

**Versão 1 (anterior):**
```json
"name": "variable.parameter.alteration.gabc",
"match": "[xy#]"
```
- Capturava apenas o acidente isolado
- Nota e acidente tinham cores diferentes

**Versão 2 (atual):**
```json
"name": "entity.name.class.alteration.gabc",
"match": "[a-np-sA-NP-S][xy#]"
```
- Captura **nota + acidente juntos**
- Ambos recebem a mesma cor (amarelo)
- Ordem de includes ajustada: `#gabc-alterations` ANTES de `#gabc-pitches`

### 2. Caracteres Especiais (string.unquoted)

#### Pattern JSON

```json
"special-characters": {
  "patterns": [
    {
      "name": "meta.special-character.gabc",
      "begin": "(<)(sp)(>)",
      "end": "(</)(sp)(>)",
      "beginCaptures": {
        "1": { "name": "punctuation.definition.tag.begin.gabc" },
        "2": { "name": "entity.name.tag.gabc" },
        "3": { "name": "punctuation.definition.tag.begin.gabc" }
      },
      "endCaptures": {
        "1": { "name": "punctuation.definition.tag.end.gabc" },
        "2": { "name": "entity.name.tag.gabc" },
        "3": { "name": "punctuation.definition.tag.end.gabc" }
      },
      "patterns": [
        {
          "name": "string.unquoted.special-character.gabc",
          "match": "[^<]+",
          "comment": "Content between <sp> tags (string.unquoted) - non-greedy, stops at <"
        }
      ],
      "comment": "Special characters: <sp>R/</sp>, <sp>'ae</sp> - content as string.unquoted"
    }
  ]
}
```

**Capture groups explicados:**

Tag de abertura `<sp>`:
- `begin: "(<)(sp)(>)"`
  - Grupo 1: `(<)` → `punctuation.definition.tag.begin` (delimitador `<`)
  - Grupo 2: `(sp)` → `entity.name.tag` (nome da tag em azul)
  - Grupo 3: `(>)` → `punctuation.definition.tag.begin` (delimitador `>`)

Tag de fechamento `</sp>`:
- `end: "(</)(sp)(>)"`
  - Grupo 1: `(</)` → `punctuation.definition.tag.end` (delimitador `</`)
  - Grupo 2: `(sp)` → `entity.name.tag` (nome da tag em azul)
  - Grupo 3: `(>)` → `punctuation.definition.tag.end` (delimitador `>`)

#### Mudanças Realizadas

**Versão 1 (tag inteira com um escopo):**
```json
"begin": "<sp>",
"end": "</sp>",
"beginCaptures": {
  "0": { "name": "punctuation.definition.tag.begin.special.gabc" }
},
"endCaptures": {
  "0": { "name": "punctuation.definition.tag.end.special.gabc" }
}
```
❌ **Problema:** Tag inteira (`<sp>`) com um único escopo, nome "sp" não destacado

**Versão 2 (separação de delimitadores e nome):**
```json
"begin": "(<)(sp)(>)",
"end": "(</)(sp)(>)",
"beginCaptures": {
  "1": { "name": "punctuation.definition.tag.begin.gabc" },
  "2": { "name": "entity.name.tag.gabc" },
  "3": { "name": "punctuation.definition.tag.begin.gabc" }
},
"endCaptures": {
  "1": { "name": "punctuation.definition.tag.end.gabc" },
  "2": { "name": "entity.name.tag.gabc" },
  "3": { "name": "punctuation.definition.tag.end.gabc" }
}
```
✅ **Solução:** Nome "sp" separado com `entity.name.tag` (azul), delimitadores `<`, `>`, `</`, `>` como punctuation (branco/cinza)

**Versão 3 (correção de vazamento):**
```json
"patterns": [
  {
    "name": "string.unquoted.special-character.gabc",
    "match": ".+",
    "comment": "Content between <sp> tags"
  }
]
```
❌ **Problema:** `.+` é muito ganancioso, pode capturar além do `</sp>` e causar vazamento de cor

**Versão 2 (corrigida):**
```json
"patterns": [
  {
    "name": "string.unquoted.special-character.gabc",
    "match": "[^<]+",
    "comment": "Content between <sp> tags - non-greedy, stops at <"
  }
]
```
✅ **Solução:** `[^<]+` captura qualquer caractere EXCETO `<`, parando antes do `</sp>` e evitando vazamento

**Diferenças:**
- ✅ Pattern não-ganancioso: `[^<]+` para antes do fechamento
- ✅ Evita vazamento de highlight para fora do `</sp>`
- ✅ Mais seguro e previsível
- ✅ Mantém funcionalidade de capturar qualquer conteúdo (R/, V/, 'ae, etc.)

### Por que o vazamento acontecia?

1. **Pattern `.+` (ganancioso):**
   - Captura "um ou mais de qualquer caractere"
   - Pode ultrapassar o `</sp>` se houver quebra de linha ou outros problemas
   - Regex ganancioso em `begin/end` pode causar comportamento imprevisível

2. **Pattern `[^<]+` (não-ganancioso):**
   - Captura "um ou mais caracteres QUE NÃO SEJAM `<`"
   - Para imediatamente quando encontra `<` do `</sp>`
   - Garante que não ultrapassa o delimitador de fechamento

3. **Teste de vazamento:**
   ```gabc
   % ANTES (com .+): vazamento após </sp>
   Re<sp>R/</sp>spon(f)so(g)rium()
                ^^^^^^^^^^^^^^^^^ (tudo fica laranja-avermelhado)
   
   % DEPOIS (com [^<]+): correto
   Re<sp>R/</sp>spon(f)so(g)rium()
      ^^^^^^^    ^^^^^^^^^^^^^^^^ (apenas R/ em laranja-avermelhado)
   ```

**Arquivo de teste criado:** `examples/sp-tag-test.gabc` (80+ linhas de testes de vazamento)

### Ordem de Precedência Crítica

Para que o padrão nota+acidente funcione corretamente, `#gabc-alterations` deve vir **ANTES** de `#gabc-pitches`:

```json
"gabc-snippet": {
  "patterns": [
    { "include": "#gabc-fusions" },
    { "include": "#gabc-alterations" },  // ← DEVE VIR ANTES
    { "include": "#gabc-pitches" },       // ← de gabc-pitches
    { "include": "#gabc-modifiers" },
    // ...
  ]
}
```

**Por quê?**
- Se `#gabc-pitches` vier primeiro, captura `f` em `fx` antes de `#gabc-alterations` poder capturar `fx` junto
- Pattern mais específico (`fx`) deve ter precedência sobre pattern genérico (`f`)
- Mesma lógica se aplica dentro de `gabc-fusions` coletivas

---

## 🎨 Mapeamento de Cores

### Dark+ Theme (Padrão VS Code Escuro)

| Elemento | Escopo | Cor |
|----------|--------|-----|
| Nota sem acidente | `constant.character` | 🟠 Laranja (#CE9178) |
| **Nota + Acidente** | `entity.name.class` | 🟡 **Amarelo** (#4EC9B0) |
| Modificador | `variable.parameter` | 🔵 Azul claro (#9CDCFE) |
| <sp> conteúdo | `string.unquoted` | 🟠 Laranja avermelhado (#CE9178) |
| <sp> tags | `punctuation.definition.tag` | ⚪ Branco/Cinza (#D4D4D4) |

### Light+ Theme (Padrão VS Code Claro)

| Elemento | Escopo | Cor |
|----------|--------|-----|
| Nota sem acidente | `constant.character` | 🔵 Azul escuro (#0000FF) |
| **Nota + Acidente** | `entity.name.class` | 🟤 **Marrom/Verde** (#267F99) |
| Modificador | `variable.parameter` | 🔵 Azul claro (#001080) |
| <sp> conteúdo | `string.unquoted` | 🔴 Vermelho (#A31515) |
| <sp> tags | `punctuation.definition.tag` | ⚫ Preto (#000000) |

---

## 📊 Impacto da Mudança

### Arquivos Modificados

1. **`syntaxes/gabc.tmLanguage.json`**
   - Linha 595: `gabc-alterations` → `entity.name.class.alteration.gabc`
   - Linhas 883-908: `special-characters` → `string.unquoted.special-character.gabc`

2. **`examples/syntax-showcase.gabc`**
   - Linhas 103-113: Nova seção GABC SPECIAL CHARACTERS
   - 10 exemplos demonstrando R/, V/, A/, 'ae, 'oe

3. **`examples/accidentals-special-chars-test.gabc`** (NOVO - 130 linhas)
   - Arquivo dedicado para testes
   - 50+ exemplos de acidentes
   - 20+ exemplos de caracteres especiais
   - Comparações lado a lado
   - Edge cases

4. **`docs/TEXTMATE_SCOPES_REFERENCE.md`**
   - Linha 332: Atualizada tabela de escopos
   - Linhas 425-484: Novas seções explicativas (60 linhas)

5. **`docs/ACCIDENTALS_SPECIAL_CHARS.md`** (NOVO - este arquivo)
   - Documentação completa (350+ linhas)
   - Exemplos práticos
   - Justificativas técnicas
   - Guia de implementação

### Compatibilidade

- ✅ **Sem breaking changes** - Apenas muda cores, sintaxe permanece
- ✅ **Retrocompatível** - Arquivos GABC antigos continuam funcionando
- ✅ **Extensível** - Pattern `.+` suporta novos caracteres especiais
- ✅ **Temas** - Funciona em todos os temas do VS Code

---

## 🧪 Testes

### Arquivo de Teste

**Criado:** `examples/accidentals-special-chars-test.gabc`

**Conteúdo:**
- ✅ 50+ exemplos de acidentes (x, y, #)
- ✅ 20+ exemplos de caracteres especiais (<sp>)
- ✅ Combinações: acidentes + especiais
- ✅ Acidentes em fusões, neumas, com modificadores
- ✅ Múltiplos caracteres especiais consecutivos
- ✅ Edge cases (tags vazias, nested, etc.)
- ✅ Comparações visuais de escopos

### Arquivo Showcase

**Atualizado:** `examples/syntax-showcase.gabc` (linhas 103-113)

**Nova seção:**
```gabc
% === GABC SPECIAL CHARACTERS ===

% Special characters with <sp> tags (content as string.unquoted)
Re<sp>R/</sp>spon(f)so<sp>V/</sp>rium() Al<sp>A/</sp>le(g)lu(h)ia()

% Latin ligatures
Sæ<sp>'ae</sp>cu(i)la() Pœ<sp>'oe</sp>ni(j)ten(k)ti(l)a()

% Multiple special chars
Mix<sp>R/</sp>ed() <sp>V/</sp>with() <sp>'ae</sp>text() <sp>'oe</sp>here()
```

### Verificação Manual

1. Abra `examples/accidentals-special-chars-test.gabc` no VS Code
2. Verifique cores dos acidentes:
   - `x`, `y`, `#` devem estar em **amarelo** (entity.name.class)
3. Verifique caracteres especiais:
   - Conteúdo de `<sp>R/</sp>` deve estar em **laranja avermelhado** (string.unquoted)
   - Tags `<sp>` e `</sp>` devem estar em **branco/cinza** (punctuation)
4. Use `Ctrl+Shift+Alt+I` para inspecionar escopos:
   - Acidentes: `entity.name.class.alteration.gabc`
   - <sp> conteúdo: `string.unquoted.special-character.gabc`
   - <sp> tags: `punctuation.definition.tag.*.special.gabc`

---

## ✨ Benefícios

### Para Acidentes (entity.name.class)

1. ✅ **Contraste visual melhorado** - Amarelo vs laranja (notas)
2. ✅ **Semântica apropriada** - "Classe" da nota (natural/sharp)
3. ✅ **Facilita identificação** - Acidentes mais visíveis no código
4. ✅ **Consistência** - Segue padrão de outras linguagens (classes em amarelo)

### Para Caracteres Especiais (string.unquoted)

1. ✅ **Semântica correta** - Conteúdo é texto/string literal
2. ✅ **Extensibilidade** - Pattern `.+` suporta qualquer caractere futuro
3. ✅ **Consistência** - Alinhado com outros valores textuais do GABC
4. ✅ **Separação clara** - Tags (punctuation) vs conteúdo (string)

---

## 🎯 Casos de Uso

### 1. Composição Musical

```gabc
% Melodia com acidentes cromáticos
Chro(fx)ma(gy)tic() me(h#)lo(ix)dy() here(jy)
```

### 2. Textos Litúrgicos

```gabc
% Responsorium com ligaduras
<sp>R/</sp>. Dæ<sp>'ae</sp>us() me()us()

<sp>V/</sp>. Cœ<sp>'oe</sp>li() e()nar()rant()
```

### 3. Música Complexa

```gabc
% Combinando tudo
<sp>R/</sp>. Glo(fxgyh#)ri(fx@gy@h#)a() in() ex<sp>'ae</sp>cel(ijk)sis() <sp>V/</sp>. Dæ<sp>'oe</sp>o(lx.my..n#')
```

---

## 📚 Referências

- [Gregorio - Special Characters](https://gregorio-project.github.io/gabc/details/#special-characters)
- [Gregorio - Alterations](https://gregorio-project.github.io/gabc/details/#alterations)
- [TextMate - Scope Naming](https://www.sublimetext.com/docs/scope_naming.html)
- [VS Code - Semantic Highlighting](https://code.visualstudio.com/api/language-extensions/semantic-highlight-guide)

### Documentação Relacionada

- [TEXTMATE_SCOPES_REFERENCE.md](./TEXTMATE_SCOPES_REFERENCE.md) - Referência completa de escopos
- [GABC_ATTRIBUTES_XML_HIGHLIGHTING.md](./GABC_ATTRIBUTES_XML_HIGHLIGHTING.md) - Atributos XML
- [GABC_FUSIONS.md](./GABC_FUSIONS.md) - Fusões de neumas
- [CLEF_CHANGES_OPERATOR.md](./CLEF_CHANGES_OPERATOR.md) - Mudanças de clave

---

## 💡 Próximos Passos

- ✅ Implementação concluída
- ✅ Testes criados (130 linhas)
- ✅ Documentação completa (350+ linhas)
- ✅ Exemplos em showcase
- ⏳ **Pendente:** Teste manual no VS Code
- ⏳ **Pendente:** Validação em múltiplos temas
- ⏳ **Pendente:** Feedback de usuários

---

**Escopos implementados:**
- `entity.name.class.alteration.gabc` (Acidentes)
- `string.unquoted.special-character.gabc` (Caracteres especiais)

**Versão:** 1.3.0  
**Data:** 18 de outubro de 2025  
**Status:** ✅ Implementado e documentado
