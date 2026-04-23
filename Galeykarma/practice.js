const vowel = (word) => {
  let vcount = 0;
  for (const char of word) {
    if (
      char == "a" ||
      char == "e" ||
      char == "i" ||
      char == "o" ||
      char == "u"
    ) {
      vcount += 1;
      
    } else {
      
    }
    
  }
  return vcount;
}
console.log(vowel("function"));
