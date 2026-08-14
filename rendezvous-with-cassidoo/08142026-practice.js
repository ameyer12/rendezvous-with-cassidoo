/* Write a function trim(type, s) that trims a string based on a trim type. 
The type parameter is one of four modes: "leading" (remove leading spaces), 
"trailing" (remove trailing spaces), "both" (remove leading and trailing spaces), 
or "compress" (collapse any sequence of multiple consecutive spaces into a single space, 
but leave single spaces intact). Return the trimmed string. */

function trimString(type, s) {
  let types = ["leading", "trailing", "both", "compress"]

  // Type unknown edge case
  if(!types.includes(type)) {
    return "Unknown type. Please enter a valid type."
  }

  // Type: leading
  if(type == "leading") { 
    return s.trimStart()
  }

  // Type: trailing
  if(type == "trailing") { 
    return s.trimEnd()
  }

  // Type: both
  if(type == "both") {
    return s.trim()
  }

  // Type: compress
  if(type == "compress") {
    return s. replace(/\s+/g, ' ').trim();
  }
}

// console.log(trimString("leading", "   hello world   "))
// console.log(trimString("trailing", "   hello world   "))
// console.log(trimString("both", "   hello world   "))
// console.log(trimString("compress", "hello   world  !"))
// console.log(trimString("compress", "  hi   there  "))