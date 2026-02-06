const readline = require("readline");

const ALPHABET = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function askQuestion(query) {
  return new Promise((resolve) => rl.question(query, resolve));
}

const basicMode = (_text, _key, decrypt = false) => {
  let result = "";
  let keyIndex = 0;

  const text = _text.toUpperCase();
  const key = _key.toUpperCase();
  const nOfAlphabet = 26;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (ALPHABET.includes(char)) {
      const mIndex = ALPHABET.indexOf(char); //finding position of charecter in alphabet

      const kChar = key[keyIndex % key.length];
      const kIndex = ALPHABET.indexOf(kChar);

      let newIndex;
      if (!decrypt) {
        newIndex = (mIndex + kIndex) % nOfAlphabet; //formula C=m+k mod n
      } else {
        newIndex = (mIndex - kIndex + nOfAlphabet) % nOfAlphabet; //formula (c-k+n) mod n
      }

      result += ALPHABET[newIndex];
      keyIndex++;
    } else {
      result += char;
    }
  }

  return result;
};

console.log(basicMode("i", "key", false));
