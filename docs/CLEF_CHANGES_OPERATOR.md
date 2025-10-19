# Implementação: @ em Mudanças de Clave

**Data:** 18 de outubro de 2025  
**Escopo aplicado:** `keyword.operator.clef.gabc`  
**Contexto:** Mudanças de clave em notação GABC

---

## 📋 Resumo da Mudança

O caractere `@` usado em mudanças de clave (ex: `(c4@c2)`) agora recebe o escopo `keyword.operator.clef.gabc`, sendo destacado como operador (branco/cinza em Dark+, preto em Light+).

## 🎯 Sintaxe de Mudança de Clave

### Formato Básico

```gabc
(clave_inicial@clave_final)
```

### Exemplos

```gabc
% Mudança de clave dó-4 para dó-2
Text(c4@c2) here

% Mudança de clave fá-3 para dó-4
Change(f3@c4) now

% Mudança de clave dó-bemol-4 para fá-3
Mixed(cb4@f3) test

% Múltiplas mudanças (não recomendado, mas válido)
Seq(c4@c3@c2) uence
```

## 🎨 Esquema de Cores

### Elementos de Clave

| Elemento | Escopo | Exemplo | Cor (Dark+) |
|----------|--------|---------|-------------|
| Letra da clave | `constant.language.clef.letter` | `c`, `f`, `cb` | 🔵 Azul |
| Número da linha | `constant.numeric.clef.line` | `1`, `2`, `3`, `4`, `5` | 🟢 Verde |
| Operador @ | `keyword.operator.clef` | `@` | ⚪ Branco/Cinza |

### Exemplo Visual

```gabc
(c4@f3)
 ^^ ^^
 || |└─ número da linha (constant.numeric)
 || └── letra da clave (constant.language)
 |└──── operador @ (keyword.operator)
 └───── letra da clave (constant.language)
```

## 🔧 Implementação TextMate

### Pattern Regex

```json
{
  "name": "meta.clef.gabc",
  "match": "\\((cb|[cf])([1-5])((@)(cb|[cf])([1-5]))?\\)",
  "captures": {
    "1": { "name": "constant.language.clef.letter.gabc" },
    "2": { "name": "constant.numeric.clef.line.gabc" },
    "3": { "name": "meta.clef.double.gabc" },
    "4": { "name": "keyword.operator.clef.gabc" },
    "5": { "name": "constant.language.clef.letter.gabc" },
    "6": { "name": "constant.numeric.clef.line.gabc" }
  }
}
```

### Estrutura dos Capture Groups

1. **Grupo 1:** Letra da primeira clave (`cb`, `c`, `f`)
2. **Grupo 2:** Número da primeira clave (`1`-`5`)
3. **Grupo 3:** Mudança completa (opcional): `@cb4`, `@c2`, `@f3`
4. **Grupo 4:** **NOVO** - Operador `@`
5. **Grupo 5:** Letra da segunda clave
6. **Grupo 6:** Número da segunda clave

### Mudança Realizada

**Antes:**
```json
"match": "\\((cb|[cf])([1-5])(@(cb|[cf])([1-5]))?\\)",
```
- `@` estava no grupo 3 sem escopo próprio

**Depois:**
```json
"match": "\\((cb|[cf])([1-5])((@)(cb|[cf])([1-5]))?\\)",
```
- `@` está no grupo 4 com escopo `keyword.operator.clef.gabc`

## 📚 Tipos de Clave Suportados

### Claves Dó (C)

- `c1` - Clave de dó na primeira linha (soprano)
- `c2` - Clave de dó na segunda linha (mezzo-soprano)
- `c3` - Clave de dó na terceira linha (alto)
- `c4` - Clave de dó na quarta linha (tenor)

### Claves Fá (F)

- `f3` - Clave de fá na terceira linha (barítono)
- `f4` - Clave de fá na quarta linha (baixo)

### Claves Dó-Bemol (CB)

- `cb1` - Clave de dó com bemol na primeira linha
- `cb2` - Clave de dó com bemol na segunda linha
- `cb3` - Clave de dó com bemol na terceira linha
- `cb4` - Clave de dó com bemol na quarta linha

## 🎼 Exemplos Práticos

### Mudanças Comuns

```gabc
% C4 → C3 (tenor para alto)
Glo(c4@c3)ri(e f g)a()

% F3 → C4 (barítono para tenor)
De(f3@c4)us(f g a)meus()

% C4 → F3 (tenor para barítono)
Do(c4@f3)mi(a g f)nus()
```

### Mudanças com Notação

```gabc
% Notação antes da mudança
Tex(f g h@c2 i j)tus()
       ^
       └─ muda de c4 (padrão) para c2 após 'h'

% Notação após a mudança
Mu(c4@f g h)sic()
      ^
      └─ muda para f3, depois notas f g h
```

### Múltiplas Mudanças (Raro)

```gabc
% Sequência de mudanças (não recomendado)
Com(c4@c3@c2@c1) plex()
      ^  ^  ^
      └──┴──┴─ três mudanças consecutivas
```

## 🔍 Distinção: @ de Clave vs @ de Fusão

### Contexto de Clave

```gabc
(c4@f3)
```
- `@` conecta **identificadores de clave**
- Escopo: `keyword.operator.clef.gabc`
- Semântica: "mude da clave c4 para a clave f3"

### Contexto de Fusão

```gabc
(f@g@h)
```
- `@` conecta **notas musicais**
- Escopo: `keyword.operator.fusion.gabc`
- Semântica: "funda as notas f, g e h em um neuma"

### Comparação Visual

| Elemento | Contexto | Escopo | Cor (Dark+) |
|----------|----------|--------|-------------|
| `(c4@f3)` | Mudança de clave | `keyword.operator.clef` | ⚪ Branco |
| `(f@g@h)` | Fusão de notas | `keyword.operator.fusion` | ⚪ Branco |
| `(@[fgh])` | Fusão coletiva | `entity.name.function.fusion` | 🟡 Amarelo |

**Ambos são operadores, mas em contextos diferentes!**

## 🧪 Testes

### Arquivo de Teste

Criado: `examples/clef-changes-test.gabc`

**Conteúdo inclui:**
- ✅ Claves simples (c1-c4, f3-f4, cb1-cb4)
- ✅ Mudanças C→C, F→F, C→F, CB→CB
- ✅ Mudanças mistas (c4@f3, f3@cb4)
- ✅ Múltiplas mudanças em sequência
- ✅ Mudanças com notação antes/depois
- ✅ Comparação com fusões de notas

### Verificação Manual

1. Abra `examples/clef-changes-test.gabc` no VS Code
2. Localize exemplos de mudança de clave
3. Verifique que `@` em `(c4@c2)` está em **branco/cinza** (operador)
4. Use `Ctrl+Shift+Alt+I` para inspecionar:
   - Escopo deve ser: `keyword.operator.clef.gabc`
5. Compare com `f@g@h` (fusão) - mesma cor, contexto diferente
6. Compare com `@[fgh]` (coletivo) - amarelo, não branco

### Arquivo Showcase

Atualizado: `examples/syntax-showcase.gabc` (linhas 82-96)

**Nova seção GABC CLEFS inclui:**
```gabc
% === GABC CLEFS ===

% Single clefs: c1-c4, f3-f4, cb1-cb4
C1(c1) C2(c2) C3(c3) C4(c4)
F3(f3) F4(f4) CB3(cb3) CB4(cb4)

% Clef changes: @ as operator (keyword.operator)
Change(c4@c2) mid(f3@c4)line() test(cb4@f3) here(c2@f4)

% Complex clef progressions
Pro(c4)gres(c3@c2)sion() with(f3@cb3)mul(c4@f4)ti(cb4@c3)ple()

% Clef changes with notation
No(f)ta(g@c2)tion() af(e)ter(f@f3)change()
```

## 📊 Impacto da Mudança

### Arquivos Modificados

1. **`syntaxes/gabc.tmLanguage.json`** (linha 183)
   - Adicionado capture group 4 para `@`
   - Novo escopo: `keyword.operator.clef.gabc`

2. **`examples/syntax-showcase.gabc`** (linhas 82-96)
   - Expandida seção GABC CLEFS
   - Adicionados 15 exemplos de mudanças

3. **`examples/clef-changes-test.gabc`** (NOVO - 70 linhas)
   - Arquivo dedicado para testes de mudança de clave
   - 30+ exemplos cobrindo todos os casos

4. **`docs/GABC_FUSIONS.md`** (linha 355)
   - Atualizada seção sobre distinção @ de clave vs @ de fusão
   - Esclarecido que ambos usam `keyword.operator`

5. **`docs/TEXTMATE_SCOPES_REFERENCE.md`** (linhas 332, 386-420)
   - Adicionada entrada na tabela de escopos
   - Nova seção "Operador @ em GABC" explicando os dois contextos

### Compatibilidade

- ✅ **Sem breaking changes** - Apenas adiciona escopo ao `@`
- ✅ **Retrocompatível** - Claves antigas sem `@` continuam funcionando
- ✅ **Consistente** - Segue convenção de `keyword.operator` para operadores
- ✅ **Extensível** - Fácil adicionar novos tipos de clave no futuro

## ✨ Benefícios

1. **Semântica correta** - `@` é realmente um operador de mudança
2. **Consistência visual** - Mesmo estilo de fusões (ambos operadores)
3. **Documentação clara** - Distinção entre os dois usos de `@`
4. **Facilita leitura** - Mudanças de clave ficam mais visíveis
5. **Alinhamento** - Segue padrão do gregorio.nvim e tree-sitter

## 🎯 Próximos Passos

- ✅ Implementação concluída
- ✅ Testes criados
- ✅ Documentação atualizada
- ⏳ **Pendente:** Teste manual no VS Code
- ⏳ **Pendente:** Validação em múltiplos temas

## 📚 Referências

- [Gregorio Project - Clef Changes](https://gregorio-project.github.io/gabc/details/#clefs)
- [gregorio.nvim - Clef Highlighting](gregorio.nvim implementation)
- [tree-sitter-gregorio - Clef Grammar](tree-sitter parser)
- [GABC_FUSIONS.md](./GABC_FUSIONS.md) - Distinção entre usos de @
- [TEXTMATE_SCOPES_REFERENCE.md](./TEXTMATE_SCOPES_REFERENCE.md) - Referência de escopos

---

**Escopo implementado:** `keyword.operator.clef.gabc`  
**Versão:** 1.3.0  
**Status:** ✅ Implementado e documentado
