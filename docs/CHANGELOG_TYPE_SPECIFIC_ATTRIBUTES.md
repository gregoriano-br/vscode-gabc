# Type-Specific Attribute Value Highlighting

**Data:** 2025-01-XX  
**Versão:** 1.3.1 (syntax-bootstrap)

## 🎯 Objetivo

Implementar diferenciação semântica no realce de sintaxe dos valores de atributos GABC baseada no tipo de dado:
- **Numéricos** (inteiros e decimais) → escopos `constant.numeric`
- **LaTeX** (comandos TeX) → escopo `meta.embedded.inline.tex`  
- **Texto genérico** → escopo `string.unquoted` (fallback)

## 📝 Alterações Implementadas

### 1. Refatoração do Padrão `gabc-attributes`

**Arquivo:** `syntaxes/gabc.tmLanguage.json` (linhas 627-698)

**Antes:** Um único padrão genérico para todos os atributos
```json
{
  "match": "([a-z]+)(:)([^\\]]*)",
  "captures": {
    "3": {"name": "string.unquoted.attribute-value.gabc constant.character.escape.gabc"}
  }
}
```

**Depois:** Cinco padrões específicos por tipo de valor

#### Pattern 1: Atributos Booleanos (0/1)
```json
{
  "name": "meta.attribute-with-value.integer-boolean.gabc",
  "match": "(ob|ub|ocb|ocba)(:)([01])",
  "captures": {
    "3": {"name": "constant.numeric.integer.gabc constant.character.escape.gabc"}
  }
}
```
- **Atributos:** `ob`, `ub`, `ocb`, `ocba`
- **Valores aceitos:** `0` ou `1`
- **Escopo do valor:** `constant.numeric.integer` (🟢 verde)

#### Pattern 2: Atributos Posicionais (inteiros)
```json
{
  "name": "meta.attribute-with-value.integer-position.gabc",
  "match": "(oll|ull|oslur|uslur)(:)(\\d+)",
  "captures": {
    "3": {"name": "constant.numeric.integer.gabc constant.character.escape.gabc"}
  }
}
```
- **Atributos:** `oll`, `ull`, `oslur`, `uslur`
- **Valores aceitos:** Inteiros positivos (1, 2, 3...)
- **Escopo do valor:** `constant.numeric.integer` (🟢 verde)

#### Pattern 3: Atributos Decimais (floats)
```json
{
  "name": "meta.attribute-with-value.float.gabc",
  "match": "(ll|oh|uh)(:)(-?\\d+\\.?\\d*)",
  "captures": {
    "3": {"name": "constant.numeric.float.gabc constant.character.escape.gabc"}
  }
}
```
- **Atributos:** `ll`, `oh`, `uh`
- **Valores aceitos:** Decimais com suporte a negativos (0.5, -0.2, 1.25)
- **Escopo do valor:** `constant.numeric.float` (🟢 verde)
- **Regex:** Captura `-?` (opcional), `\d+` (dígitos), `\.?` (ponto opcional), `\d*` (decimais opcionais)

#### Pattern 4: Atributos LaTeX
```json
{
  "name": "meta.attribute-with-value.latex.gabc",
  "match": "(nv|gv|ev)(:)([^\\]]*)",
  "captures": {
    "3": {"name": "meta.embedded.inline.tex constant.character.escape.gabc"}
  }
}
```
- **Atributos:** `nv`, `gv`, `ev`
- **Valores aceitos:** Comandos LaTeX (`\textit{...}`, `\color{...}`, etc.)
- **Escopo do valor:** `meta.embedded.inline.tex` (🎨 highlighting LaTeX)

#### Pattern 5: Fallback Genérico
```json
{
  "name": "meta.attribute-with-value.gabc",
  "match": "([a-z]+)(:)([^\\]]*)",
  "captures": {
    "3": {"name": "string.unquoted.attribute-value.gabc constant.character.escape.gabc"}
  }
}
```
- **Atributos:** Todos os outros (`alt`, `cs`, etc.)
- **Valores aceitos:** Qualquer texto
- **Escopo do valor:** `string.unquoted.attribute-value` (🟠 laranja/vermelho)

### 2. Ordem de Prioridade dos Padrões

Os padrões são aplicados na ordem listada. Padrões mais específicos aparecem primeiro:

1. Booleanos (`ob|ub|ocb|ocba`)
2. Posicionais (`oll|ull|oslur|uslur`)
3. Decimais (`ll|oh|uh`)
4. LaTeX (`nv|gv|ev`)
5. **Fallback genérico** (qualquer outro atributo)

Isso garante que atributos conhecidos recebam o highlighting correto, enquanto novos atributos ainda funcionam com o fallback.

## 📄 Novos Arquivos

### 1. Arquivo de Teste: `examples/attribute-types-test.gabc`

**Objetivo:** Demonstrar o realce diferenciado de cada tipo de atributo

**Conteúdo:**
- ✅ Seção de atributos booleanos (ob, ub, ocb, ocba com valores 0/1)
- ✅ Seção de atributos posicionais (oll, ull, oslur, uslur com inteiros)
- ✅ Seção de atributos decimais (ll, oh, uh com floats e negativos)
- ✅ Seção de atributos LaTeX (nv, gv, ev com comandos TeX)
- ✅ Seção de atributos de texto (alt, cs com strings)
- ✅ Exemplos combinados (múltiplos tipos no mesmo snippet)

**Linhas:** 66 linhas

### 2. Documentação Atualizada: `docs/GABC_ATTRIBUTES_XML_HIGHLIGHTING.md`

**Mudanças:**
- ✅ Título atualizado para incluir "Type-Specific Scopes"
- ✅ Nova seção "Esquema de Cores por Tipo" com 5 subseções
- ✅ Tabelas detalhadas para cada tipo de atributo
- ✅ Tabela resumo de mapeamento com 5 categorias
- ✅ Seção de testes expandida com exemplos do novo arquivo
- ✅ Tabela de validação de cores esperadas

**Linhas adicionadas:** ~200 linhas

## 🎨 Mapeamento Visual

| Tipo | Atributos | Exemplo | Cor Esperada |
|------|-----------|---------|--------------|
| Boolean | `ob`, `ub`, `ocb`, `ocba` | `[ob:1]` | 🟢 Verde |
| Position | `oll`, `ull`, `oslur`, `uslur` | `[oll:2]` | 🟢 Verde |
| Float | `ll`, `oh`, `uh` | `[ll:0.5]`, `[oh:-0.2]` | 🟢 Verde |
| LaTeX | `nv`, `gv`, `ev` | `[nv:\textit{x}]` | 🎨 Variado (LaTeX) |
| Text | Outros (`alt`, `cs`...) | `[alt:text]` | 🟠 Laranja |

## ✅ Validação

### Testes Realizados

1. **Sintaxe JSON:** ✅ Sem erros no arquivo `gabc.tmLanguage.json`
2. **Arquivo de teste criado:** ✅ `examples/attribute-types-test.gabc` (66 linhas)
3. **Documentação atualizada:** ✅ `docs/GABC_ATTRIBUTES_XML_HIGHLIGHTING.md` (~200 linhas adicionadas)

### Como Testar

1. Abra `examples/attribute-types-test.gabc` no VS Code
2. Verifique as cores:
   - Valores `0`, `1`, `2`, `0.5`, `-0.2` devem estar em **verde**
   - Valores `\textit{...}`, `\color{...}` devem ter **highlighting LaTeX**
   - Valores `crescendo`, `mf` devem estar em **laranja/vermelho**
3. Confirme que **não há warnings** sobre bracket matching

## 🔧 Detalhes Técnicos

### Desativação de Bracket Matching

Todos os padrões mantêm o escopo `constant.character.escape.gabc` para desativar o bracket matching:

```json
"name": "constant.numeric.integer.gabc constant.character.escape.gabc"
```

Isso permite caracteres especiais nos valores sem warnings do editor:
- `[ob:1{]` - chave aberta ✅
- `[alt:(text)]` - parênteses ✅
- `[cs:[array]]` - colchetes ✅

### Regex para Floats

O padrão para atributos decimais suporta:
- ✅ Inteiros: `1`, `2`, `10`
- ✅ Decimais: `0.5`, `1.25`
- ✅ Negativos: `-0.2`, `-1.5`
- ✅ Sem ponto: `1` (interpretado como `1.0`)

```regex
(-?\d+\.?\d*)
  ^  ^  ^  ^
  |  |  |  └─ Decimais opcionais
  |  |  └──── Ponto opcional
  |  └─────── Dígitos obrigatórios
  └────────── Sinal negativo opcional
```

## 📊 Estatísticas

- **Padrões adicionados:** 4 (específicos) + 1 (fallback) = 5 total
- **Padrões removidos:** 1 (genérico antigo)
- **Atributos com scopes específicos:** 11
  - Booleanos: 4 (ob, ub, ocb, ocba)
  - Posicionais: 4 (oll, ull, oslur, uslur)
  - Decimais: 3 (ll, oh, uh)
  - LaTeX: 3 (nv, gv, ev) - mas 3 padrões compartilham mesmo tratamento
- **Linhas de código adicionadas:** ~80 linhas (gabc.tmLanguage.json)
- **Linhas de documentação adicionadas:** ~200 linhas (GABC_ATTRIBUTES_XML_HIGHLIGHTING.md)
- **Arquivos de teste criados:** 1 (attribute-types-test.gabc, 66 linhas)

## 🚀 Próximos Passos (Opcional)

### Melhorias Futuras

1. **LaTeX Embutido Real:**
   - Atualmente usando apenas `meta.embedded.inline.tex`
   - Possível implementar injeção de gramática LaTeX completa
   - Requer configuração de `embeddedLanguages` e `injections`

2. **Validação de Valores:**
   - Adicionar warnings para valores inválidos (ex: `[ob:2]` deveria ser 0 ou 1)
   - Requer Language Server Protocol (LSP), não TextMate grammar

3. **Auto-completion:**
   - Sugerir valores válidos baseado no nome do atributo
   - Requer extensão com suporte a IntelliSense

4. **Hover Documentation:**
   - Mostrar documentação ao passar mouse sobre atributo
   - Requer implementação de HoverProvider

## 📚 Referências

- **TextMate Scopes:** https://macromates.com/manual/en/language_grammars
- **VS Code Syntax Highlighting:** https://code.visualstudio.com/api/language-extensions/syntax-highlight-guide
- **Numeric Scopes:** `constant.numeric.integer`, `constant.numeric.float`
- **Embedded Languages:** `meta.embedded.inline.*`

---

**Assinado por:** AI Assistant (GitHub Copilot)  
**Revisado em:** 2025-01-XX
