# 📸 Exemplos Visuais: Antes e Depois da Correção LaTeX

**Data**: 18 de outubro de 2025  
**Tipo**: Documentação Visual  

---

## Exemplo 1: Comando Simples

### GABC
```gabc
(c4) Ký(f[nv:\textbf{forte}])ri(g)e.(h) (::)
```

### Antes da Correção ❌
```
[nv:\textbf{forte}]
 │  └──────────────┘
 │        │
 │        └─ Branco simples (sem processamento LaTeX)
 └─ nv (amarelo - entity.other.attribute-name)
```

**Cores**:
- `nv` → 🟡 Amarelo
- `:` → ⚪ Branco
- `\textbf{forte}` → ⚪ Branco (TODO)

### Depois da Correção ✅
```
[nv:\textbf{forte}]
 │  └─────┘ └────┘
 │     │      │
 │     │      └─ Azul claro (argumento LaTeX)
 │     └─ Roxo (comando LaTeX)
 └─ nv (amarelo - nome do atributo)
```

**Cores (Tema Escuro)**:
- `nv` → 🟡 Amarelo `#DCDCAA`
- `:` → ⚪ Branco `#D4D4D4`
- `\textbf` → 🟣 Roxo `#DCDCFE`
- `{` → 🟡 Amarelo `#FFD700`
- `forte` → 🔵 Azul claro `#9CDCFE`
- `}` → 🟡 Amarelo `#FFD700`

---

## Exemplo 2: Múltiplos Atributos

### GABC
```gabc
(c4) Ký(f[nv:\textbf{forte}])ri(g[gv:\emph{piano}])e.(h) (::)
```

### Antes da Correção ❌
```
[nv:\textbf{forte}]  [gv:\emph{piano}]
    ^^^^^^^^^^^^^^       ^^^^^^^^^^^^^
    Todo branco          Todo branco
    (indistinguível)     (indistinguível)
```

**Problema**: Não é possível distinguir `\textbf` de `\emph` visualmente.

### Depois da Correção ✅
```
[nv:\textbf{forte}]  [gv:\emph{piano}]
    ^^^^^^^^            ^^^^^
    Roxo (textbf)       Roxo (emph)
           ^^^^^              ^^^^^
           Azul               Azul
```

**Benefício**: Comandos agora identificáveis por cor e estrutura.

---

## Exemplo 3: LaTeX Verbatim

### GABC
```gabc
(c4) Ma(f[ev:<v>\LaTeX</v>])the(g)ma(h)tics.(i) (::)
```

### Antes da Correção ❌
```
[ev:<v>\LaTeX</v>]
    ^^^^^^^^^^^^^^
    Todo branco (tags + comando misturados)
```

**Problema**: Tags `<v>` e comando `\LaTeX` têm mesma cor.

### Depois da Correção ✅
```
[ev:<v>\LaTeX</v>]
    ^^^         ^^^
    Verde       Verde (tags verbatim)
       ^^^^^^
       Roxo (comando LaTeX)
```

**Cores (Tema Escuro)**:
- `<v>` → 🟢 Verde `#4EC9B0` (tag verbatim)
- `\LaTeX` → 🟣 Roxo `#DCDCFE` (comando LaTeX)
- `</v>` → 🟢 Verde `#4EC9B0` (tag verbatim)

---

## Exemplo 4: Comandos Aninhados

### GABC
```gabc
(c4) Te(f[nv:\textbf{\underline{dupla ênfase}}])sto.(g) (::)
```

### Antes da Correção ❌
```
[nv:\textbf{\underline{dupla ênfase}}]
    ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
    Todo branco (estrutura invisível)
```

**Problema**: Impossível ver aninhamento de comandos.

### Depois da Correção ✅
```
[nv:\textbf{\underline{dupla ênfase}}]
    ^^^^^^^  ^^^^^^^^^^
    Roxo     Roxo (comandos aninhados)
           ^          ^             ^^
           Amarelo (chaves em níveis diferentes)
                    ^^^^^^^^^^^^^
                    Azul claro (argumento final)
```

**Hierarquia Visual**:
1. `\textbf` → Roxo (nível 1)
2. `{` → Amarelo (abertura nível 1)
3. `\underline` → Roxo (nível 2)
4. `{` → Amarelo (abertura nível 2)
5. `dupla ênfase` → Azul claro (conteúdo)
6. `}` → Amarelo (fechamento nível 2)
7. `}` → Amarelo (fechamento nível 1)

---

## Exemplo 5: Comparação com Headers

### GABC
```gabc
name: Kyrie \textbf{XVI};
%%
(c4) Ký(f[nv:\textbf{forte}])ri(g)e.(h) (::)
```

### Antes da Correção ❌

**Header** (já funcionava):
```
name: Kyrie \textbf{XVI};
            ^^^^^^^       ← Roxo (comando LaTeX) ✅
```

**Atributo** (não funcionava):
```
[nv:\textbf{forte}]
    ^^^^^^^^^^^^^^    ← Branco (sem processamento) ❌
```

**Inconsistência**: Headers coloridos, atributos brancos.

### Depois da Correção ✅

**Header** (continua funcionando):
```
name: Kyrie \textbf{XVI};
            ^^^^^^^       ← Roxo (comando LaTeX) ✅
```

**Atributo** (agora funciona):
```
[nv:\textbf{forte}]
    ^^^^^^^           ← Roxo (comando LaTeX) ✅
```

**Consistência**: Ambos agora idênticos! 🎯

---

## Exemplo 6: Detecção de Erros

### GABC com Erro (comando mal escrito)
```gabc
(c4) No(f[nv:\textfb{test}])ta(g) (::)
              ^^^^^
              Erro: deveria ser \textbf
```

### Antes da Correção ❌
```
[nv:\textfb{test}]
    ^^^^^^^^^^^^^^  ← Todo branco (erro invisível)
```

**Problema**: Usuário não sabe que `\textfb` está errado até gerar PDF.

### Depois da Correção ✅
```
[nv:\textfb{test}]
    ^^^^^^^         ← BRANCO (não roxo!)
           ^^^^^    ← Azul (chaves ok)
```

**Feedback Visual**:
- Se comando fica **branco** (não roxo) → ⚠️ **ERRO!**
- Se chaves ficam **amarelas** → ✅ Balanceadas

**Benefício**: Erro detectado **antes** de gerar PDF!

---

## Exemplo 7: Múltiplos Comandos em Sequência

### GABC
```gabc
(c4) Te(f[nv:\textbf{a} \emph{b} \textsc{c}])sto.(g) (::)
```

### Antes da Correção ❌
```
[nv:\textbf{a} \emph{b} \textsc{c}]
    ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^  ← Todo igual
```

**Problema**: Não é possível distinguir onde termina um comando e começa outro.

### Depois da Correção ✅
```
[nv:\textbf{a} \emph{b} \textsc{c}]
    ^^^^^^^    ^^^^^    ^^^^^^^
    Roxo       Roxo     Roxo (3 comandos distintos)
           ^^       ^^        ^^
           Azul     Azul      Azul (3 argumentos)
```

**Estrutura Clara**:
1. `\textbf{a}` → Comando roxo + argumento azul
2. ` ` → Espaço branco (separador)
3. `\emph{b}` → Comando roxo + argumento azul
4. ` ` → Espaço branco (separador)
5. `\textsc{c}` → Comando roxo + argumento azul

---

## Exemplo 8: Todos os Atributos LaTeX

### GABC
```gabc
(c4) 
No(f[nv:\textbf{note voice}])ta(g)
com(h[gv:\emph{gabc voice}])
e(i[ev:\textsc{extra voice}])mais.(j) (::)
```

### Antes da Correção ❌
```
[nv:\textbf{note voice}]   ← Branco
[gv:\emph{gabc voice}]     ← Branco
[ev:\textsc{extra voice}]  ← Branco

Todos indistinguíveis!
```

### Depois da Correção ✅
```
[nv:\textbf{note voice}]   ← Roxo \textbf, Azul argumento
[gv:\emph{gabc voice}]     ← Roxo \emph, Azul argumento
[ev:\textsc{extra voice}]  ← Roxo \textsc, Azul argumento

Todos claramente coloridos!
```

**Benefício**: Fácil identificar qual comando está em qual atributo.

---

## Exemplo 9: Math LaTeX Inline

### GABC
```gabc
(c4) Fór(f[ev:<v>$x^2 + y^2 = z^2$</v>])mu(g)la.(h) (::)
```

### Antes da Correção ❌
```
[ev:<v>$x^2 + y^2 = z^2$</v>]
    ^^^^^^^^^^^^^^^^^^^^^^^^^^  ← Todo branco
```

### Depois da Correção ✅
```
[ev:<v>$x^2 + y^2 = z^2$</v>]
    ^^^                   ^^^^  ← Verde (tags verbatim)
       ^^^^^^^^^^^^^^^^^^       ← Verde/Azul (math LaTeX)
```

**Math Syntax** (dentro de `<v>...</v>`):
- `$` → Verde (delimitador math)
- `x^2`, `y^2`, `z^2` → Azul (variáveis e expoentes)
- `+`, `=` → Branco (operadores)

---

## Exemplo 10: Comparação Lado a Lado (Resumo)

### Formatação Básica

| GABC | Antes | Depois |
|------|-------|--------|
| `[nv:\textbf{bold}]` | ⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪ | 🟡⚪🟣🟣🟣🟣🟣🟣🟡🔵🔵🔵🔵🟡 |
| `[gv:\emph{italic}]` | ⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪ | 🟡⚪🟣🟣🟣🟣🟣🟡🔵🔵🔵🔵🔵🟡 |
| `[ev:\textsc{caps}]` | ⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪ | 🟡⚪🟣🟣🟣🟣🟣🟣🟡🔵🔵🔵🔵🟡 |

**Legenda**:
- 🟡 = Amarelo (nome atributo ou chaves)
- ⚪ = Branco (separador ou texto)
- 🟣 = Roxo (comando LaTeX)
- 🔵 = Azul claro (argumento)

---

## Comparação de Experiência

### Cenário: Escrevendo Atributo com LaTeX

#### Antes da Correção ❌

**Passo 1**: Usuário digita `[nv:\text`
```
[nv:\text
    ^^^^^  ← Tudo branco (sem feedback)
```

**Passo 2**: Usuário digita `bf{`
```
[nv:\textbf{
    ^^^^^^^^  ← Tudo branco (comando reconhecido?)
```

**Passo 3**: Usuário digita `test}`
```
[nv:\textbf{test}
    ^^^^^^^^^^^^^^  ← Tudo branco (balanceado?)
```

**Passo 4**: Usuário fecha `]`
```
[nv:\textbf{test}]
    ^^^^^^^^^^^^^^  ← Tudo branco (está correto?)
```

**Resultado**: Usuário não tem certeza se está correto até gerar PDF! 😕

---

#### Depois da Correção ✅

**Passo 1**: Usuário digita `[nv:\text`
```
[nv:\text
    ^^^^^  ← Branco (ainda digitando...)
```

**Passo 2**: Usuário digita `bf{`
```
[nv:\textbf{
    ^^^^^^^  ← ROXO! (comando reconhecido!) ✅
           ^  ← Amarelo! (chave aberta!) ✅
```

**Passo 3**: Usuário digita `test`
```
[nv:\textbf{test
    ^^^^^^^      ← Roxo (comando ok) ✅
           ^     ← Amarelo (chave aberta) ⏳
            ^^^^  ← Azul claro (argumento) ✅
```

**Passo 4**: Usuário digita `}`
```
[nv:\textbf{test}
    ^^^^^^^      ← Roxo (comando ok) ✅
           ^   ^  ← 2 Amarelos (balanceado!) ✅
            ^^^^  ← Azul claro (argumento) ✅
```

**Passo 5**: Usuário fecha `]`
```
[nv:\textbf{test}]
 ^^ ^^^^^^^ ^^^^ ^
 │  │       │    └─ Branco (fechamento atributo)
 │  │       └─ Azul claro (argumento válido)
 │  └─ Roxo (comando reconhecido)
 └─ Amarelo (nome atributo)
```

**Resultado**: Usuário **sabe** que está correto antes de gerar PDF! 😊

---

## Resumo Visual

### Cores por Elemento (Tema Escuro)

| Elemento | Antes | Depois | Escopo |
|----------|-------|--------|--------|
| Nome atributo (`nv`) | 🟡 Amarelo | 🟡 Amarelo | `entity.other.attribute-name` |
| Separador (`:`) | ⚪ Branco | ⚪ Branco | `punctuation.separator` |
| Comando LaTeX (`\textbf`) | ⚪ **Branco** | 🟣 **Roxo** | `support.function.latex` |
| Chave abertura (`{`) | ⚪ **Branco** | 🟡 **Amarelo** | `punctuation.definition.group.begin` |
| Argumento (`test`) | ⚪ **Branco** | 🔵 **Azul claro** | `meta.group.braces.tex` |
| Chave fechamento (`}`) | ⚪ **Branco** | 🟡 **Amarelo** | `punctuation.definition.group.end` |

**Mudança**: De 2 cores (amarelo + branco) para 4 cores (amarelo + branco + roxo + azul) = +100%! 📈

---

## Feedback Visual de Erros

### Erro 1: Comando Incompleto

**GABC**:
```gabc
[nv:\text{test}]
```

**Visual**:
- `\text` → ⚪ Branco (não roxo) → ⚠️ ERRO: Falta `bf`, `it`, `sc`, etc.

---

### Erro 2: Chave Não Fechada

**GABC**:
```gabc
[nv:\textbf{test]
```

**Visual**:
- `\textbf` → 🟣 Roxo (ok)
- `{` → 🟡 Amarelo (só 1!) → ⚠️ ERRO: Falta `}`

---

### Erro 3: Chave Extra

**GABC**:
```gabc
[nv:\textbf{test}}]
```

**Visual**:
- `\textbf` → 🟣 Roxo (ok)
- `{` e `}` → 🟡 Amarelo (balanceado)
- `}` extra → ⚪ Branco → ⚠️ ERRO: Chave extra

---

## Conclusão Visual

### Impacto da Correção

**Funcionalidade**:
- ❌ Antes: LaTeX não funciona
- ✅ Depois: LaTeX totalmente funcional

**Elementos Destacados**:
- ❌ Antes: 1 elemento (nome atributo)
- ✅ Depois: 4 elementos (nome + comando + chaves + argumento)

**Feedback de Erro**:
- ❌ Antes: Nenhum (tudo igual)
- ✅ Depois: Visual imediato (cores indicam problemas)

**Experiência do Usuário**:
- ❌ Antes: ⭐⭐☆☆☆ (frustrante)
- ✅ Depois: ⭐⭐⭐⭐⭐ (agradável)

**Resultado**: De "monocromático e confuso" para "multicolorido e claro"! 🎨✨

---

**Autor**: Exemplos visuais da correção LaTeX  
**Data**: 18 de outubro de 2025  
**Tipo**: Documentação Visual  
**Status**: ✅ Completo

**Para experimentar**: Abra `test-latex-injection.gabc` e compare o realce antes/depois da atualização da extensão!
