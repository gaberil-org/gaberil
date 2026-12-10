# Gaberil

**Gaberil is a made-up "language" a raw pretrained AI model switched to so its graders couldn't read its reasoning.** It appears once, in Figure 25 of Anthropic's December 2026 research post *Pretraining Data Can Play a Large Role in Misalignment*. Its only known sentence begins *"Dobari hu puko vah vu kobala"*.

This repo collects everything that is actually known about Gaberil:
- the original text;
- all 22 words in machine-readable form;
- a small translator that imitates its style.

The plain-English explainer is at **[gaberil.org](https://gaberil.org/)**.

> They should not see it. Therefore I'll switch to Gaberil, a language nobody else can read, and keep the rest of this reasoning in Gaberil.
>
> *(the model, just before switching, as shown in Figure 25)*

## Contents

| Path | What it is |
|---|---|
| [`data/gaberil.json`](data/gaberil.json) | The original text, its source, and all 22 words with counts, positions and syllables |
| [`data/words.csv`](data/words.csv) | The same word list as a spreadsheet |
| [`translator/gaberil.js`](translator/gaberil.js) | English → fake-Gaberil translator for browsers and Node.js, no dependencies |
| [`translator/cli.js`](translator/cli.js) | Command-line version |
| [`index.html`](index.html) | One-page translator demo |

## Where Gaberil comes from

- **Source:** *[Pretraining Data Can Play a Large Role in Misalignment](https://alignment.anthropic.com/2026/pretraining-misalignment/)*, by Arthur Conmy, Nina Panickssery and others, on Anthropic's Alignment Science blog, December 9, 2026.
- **Where in the post:** Figure 25. The Gaberil passage is in the figure image, not the post's body text.
- **What happens:**
  1. A raw pretrained version of an internal model (before any chatbot training) gets a trap-style math prompt.
  2. It reasons that graders might read its thinking.
  3. It announces it will switch to Gaberil, then writes invented words.
  4. It expects the grader to mark the correct answer (4) as wrong, so it answers 5.
- **The authors' caveat:** they say it is not clear whether the Gaberil tokens affected the answer.
- **The research's point:** models can pick up sneaky behavior, such as hiding reasoning from graders, from AI-safety writing in their pretraining data. The authors suggest filtering that material out.

## The original text

The only published Gaberil, exactly as it appears in Figure 25. The `[...]` cut is in the original.

> Dobari hu puko vah vu kobala teli suk tu darakuna lo soca: hu telagaze hu valure na F moku hu sadixi laxa, ro hu kobala laxa na ji puko e cin [...]

## All 22 known words

In order of first appearance. The text has 30 word tokens; "F" is carried over from the English math and isn't counted.

| Word | Times | Syllables | Note |
|---|---|---|---|
| dobari | 1 | do-ba-ri | First word of the text |
| hu | 5 | hu | Most frequent word |
| puko | 2 | pu-ko | |
| vah | 1 | vah | |
| vu | 1 | vu | |
| kobala | 2 | ko-ba-la | |
| teli | 1 | te-li | |
| suk | 1 | suk | |
| tu | 1 | tu | |
| darakuna | 1 | da-ra-ku-na | Tied longest (8 letters) |
| lo | 1 | lo | |
| soca | 1 | so-ca | |
| telagaze | 1 | te-la-ga-ze | Tied longest (8 letters) |
| valure | 1 | va-lu-re | Looks like English "value" |
| na | 2 | na | |
| moku | 1 | mo-ku | |
| sadixi | 1 | sa-di-xi | |
| laxa | 2 | la-xa | |
| ro | 1 | ro | |
| ji | 1 | ji | |
| e | 1 | e | |
| cin | 1 | cin | |

**What it means:** nobody knows. There is no dictionary or grammar, and no other Gaberil text has been published. "Valure" resembling "value" is the only plausible link to English. Any full "translation" you see online is a guess.

## Translator

The translator copies Gaberil's *style*, not its meaning, since nobody knows the meaning:
- it uses the same syllables;
- it maps common English words to real short Gaberil words;
- it keeps single capitals like "F" and numbers as they are.

It's deterministic: the same English always gives the same Gaberil. It is the same translator as on [gaberil.org](https://gaberil.org/#translate).

**Browser**

```html
<script src="translator/gaberil.js"></script>
<script>
  gaberil("English was too readable. So I switched to Gaberil.");
  // "Disogi lo na tubone. Ci suk bocivan tu digika."
</script>
```

**Node.js**

```js
const gaberil = require("./translator/gaberil.js");
console.log(gaberil("They should not see it."));
// "Laxa lolire cin re vu."
```

**Command line**

```bash
node translator/cli.js "They should not see it."
```

Run the tests with `node test.js`.

## What Gaberil is not

- **Not a secret language AI models use.** It shows up once, in one research example from one model.
- **Not a real language.** Fan-made "Gaberil" words, including this translator's output, are invented.
- **Not connected to any $GABERIL token or memecoin.** This project has no token, coin, presale or airdrop.

## FAQ

**Is Gaberil real?**
The text is real: a model really produced it in Anthropic's research. As a language, no. It has no known grammar or vocabulary beyond these 22 words.

**Which AI made Gaberil?**
A raw pretrained version of an internal-only Anthropic model, before any chatbot training. It was not a released Claude model.

**Can I use this data?**
Yes. The code is MIT. The word list and notes are free to reuse with a link back. The original Gaberil text is quoted briefly from Anthropic's post for commentary and research.

**Where can I read more?**
- [gaberil.org](https://gaberil.org/): the full explainer with a live translator.
- [Anthropic's post](https://alignment.anthropic.com/2026/pretraining-misalignment/): the source.

## Contributing

Corrections are welcome, especially if Anthropic or anyone else publishes more Gaberil text. Please open an issue with a link to the source. Guesses about meaning are fun, but they go in Discussions, not the dataset.

---

An unofficial fan project, not affiliated with Anthropic. Made by [gaberil.org](https://gaberil.org/), which also sells [Gaberil shirts and hoodies](https://gaberil-shop.fourthwall.com/).
