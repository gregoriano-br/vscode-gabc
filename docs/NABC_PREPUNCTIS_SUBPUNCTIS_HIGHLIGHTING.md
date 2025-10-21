# NABC Prepunctis e Subpunctis - Realce de Sintaxe

## Visão Geral

Este documento descreve o realce de sintaxe aplicado aos **prepunctis e subpunctis** da notação NABC (Notation Alphabétique des Bénédictins de Cambrai), que são descritores especiais para indicar notas ornamentais antes (prepunctis) ou abaixo (subpunctis) das notas principais.

## Escopo TextMate Aplicado

```json
"entity.name.class"
```

### Justificativa Semântica

O escopo `entity.name.class` é apropriado para prepunctis/subpunctis porque:

1. **Classificadores Musicais**: Estes elementos classificam/categorizam notas ornamentais, similar a como classes categorizam objetos.

2. **Natureza Estrutural**: São elementos estruturais que definem o tipo e quantidade de ornamentos, não valores literais.

3. **Consistência com Accidentals**: Alinha-se com o tratamento de outros elementos classificadores como acidentes (`x`, `y`, etc.) que já usam `entity.name.class`.

4. **Destaque Visual Apropriado**: Proporciona cor de classe/tipo (geralmente amarelo/dourado) que diferencia estes descritores de neumes e modifiers.

---

## Os 3 Tipos de Descritores

### 1. **su** - Subpunctis Descriptor

**Descrição**: Indica notas ornamentais **abaixo** da nota principal.

**Sintaxe**: `su[modifier][quantifier]`
- `su`: Descriptor fixo (2 letras)
- `[modifier]`: Opcional - um dos 6 tipos (t, u, v, w, x, y)
- `[quantifier]`: Obrigatório - número de notas (1-9)

**Exemplos**:
```gabc
(c4) Sub(d|su1)punc(e|su2)tis(f|su3) sim(g|su4)ples.(h|su5) (::)
(c4) Com(d|sut1) mo(e|suu2)di(f|suv3)fier.(g|su4) (::)
```

**Realce**:
- `su` → 🟡 Amarelo/Dourado (`entity.name.class.subpunctis-descriptor`)
- Modifier (t,u,v,w,x,y) → `variable.parameter.subpunctis-modifier`
- Quantifier (1-9) → `constant.numeric.subpunctis-quantifier`

---

### 2. **pp** - Prepunctis Descriptor

**Descrição**: Indica notas ornamentais **antes** da nota principal.

**Sintaxe**: `pp[modifier][quantifier]`
- `pp`: Descriptor fixo (2 letras)
- `[modifier]`: Opcional - um dos 6 tipos (t, u, v, w, x, y)
- `[quantifier]`: Obrigatório - número de notas (1-9)

**Exemplos**:
```gabc
(c4) Pre(d|pp1)punc(e|pp2)tis(f|pp3) sim(g|pp4)ples.(h|pp5) (::)
(c4) Com(d|ppt1) mo(e|ppu2)di(f|ppv3)fier.(g|pp4) (::)
```

**Realce**:
- `pp` → 🟡 Amarelo/Dourado (`entity.name.class.prepunctis-descriptor`)
- Modifier (t,u,v,w,x,y) → `variable.parameter.prepunctis-modifier`
- Quantifier (1-9) → `constant.numeric.prepunctis-quantifier`

---

### 3. **[1] [2] [3] [4]** - Subprepunctis Position Markers

**Descrição**: Marcadores de posição que indicam a localização específica dos subpunctis/prepunctis.

**Sintaxe**: `[n]` onde `n` ∈ {1, 2, 3, 4}

**Exemplos**:
```gabc
(c4) Po(d|[1])si(e|[2])ção(f|[3]) mar(g|[4])ca(h|vi)dor.(i|pu) (::)
(c4) Múl(d|[1][2])ti(e|[3][4])plos.(f|vi) (::)
```

**Realce**:
- `[1]`, `[2]`, `[3]`, `[4]` → 🟡 Amarelo/Dourado (`entity.name.class.subprepunctis`)

---

## Os 6 Modifiers (Opcionais)

Aplicáveis tanto a `su` quanto a `pp`:

| Modifier | Nome | Descrição | Exemplo su | Exemplo pp |
|:--------:|------|-----------|------------|------------|
| **t** | Tractulus | Traço simples | `sut1` | `ppt1` |
| **u** | Tractulus + Episema | Traço com episema | `suu2` | `ppu2` |
| **v** | Tractulus + Episema Dupla | Traço com episema dupla | `suv3` | `ppv3` |
| **w** | Gravis | Nota grave | `suw4` | `ppw4` |
| **x** | Liquescens Stropha | Stropha liquescente | `sux5` | `ppx5` |
| **y** | Gravis + Episema | Nota grave com episema | `suy6` | `ppy6` |

### Exemplos com Todos os Modifiers

```gabc
% Subpunctis com todos os modifiers
(c4) To(d|sut1)dos(e|suu2) os(f|suv3) mo(g|suw4)di(h|sux5)fiers(i|suy6) su.(j|su7) (::)

% Prepunctis com todos os modifiers
(c4) To(d|ppt1)dos(e|ppu2) os(f|ppv3) mo(g|ppw4)di(h|ppx5)fiers(i|ppy6) pp.(j|pp7) (::)
```

---

## Sintaxe Completa

### Padrões Regex

#### Subpunctis
```regex
(su)([tuvwxy])?([0-9]+)
```

#### Prepunctis
```regex
(pp)([tuvwxy])?([0-9]+)
```

#### Subprepunctis Position Markers
```regex
\[[1-4]\]
```

### Estrutura das Capturas

#### Para `su` e `pp`

```json
"captures": {
  "1": {
    "name": "entity.name.class.[sub|pre]punctis-descriptor.nabc.gabc"
  },
  "2": {
    "name": "variable.parameter.[sub|pre]punctis-modifier.nabc.gabc"
  },
  "3": {
    "name": "constant.numeric.[sub|pre]punctis-quantifier.nabc.gabc"
  }
}
```

**Capture 1**: Descriptor (`su` ou `pp`)
- Escopo: `entity.name.class` (amarelo/dourado)

**Capture 2**: Modifier opcional (t, u, v, w, x, y)
- Escopo: `variable.parameter` (variável)

**Capture 3**: Quantifier obrigatório (1-9)
- Escopo: `constant.numeric` (verde)

#### Para `[1-4]`

```json
{
  "name": "entity.name.class.subprepunctis.nabc.gabc",
  "match": "\\[[1-4]\\]"
}
```

**Match completo**: `[1]`, `[2]`, `[3]`, `[4]`
- Escopo: `entity.name.class` (amarelo/dourado)

---

## Exemplos de Uso

### Exemplo 1: Subpunctis Simples

```gabc
(c4) Ký(d|su1)ri(e|su2)e(f|su3) e(g|su4)lé(f|su5)i(e|su6)son.(d|su7) (::)
```

**Realce**:
- `su` → 🟡 Amarelo (descriptor)
- `1`, `2`, `3`, etc. → 🟢 Verde (quantifier)

---

### Exemplo 2: Prepunctis com Modifiers

```gabc
(c4) Chri(d|ppt1)ste(e|ppu2) e(f|ppv3)lé(g|ppw4)i(f|ppx5)son.(e|ppy6) (::)
```

**Realce**:
- `pp` → 🟡 Amarelo (descriptor)
- `t`, `u`, `v`, `w`, `x`, `y` → Cor de variável (modifier)
- `1`, `2`, `3`, etc. → 🟢 Verde (quantifier)

---

### Exemplo 3: Position Markers

```gabc
(c4) Po(d|[1])si(e|[2])ção(f|[3]) mar(g|[4])ca(h|vi)dor.(i|pu) (::)
```

**Realce**:
- `[1]`, `[2]`, `[3]`, `[4]` → 🟡 Amarelo (position markers)

---

### Exemplo 4: Combinação Complexa

```gabc
(c4) Com(d|su1[1]sut2[2])ple(e|pp1[3]ppt2[4])xo(f|suu3 ppu3)snippet.(g|vi) (::)
```

**Realce**:
- `su`, `pp` → 🟡 Amarelo (descriptors)
- `t`, `u` → Cor de variável (modifiers)
- `1`, `2`, `3` → 🟢 Verde (quantifiers)
- `[1]`, `[2]`, `[3]`, `[4]` → 🟡 Amarelo (markers)

---

## Implementação TextMate

### Pattern 1: Subpunctis (linhas 421-434)

```json
{
  "name": "meta.nabc.subpunctis.gabc",
  "match": "(su)([tuvwxy])?([0-9]+)",
  "captures": {
    "1": {
      "name": "entity.name.class.subpunctis-descriptor.nabc.gabc"
    },
    "2": {
      "name": "variable.parameter.subpunctis-modifier.nabc.gabc"
    },
    "3": {
      "name": "constant.numeric.subpunctis-quantifier.nabc.gabc"
    }
  },
  "comment": "Subpunctis descriptor: su + optional modifier + number"
}
```

---

### Pattern 2: Prepunctis (linhas 437-450)

```json
{
  "name": "meta.nabc.prepunctis.gabc",
  "match": "(pp)([tuvwxy])?([0-9]+)",
  "captures": {
    "1": {
      "name": "entity.name.class.prepunctis-descriptor.nabc.gabc"
    },
    "2": {
      "name": "variable.parameter.prepunctis-modifier.nabc.gabc"
    },
    "3": {
      "name": "constant.numeric.prepunctis-quantifier.nabc.gabc"
    }
  },
  "comment": "Prepunctis descriptor: pp + optional modifier + number"
}
```

---

### Pattern 3: Subprepunctis Markers (linhas 871-879)

```json
{
  "name": "nabc-subprepunctis",
  "patterns": [
    {
      "name": "entity.name.class.subprepunctis.nabc.gabc",
      "match": "\\[[1-4]\\]",
      "comment": "Subpunctis/prepunctis position markers: [1] [2] [3] [4]"
    }
  ]
}
```

---

## Comparação: Antes vs Depois

### ANTES (Escopo Antigo)

```json
// Subpunctis
"1": {
  "name": "entity.name.tag.subpunctis-descriptor.nabc.gabc"
}

// Prepunctis
"1": {
  "name": "entity.name.tag.prepunctis-descriptor.nabc.gabc"
}

// Subprepunctis
{
  "name": "entity.name.tag.subprepunctis.nabc.gabc"
}
```

**Problemas**:
- ❌ `entity.name.tag` sugere tags HTML/XML, não descritores musicais
- ❌ Inconsistente com tratamento de accidentals (que usam `entity.name.class`)
- ❌ Semanticamente impreciso para classificadores musicais

---

### DEPOIS (Escopo Atual)

```json
// Subpunctis
"1": {
  "name": "entity.name.class.subpunctis-descriptor.nabc.gabc"
}

// Prepunctis
"1": {
  "name": "entity.name.class.prepunctis-descriptor.nabc.gabc"
}

// Subprepunctis
{
  "name": "entity.name.class.subprepunctis.nabc.gabc"
}
```

**Vantagens**:
- ✅ `entity.name.class` é semanticamente correto para classificadores
- ✅ Consistente com accidentals e outros elementos classificadores
- ✅ Destaque visual apropriado (amarelo/dourado = classe/tipo)
- ✅ Alinha-se com convenções TextMate para tipos/classes

---

## Testes de Validação

### Arquivo de Teste

`examples/nabc-prepunctis-subpunctis-test.gabc`

### Casos de Teste Cobertos

1. **Subpunctis Simples**: su1-su9 sem modifiers (Seção 1)
2. **Subpunctis com Modifiers**: sut, suu, suv, suw, sux, suy (Seção 2)
3. **Prepunctis Simples**: pp1-pp9 sem modifiers (Seção 3)
4. **Prepunctis com Modifiers**: ppt, ppu, ppv, ppw, ppx, ppy (Seção 4)
5. **Position Markers**: [1], [2], [3], [4] individuais e múltiplos (Seção 5)
6. **Combinações su + markers**: su1[1], sut2[2], etc. (Seção 6)
7. **Combinações pp + markers**: pp1[1], ppt2[2], etc. (Seção 7)
8. **Mistura su e pp**: Alternando descritores (Seção 8)
9. **Todos os Modifiers**: t, u, v, w, x, y completos (Seção 9)
10. **Quantificadores Variados**: Números 1-9 (Seção 10)
11. **Snippets Complexos**: Múltiplos elementos combinados (Seção 11)
12. **Edge Cases**: Sem espaços, seguidos por parêntese (Seção 12)
13. **Exemplos Litúrgicos**: Kyrie, Gloria, Sanctus, Agnus Dei (Seção 13)
14. **Documentação Modifiers**: Explicação de cada modifier (Seção 14)

**Total**: 14 seções, 80+ exemplos

---

## Cores Esperadas (Tema-dependente)

### Tema Escuro (Típico)

| Elemento | Escopo | Cor |
|----------|--------|-----|
| Descriptor (`su`, `pp`) | `entity.name.class` | 🟡 Amarelo `#DCDCAA` |
| Modifier (`t`, `u`, `v`, etc.) | `variable.parameter` | 🔵 Azul claro `#9CDCFE` |
| Quantifier (`1`, `2`, `3`, etc.) | `constant.numeric` | 🟢 Verde `#B5CEA8` |
| Position markers (`[1]`, `[2]`) | `entity.name.class` | 🟡 Amarelo `#DCDCAA` |

### Tema Claro (Típico)

| Elemento | Escopo | Cor |
|----------|--------|-----|
| Descriptor (`su`, `pp`) | `entity.name.class` | 🟡 Dourado `#795E26` |
| Modifier (`t`, `u`, `v`, etc.) | `variable.parameter` | 🔵 Azul `#001080` |
| Quantifier (`1`, `2`, `3`, etc.) | `constant.numeric` | 🟢 Verde escuro `#098658` |
| Position markers (`[1]`, `[2]`) | `entity.name.class` | 🟡 Dourado `#795E26` |

**Nota**: Cores reais dependem do tema. Exemplos baseados em temas padrão do VS Code.

---

## Consistência com Accidentals

Os prepunctis/subpunctis agora usam o mesmo escopo que os accidentals GABC:

### Accidentals (já implementados)
```json
{
  "name": "entity.name.class.accidental.gabc",
  "match": "[xy#]"
}
```

### Prepunctis/Subpunctis (novo)
```json
{
  "name": "entity.name.class.subpunctis-descriptor.nabc.gabc",
  "match": "(su)..."
},
{
  "name": "entity.name.class.prepunctis-descriptor.nabc.gabc",
  "match": "(pp)..."
},
{
  "name": "entity.name.class.subprepunctis.nabc.gabc",
  "match": "\\[[1-4]\\]"
}
```

**Resultado**: Todos os **classificadores musicais** (accidentals, prepunctis, subpunctis) compartilham o mesmo escopo base `entity.name.class`, proporcionando consistência visual e semântica.

---

## Documentação de Referência

### Gregorio Specification

Os prepunctis e subpunctis são documentados na especificação oficial do Gregorio:

- **Subpunctis (su)**: Notas ornamentais abaixo da nota principal
- **Prepunctis (pp)**: Notas ornamentais antes da nota principal
- **Position Markers ([1-4])**: Localização específica dos ornamentos

### Modifiers Documentados

| Modifier | Código | Descrição Completa |
|----------|--------|-------------------|
| **t** | tractulus | Traço simples vertical |
| **u** | tractulus + episema | Traço com linha horizontal acima |
| **v** | tractulus + episema dupla | Traço com duas linhas horizontais |
| **w** | gravis | Nota grave (descendente) |
| **x** | liquescens stropha | Stropha com liquescência |
| **y** | gravis + episema | Nota grave com linha horizontal |

---

## Arquivos Relacionados

- **Grammar**: `syntaxes/gabc.tmLanguage.json`
  - Linhas 421-434: Subpunctis pattern
  - Linhas 437-450: Prepunctis pattern
  - Linhas 871-879: Subprepunctis markers pattern

- **Testes**: `examples/nabc-prepunctis-subpunctis-test.gabc`
  - 14 seções de teste
  - 80+ exemplos práticos

- **Documentação**: `docs/NABC_PREPUNCTIS_SUBPUNCTIS_HIGHLIGHTING.md` (este arquivo)

---

## Conclusão

A aplicação do escopo `entity.name.class` aos prepunctis e subpunctis NABC proporciona:

1. **Precisão Semântica**: Escopo reflete a natureza classificadora destes elementos
2. **Consistência Visual**: Alinha-se com accidentals (também `entity.name.class`)
3. **Destaque Apropriado**: Cor de classe/tipo (amarelo/dourado) diferencia de outros elementos
4. **Documentação Completa**: 3 tipos de descritores + 6 modifiers + 4 position markers
5. **Cobertura de Testes**: 14 seções com 80+ exemplos

**Data de Implementação**: 18 de outubro de 2025  
**Versão**: vscode-gregorio v1.3.0+  
**Branch**: syntax-bootstrap
