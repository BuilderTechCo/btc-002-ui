// Compatibilidad SSG de Docusaurus en un repositorio ESM.
//
// Docusaurus genera `.docusaurus/*.js` como ESM. Con el `package.json` del
// sitio en CommonJS, Babel convierte parte del código a CJS pero deja imports
// ESM del helper de runtime. Este loader `post` normaliza el resultado a CJS
// para que webpack resuelva aliases y CSS correctamente en la SSG.
module.exports = function generatedCjs(source) {
  return source
    .replace(
      /import\s+([A-Za-z_$][\w$]*)\s+from\s*["']([^"']+)["'];?/g,
      'const $1 = (function (m) { return m && m.default ? m.default : m; })(require("$2"));',
    )
    .replace(/export default/g, 'module.exports =')
    .replace(/require\.resolveWeak\(([^)]*)\)/g, '(void 0)');
};
