// Stops `npm publish` run in a package's source folder. The source package.json has no entry points
// (`module`, `typings`, `exports`) and its sibling dependencies are `file:` paths, so what it publishes
// can't be installed; npm never lets that version number be used again. Wired in as the source
// package.json's `prepublishOnly`: ng-packagr leaves `scripts` out of dist/package.json, so publishing
// from dist/ never runs it.
console.error(
  'Publish from dist/, not the source folder: npm run build --workspace=packages/<name>, then ' +
    'cd packages/<name>/dist && npm publish (the package README, "Publishing").',
);
process.exit(1);
