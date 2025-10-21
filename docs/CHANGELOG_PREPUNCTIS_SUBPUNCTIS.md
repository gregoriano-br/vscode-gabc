# Changelog - NABC Prepunctis e Subpunctis Scope Change

## 2025-10-18 - Semantic Refinement: NABC Prepunctis e Subpunctis

### Mudança Implementada

Alterado o escopo TextMate dos **prepunctis e subpunctis NABC** de `entity.name.tag` para `entity.name.class`.

### Motivação

O escopo anterior (`entity.name.tag`) era semanticamente impreciso porque:
- ❌ Sugeria tags HTML/XML, não descritores musicais
- ❌ Inconsistente com accidentals (que usam `entity.name.class`)
- ❌ Não refletia a natureza classificadora dos elementos

O novo escopo (`entity.name.class`) é mais apropriado porque:
- ✅ Reflete que prepunctis/subpunctis classificam ornamentos musicais
- ✅ Consistente com accidentals e outros classificadores
- ✅ Proporciona destaque visual apropriado (amarelo/dourado = classe/tipo)
- ✅ Alinha-se com convenções TextMate para tipos e classes

### Arquivos Modificados

#### 1. `syntaxes/gabc.tmLanguage.json`

**Mudança 1: Subpunctis Descriptor (linha 425)**

**Antes**:
```json
"1": {
  "name": "entity.name.tag.subpunctis-descriptor.nabc.gabc"
}
```

**Depois**:
```json
"1": {
  "name": "entity.name.class.subpunctis-descriptor.nabc.gabc"
}
```

---

**Mudança 2: Prepunctis Descriptor (linha 441)**

**Antes**:
```json
"1": {
  "name": "entity.name.tag.prepunctis-descriptor.nabc.gabc"
}
```

**Depois**:
```json
"1": {
  "name": "entity.name.class.prepunctis-descriptor.nabc.gabc"
}
```

---

**Mudança 3: Subprepunctis Position Markers (linha 874)**

**Antes**:
```json
{
  "name": "entity.name.tag.subprepunctis.nabc.gabc",
  "match": "\\[[1-4]\\]"
}
```

**Depois**:
```json
{
  "name": "entity.name.class.subprepunctis.nabc.gabc",
  "match": "\\[[1-4]\\]"
}
```

---

### Arquivos Criados

#### 1. `examples/nabc-prepunctis-subpunctis-test.gabc` (250+ linhas)

Arquivo de teste abrangente com 14 seções:

1. **Subpunctis Simples** (su1-su9)
2. **Subpunctis com Modifiers** (sut, suu, suv, suw, sux, suy)
3. **Prepunctis Simples** (pp1-pp9)
4. **Prepunctis com Modifiers** (ppt, ppu, ppv, ppw, ppx, ppy)
5. **Position Markers** ([1], [2], [3], [4])
6. **Combinações su + markers** (su1[1], sut2[2])
7. **Combinações pp + markers** (pp1[1], ppt2[2])
8. **Mistura su e pp** (alternando descritores)
9. **Todos os Modifiers** (t, u, v, w, x, y completos)
10. **Quantificadores Variados** (1-9)
11. **Snippets Complexos** (múltiplos elementos)
12. **Edge Cases** (sem espaços, seguidos por parêntese)
13. **Exemplos Litúrgicos** (Kyrie, Gloria, Sanctus, Agnus Dei)
14. **Documentação Modifiers** (explicação de cada modifier)

**Total**: 80+ exemplos práticos

---

#### 2. `docs/NABC_PREPUNCTIS_SUBPUNCTIS_HIGHLIGHTING.md` (500+ linhas)

Documentação completa incluindo:
- Justificativa semântica do escopo
- Descrição dos 3 tipos de descritores (su, pp, [1-4])
- Os 6 modifiers opcionais (t, u, v, w, x, y)
- Sintaxe completa com regex
- Implementação TextMate detalhada
- Exemplos práticos de uso
- Comparação antes/depois
- Consistência com accidentals
- Cores esperadas por tema
- Referências de documentação

---

### Elementos Cobertos

#### 1. Subpunctis Descriptor (`su`)

**Sintaxe**: `su[modifier][quantifier]`

**Exemplos**:
- Simples: `su1`, `su2`, `su3`, ... `su9`
- Com modifiers: `sut1`, `suu2`, `suv3`, `suw4`, `sux5`, `suy6`

**Descrição**: Notas ornamentais **abaixo** da nota principal

**Padrão Regex**: `(su)([tuvwxy])?([0-9]+)`

---

#### 2. Prepunctis Descriptor (`pp`)

**Sintaxe**: `pp[modifier][quantifier]`

**Exemplos**:
- Simples: `pp1`, `pp2`, `pp3`, ... `pp9`
- Com modifiers: `ppt1`, `ppu2`, `ppv3`, `ppw4`, `ppx5`, `ppy6`

**Descrição**: Notas ornamentais **antes** da nota principal

**Padrão Regex**: `(pp)([tuvwxy])?([0-9]+)`

---

#### 3. Subprepunctis Position Markers (`[1-4]`)

**Sintaxe**: `[n]` onde n ∈ {1, 2, 3, 4}

**Exemplos**: `[1]`, `[2]`, `[3]`, `[4]`

**Descrição**: Marcadores de **posição específica** dos ornamentos

**Padrão Regex**: `\[[1-4]\]`

---

### Os 6 Modifiers (Opcionais)

Aplicáveis tanto a `su` quanto a `pp`:

| Modifier | Nome | Descrição |
|:--------:|------|-----------|
| **t** | Tractulus | Traço simples vertical |
| **u** | Tractulus + Episema | Traço com linha horizontal acima |
| **v** | Tractulus + Episema Dupla | Traço com duas linhas horizontais |
| **w** | Gravis | Nota grave (descendente) |
| **x** | Liquescens Stropha | Stropha com liquescência |
| **y** | Gravis + Episema | Nota grave com linha horizontal |

---

### Impacto Visual

**Antes**: Descriptors destacados com cor de `entity.name.tag` (variável por tema, geralmente azul)

**Depois**: Descriptors destacados com cor de `entity.name.class` (tipicamente amarelo/dourado)

### Exemplos de Uso

#### Exemplo 1: Subpunctis Simples
```gabc
(c4) Ký(d|su1)ri(e|su2)e(f|su3) e(g|su4)lé(f|su5)i(e|su6)son.(d|su7) (::)
```

**Realce**:
- `su` → 🟡 Amarelo (descriptor)
- `1`, `2`, `3`, etc. → 🟢 Verde (quantifier)

---

#### Exemplo 2: Prepunctis com Modifiers
```gabc
(c4) Chri(d|ppt1)ste(e|ppu2) e(f|ppv3)lé(g|ppw4)i(f|ppx5)son.(e|ppy6) (::)
```

**Realce**:
- `pp` → 🟡 Amarelo (descriptor)
- `t`, `u`, `v`, etc. → Cor de variável (modifier)
- `1`, `2`, `3`, etc. → 🟢 Verde (quantifier)

---

#### Exemplo 3: Position Markers
```gabc
(c4) Po(d|[1])si(e|[2])ção(f|[3]) mar(g|[4])ca(h|vi)dor.(i|pu) (::)
```

**Realce**:
- `[1]`, `[2]`, `[3]`, `[4]` → 🟡 Amarelo (markers)

---

#### Exemplo 4: Combinação Complexa
```gabc
(c4) Com(d|su1[1]sut2[2])ple(e|pp1[3]ppt2[4])xo(f|suu3 ppu3)snippet.(g|vi) (::)
```

**Realce**:
- `su`, `pp` → 🟡 Amarelo (descriptors)
- `t`, `u` → Cor de variável (modifiers)
- `1`, `2`, `3` → 🟢 Verde (quantifiers)
- `[1]`, `[2]`, `[3]`, `[4]` → 🟡 Amarelo (markers)

---

### Testes de Validação

✅ Sintaxe JSON validada (sem erros)  
✅ Arquivo de teste criado com 80+ exemplos  
✅ Documentação completa gerada (500+ linhas)  
✅ 3 tipos de descritores testados (su, pp, [1-4])  
✅ 6 modifiers testados (t, u, v, w, x, y)  
✅ Quantificadores 1-9 testados  
✅ Position markers [1-4] testados  
✅ Edge cases cobertos  
✅ Exemplos litúrgicos incluídos  

---

### Consistência com Accidentals

Esta mudança alinha prepunctis/subpunctis com o tratamento de accidentals:

**Accidentals (já implementados)**:
```json
{
  "name": "entity.name.class.accidental.gabc",
  "match": "[xy#]"
}
```

**Prepunctis/Subpunctis (agora)**:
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

**Resultado**: Todos os **classificadores musicais** compartilham o escopo base `entity.name.class`.

---

### Compatibilidade

- **Versão**: vscode-gregorio v1.3.0+
- **Branch**: syntax-bootstrap
- **Breaking Changes**: Não (apenas mudança de escopo, sem alteração de regex)
- **Temas Afetados**: Cores mudam de azul (tag) para amarelo/dourado (class)

---

### Próximos Passos

Esta mudança faz parte de uma série de refinamentos semânticos na gramática GABC:

1. ✅ Atributos com valores numéricos (integer/float)
2. ✅ Tag `<pr:numero>` com float
3. ✅ Cabeçalhos LaTeX expandidos (3→7)
4. ✅ Cabeçalhos numéricos (mode, staff-lines, initial-style, nabc-lines)
5. ✅ Operadores lógicos unificados (spacing, line breaks, @fusion, @clef)
6. ✅ NABC glyph modifiers → constant.character.escape
7. ✅ **Prepunctis/Subpunctis → entity.name.class** (atual)

---

### Referências

- **Especificação Gregorio**: http://gregorio-project.github.io/
- **NABC Prepunctis/Subpunctis**: Documentação oficial sobre ornamentos
- **TextMate Scopes**: https://macromates.com/manual/en/language_grammars

---

### Estatísticas

**Mudanças no Grammar**: 3 locais (linhas 425, 441, 874)  
**Arquivo de Teste**: 250+ linhas, 80+ exemplos  
**Documentação**: 500+ linhas  
**Total de linhas**: 750+ (grammar + testes + docs)

**Elementos cobertos**:
- 1 subpunctis descriptor (su)
- 1 prepunctis descriptor (pp)
- 4 position markers ([1], [2], [3], [4])
- 6 modifiers (t, u, v, w, x, y)
- 9 quantifiers (1-9)
- **Total**: 60+ combinações possíveis

---

**Autor**: Atualização sistemática de escopos TextMate  
**Data**: 18 de outubro de 2025  
**Commit**: [A definir]  
**Status**: ✅ Implementação Completa
