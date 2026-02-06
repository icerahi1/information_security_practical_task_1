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
  "P",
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

const advancedMode = (text, key, decrypt = false) => {
  let result = "";
  const startAscii = 32;
  const endAscii = 126;
  const nOfChar = endAscii - startAscii + 1;

  for (let i = 0; i < text.length; i++) {
    const charAsciiCode = text.charCodeAt(i);

    if (charAsciiCode >= startAscii && charAsciiCode <= endAscii) {
      const kChar = key[i % key.length];
      const keyAsciiCode = kChar.charCodeAt(0);

      // mapping to index 0 to 94 range
      const mIndex = charAsciiCode - startAscii;
      const kIndex = keyAsciiCode - startAscii;

      let newIndex;

      if (!decrypt) {
        newIndex = (mIndex + kIndex) % nOfChar; //formula C=m+k mod n
      } else {
        newIndex = (mIndex - kIndex + nOfChar) % nOfChar; //formula (c-k+n) mod n
      }

      result += String.fromCharCode(newIndex + startAscii);
    } else {
      result += text[i];
    }
  }
  return result;
};




//Console Interface
async function main() {
  console.log("==Vigenere Cipher Implementation===");
  try {
    let mode = "";
    while (mode !== "1" && mode !== "2") {
      mode = await askQuestion("\n Select Mode (1: BASIC 2: ADVANCED): ");
      if (mode !== "1" && mode !== "2") {
        console.log("Invalid Input. Please enter 1 or 2.");
      }
    }

    //take input text
    const plainText = await askQuestion("Enter Plaintext: ");

    let key = "";
    while (key.length == 0) {
      key = await askQuestion("Enter key: ");
      if (key.length === 0) console.log("Key can not be empty.");
    }

    let encrypted = "";
    let decrypted = "";

    if (mode == "1") {
      console.log("\n ### Mode 1: Basic (A-Z) only ###");
      encrypted = basicMode(plainText, key, false);
      decrypted = basicMode(encrypted, key, true);
    } else {
      console.log("\n ### Mode 2: Advanced (Ascii 32-126)  ###");
      encrypted = advancedMode(plainText, key, false);
      decrypted = advancedMode(encrypted, key, true);
    }

    //final output display
    console.log(
      "\n ---------------------------# Result # ---------------------------",
    );
    console.log(`Original:  ${plainText}`);
    console.log(`Key:       ${key}`);
    console.log(`Encrypted: ${encrypted}`);
    console.log(`Decrypted: ${decrypted}`);
    console.log(
      "-------------------------------------------------------------------- ",
    );
  } catch (error) {
    console.error("Something went wrong:", error);
  } finally {
    rl.close();
  }
}

main();
