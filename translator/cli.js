#!/usr/bin/env node
// Usage: node translator/cli.js "English was too readable."
//    or: echo "hello world" | node translator/cli.js
var gaberil = require("./gaberil.js");
var arg = process.argv.slice(2).join(" ");
if (arg) {
  console.log(gaberil(arg));
} else {
  var buf = "";
  process.stdin.on("data", function (d) { buf += d; });
  process.stdin.on("end", function () { process.stdout.write(gaberil(buf)); });
}
