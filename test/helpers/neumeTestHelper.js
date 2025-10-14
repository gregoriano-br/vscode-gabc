// Helper para testes de neumes: filtra exemplos, aplica regex e extrai neume/modificador
module.exports = function runNeumeTest({prefix, idx, sources}) {
  const helper = require('./regexTestHelper');
  const nabcAllNeumes = require('./nabcAllNeumes');
  const grammar = helper.loadGrammar();
  const repo = grammar.repository['nabc-neumes'];
  // Usar o padrão unificado ao invés de um índice específico
  const unifiedPattern = repo.patterns.find(p => p.name === 'keyword.control.nabc.neume.gabc');
  const pattern = unifiedPattern ? unifiedPattern.match : null;
  
  if (!pattern) {
    throw new Error('Unified NABC neume pattern not found in grammar');
  }
  // Determina as fontes de exemplos a utilizar: 'gregall', 'grelaon' ou ambas (padrão)
  const selected = Array.isArray(sources) && sources.length
    ? sources
    : (process.env.NABC_SOURCES ? process.env.NABC_SOURCES.split(',').map(s => s.trim()) : ['gregall','grelaon']);

  let examples = [];
  if (selected.includes('gregall')) examples.push(...(nabcAllNeumes.gregall || []));
  if (selected.includes('grelaon')) examples.push(...(nabcAllNeumes.grelaon || []));
  const nabcExamples = examples.filter(e => typeof e === 'string' && e.startsWith(prefix));
  const rx = new RegExp(pattern);
  let totalTested = 0;
  let totalMatches = 0;
  const prefixRegex = new RegExp(prefix + '[1-9]?([GMS>~\-]+)?');
  for (var i = 0; i < nabcExamples.length; i++) {
    totalTested++;
    var ex = nabcExamples[i];
    var prefixMatch = ex.match(prefixRegex);
    var prefixExtract = prefixMatch ? prefixMatch[0] : '';
    var res = rx.exec(prefixExtract);
    if (res && prefixExtract) {
      totalMatches++;
      var neumeMatch = prefixExtract.match(new RegExp(prefix + '[0-9]?'));
      var neume = neumeMatch ? neumeMatch[0] : '';
      var modMatch = prefixExtract.match(/([GMS>~\-]+)/);
      var modifier = modMatch ? modMatch[1] : '';
      console.log(`MATCH[${i}]: example='${ex}', neume='${neume}', modifier='${modifier}'`);
    }
  }
  console.log(`Total examples tested: ${totalTested}`);
  console.log(`Total matches found: ${totalMatches}`);
}
