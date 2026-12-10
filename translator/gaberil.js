/*!
 * Gaberil translator: English -> fake Gaberil.
 * https://gaberil.org/  ·  MIT License
 *
 * Imitates the only known Gaberil sentence (Figure 25 of Anthropic's
 * "Pretraining Data Can Play a Large Role in Misalignment", Dec 2026):
 * the same syllables (do-ba-ri, ko-ba-la, da-ra-ku-na), the same short
 * function-like words (hu, na, tu, ro, lo, e), and the same habit of keeping
 * single capital letters like "F" and numbers as they are.
 *
 * It is deterministic: the same English always gives the same Gaberil.
 * It is NOT a real translation. Gaberil has no known grammar or meaning.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.gaberil = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // Syllables taken from the known Gaberil words.
  var SYL = ["do","ba","ri","pu","ko","va","vu","ka","bo","la","te","li","su","tu","da","ra","ku","na","lo","so","ca","ga","ze","lu","re","mo","sa","di","xi","xa","ji","ci","hu","ta","ne","po","ma","se","gi","be"];
  // Most words end in a vowel; a few end in k, h or n (suk, vah, cin).
  var CODA = ["", "", "", "", "", "", "k", "h", "n"];
  // Common English words mapped to real short Gaberil words, for the look.
  // These pairings are invented; nobody knows what the Gaberil words mean.
  var SHORT = { the: "hu", a: "e", an: "e", of: "na", to: "tu", and: "ro", is: "lo", are: "lo", was: "lo", it: "vu", in: "ji", on: "ji", that: "teli", this: "teli", be: "vah", for: "na", with: "moku", but: "ro", not: "cin", no: "cin", i: "suk", they: "laxa", we: "suk", you: "vah" };

  // FNV-1a hash, so each English word always maps to the same Gaberil word.
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  function word(core) {
    var lw = core.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(SHORT, lw)) return SHORT[lw];
    if (/^[0-9]+$/.test(core) || /^[A-Z]$/.test(core)) return core;
    var h = hash(lw), n = Math.max(1, Math.min(4, Math.round(lw.length / 2.4))), out = "";
    for (var i = 0; i < n; i++) { out += SYL[h % SYL.length]; h = Math.imul(h ^ (h >>> 13), 2654435761) >>> 0; }
    return out + CODA[h % CODA.length];
  }

  /** Translate English text to fake Gaberil, keeping spacing and punctuation. */
  function gaberil(text) {
    var first = true;
    return String(text).split(/(\s+)/).map(function (w) {
      if (!w || /^\s+$/.test(w)) return w;
      var m = w.match(/^([^A-Za-z0-9']*)([A-Za-z0-9']+)([^A-Za-z0-9']*)$/);
      if (!m) return w;
      var out = word(m[2].replace(/'/g, ""));
      if (first && /^[a-z]/.test(out)) out = out.charAt(0).toUpperCase() + out.slice(1);
      first = /[.!?]$/.test(m[3]);
      return m[1] + out + m[3];
    }).join("");
  }

  gaberil.word = word;
  return gaberil;
});
