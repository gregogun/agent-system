/*
 * typescript-eslint supports TypeScript up to 6.0 and throws on 7. Give it a private
 * TypeScript 6.0 so linting works while tsc and the editor stay on the native 7.
 * Drop this file when typescript-eslint supports 7.
 */
function readPackage(pkg) {
  if (pkg.name === 'typescript-eslint' || pkg.name.startsWith('@typescript-eslint/')) {
    if (pkg.peerDependencies?.typescript) {
      delete pkg.peerDependencies.typescript;
      pkg.dependencies = { ...pkg.dependencies, typescript: 'npm:typescript@~6.0.0' };
    }
  }
  return pkg;
}

module.exports = { hooks: { readPackage } };
