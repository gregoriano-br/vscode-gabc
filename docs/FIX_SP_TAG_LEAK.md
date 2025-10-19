# Correção: Vazamento de Highlight em Tags <sp>

**Data:** 18 de outubro de 2025  
**Problema:** Highlight de `string.unquoted` vazando para fora das tags `</sp>`  
**Status:** ✅ Corrigido

---

## 🐛 Descrição do Problema

### Sintoma

Ao usar tags `<sp>...</sp>`, o realce de sintaxe do conteúdo (escopo `string.unquoted`) estava "vazando" para fora da tag de fechamento `</sp>`, contaminando todo o código subsequente.

### Exemplo do Problema

```gabc
% ANTES (COM VAZAMENTO)
Re<sp>R/</sp>spon(f)so(g)rium()
   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^
   └─ TODO em laranja-avermelhado (string.unquoted)
      Vazamento após </sp>!

After() this() text() should(f) be(g) normal(h)
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
└─ Também contaminado (laranja-avermelhado continua)
```

**Comportamento esperado:**
- Apenas `R/` entre `<sp>` e `</sp>` deveria ser `string.unquoted`
- Texto após `</sp>` deveria voltar ao normal

**Comportamento observado:**
- `R/` E todo o texto após `</sp>` ficava `string.unquoted`
- Vazamento continuava até o fim do arquivo ou próximo elemento

---

## 🔍 Causa Raiz

### Pattern Ganancioso

O pattern usado no conteúdo do `<sp>` era muito ganancioso:

```json
{
  "name": "string.unquoted.special-character.gabc",
  "match": ".+",
  "comment": "Content between <sp> tags"
}
```

### Problema com `.+`

1. **Ganância excessiva:**
   - `.+` significa "um ou mais de QUALQUER caractere"
   - Regex tenta capturar o máximo possível
   - Pode ultrapassar o `</sp>` em certas condições

2. **Interação com `begin/end`:**
   - Pattern `begin: "<sp>"` e `end: "</sp>"` definem região
   - Mas `.+` dentro pode ser ambíguo
   - TextMate pode ter dificuldade em decidir onde parar

3. **Multilinhas e edge cases:**
   - `.+` pode capturar quebras de linha inadvertidamente
   - Comportamento imprevisível com tags consecutivas
   - Vazamento especialmente visível após tags vazias `<sp></sp>`

---

## ✅ Solução Implementada

### Pattern Não-Ganancioso

Mudança para pattern que para explicitamente antes do `<`:

```json
{
  "name": "string.unquoted.special-character.gabc",
  "match": "[^<]+",
  "comment": "Content between <sp> tags - non-greedy, stops at <"
}
```

### Por que `[^<]+` Funciona

1. **Negação de caractere:**
   - `[^<]` = "qualquer caractere EXCETO `<`"
   - `[^<]+` = "um ou mais caracteres que NÃO sejam `<`"

2. **Para antes do fechamento:**
   - Quando encontra `<` (do `</sp>`), para imediatamente
   - Não há ambiguidade sobre onde terminar
   - Garante que não ultrapassa o delimitador

3. **Comportamento previsível:**
   - Sempre para antes do `<` do `</sp>`
   - Funciona com tags consecutivas: `<sp>R/</sp><sp>V/</sp>`
   - Funciona com tags vazias: `<sp></sp>`
   - Não captura quebras de linha além do necessário

---

## 🧪 Testes de Validação

### Arquivo de Teste Criado

**`examples/sp-tag-test.gabc`** (80+ linhas)

### Casos de Teste

#### 1. Básico - Sem Vazamento

```gabc
Re<sp>R/</sp>spon(f)so(g)rium()
   ^^^^^^^    ^^^^^^^^^^^^^^^^
   string     NORMAL (notas em laranja, não string)
```

✅ **Esperado:** Apenas `R/` é `string.unquoted`
✅ **Verificar:** `spon(f)so(g)rium()` em cor normal (não laranja-avermelhado)

#### 2. Múltiplas Tags

```gabc
Ver<sp>V/</sp>sus(h) <sp>A/</sp>an(i)ti(j)pho(k)na()
    ^^^^^^^              ^^^^^^^
    string               string

         ^^^^^ ^^                 ^^^^^^^^^^^^^^^^^^^
         NORMAL (entre tags)      NORMAL (após última tag)
```

✅ **Esperado:** Apenas conteúdo dentro das tags é `string.unquoted`
✅ **Verificar:** Texto entre e após tags em cor normal

#### 3. Tags Vazias

```gabc
Em<sp></sp>pty() test(f) here(g)
   ^^^^^^^
   vazio (não deve causar vazamento)

          ^^^^^^^^^^^^^^^^^^^^^^
          NORMAL (não deve ser afetado)
```

✅ **Esperado:** Tag vazia não causa vazamento
✅ **Verificar:** Texto após tag vazia em cor normal

#### 4. Tags Consecutivas

```gabc
<sp>R/</sp><sp>V/</sp><sp>A/</sp>Con(k)se(l)cu(m)tive()
^^^^^^^    ^^^^^^^    ^^^^^^^
string     string     string

                                ^^^^^^^^^^^^^^^^^^^^
                                NORMAL
```

✅ **Esperado:** Cada tag captura apenas seu conteúdo
✅ **Verificar:** Texto após última tag em cor normal

#### 5. Com Acidentes

```gabc
Mix<sp>R/</sp>ed(fx) <sp>V/</sp>with(gy) <sp>'ae</sp>ac(h#)ci(ix)dents()
    ^^^^^^^              ^^^^^^^              ^^^^^^^^
    string               string               string

               ^^^^^ ^^            ^^^^^^ ^^                ^^^^^^^^^^^^^
               NORMAL               NORMAL                   NORMAL
               (fx=amarelo)         (gy=amarelo)            (h#,ix=amarelo)
```

✅ **Esperado:** Tags não interferem com acidentes
✅ **Verificar:** Acidentes `fx`, `gy`, `h#`, `ix` em amarelo (não afetados)

---

## 📊 Impacto da Mudança

### Arquivos Modificados

1. **`syntaxes/gabc.tmLanguage.json`** (linha 903)
   - Pattern: `.+` → `[^<]+`
   - Comentário atualizado explicando o motivo

2. **`examples/sp-tag-test.gabc`** (NOVO - 80+ linhas)
   - Arquivo dedicado para testar vazamento
   - Múltiplos casos de teste
   - Comentários explicativos de verificação

3. **`docs/ACCIDENTALS_SPECIAL_CHARS.md`** (linhas 340-395)
   - Seção "Por que o vazamento acontecia?"
   - Comparação `.+` vs `[^<]+`
   - Exemplo visual antes/depois
   - Referência ao arquivo de teste

### Compatibilidade

- ✅ **Sem breaking changes** - Funcionalidade mantida
- ✅ **Melhor comportamento** - Mais previsível e correto
- ✅ **Retrocompatível** - Arquivos GABC antigos funcionam igual
- ✅ **Cobertura mantida** - Ainda captura R/, V/, A/, 'ae, 'oe, etc.

---

## 🎨 Comparação Visual

### Dark+ Theme

#### ANTES (Com Vazamento)

```gabc
Re<sp>R/</sp>spon(f)so(g)rium()
   🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠
   (tudo em laranja-avermelhado = vazamento)

After() text() here()
🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠
(vazamento continua)
```

#### DEPOIS (Sem Vazamento)

```gabc
Re<sp>R/</sp>spon(f)so(g)rium()
   🟠🟠🟠⚪⚪ ⚪⚪⚪⚪🟠🟠🟠🟠🟠🟠🟠
   R/     </sp> texto(notas)
   └─string  └─normal

After() text() here()
⚪⚪⚪⚪⚪ ⚪⚪⚪⚪⚪ ⚪⚪⚪⚪⚪
(tudo normal, sem vazamento)
```

---

## 🔧 Detalhes Técnicos

### Regex Comparison

| Pattern | Significado | Comportamento | Problema |
|---------|-------------|---------------|----------|
| `.+` | "1+ qualquer char" | Ganancioso, captura máximo | Pode ultrapassar `</sp>` |
| `.+?` | "1+ qualquer char (lazy)" | Não-ganancioso, captura mínimo | Melhor, mas ainda ambíguo |
| `[^<]+` | "1+ chars exceto `<`" | Para antes de `<` | ✅ Correto e previsível |

### Por que não usar `.+?`?

Embora `.+?` (lazy) seja melhor que `.+`, ainda pode ter problemas:

```gabc
% Com .+? pode haver ambiguidade em casos extremos
<sp>text</sp>more<sp>text2</sp>
```

`[^<]+` é mais explícito e robusto:
- Sempre para antes do primeiro `<` encontrado
- Não há ambiguidade sobre o que capturar
- Mais eficiente (não precisa backtrack)

### TextMate Begin/End Scopes

A estrutura `begin/end` funciona assim:

```json
{
  "begin": "<sp>",           // ← Inicia região
  "end": "</sp>",            // ← Termina região
  "patterns": [              // ← Aplica dentro da região
    { "match": "[^<]+" }     // ← CRUCIAL: não pode capturar o 'end'
  ]
}
```

**Regra importante:** Patterns dentro NUNCA devem capturar o delimitador `end`, senão ele "come" o fechamento e a região nunca termina.

---

## ✨ Benefícios da Correção

1. ✅ **Highlight preciso** - Apenas conteúdo `<sp>` é `string.unquoted`
2. ✅ **Sem contaminação** - Texto após `</sp>` volta ao normal
3. ✅ **Previsível** - Comportamento consistente em todos os casos
4. ✅ **Robusto** - Funciona com tags vazias, consecutivas, etc.
5. ✅ **Performance** - Pattern mais eficiente, sem backtracking

---

## 🧪 Como Testar

### 1. Teste Visual Básico

```bash
code examples/sp-tag-test.gabc
```

**Verificar:**
- [ ] `R/`, `V/`, `A/` dentro de `<sp>` em laranja-avermelhado
- [ ] Tags `<sp>` e `</sp>` em branco/cinza
- [ ] Texto APÓS `</sp>` em cores normais (não laranja-avermelhado)
- [ ] Notas `(f)`, `(g)`, `(h)` em laranja (não afetadas)

### 2. Teste com Inspecionar Escopos

1. Abra `examples/sp-tag-test.gabc`
2. Use `Ctrl+Shift+Alt+I` (Inspect Editor Tokens and Scopes)
3. Clique em `R/` dentro de `<sp>R/</sp>`
   - ✅ Deve mostrar: `string.unquoted.special-character.gabc`
4. Clique em `spon` após `</sp>`
   - ✅ NÃO deve mostrar `string.unquoted`
   - ✅ Deve mostrar escopo normal de texto

### 3. Teste de Vazamento

```gabc
% Cole este código e verifique:
Test<sp>R/</sp>ing() here(f) now(g)

% Se CORRETO:
% - "R/" em laranja-avermelhado
% - "ing() here(f) now(g)" em cores normais

% Se INCORRETO (vazamento):
% - TUDO após <sp> em laranja-avermelhado
```

---

## 📚 Referências

### Documentação TextMate

- [TextMate Language Grammars - Begin/End Rules](https://macromates.com/manual/en/language_grammars#begin_end_rules)
- [Regex Best Practices - Character Classes](https://www.regular-expressions.info/charclass.html)

### Arquivos Relacionados

- `syntaxes/gabc.tmLanguage.json` - Implementação da gramática
- `examples/sp-tag-test.gabc` - Arquivo de teste de vazamento
- `docs/ACCIDENTALS_SPECIAL_CHARS.md` - Documentação completa

---

## 💡 Lições Aprendidas

1. **Evite `.+` em begin/end patterns** - Use character classes `[^X]+`
2. **Sempre teste edge cases** - Tags vazias, consecutivas, multilinhas
3. **Inspecione escopos** - Use `Ctrl+Shift+Alt+I` para debug
4. **Crie arquivos de teste** - Documente casos problemáticos
5. **Documente o "por quê"** - Explique a escolha do pattern

---

**Problema:** Vazamento de highlight `<sp>` para fora de `</sp>`  
**Causa:** Pattern ganancioso `.+`  
**Solução:** Pattern não-ganancioso `[^<]+`  
**Status:** ✅ Corrigido e testado  
**Data:** 18 de outubro de 2025
