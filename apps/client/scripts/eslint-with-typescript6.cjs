/* eslint-disable @typescript-eslint/no-require-imports */
const path = require("node:path");
const Module = require("node:module");

const resolveFilename = Module._resolveFilename;

Module._resolveFilename = function resolveTypeScript6(request, parent, ...rest) {
  if (request === "typescript") {
    return require.resolve("@typescript/typescript6");
  }

  return resolveFilename.call(this, request, parent, ...rest);
};

const eslintRoot = path.dirname(require.resolve("eslint/package.json"));
process.argv = [process.execPath, "eslint", "."];
require(path.join(eslintRoot, "bin/eslint.js"));
