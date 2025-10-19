# Logical Operators - Unified Scope for Control Characters

**Data:** 18 de outubro de 2025  
**Versão:** 1.3.4 (syntax-bootstrap)

## 🎯 Objetivo

Unificar o realce de sintaxe de **operadores lógicos e caracteres de controle** GABC usando o escopo `keyword.operator.logical`, destacando-os de forma consistente em **magenta/roxo** (cor típica de operadores).

Esses caracteres controlam aspectos fundamentais da renderização: espaçamento, quebras de linha, fusão de notas e mudanças de clave.

---

## 📋 Operadores Lógicos Identificados

### Categorias de Operadores

| Categoria | Caracteres | Função | Escopo |
|-----------|-----------|--------|--------|
| **Espaçamento** | `/`, `//`, `!`, `/!` | Controle horizontal de espaços | `keyword.operator.logical.spacing` |
| **Quebras de linha** | `z`, `Z`, `z+`, `z-`, `z0`, `Z+`, `Z-` | Controle de layout vertical | `keyword.operator.logical.line-break` |
| **Fusão** | `@` (entre notas) | Conecta notas em fusão | `keyword.operator.logical.fusion` |
| **Mudança de clave** | `@` (em claves) | Conecta claves em transição | `keyword.operator.logical.clef` |

---

## 📝 Implementações Detalhadas

### 1. Operadores de Espaçamento

#### Descrição
Controlam o espaçamento horizontal entre notas e elementos musicais na mesma linha.

#### Caracteres

| Código | Nome | Função | Exemplo |
|--------|------|--------|---------|
| `/` | Small space | Pequeno espaço adicional | `(f)/g` |
| `//` | Large space | Espaço grande | `(f)//g` |
| `!` | Zero space | Sem espaço (cola elementos) | `(f)!g` |
| `/!` | Combined | Combinação de espaços | `(f)/!g` |
| `///`, `////`... | Multiple | Múltiplos espaços | `(f)///g` |

#### Implementação (gabc.tmLanguage.json)

```json
{
  "name": "keyword.operator.logical.spacing.gabc",
  "match": "/+|!",
  "comment": "Horizontal spacing: / (small), // (larger), ! (zero), /! (combined)"
}
```

#### Mapeamento de Escopos

| Elemento | Escopo | Cor |
|----------|--------|-----|
| `/` | `keyword.operator.logical.spacing` | 🟣 **Magenta/Roxo** |
| `//` | `keyword.operator.logical.spacing` | 🟣 **Magenta/Roxo** |
| `!` | `keyword.operator.logical.spacing` | 🟣 **Magenta/Roxo** |
| `/!` | `keyword.operator.logical.spacing` | 🟣 **Magenta/Roxo** |

#### Regex
```regex
/+|!
^^ ^
|  └─ Ponto de exclamação (zero space)
└──── Uma ou mais barras (small/large space)
```

#### Exemplos

```gabc
%% Small space
Spa(f)cing(g)/test(h)
              ^
              └─ keyword.operator.logical.spacing (MAGENTA)

%% Large space
Test(f)ing(g)//lar(h)ger(i)
             ^^
             └─ keyword.operator.logical.spacing (MAGENTA)

%% Zero space
No(f)!spa(g)!ce(h)
     ^      ^
     └─ keyword.operator.logical.spacing (MAGENTA)

%% Combined
Mix(f)/!ed(g)
      ^^
      └─ keyword.operator.logical.spacing (MAGENTA)
```

---

### 2. Operadores de Quebra de Linha

#### Descrição
Controlam onde e como as quebras de linha ocorrem no layout vertical da partitura.

#### Caracteres Base

| Código | Nome | Função | Justificação |
|--------|------|--------|--------------|
| `z` | Justified break | Quebra com justificação | Sim (alinha à direita) |
| `Z` | Ragged break | Quebra sem justificação | Não (irregular) |

#### Sufixos Opcionais

| Sufixo | Aplicável a | Função |
|--------|-------------|--------|
| `+` | `z`, `Z` | Força quebra nesta posição |
| `-` | `z`, `Z` | Previne quebra nesta posição |
| `0` | `z` apenas | Quebra de largura zero (sem espaço) |

**Nota:** `Z0` é inválido (zero-width incompatível com ragged)

#### Implementação (gabc.tmLanguage.json)

```json
{
  "name": "keyword.operator.logical.line-break.gabc",
  "match": "[zZ][+\\-0]?",
  "comment": "Line breaks: z (justified), Z (ragged), with optional suffixes +/- (force/prevent), 0 (zero-width, z only)"
}
```

#### Mapeamento de Escopos

| Elemento | Escopo | Cor |
|----------|--------|-----|
| `z` | `keyword.operator.logical.line-break` | 🟣 **Magenta/Roxo** |
| `Z` | `keyword.operator.logical.line-break` | 🟣 **Magenta/Roxo** |
| `z+` | `keyword.operator.logical.line-break` | 🟣 **Magenta/Roxo** |
| `z-` | `keyword.operator.logical.line-break` | 🟣 **Magenta/Roxo** |
| `z0` | `keyword.operator.logical.line-break` | 🟣 **Magenta/Roxo** |
| `Z+` | `keyword.operator.logical.line-break` | 🟣 **Magenta/Roxo** |
| `Z-` | `keyword.operator.logical.line-break` | 🟣 **Magenta/Roxo** |

#### Regex
```regex
[zZ][+\-0]?
^^^^  ^^^^^
|     └─ Sufixo opcional: + (força), - (previne), 0 (zero-width)
└──────── z (justified) ou Z (ragged)
```

#### Exemplos

```gabc
%% Basic justified break
First(f) line(g) z
                 ^
                 └─ keyword.operator.logical.line-break (MAGENTA)

%% Ragged break
First(f) Z
         ^
         └─ keyword.operator.logical.line-break (MAGENTA)

%% Forced break
Force(f) z+
         ^^
         └─ keyword.operator.logical.line-break (MAGENTA)

%% Prevent break
Pre(f)vent(g) z-
              ^^
              └─ keyword.operator.logical.line-break (MAGENTA)

%% Zero-width break
Zero(f) z0
        ^^
        └─ keyword.operator.logical.line-break (MAGENTA)
```

---

### 3. Operador de Fusão (@)

#### Descrição
O caractere `@` conecta notas individuais em uma fusão (ligadura), fazendo com que sejam renderizadas como um único neuma.

#### Sintaxe

**Fusão individual:** `f@g@h`
- Conecta notas sequencialmente

**Fusão coletiva:** `@[fgh]`
- Agrupa notas entre colchetes (tratada diferentemente)

#### Implementação (gabc.tmLanguage.json)

```json
{
  "name": "keyword.operator.logical.fusion.gabc",
  "match": "@(?!\\[)",
  "comment": "Individual fusion connector: f@g@h - logical operator between pitches (not before bracket)"
}
```

#### Mapeamento de Escopos

| Elemento | Escopo | Cor |
|----------|--------|-----|
| `@` (entre notas) | `keyword.operator.logical.fusion` | 🟣 **Magenta/Roxo** |
| `@[...]` | `entity.name.function.fusion` | 🟡 **Amarelo** (função) |

#### Regex
```regex
@(?!\[)
^  ^^^
|  └─ Negative lookahead: NÃO seguido por [
└──── Arroba (conector)
```

**Observação:** O regex usa lookahead negativo para **não** capturar `@` em `@[...]`, que tem escopo diferente.

#### Exemplos

```gabc
%% Individual fusion
Fu(f@g@h)sion()
   ^ ^
   └─ keyword.operator.logical.fusion (MAGENTA)

%% Long chain
Long(a@b@c@d@e)chain()
     ^ ^ ^ ^
     └─ keyword.operator.logical.fusion (MAGENTA)

%% Mixed with regular notes
Mix(f)ed(g@h)fu(i)sion()
           ^
           └─ keyword.operator.logical.fusion (MAGENTA)

%% Collective fusion (diferente)
Col(@[ghi])lec()
    ^^^^^
    └─ entity.name.function.fusion (AMARELO) - não magenta!
```

---

### 4. Operador de Mudança de Clave (@)

#### Descrição
O caractere `@` em mudanças de clave conecta a clave atual com a nova clave, indicando uma transição.

#### Sintaxe
```gabc
(c4@f3)  ← Muda de clave C na linha 4 para F na linha 3
(cb4@c2) ← Muda de clave Cb na linha 4 para C na linha 2
```

#### Implementação (gabc.tmLanguage.json)

```json
{
  "match": "\\((cb|[cf])([1-5])((@)(cb|[cf])([1-5]))?\\)",
  "captures": {
    "4": {"name": "keyword.operator.logical.clef.gabc"}
  }
}
```

#### Mapeamento de Escopos

| Elemento | Escopo | Cor |
|----------|--------|-----|
| `c4` | `constant.language.clef.letter` + `constant.numeric.clef.line` | Azul + Verde |
| `@` | `keyword.operator.logical.clef` | 🟣 **Magenta/Roxo** |
| `f3` | `constant.language.clef.letter` + `constant.numeric.clef.line` | Azul + Verde |

#### Regex (dentro do pattern de clave)
```regex
(@)
 ^
 └─ Arroba (conector de mudança de clave) - captura 4
```

#### Exemplos

```gabc
%% Single clef change
(c4) Be(f)fore(g) (c4@f3) af(a)ter(b)
                      ^
                      └─ keyword.operator.logical.clef (MAGENTA)

%% Multiple changes
(c4) First(f) (c4@c2) se(d)cond() (c2@f4) third(e)
                  ^                   ^
                  └─ keyword.operator.logical.clef (MAGENTA)

%% With cb clef
(cb4@c3)
    ^
    └─ keyword.operator.logical.clef (MAGENTA)
```

---

## 🎨 Resumo Visual

### Comparação: Antes vs Depois

#### ANTES (escopos misturados)
```gabc
Spa(f)/cing(g) z         ← / como constant.character (branco), z como constant.character (branco)
Fu(f@g)sion()            ← @ como keyword.operator.fusion (branco)
(c4@f3)                  ← @ como keyword.operator.clef (branco)
```

#### DEPOIS (escopo unificado keyword.operator.logical)
```gabc
Spa(f)/cing(g) z         ← / e z como keyword.operator.logical (MAGENTA) ✓
Fu(f@g)sion()            ← @ como keyword.operator.logical.fusion (MAGENTA) ✓
(c4@f3)                  ← @ como keyword.operator.logical.clef (MAGENTA) ✓
```

### Cores Esperadas

| Operador | Exemplo | Escopo | Cor |
|----------|---------|--------|-----|
| Espaçamento | `/`, `//`, `!` | `keyword.operator.logical.spacing` | 🟣 Magenta |
| Quebra de linha | `z`, `Z`, `z+` | `keyword.operator.logical.line-break` | 🟣 Magenta |
| Fusão | `@` (entre notas) | `keyword.operator.logical.fusion` | 🟣 Magenta |
| Mudança de clave | `@` (em claves) | `keyword.operator.logical.clef` | 🟣 Magenta |

**Nota:** A cor exata (magenta, roxo, pink) depende do tema de cores do VS Code, mas todos usam a mesma família de cores para `keyword.operator`.

---

## 🧪 Testes

### Arquivo de Teste
**Localização:** `examples/logical-operators-test.gabc`  
**Linhas:** 145

#### Estrutura de Testes

1. **SPACING CODES** (linhas 11-28)
   - `/`, `//`, `!`, `/!`, `///`, `////`
   - Todos devem estar em **magenta/roxo**

2. **LINE BREAKS** (linhas 30-56)
   - `z`, `Z`, `z+`, `z-`, `z0`, `Z+`, `Z-`
   - Todos devem estar em **magenta/roxo**

3. **FUSION CONNECTORS** (linhas 58-77)
   - `@` entre notas: `f@g@h`, `i@j@k`
   - Todos os `@` devem estar em **magenta/roxo**
   - `@[...]` deve estar em **amarelo** (diferente)

4. **CLEF CHANGE CONNECTORS** (linhas 79-94)
   - `@` em mudanças de clave: `c4@f3`, `cb4@c3`
   - Todos os `@` devem estar em **magenta/roxo**

5. **COMBINED EXAMPLES** (linhas 96-114)
   - Múltiplos operadores em contexto real
   - Todos devem manter cores consistentes

6. **EDGE CASES** (linhas 116-145)
   - Múltiplos `z` em sequência
   - Mistura de `Z` e `z`
   - Todos os sufixos
   - Fusão em limites de palavras
   - Padrões complexos de espaçamento

### Como Testar

1. Abra `examples/logical-operators-test.gabc` no VS Code
2. Verifique que todos os operadores lógicos estão em **magenta/roxo**:
   - `/`, `//`, `!`, `/!`
   - `z`, `Z`, `z+`, `z-`, `z0`, `Z+`, `Z-`
   - `@` (entre notas em fusões)
   - `@` (em mudanças de clave)
3. Verifique que `@[...]` está em **amarelo** (entity.name.function)
4. Confirme que não há erros de sintaxe

---

## 📊 Estatísticas

### Modificações na Gramática

| Tipo | Modificações |
|------|--------------|
| **Padrões modificados** | 3 (spacing, fusion, clef) |
| **Padrões novos** | 1 (line-break separado) |
| **Escopos alterados** | 4 → `keyword.operator.logical.*` |
| **Linhas modificadas** | ~40 linhas (gabc.tmLanguage.json) |

### Escopos Antes vs Depois

| Elemento | Escopo Antigo | Escopo Novo |
|----------|---------------|-------------|
| `/`, `//`, `!` | `constant.character.spacing` | ✅ `keyword.operator.logical.spacing` |
| `z`, `Z`, sufixos | `constant.character.spacing` | ✅ `keyword.operator.logical.line-break` |
| `@` (fusão) | `keyword.operator.fusion` | ✅ `keyword.operator.logical.fusion` |
| `@` (clave) | `keyword.operator.clef` | ✅ `keyword.operator.logical.clef` |

---

## 🔧 Detalhes Técnicos

### 1. Hierarquia de Escopos

Todos os operadores lógicos seguem a hierarquia:

```
keyword.operator.logical.{tipo}.gabc
└─ keyword
   └─ operator
      └─ logical
         └─ {tipo} (spacing, line-break, fusion, clef)
            └─ gabc (namespace)
```

**Benefícios:**
- ✅ Colorização uniforme (todos são `keyword.operator.logical`)
- ✅ Diferenciação por contexto (sufixo `.spacing`, `.line-break`, etc.)
- ✅ Compatibilidade com temas de cores do VS Code

### 2. Ordem de Aplicação

Os padrões são aplicados na seguinte ordem:

1. Line breaks (`[zZ][+\-0]?`)
2. Spacing (`/+|!`)
3. Fusion (`@(?!\[)`)
4. Clef (dentro do pattern de clave)

Isso garante que caracteres mais específicos (line breaks com sufixos) sejam capturados antes de padrões mais genéricos.

### 3. Regex Especiais

#### Fusion Connector
```regex
@(?!\[)
```
- **Negative lookahead** `(?!\[)` garante que `@[` não seja capturado
- Apenas `@` entre notas é destacado como operador

#### Line Break Suffixes
```regex
[zZ][+\-0]?
```
- Classe de caracteres `[zZ]` captura ambos os tipos
- Sufixo opcional `[+\-0]?` captura todas as variações
- Hífen escapado `\-` para evitar interpretação como range

---

## 📚 Referências

### Documentação Gregorio
- **Spacing:** Controle horizontal de espaços entre elementos
- **Line breaks:** Controle vertical de layout (z = justified, Z = ragged)
- **Fusion:** Ligadura de notas em neuma único
- **Clef changes:** Transição de clave durante a peça

### TextMate Scopes
- `keyword.operator.logical` - Operadores lógicos (magenta/roxo)
- `keyword.operator` - Operadores genéricos
- `constant.character` - Caracteres constantes (branco)

### Semântica de "Logical"

O termo "logical" é apropriado porque esses caracteres:
1. **Controlam o fluxo** da renderização (espaçamento, layout)
2. **Conectam elementos** logicamente (fusão, mudança de clave)
3. **Modificam comportamento** (sufixos de line break)
4. São **operadores de controle**, não dados musicais

Similar a operadores lógicos em linguagens de programação (`&&`, `||`, `!`), eles afetam como o conteúdo é processado e exibido.

---

## ✅ Checklist de Validação

- [x] Espaçamento (`/`, `//`, `!`) com escopo `keyword.operator.logical.spacing`
- [x] Quebras de linha (`z`, `Z`, sufixos) com escopo `keyword.operator.logical.line-break`
- [x] Fusão `@` com escopo `keyword.operator.logical.fusion`
- [x] Mudança de clave `@` com escopo `keyword.operator.logical.clef`
- [x] Arquivo de teste criado (145 linhas)
- [x] Documentação completa
- [x] Sem erros de sintaxe JSON
- [x] Regex testadas para todos os casos
- [x] Lookahead negativo para evitar captura de `@[`
- [x] Todos os sufixos de line break capturados
- [x] Espaçamento múltiplo (`//`, `///`) suportado

---

**Assinado por:** AI Assistant (GitHub Copilot)  
**Data:** 18 de outubro de 2025
