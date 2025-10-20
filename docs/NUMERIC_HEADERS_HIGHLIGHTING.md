# Numeric Headers - Type-Specific Highlighting

**Data:** 18 de outubro de 2025  
**Versão:** 1.3.3 (syntax-bootstrap)

## 🎯 Objetivo

Implementar realce semântico diferenciado para **cabeçalhos GABC com valores numéricos inteiros**, aplicando o escopo `constant.numeric.integer` para destacar os valores em verde.

---

## 📋 Cabeçalhos Numéricos Identificados

### Cabeçalhos com Valores Inteiros

| Cabeçalho | Faixa/Tipo | Descrição | Exemplo |
|-----------|------------|-----------|---------|
| `mode` | 1-8 (típico) | Modo gregoriano | `mode: 6;` |
| `staff-lines` | 2-5 | Número de linhas da pauta | `staff-lines: 4;` |
| `initial-style` | 0, 1, 2... | Estilo da letra inicial | `initial-style: 1;` |
| `nabc-lines` | 1, 2, 3... | Linhas NABC alternadas | `nabc-lines: 2;` |

---

## 📝 Implementações

### 1. Cabeçalho `mode`

#### Descrição
Especifica o modo gregoriano da peça (I a VIII, ou 1 a 8). O valor é convertido para numerais romanos na saída tipográfica.

#### Sintaxe
```gabc
mode: 1;
mode: 6;
mode: 8;
```

#### Implementação (gabc.tmLanguage.json)

```json
{
  "name": "meta.header.mode.gabc",
  "match": "^\\s*(mode)\\s*(:)\\s*([0-9]+)\\s*(;)\\s*$",
  "captures": {
    "1": {"name": "entity.name.tag.header.mode.gabc"},
    "2": {"name": "punctuation.separator.key-value.gabc"},
    "3": {"name": "constant.numeric.integer.mode.gabc"},
    "4": {"name": "punctuation.terminator.header.gabc"}
  }
}
```

#### Mapeamento de Escopos

| Elemento | Escopo | Cor | Descrição |
|----------|--------|-----|-----------|
| `mode` | `entity.name.tag.header.mode` | Verde água | Nome do cabeçalho |
| `:` | `punctuation.separator.key-value` | Branco | Separador |
| `6` | `constant.numeric.integer` | 🟢 **Verde** | **Valor inteiro** |
| `;` | `punctuation.terminator.header` | Branco | Terminador |

#### Regex
```regex
([0-9]+)
  ^^^^^
  └─ Um ou mais dígitos (inteiros positivos)
```

**Valores típicos:**
- ✅ `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` (modos gregorianos)
- ✅ Também aceita outros números (`9`, `10`, etc.)
- ⚠️ Valores romanos como `VIII` ou `VI` **não** são capturados (ficam como texto laranja)

#### Exemplos

```gabc
%% Modo com valor numérico (verde)
mode: 1;
      ^
      └─ constant.numeric.integer (VERDE)

mode: 6;
      ^
      └─ constant.numeric.integer (VERDE)

%% Modo com numeral romano (texto laranja - não capturado)
mode: VIII;
      ^^^^
      └─ string.unquoted (LARANJA)
```

---

### 2. Cabeçalho `staff-lines`

#### Descrição
Especifica o número de linhas da pauta musical (staff). O valor padrão é 4.

#### Sintaxe
```gabc
staff-lines: 4;
staff-lines: 5;
```

#### Implementação (gabc.tmLanguage.json)

```json
{
  "name": "meta.header.staff-lines.gabc",
  "match": "^\\s*(staff-lines)\\s*(:)\\s*([0-9]+)\\s*(;)\\s*$",
  "captures": {
    "1": {"name": "entity.name.tag.header.staff-lines.gabc"},
    "2": {"name": "punctuation.separator.key-value.gabc"},
    "3": {"name": "constant.numeric.integer.staff-lines.gabc"},
    "4": {"name": "punctuation.terminator.header.gabc"}
  }
}
```

#### Mapeamento de Escopos

| Elemento | Escopo | Cor |
|----------|--------|-----|
| `staff-lines` | `entity.name.tag.header.staff-lines` | Verde água |
| `:` | `punctuation.separator.key-value` | Branco |
| `4` | `constant.numeric.integer` | 🟢 **Verde** |
| `;` | `punctuation.terminator.header` | Branco |

#### Valores Válidos
- ✅ `2` - Pauta de 2 linhas
- ✅ `3` - Pauta de 3 linhas
- ✅ `4` - Pauta de 4 linhas (padrão)
- ✅ `5` - Pauta de 5 linhas
- ⚠️ Valores fora de 2-5 são tecnicamente inválidos mas serão destacados

#### Exemplos

```gabc
staff-lines: 4;
             ^
             └─ constant.numeric.integer (VERDE)

staff-lines: 5;
             ^
             └─ constant.numeric.integer (VERDE)
```

---

### 3. Cabeçalho `initial-style`

#### Descrição
Especifica o estilo da letra inicial (capitular) da peça.

#### Sintaxe
```gabc
initial-style: 0;
initial-style: 1;
initial-style: 2;
```

#### Implementação (gabc.tmLanguage.json)

```json
{
  "name": "meta.header.initial-style.gabc",
  "match": "^\\s*(initial-style)\\s*(:)\\s*([0-9]+)\\s*(;)\\s*$",
  "captures": {
    "1": {"name": "entity.name.tag.header.initial-style.gabc"},
    "2": {"name": "punctuation.separator.key-value.gabc"},
    "3": {"name": "constant.numeric.integer.initial-style.gabc"},
    "4": {"name": "punctuation.terminator.header.gabc"}
  }
}
```

#### Mapeamento de Escopos

| Elemento | Escopo | Cor |
|----------|--------|-----|
| `initial-style` | `entity.name.tag.header.initial-style` | Verde água |
| `:` | `punctuation.separator.key-value` | Branco |
| `1` | `constant.numeric.integer` | 🟢 **Verde** |
| `;` | `punctuation.terminator.header` | Branco |

#### Valores Comuns
- ✅ `0` - Sem inicial decorada
- ✅ `1` - Estilo 1 (padrão)
- ✅ `2` - Estilo 2 (alternativo)

#### Exemplos

```gabc
initial-style: 1;
               ^
               └─ constant.numeric.integer (VERDE)

initial-style: 2;
               ^
               └─ constant.numeric.integer (VERDE)
```

---

### 4. Cabeçalho `nabc-lines` (já implementado)

#### Descrição
Especifica o número de linhas NABC (notação adiastemática) que se alternam com a notação principal.

#### Sintaxe
```gabc
nabc-lines: 1;
nabc-lines: 2;
```

#### Já Implementado
Este cabeçalho **já estava implementado** na versão anterior com escopo `constant.numeric.integer`.

#### Exemplos

```gabc
nabc-lines: 2;
            ^
            └─ constant.numeric.integer (VERDE) ✓ já implementado
```

---

## 🎨 Resumo Visual

### Comparação: Antes vs Depois

#### ANTES (sem diferenciação)
```gabc
mode: 6;              ← valor 6 como STRING (laranja)
staff-lines: 4;       ← valor 4 como STRING (laranja)
initial-style: 1;     ← valor 1 como STRING (laranja)
nabc-lines: 2;        ← valor 2 como INTEGER (verde) ✓ já implementado
```

#### DEPOIS (com diferenciação semântica)
```gabc
mode: 6;              ← valor 6 como INTEGER (VERDE) ✓
staff-lines: 4;       ← valor 4 como INTEGER (VERDE) ✓
initial-style: 1;     ← valor 1 como INTEGER (VERDE) ✓
nabc-lines: 2;        ← valor 2 como INTEGER (VERDE) ✓
```

### Cores Esperadas

| Cabeçalho | Exemplo | Escopo | Cor |
|-----------|---------|--------|-----|
| `mode` | `mode: 6;` | `constant.numeric.integer` | 🟢 Verde |
| `staff-lines` | `staff-lines: 4;` | `constant.numeric.integer` | 🟢 Verde |
| `initial-style` | `initial-style: 1;` | `constant.numeric.integer` | 🟢 Verde |
| `nabc-lines` | `nabc-lines: 2;` | `constant.numeric.integer` | 🟢 Verde |

---

## 🧪 Testes

### Arquivo de Teste
**Localização:** `examples/numeric-headers-test.gabc`  
**Linhas:** 90

#### Estrutura de Testes

1. **MODE HEADER** (linhas 7-14)
   - Valores 1-8 (modos gregorianos típicos)
   - Todos devem estar em **verde**

2. **STAFF-LINES HEADER** (linhas 16-22)
   - Valores 2-5 (faixa válida)
   - Todos devem estar em **verde**

3. **INITIAL-STYLE HEADER** (linhas 24-29)
   - Valores 0, 1, 2 (estilos comuns)
   - Todos devem estar em **verde**

4. **NABC-LINES HEADER** (linhas 31-37)
   - Valores 1, 2, 3 (já implementado)
   - Todos devem estar em **verde**

5. **COMBINED EXAMPLE** (linhas 39-47)
   - Todos os 4 cabeçalhos numéricos juntos
   - Todos os valores em **verde**

6. **EDGE CASES** (linhas 49-66)
   - Dígitos únicos vs múltiplos
   - Valores mínimos e máximos
   - Valores incomuns mas válidos

7. **CONTRAST WITH TEXT** (linhas 68-73)
   - Cabeçalhos de texto (não numéricos)
   - Devem estar em **laranja** (string.unquoted)

8. **MODE WITH ROMAN NUMERALS** (linhas 75-80)
   - `mode: VIII;`, `mode: VI;`
   - Devem estar em **laranja** (não capturados pelo padrão numérico)

### Como Testar

1. Abra `examples/numeric-headers-test.gabc` no VS Code
2. Verifique as cores:
   - **Verde:** Valores numéricos em `mode`, `staff-lines`, `initial-style`, `nabc-lines`
   - **Laranja:** Valores de texto (nomes, annotations, roman numerals)
3. Confirme que não há erros de sintaxe

---

## 📊 Estatísticas

### Modificações na Gramática

| Tipo | Quantidade |
|------|------------|
| **Novos padrões** | 3 (`mode`, `staff-lines`, `initial-style`) |
| **Padrões existentes** | 1 (`nabc-lines` - já implementado) |
| **Total de cabeçalhos numéricos** | 4 |
| **Linhas adicionadas** | ~60 linhas (gabc.tmLanguage.json) |

### Ordem de Prioridade

Os padrões são aplicados na seguinte ordem:

1. `nabc-lines` (específico)
2. `mode` (específico)
3. `staff-lines` (específico)
4. `initial-style` (específico)
5. Cabeçalhos LaTeX (7 cabeçalhos)
6. **Fallback genérico** (qualquer outro cabeçalho)

Isso garante que cabeçalhos numéricos conhecidos recebam highlighting verde, enquanto outros cabeçalhos usam o fallback.

---

## 🔧 Detalhes Técnicos

### Pattern Matching

Todos os cabeçalhos numéricos seguem o mesmo padrão:

```regex
^\\s*(header-name)\\s*(:)\\s*([0-9]+)\\s*(;)\\s*$
  ^     ^^^^^^^^^^^  ^  ^     ^^^^^^^  ^  ^     ^
  |     |            |  |     |        |  |     └─ Fim de linha
  |     |            |  |     |        |  └─────── Terminador ';'
  |     |            |  |     |        └────────── Espaços opcionais
  |     |            |  |     └─────────────────── VALOR NUMÉRICO (captura 3)
  |     |            |  └───────────────────────── Espaços opcionais
  |     |            └──────────────────────────── Separador ':' (captura 2)
  |     └───────────────────────────────────────── Nome do cabeçalho (captura 1)
  └─────────────────────────────────────────────── Início de linha
```

**Características:**
- ✅ Captura apenas valores **exclusivamente numéricos**
- ✅ Requer espaços ao redor dos elementos (regex flexível)
- ✅ Requer terminador `;` no final
- ❌ Não captura valores mistos: `mode: 6a;` ou `mode: VI;`

### Escopo Hierárquico

Cada cabeçalho numérico usa um escopo específico:

```
constant.numeric.integer.mode.gabc
constant.numeric.integer.staff-lines.gabc
constant.numeric.integer.initial-style.gabc
constant.numeric.integer.nabc-lines.gabc
```

Isso permite:
1. Colorização uniforme (todos são `constant.numeric.integer` → verde)
2. Diferenciação por contexto (sufixo `.mode`, `.staff-lines`, etc.)
3. Compatibilidade com temas de cores do VS Code

---

## 📚 Referências

### Documentação Gregorio
- **mode:** Modo gregoriano (I-VIII, 1-8)
- **staff-lines:** Número de linhas da pauta (2-5)
- **initial-style:** Estilo da letra inicial (0, 1, 2...)
- **nabc-lines:** Linhas NABC alternadas (1, 2, 3...)

### TextMate Scopes
- `constant.numeric.integer` - Números inteiros (verde)
- `entity.name.tag.header` - Nomes de cabeçalhos (verde água)
- `string.unquoted.header.value` - Valores de texto (laranja)

### Limitações

1. **Valores romanos não capturados:**
   - `mode: VIII;` → Tratado como texto (laranja)
   - `mode: 8;` → Tratado como número (verde)

2. **Sem validação de faixa:**
   - `mode: 99;` → Destacado em verde (tecnicamente inválido)
   - `staff-lines: 10;` → Destacado em verde (fora da faixa 2-5)
   - Validação semântica requer LSP, não TextMate grammar

3. **Valores mistos:**
   - `mode: 6a;` → Não capturado (fallback para texto laranja)

---

## ✅ Checklist de Validação

- [x] Cabeçalho `mode` com escopo `constant.numeric.integer`
- [x] Cabeçalho `staff-lines` com escopo `constant.numeric.integer`
- [x] Cabeçalho `initial-style` com escopo `constant.numeric.integer`
- [x] Cabeçalho `nabc-lines` já implementado (mantido)
- [x] Arquivo de teste criado (90 linhas)
- [x] Documentação completa
- [x] Sem erros de sintaxe JSON
- [x] Ordem de prioridade correta (específicos antes do fallback)
- [x] Regex testada para valores numéricos puros
- [x] Valores romanos permanecem como texto (design intencional)

---

## 🎯 Resultado Final

### Cabeçalhos Numéricos Implementados

| # | Cabeçalho | Status | Cor |
|---|-----------|--------|-----|
| 1 | `nabc-lines` | ✅ Já existia | 🟢 Verde |
| 2 | `mode` | 🆕 **NOVO** | 🟢 Verde |
| 3 | `staff-lines` | 🆕 **NOVO** | 🟢 Verde |
| 4 | `initial-style` | 🆕 **NOVO** | 🟢 Verde |

**Total:** 4 cabeçalhos numéricos com highlighting verde

---

**Assinado por:** AI Assistant (GitHub Copilot)  
**Data:** 18 de outubro de 2025
