# Quick Reference: NABC Prepunctis e Subpunctis

## ✅ Implementação Completa

Alterado o escopo dos **prepunctis e subpunctis NABC** de `entity.name.tag` → `entity.name.class`.

---

## 📋 Os 3 Tipos de Descritores

### 1. **su** - Subpunctis (notas abaixo)

```gabc
% Simples
(c4) Sub(d|su1)punc(e|su2)tis.(f|su3) (::)

% Com modifiers
(c4) Mo(d|sut1)di(e|suu2)fiers.(f|suv3) (::)
```

**Sintaxe**: `su[modifier][number]`  
**Escopo**: `entity.name.class.subpunctis-descriptor.nabc.gabc`  
**Cor**: 🟡 Amarelo/Dourado

---

### 2. **pp** - Prepunctis (notas antes)

```gabc
% Simples
(c4) Pre(d|pp1)punc(e|pp2)tis.(f|pp3) (::)

% Com modifiers
(c4) Mo(d|ppt1)di(e|ppu2)fiers.(f|ppv3) (::)
```

**Sintaxe**: `pp[modifier][number]`  
**Escopo**: `entity.name.class.prepunctis-descriptor.nabc.gabc`  
**Cor**: 🟡 Amarelo/Dourado

---

### 3. **[1-4]** - Position Markers

```gabc
% Marcadores individuais
(c4) Po(d|[1])si(e|[2])ção(f|[3])mar(g|[4])ca.(h|vi) (::)

% Múltiplos marcadores
(c4) Mul(d|[1][2])ti(e|[3][4])plos.(f|vi) (::)
```

**Sintaxe**: `[1]`, `[2]`, `[3]`, `[4]`  
**Escopo**: `entity.name.class.subprepunctis.nabc.gabc`  
**Cor**: 🟡 Amarelo/Dourado

---

## 🎯 Os 6 Modifiers (Opcionais)

| Modifier | Nome | Uso su | Uso pp |
|:--------:|------|--------|--------|
| **t** | Tractulus | `sut1` | `ppt1` |
| **u** | Tractulus + Episema | `suu2` | `ppu2` |
| **v** | Tractulus + Episema Dupla | `suv3` | `ppv3` |
| **w** | Gravis | `suw4` | `ppw4` |
| **x** | Liquescens Stropha | `sux5` | `ppx5` |
| **y** | Gravis + Episema | `suy6` | `ppy6` |

---

## 📊 Padrões Regex

```regex
# Subpunctis
(su)([tuvwxy])?([0-9]+)

# Prepunctis
(pp)([tuvwxy])?([0-9]+)

# Position Markers
\[[1-4]\]
```

---

## 🎨 Cores (Tema-dependente)

### Tema Escuro
- **Descriptor** (`su`, `pp`) → 🟡 `#DCDCAA` (amarelo)
- **Modifier** (`t`, `u`, `v`) → 🔵 `#9CDCFE` (azul claro)
- **Quantifier** (`1`, `2`, `3`) → 🟢 `#B5CEA8` (verde)
- **Markers** (`[1]`, `[2]`) → 🟡 `#DCDCAA` (amarelo)

### Tema Claro
- **Descriptor** (`su`, `pp`) → 🟡 `#795E26` (dourado)
- **Modifier** (`t`, `u`, `v`) → 🔵 `#001080` (azul)
- **Quantifier** (`1`, `2`, `3`) → 🟢 `#098658` (verde escuro)
- **Markers** (`[1]`, `[2]`) → 🟡 `#795E26` (dourado)

---

## 📝 Exemplos Práticos

### Exemplo Completo: Todos os Elementos

```gabc
(c4) Com(d|su1[1]sut2[2])ple(e|pp1[3]ppt2[4])xo(f|suu3 ppu3)exemplo.(g|vi) (::)
```

**Realce**:
- `su`, `pp` → 🟡 Amarelo
- `t`, `u` → 🔵 Azul claro (variável)
- `1`, `2`, `3` → 🟢 Verde
- `[1]`, `[2]`, `[3]`, `[4]` → 🟡 Amarelo

---

### Exemplo Litúrgico: Kyrie

```gabc
name: Kyrie XVII;
%%
(c4) Ký(d|su1[1])ri(e|pp1[2])e(f|sut2) * (,) 
e(g|ppu2)lé(f|suv3[3])i(e|ppv3[4])son.(d|su4) (::)
```

---

## 📁 Arquivos

### Modificados
- ✅ `syntaxes/gabc.tmLanguage.json` (3 mudanças)
  - Linha 425: Subpunctis descriptor
  - Linha 441: Prepunctis descriptor
  - Linha 874: Position markers

### Criados
- ✅ `examples/nabc-prepunctis-subpunctis-test.gabc` (250+ linhas)
- ✅ `docs/NABC_PREPUNCTIS_SUBPUNCTIS_HIGHLIGHTING.md` (500+ linhas)
- ✅ `docs/CHANGELOG_PREPUNCTIS_SUBPUNCTIS.md` (200+ linhas)
- ✅ `docs/QUICK_REFERENCE_PREPUNCTIS_SUBPUNCTIS.md` (este arquivo)

---

## ✅ Validação

- [x] JSON validado (sem erros)
- [x] 3 tipos de descritores testados
- [x] 6 modifiers testados
- [x] 4 position markers testados
- [x] 80+ exemplos criados
- [x] Documentação completa
- [x] Exemplos litúrgicos incluídos

---

## 🔗 Consistência

### Accidentals (já implementado)
```json
"entity.name.class.accidental.gabc"
```

### Prepunctis/Subpunctis (agora)
```json
"entity.name.class.subpunctis-descriptor.nabc.gabc"
"entity.name.class.prepunctis-descriptor.nabc.gabc"
"entity.name.class.subprepunctis.nabc.gabc"
```

**Resultado**: Todos os classificadores musicais usam `entity.name.class` ✅

---

## 📈 Estatísticas

| Métrica | Valor |
|---------|-------|
| Mudanças no grammar | 3 linhas |
| Tipos de descritores | 3 (su, pp, [1-4]) |
| Modifiers | 6 (t, u, v, w, x, y) |
| Position markers | 4 ([1], [2], [3], [4]) |
| Quantifiers | 9 (1-9) |
| Combinações | 60+ |
| Exemplos de teste | 80+ |
| Linhas de docs | 750+ |

---

## 🎯 Mudança Principal

```diff
- entity.name.tag.subpunctis-descriptor.nabc.gabc
+ entity.name.class.subpunctis-descriptor.nabc.gabc

- entity.name.tag.prepunctis-descriptor.nabc.gabc
+ entity.name.class.prepunctis-descriptor.nabc.gabc

- entity.name.tag.subprepunctis.nabc.gabc
+ entity.name.class.subprepunctis.nabc.gabc
```

**Por quê?**
- ✅ Semanticamente correto (classificadores, não tags)
- ✅ Consistente com accidentals
- ✅ Cor apropriada (amarelo = classe/tipo)

---

**Versão**: vscode-gregorio v1.3.0+  
**Branch**: syntax-bootstrap  
**Data**: 18 de outubro de 2025  
**Status**: ✅ Complete
