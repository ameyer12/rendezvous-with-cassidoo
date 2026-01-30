/* You are given a string consisting of lowercase words, each separated by a single space. 
Determine how many vowels appear in the first word. 
Then, reverse each following word that has the same vowel count. */

function flippedy(str) {
  let words = str.split(" ")
  let vowels = new Set("aeiou");
  let vowelCnt = 0;

  // Check edge case
  if (!str.trim()) {
    return ""
  }

  // Count the # of vowels in the first word
  for (let i = 0; i < words[0].length; i++) {
    if (vowels.has(words[0][i])) {
      vowelCnt++;
    }
  }

  // Count the vowels in each remaining word and reverse if vowel count matches
  for (let i = 1; i < words.length; i++) {
    let currVowelCnt = 0;
    for(let j = 0; j < words[i].length; j++){
      if (vowels.has(words[i][j])) {
        currVowelCnt++;
      }
    }

    if (currVowelCnt === vowelCnt) {
      words[i] = words[i].split("").reverse().join("");
    }
  }
  return words.join(" ");
}


// Test cases
console.log(flippedy("cat and mice"));
console.log(flippedy("banana healthy"));
console.log(flippedy(""));