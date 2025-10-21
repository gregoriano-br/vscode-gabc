# Above-Lines Text - Correção de Compreensão

## ⚠️ Problema Identificado

Havia uma compreensão equivocada sobre onde os atributos de "above-lines text" (`[alt:...]`, `[translation:...]`, etc.) devem aparecer no código GABC.

### ❌ Compreensão Incorreta (ERRADA)

```gabc
% INCORRETO - atributos fora dos parênteses
A[alt:alternative]bove() li[translation:English]nes() 
te[nbc:notation]xt() [ob:observation]here()
```

### ✅ Compreensão Correta

```gabc
% CORRETO - atributos dentro dos parênteses, após notas
A(f[alt:alternative]g[alt:another])bove() 
li(h[translation:English]i[translation:version])nes() 
te(j[nbc:St.Gall]k[ob:1]l[ob:0])xt()
```

## 📋 Verificação nos Projetos

### ✅ vscode-gregorio

**Status:** ✅ **CORRETO**

A gramática TextMate está implementada corretamente:

1. **`gabc-above-lines` definido** (linhas 574-602 de `gabc.tmLanguage.json`):
   ```json
   "gabc-above-lines": {
     "patterns": [{
       "name": "meta.above-lines.gabc",
       "begin": "\\[",
       "end": "\\]",
       "patterns": [
         {
           "match": "alt:|translation:|nbc:|ob:|ol:",
           "name": "keyword.control.above-lines.gabc"
         }
       ]
     }]
   }
   ```

2. **Incluído em `gabc-snippet`** (linha 478):
   ```json
   "gabc-snippet": {
     "patterns": [
       { "include": "#gabc-above-lines" }
     ]
   }
   ```

3. **`gabc-snippet` usado dentro de `notation-group`** (linhas 257-277):
   ```json
   "notation-group": {
     "begin": "\\(",
     "end": "\\)",
     "patterns": [
       { "include": "#gabc-snippet" }
     ]
   }
   ```

**Conclusão:** A gramática reconhece corretamente `[alt:text]` **dentro dos parênteses**.

**Correção aplicada:** `examples/syntax-showcase.gabc` foi corrigido (linhas 102-112).

---

### ✅ tree-sitter-gregorio

**Status:** ✅ **CORRETO**

A gramática tree-sitter está implementada corretamente:

1. **`attribute` definido** (linhas 493-512 de `grammar.js`):
   ```javascript
   attribute: $ => seq(
     '[',
     field('name', $.attr_name),
     ':',
     field('value', optional($.attr_value)),
     ']'
   ),
   
   attr_name: $ => choice(
     'alt',               // above-lines text
     'cs', 'cn',          // choral signs
     'ob', 'ub', 'ocb', 'ocba',  // braces
     // ... outros
   )
   ```

2. **`attribute` incluído em `gabc_snippet`** (linha 221):
   ```javascript
   gabc_snippet: $ => repeat1(
     choice(
       $.pitch,
       $.attribute,  // ← Aqui!
       $.bar,
       // ...
     )
   )
   ```

3. **`gabc_snippet` usado dentro de `notation`** (linhas 189-194):
   ```javascript
   notation: $ => seq(
     '(',
     optional($.snippet_list),
     ')'
   )
   ```

**Conclusão:** A gramática reconhece corretamente `[alt:text]` **dentro dos parênteses**.

**Ação:** Nenhuma correção necessária.

---

### ✅ gregorio.nvim

**Status:** ✅ **CORRETO**

A sintaxe Vim está implementada corretamente:

1. **`gabcAttrAboveLinesText` definido** (linha 644 de `syntax/gabc.vim`):
   ```vim
   syntax match gabcAttrAboveLinesText /\[alt:\([^\]]\+\)\]/ contained containedin=gabcSnippet
   ```

2. **`contained containedin=gabcSnippet`** garante que só é reconhecido dentro de snippets GABC.

3. **`gabcSnippet` definido dentro de parênteses** (linhas anteriores):
   ```vim
   syntax region gabcSnippet start='(' end=')' contains=...
   ```

**Exemplos de teste corretos** (em `tests/specialized_attributes_test.gabc`):
```gabc
(f[alt:cresc.]g[alt:dim.]h) text;
(f[cs:crescendo]g'_[nv:\textit{rit.}]h[alt:*]:) text(i[ll:0.5]+) z+;
```

**Conclusão:** A sintaxe Vim reconhece corretamente `[alt:text]` **dentro dos parênteses**.

**Ação:** Nenhuma correção necessária.

---

### ❓ gregorio-lsp (Verificação Pendente)

**Status:** 🔍 **REQUER VERIFICAÇÃO**

Não foram encontradas referências diretas a atributos `[alt:...]` no código do LSP durante a busca.

**Possíveis cenários:**

1. **Cenário 1:** O LSP não valida esses atributos (apenas sintaxe básica).
2. **Cenário 2:** A validação está em outro arquivo não verificado.
3. **Cenário 3:** Não há validação específica para above-lines text.

**Recomendação:** Verificação manual do código do LSP para confirmar se há alguma validação de posição de atributos.

---

## 📖 Documentação Oficial do Gregorio

De acordo com a documentação oficial e exemplos no projeto Gregorio:

### Atributos de Nota (Note-level Attributes)

Atributos aparecem **imediatamente após uma nota**, dentro dos parênteses:

```gabc
% Formato: (nota[atributo:valor]nota[atributo:valor]...)
(f[alt:cresc.]g[alt:dim.]h) text;
```

### Tipos de Atributos Above-Lines

1. **`[alt:text]`** - Texto alternativo exibido acima da pauta
2. **`[translation:text]`** - Tradução (similar a `[alt:]`)
3. **`[nbc:text]`** - Anotação NABC específica
4. **`[ob:1]` / `[ob:0]`** - Overbrace (início/fim de grupo visual)
5. **`[ol:text]`** - Outra forma de texto acima da linha

### Outros Atributos de Nota

- **`[cs:text]`** - Choral signs (indicações de performance)
- **`[cn:text]`** - Choral NABC
- **`[ll:value]`** - Stem length (comprimento de haste)
- **`[nv:tex]`** - Verbatim TeX no nível da nota
- **`[nocustos]`** - Suprime custos após a nota

### Posicionamento Correto

```gabc
% ✅ CORRETO: Atributos após notas, dentro dos parênteses
Ky(f[alt:crescendo]g[cs:forte]h[nv:\textit{rit.}])ri(i)e() (::)

% ✅ CORRETO: Múltiplos atributos na mesma nota
Do(f[alt:*][cs:forte][nocustos])mi(g)nus() (::)

% ✅ CORRETO: Overbraces para agrupar visualmente
Gló(f[ob:1]g[ob:0]h[ob:1]i[ob:0])ri(j)a() (::)

% ❌ INCORRETO: Atributos fora dos parênteses
Ky[alt:crescendo]ri(fg)e() (::)

% ❌ INCORRETO: Atributos na letra, não na nota
Ky(fg)[alt:crescendo]e() (::)
```

---

## 🔧 Correções Aplicadas

### 1. vscode-gregorio/examples/syntax-showcase.gabc

**Antes (linhas 102-104):**
```gabc
% Above-lines prefixes: alt:, translation:, nbc:, ob:, ol:
A[alt:alternative]bove() li[translation:English]nes() 
te[nbc:notation]xt() [ob:observation]here() [ol:other]too()
```

**Depois (linhas 102-112):**
```gabc
% Above-lines text appears INSIDE parentheses, after a note
% Prefixes: alt:, translation:, nbc:, ob:, ol:
A(f[alt:alternative]g[alt:another])bove() 
li(h[translation:English]i[translation:version])nes() 
te(j[nbc:St.Gall]k[ob:1]l[ob:0])xt() 
ex(f[ol:other text])am(g)ple()
```

---

## ✅ Status Final

| Projeto | Status | Observação |
|---------|--------|------------|
| **vscode-gregorio** | ✅ Correto | Gramática TextMate correta, exemplo corrigido |
| **tree-sitter-gregorio** | ✅ Correto | Gramática reconhece atributos dentro de snippets |
| **gregorio.nvim** | ✅ Correto | Sintaxe Vim + testes corretos |
| **gregorio-lsp** | 🔍 Verificar | Sem referências encontradas, validação manual necessária |

---

## 📚 Referências

- [Gregorio Project - GABC Notation](https://gregorio-project.github.io/gabc/)
- [Gregorio GregorioRef - Attributes](https://gregorio-project.github.io/gabc/details/attributes.html)
- gregorio.nvim: `tests/specialized_attributes_test.gabc`
- gregorio.nvim: `docs/SYNTAX_DEVELOPMENT.md` (linhas 2740-2900)

---

**Data da correção:** 18 de outubro de 2025  
**Arquivo corrigido:** `vscode-gregorio/examples/syntax-showcase.gabc`  
**Implementações verificadas:** TextMate, Tree-sitter, VimScript ✅
