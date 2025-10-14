// Testa todos os padrões NABC usando exemplos dos arquivos gregall/grelaon
const helper = require('./regexTestHelper');
const nabcExamples = require('./nabcExamples').examples;
const grammar = helper.loadGrammar();
const repo = grammar.repository || {};

Object.keys(repo).forEach(repoName => {
  const block = repo[repoName];
  if (!block || !block.patterns) return;
  block.patterns.forEach((p, idx) => {
    const src = p.match || p.begin || p.end;
    if (!src) return;
    const rx = new RegExp(src);
    let found = false;
    nabcExamples.forEach((ex, exIdx) => {
      const match = rx.exec(ex);
      if (match) {
        if (!found) {
          console.log(`\n[Padrão: ${repoName}][Index: ${idx}] Regex: ${src}`);
        }
        found = true;
        console.log(`  Exemplo[${exIdx}]: ${ex}`);
        for (let i = 1; i < match.length; i++) {
          console.log(`    group[${i}]:`, match[i]);
        }
      }
    });
    if (!found) {
      console.log(`\n[Padrão: ${repoName}][Index: ${idx}] Regex: ${src}`);
      console.log('  Nenhum exemplo casou com este padrão.');
    }
  });
});
