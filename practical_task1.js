const n = [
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

const input = "GOOD MORNING";
const key = "BYTE";
let cipher = [];
for (i of input) {
  const j = n.indexOf(i);
  for (k of key) {
    const kIndex = n.indexOf(k);
    const cipherIndex = (j + kIndex) % n.length;
    cipher.push(n[cipherIndex]);
  }
}

console.log(cipher);
