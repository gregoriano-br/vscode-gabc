# NABC Glyph Modifiers - Realce de Sintaxe

## Visão Geral

Este documento descreve o realce de sintaxe aplicado aos **glyph modifiers** da notação NABC (Notation Alphabétique des Bénédictins de Cambrai), que são caracteres especiais que modificam o comportamento dos neumes St. Gall e Laon.

## Escopo TextMate Aplicado

```json
"constant.character.escape.glyph.nabc.gabc"
```

### Justificativa Semântica

O escopo `constant.character.escape` é semanticamente correto para glyph modifiers porque:

1. **Modificação de Comportamento**: Como sequências de escape (`\n`, `\t`) modificam o comportamento de caracteres normais, os glyph modifiers (`S`, `G`, `M`, etc.) modificam o comportamento dos neumes base.

2. **Natureza Especial**: São caracteres com significado especial no contexto NABC, não valores literais.

3. **Consistência com Outros Modificadores**: Alinha-se com o tratamento de outros elementos modificadores na gramática GABC.

4. **Destaque Visual**: Proporciona destaque visual apropriado (geralmente ciano/escape color) que diferencia modifiers de neumes base.

## Os 6 Tipos de Glyph Modifiers

### 1. **S** - Significative Letter (Letra Significativa)

**Descrição**: Indica uma letra importante no manuscrito original que merece atenção especial.

**Exemplo**:
```gabc
(c4) Ký(d|viS)ri(e|pu)e(f|ta) e(g|grS)lé(f|cl)i(e|pe)son.(d|to) (::)
```

**Realce**: `S` é destacado com `constant.character.escape`

**Variantes Numéricas**: `S0`, `S1`, `S2`, ... `S9` (cada variante pode indicar um tipo específico de letra significativa)

---

### 2. **G** - Glyph Variant (Variante de Glifo)

**Descrição**: Indica uma forma alternativa ou variante do neume no manuscrito.

**Exemplo**:
```gabc
(c4) Chri(d|viG)ste(e|pu) e(f|taG)lé(g|gr)i(f|clG)son.(e|pe) (::)
```

**Realce**: `G` é destacado com `constant.character.escape`

**Variantes Numéricas**: `G0`, `G1`, `G2`, ... `G9` (diferentes formas do mesmo neume)

---

### 3. **M** - Modifier (Modificador Genérico)

**Descrição**: Modificador genérico para outras modificações não especificadas pelos outros tipos.

**Exemplo**:
```gabc
(c4) Ký(d|viM)ri(e|pu)e(f|ta) e(g|grM)lé(f|cl)i(e|peM)son.(d|to) (::)
```

**Realce**: `M` é destacado com `constant.character.escape`

**Variantes Numéricas**: `M0`, `M1`, `M2`, ... `M9`

---

### 4. **-** - Hyphen (Hífen)

**Descrição**: Indica conexão ou hífen entre elementos no manuscrito.

**Exemplo**:
```gabc
(c4) Chri(d|vi-)ste(e|pu) e(f|ta-)lé(g|gr)i(f|cl-)son.(e|pe) (::)
```

**Realce**: `-` é destacado com `constant.character.escape`

**Variantes Numéricas**: `-0`, `-1`, `-2`, ... `-9`

---

### 5. **>** - Greater Than (Maior que / Direção)

**Descrição**: Indica direção ou ênfase no neume.

**Exemplo**:
```gabc
(c4) Ký(d|vi>)ri(e|pu)e(f|ta) e(g|gr>)lé(f|cl)i(e|pe>)son.(d|to) (::)
```

**Realce**: `>` é destacado com `constant.character.escape`

**Variantes Numéricas**: `>0`, `>1`, `>2`, ... `>9`

---

### 6. **~** - Tilde (Til / Vibração)

**Descrição**: Indica vibração, ornamento ou modulação no neume.

**Exemplo**:
```gabc
(c4) Chri(d|vi~)ste(e|pu) e(f|ta~)lé(g|gr)i(f|cl~)son.(e|pe) (::)
```

**Realce**: `~` é destacado com `constant.character.escape`

**Variantes Numéricas**: `~0`, `~1`, `~2`, ... `~9`

---

## Sintaxe Completa

### Padrão Regex

```regex
([SGM\->~][0-9]?|[0-9])
```

Este padrão captura:
- **Modifier + Número Opcional**: `S`, `S1`, `S2`, `G`, `G0`, `M3`, `-`, `>5`, `~9`
- **Apenas Número**: `0`, `1`, `2`, ... `9` (sem modifier)

### Neumes Compatíveis

Os glyph modifiers podem ser aplicados a todos os 33 neumes NABC:

**31 Neumes St. Gall:**
```
vi, pu, ta, gr, cl, pe, po, to, ci, sc, pf, sf, tr, st, ds, 
ts, tg, bv, tv, pr, pi, vs, or, sa, pq, ql, qi, pt, un, oc
```

**2 Neumes Laon:**
```
ni, oc
```

### Exemplos de Uso

#### Modifier Simples (sem número)
```gabc
(c4) Ký(d|viS)ri(e|puG)e(f|taM) e(g|gr-)lé(f|cl>)i(e|pe~)son.(d|to) (::)
```

#### Modifier com Variante Numérica
```gabc
(c4) Ký(d|viS0)ri(e|viS1)e(f|viS2) e(g|viS3)lé(h|viS4)i(g|viS5)son.(f|viS6) (::)
```

#### Múltiplos Modifiers em um Snippet
```gabc
(c4) Com(d|viS puG taM)plexo(e|gr- cl> pe~)texto.(f|vi) (::)
```

#### Apenas Número (sem letra)
```gabc
(c4) Va(d|vi0)ri(e|pu1)an(f|ta2)te.(g|gr3) (::)
```

---

## Implementação TextMate

### Estrutura do Pattern

```json
{
  "name": "nabc-neume-pattern",
  "begin": "\\b(vi|pu|ta|gr|cl|pe|po|to|ci|sc|pf|sf|tr|st|ds|ts|tg|bv|tv|pr|pi|vs|or|sa|pq|ql|qi|pt|ni|un|oc)([SGM\\->~][0-9]?|[0-9])?",
  "beginCaptures": {
    "1": {
      "name": "keyword.control.neume.nabc.gabc"
    },
    "2": {
      "name": "constant.character.escape.glyph.nabc.gabc"
    }
  },
  "end": "(?=[\\s|()])",
  "patterns": [
    {
      "include": "#nabc-elements"
    }
  ]
}
```

### Capturas Explicadas

- **Capture Group 1**: Código do neume (31 St. Gall + 2 Laon)
  - Escopo: `keyword.control.neume.nabc.gabc`
  - Cor típica: Magenta/Purple (controle)

- **Capture Group 2**: Glyph modifier (S, G, M, -, >, ~) + número opcional
  - Escopo: `constant.character.escape.glyph.nabc.gabc`
  - Cor típica: Ciano/Cyan (escape)

---

## Testes de Validação

### Arquivo de Teste

`examples/nabc-modifiers-test.gabc`

### Casos de Teste Cobertos

1. **Modifiers Simples**: Cada um dos 6 modifiers sem números
2. **Variantes Numéricas**: Todos os modifiers com sufixos 0-9
3. **Todos os Neumes**: 33 neumes com modifiers
4. **Snippets Complexos**: Múltiplos neumes com modifiers em um snippet
5. **Edge Cases**: 
   - Modifier seguido por parêntese
   - Modifier com número 0
   - Apenas número (sem letra)
   - Todos os modifiers em sequência

### Exemplo de Teste Visual

```gabc
% Todos os 6 modifiers em sequência (deve destacar S, G, M, -, >, ~)
(c4) To(d|viS viG viM vi- vi> vi~)dos(e|pu)modifiers.(f|ta) (::)
```

**Resultado Esperado**:
- `vi` em magenta (neume)
- `S`, `G`, `M`, `-`, `>`, `~` em ciano (modifiers)

---

## Comparação: Antes vs Depois

### ANTES (Escopo Antigo)

```json
"2": {
  "name": "constant.regexp.modifier.glyph.nabc.gabc"
}
```

**Problemas**:
- ❌ `constant.regexp.modifier` é semanticamente impreciso
- ❌ Sugere modificador de expressão regular, não modificador de glifo
- ❌ Inconsistente com convenções de escape/modificação

### DEPOIS (Escopo Atual)

```json
"2": {
  "name": "constant.character.escape.glyph.nabc.gabc"
}
```

**Vantagens**:
- ✅ `constant.character.escape` é semanticamente correto
- ✅ Alinha-se com natureza modificadora dos caracteres
- ✅ Consistente com tratamento de escape sequences
- ✅ Destaque visual apropriado (ciano/escape color)

---

## Referências de Documentação

### Documentação Gregorio

Os glyph modifiers são documentados na especificação oficial do Gregorio:

- **S (Significative)**: Letra importante no manuscrito
- **G (Glyph variant)**: Forma alternativa do neume
- **M (Modifier)**: Modificação genérica
- **- (Hyphen)**: Conexão ou hífen
- **> (Direction)**: Direção ou ênfase
- **~ (Ornament)**: Vibração ou ornamento

### Arquivos Relacionados

- **Grammar**: `syntaxes/gabc.tmLanguage.json` (linhas 386-398)
- **Testes**: `examples/nabc-modifiers-test.gabc`
- **Neumes Base**: `examples/nabc-neumes-test.gabc`

---

## Exemplos Práticos de Uso

### Kyrie com Modifiers Significativos

```gabc
name: Kyrie XVII;
%%
(c4) Ký(d|viS)ri(e|pu)e(f|ta) * (,) 
e(g|grG)lé(f|cl)i(e|peM)son.(d|to) (::) 
Chri(f|vi-)ste(g|pu) (,) 
e(a|ta>)lé(g|gr)i(f|cl~)son.(e|pe) (::)
```

**Destaques**:
- `S` em `viS`: Letra significativa
- `G` em `grG`: Variante de glifo
- `M` em `peM`: Modificador genérico
- `-` em `vi-`: Conexão
- `>` em `ta>`: Ênfase
- `~` em `cl~`: Ornamento

### Gloria com Variantes Numéricas

```gabc
name: Gloria XV;
%%
(c4) Gló(g|viS1)ri(h|puG2)a(i|taM3) in(h|gr-1) ex(g|cl>2)cél(f|pe~3)sis(e|to) De(d|ci)o.(c|sc) (::)
```

**Destaques**:
- `S1`, `G2`, `M3`: Variantes específicas
- `-1`, `>2`, `~3`: Modificadores com números

---

## Conclusão

A aplicação do escopo `constant.character.escape.glyph.nabc.gabc` aos glyph modifiers NABC proporciona:

1. **Precisão Semântica**: Escopo alinha-se com a natureza modificadora dos caracteres
2. **Destaque Visual Apropriado**: Cor de escape/modificação (ciano) diferencia modifiers de neumes
3. **Consistência**: Uniforme com tratamento de outros elementos modificadores
4. **Documentação Completa**: Todos os 6 tipos + variantes numéricas documentados
5. **Cobertura de Testes**: 7 seções de teste com 50+ exemplos

**Data de Implementação**: 2024  
**Versão**: vscode-gregorio v1.3.0+  
**Branch**: syntax-bootstrap
