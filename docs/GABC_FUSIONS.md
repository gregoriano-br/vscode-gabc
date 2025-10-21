# GABC Neume Fusions - Syntax Highlighting

## 📋 Visão Geral

A notação GABC suporta dois tipos de fusão de neumas usando o caractere `@`:

1. **Fusão Individual** - Conecta notas sequencialmente: `f@g@h`
2. **Fusão Coletiva** - Estilo função com grupo entre colchetes: `@[fgh]`

## 🎨 Esquema de Cores

### 1. Fusão Individual: `f@g@h`

O `@` atua como **operador** que conecta notas individuais.

```gabc
f@g@h
 ^ ^
 operador (keyword.operator)
```

**Escopo TextMate:** `keyword.operator.fusion.gabc`

**Aparência típica:**
- **Dark+:** ⚪ Branco/Cinza claro
- **Light+:** ⚪ Preto

**Padrão regex:** `@(?!\[)` - Captura `@` que NÃO é seguido por `[`

### 2. Fusão Coletiva: `@[fgh]`

O `@[` e `]` atuam como **delimitadores de função**, similar a uma chamada de função.

```gabc
@[fgh]
^^   ^
||   └─ fim da função (entity.name.function)
|└───── início da função (entity.name.function)
└────── operador de fusão
```

**Escopo TextMate:** 
- Delimitadores: `entity.name.function.fusion.gabc`
- Conteúdo: Herda escopos de notas, modificadores, acidentes

**Aparência típica:**
- **Dark+:** 🟡 Amarelo
- **Light+:** 🟤 Marrom

**Padrão:** Region começando com `@[` e terminando em `]`

## 📚 Exemplos

### Fusões Individuais

```gabc
% Básico: três notas fundidas
Fu(f@g@h)sion()

% Com modificadores: virga, quilisma
Mo(f@gv@h)di(i@jwk@l)fiers()

% Com acidentes: natural, sustenido
Ac(fx@g@h#)ci(jx@kl@m#)dentals()

% Longo: múltiplas notas
Long(a@b@c@d@e@f@g@h)chain()

% Com uppercase (inclinatum)
In(F@G@H)cli(I@J@K)na(L@M@N)tum()
```

### Fusões Coletivas

```gabc
% Básico: grupo de três notas
Col(@[fgh])lec(@[ijk])tive()

% Com modificadores dentro do grupo
Mo(@[fvgwhs])di(@[ijkvlw])fiers()

% Com acidentes dentro do grupo
Ac(@[fxghy])ci(@[ixjyl#])dentals()

% Grupos maiores
Large(@[abcdefgh])group(@[ijklmnop])test()

% Com uppercase
In(@[FGH])cli(@[IJK])na(@[LMN])tum()
```

### Fusões Mistas

```gabc
% Individual + coletiva
Mix(@[abc]@d@e)ed() se(f@g@[hij])quen(k@[lmn]@o)ces()

% Múltiplas coletivas
Multi(@[abc]@[def]@[ghi])ple()

% Coletiva + individual + coletiva
Com(@[ab]@c@d@[ef])plex()

% Com modificadores mistos
Mod(f@gv@[hivjwk]@lvmv)ifiers()

% Com acidentes mistos
Acc(fx@g@[hxiy]@j#)iden(k@[lxm]@ny)tals()
```

### Casos Complexos

```gabc
% Tudo junto: fusões + modificadores + acidentes + ritmo
All(fx@gv'@[hivjw]@kv'@l#')to(m'@n@[opvqw]@r'')ge(s@tvv@[uvw]@x')ther()

% Fusões com episema horizontal
Epi(f_@g_@h_)se(i@[j_k_l_]@m_)ma()

% Fusões com mora
Mo(f.@g..@h.)ra() and(@[f.g..h.])fu(i.@j@k.)sion()

% Fusões em scandicus/climacus
Scan(f@g@h@i)di() cli(m@l@k@j)ma()cus()
```

## 🔧 Implementação TextMate

### Estrutura JSON

```json
"gabc-fusions": {
  "patterns": [
    {
      "name": "meta.fusion.collective.gabc",
      "begin": "@\\[",
      "end": "\\]",
      "beginCaptures": {
        "0": { "name": "entity.name.function.fusion.gabc" }
      },
      "endCaptures": {
        "0": { "name": "entity.name.function.fusion.gabc" }
      },
      "patterns": [
        { "include": "#gabc-pitches" },
        { "include": "#gabc-modifiers" },
        { "include": "#gabc-alterations" }
      ],
      "comment": "Collective fusion: @[fgh]"
    },
    {
      "name": "keyword.operator.fusion.gabc",
      "match": "@(?!\\[)",
      "comment": "Individual fusion: f@g@h"
    }
  ]
}
```

### Ordem de Precedência

É crucial que `gabc-fusions` seja incluído **ANTES** de `gabc-pitches` no `gabc-snippet`:

```json
"gabc-snippet": {
  "patterns": [
    { "include": "#gabc-fusions" },      // ← PRIMEIRO
    { "include": "#gabc-pitches" },
    { "include": "#gabc-modifiers" },
    // ...
  ]
}
```

**Por quê?**
- Fusões coletivas precisam capturar `@[` antes que `@` seja interpretado como operador individual
- O padrão de fusão individual usa negative lookahead `(?!\[)` para evitar capturar `@[`

### Pattern Matching

#### Fusão Individual: `@(?!\[)`

- `@` - Captura o caractere arroba
- `(?!\[)` - **Negative lookahead**: garante que NÃO é seguido por `[`
- Resultado: Captura `@` em `f@g` mas não em `@[fgh]`

#### Fusão Coletiva: `@\[` ... `\]`

- `@\[` - Begin: Captura `@[` (início da função)
- `\]` - End: Captura `]` (fim da função)
- `beginCaptures` e `endCaptures`: Ambos com escopo `entity.name.function`
- `patterns`: Conteúdo interno pode conter notas, modificadores, acidentes

## 📊 Mapeamento de Escopos

| Elemento | Escopo | Aparência (Dark+) | Aparência (Light+) |
|----------|--------|-------------------|-------------------|
| `@` (individual) | `keyword.operator.fusion` | ⚪ Branco/Cinza | ⚪ Preto |
| `@[` `]` (coletivo) | `entity.name.function.fusion` | 🟡 Amarelo | 🟤 Marrom |
| Notas em fusão | `constant.character.pitch` | 🟠 Laranja | 🔵 Azul escuro |
| Modificadores em fusão | `variable.parameter.modifier` | 🔵 Azul claro | 🔵 Azul claro |
| Acidentes em fusão | `variable.parameter.alteration` | 🔵 Azul claro | 🔵 Azul claro |

## 🎯 Casos de Uso

### 1. Melismas Longos

Fusões são úteis para melismas (múltiplas notas em uma sílaba):

```gabc
% Alleluia com melisma longo
Al(f)le(g@h@i@j@k@l@m@n)lu(o)ia(h) (::)
```

### 2. Neumas Compostos

Fusões criam neumas complexos como scandicus e climacus:

```gabc
% Scandicus: 3+ notas ascendentes fundidas
Scan(f@g@h)di(g@h@i)cus()

% Climacus: 3+ notas descendentes fundidas
Cli(h@g@f)ma(i@h@g)cus()
```

### 3. Agrupamentos Visuais

Fusões coletivas agrupam notas relacionadas:

```gabc
% Grupo de ornamentação
Or(@[fvgwh])na(i)men(j)ta(k)tion()
```

### 4. Performance Musical

Fusões indicam legato (sem interrupção entre notas):

```gabc
% Legato: notas fundidas
Le(f@g@h)ga(i@j@k)to()

% Vs staccato: notas separadas
Stac(f g h)ca(i j k)to()
```

## 🧪 Testes

### Arquivo: `syntax-showcase.gabc`

```gabc
% === GABC FUSIONS ===

% Individual fusion: @ as operator (keyword.operator)
Fu(f@g@h)sion() in(i@j@k)di(l@m@n)vi(a@b@c)dual()

% Collective fusion: @ as function (entity.name.function)
Col(f@[ghi])lec(j@[klm])tive() fu(@[abc]@[def])sion()

% Mixed fusions with modifiers
Mix(f@gv@h)ed() with(i@[jkvlw]@m)mo(n@o@pvqw)di()fiers()

% Fusions with accidentals
Ac(fx@g@h#)ci(i@[jxkyl#])den(m@n@oxy)tals()

% Complex fusions
Com(f@g@h@i)plex() se(@[abc]@d@e@[fgh])quen(i@j@k@lvmv)ces()
```

### Verificação Manual

1. Abra `examples/syntax-showcase.gabc` no VS Code
2. Localize a seção "GABC FUSIONS"
3. Verifique as cores:
   - `f@g@h`: `@` deve ser **branco** (operador)
   - `@[ghi]`: `@[` e `]` devem ser **amarelo** (função)
4. Use `Ctrl+Shift+Alt+I` para inspecionar escopos:
   - Individual: `keyword.operator.fusion.gabc`
   - Coletivo: `entity.name.function.fusion.gabc`

## 🎨 Comparação Visual

### Dark+ Theme

```gabc
% Individual fusion
f@g@h
 ⚪ ← @ em branco (operador)

% Collective fusion
@[ghi]
🟡   🟡 ← @[ e ] em amarelo (função)
```

### Light+ Theme

```gabc
% Individual fusion
f@g@h
 ⚫ ← @ em preto (operador)

% Collective fusion
@[ghi]
🟤   🟤 ← @[ e ] em marrom (função)
```

## 📚 Referências

### Documentação Oficial

- [Gregorio Project - GABC Tutorial](https://gregorio-project.github.io/gabc/tutorial/)
- gregorio.nvim: `docs/SYNTAX_DEVELOPMENT.md` (linhas 1214-1310)

### Implementação VimScript

A implementação no gregorio.nvim usa:

```vim
" Individual fusion connector
syntax match gabcFusionConnector /@\(\[\)\@!/ contained containedin=gabcSnippet
highlight link gabcFusionConnector Operator

" Collective fusion
syntax region gabcFusionCollective matchgroup=gabcFusionFunction \
  start=/@\[/ end=/\]/ contained containedin=gabcSnippet
highlight link gabcFusionFunction Function
```

### Tree-sitter Grammar

No tree-sitter-gregorio, fusões são tratadas no nível do parser:

```javascript
fusion: $ => choice(
  seq($.pitch, repeat1(seq('@', $.pitch))),  // individual
  seq('@[', repeat1($.pitch), ']')           // collective
)
```

## 💡 Dicas de Uso

1. **Escolha o tipo certo:**
   - Use **individual** (`f@g@h`) para fusões simples e lineares
   - Use **coletivo** (`@[fgh]`) para grupos que formam um neuma único

2. **Combine com modificadores:**
   - Modificadores podem ser aplicados a notas individuais em fusões
   - Exemplo: `f@gv@hw` (virga no g, quilisma no h)

3. **Teste a renderização:**
   - Compile com Gregorio para verificar a aparência final
   - Fusões afetam o espaçamento e agrupamento visual

4. **Distinga @ de fusão vs @ de mudança de clave:**
   - **Fusão de neumas:** `f@g@h` (notas fundidas) - `@` em contexto de notas
   - **Mudança de clave:** `(c4@f3)` (muda de clave dó-4 para fá-3) - `@` em contexto de clave
   - Ambos usam escopo `keyword.operator`, mas em contextos diferentes
   - Claves estão sempre em parênteses próprios: `(clave)`
   - Fusões estão dentro de parênteses com notas: `(f@g@h)`

## ✨ Benefícios da Implementação

1. ✅ **Diferenciação visual clara** - Operador vs função em fusões
2. ✅ **Semântica correta** - Segue convenções TextMate (@ como operador)
3. ✅ **Consistência** - Alinhado com gregorio.nvim e tree-sitter
4. ✅ **Extensibilidade** - Suporta modificadores e acidentes dentro de fusões
5. ✅ **Legibilidade** - Facilita leitura de código GABC complexo

---

**Data de implementação:** 18 de outubro de 2025  
**Versão:** 1.3.0  
**Escopos:**
- Individual: `keyword.operator.fusion.gabc`
- Coletivo: `entity.name.function.fusion.gabc`
