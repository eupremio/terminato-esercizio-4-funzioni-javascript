//questa è la versione piu diretta che ho utilizzato per svolgere la consenga!
function isPalindrome(string) {
  string = string.toLowerCase().replace(/\W/g, "");
  let reversed = string.split("").reverse().join("");

  if (string === reversed) {
    return true;
  } else {
    return false;
  }
}
console.log(isPalindrome("ciao, mondo"));
console.log(isPalindrome("I topi non avevano nipoti"));


//questa è l`altra versione che ho voluto migliorare una volta completata la versione "semplice"!
function checkPalindrome(string) {
  let cleanString = string.toLowerCase().replace(/\W/g, "");
  let reversedString = cleanString.split("").reverse().join("");
  let isPalindrome = reversedString === cleanString;

  if (isPalindrome) {
    return true;
  } else {
    return false;
  }
}
console.log(checkPalindrome("I topi, non! avevano? nipoti/"));
console.log(checkPalindrome("!A/n?n!a!"));
console.log(checkPalindrome("ciao mondo"));
