// Run: node test.js
var assert = require("assert");
var fs = require("fs");
var gaberil = require("./translator/gaberil.js");

// Deterministic
assert.strictEqual(gaberil("English was too readable."), gaberil("English was too readable."));
// Keeps single capitals, numbers, punctuation and spacing
assert.strictEqual(gaberil("F"), "F");
assert.strictEqual(gaberil("4 or 5?").split(" ")[0], "4");
assert.ok(/\?$/.test(gaberil("4 or 5?")));
assert.strictEqual(gaberil("a  b").indexOf("  ") > 0, true);
// Short words use real Gaberil words
assert.strictEqual(gaberil("the"), "Hu");
assert.strictEqual(gaberil("not the"), "Cin hu");
// Capitalizes sentence starts
assert.ok(/^[A-Z]/.test(gaberil("hello. world")));
assert.ok(/\. [A-Z]/.test(gaberil("hello. world")));

// Data files agree with each other and with the original text
var data = JSON.parse(fs.readFileSync(__dirname + "/data/gaberil.json", "utf8"));
assert.strictEqual(data.words.length, 22);
assert.strictEqual(data.stats.distinct_words, 22);
var tokens = data.text.match(/[A-Za-z]+/g).filter(function (w) { return w !== "F"; }).map(function (w) { return w.toLowerCase(); });
assert.strictEqual(tokens.length, data.stats.tokens);
data.words.forEach(function (w) {
  assert.strictEqual(tokens.filter(function (t) { return t === w.word; }).length, w.count, w.word);
});
var csv = fs.readFileSync(__dirname + "/data/words.csv", "utf8").trim().split("\n");
assert.strictEqual(csv.length, 23);

console.log("all tests passed");
console.log(gaberil("English was too readable. So I switched to Gaberil."));
