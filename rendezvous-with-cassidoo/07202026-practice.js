// Given a string of . and _ where _ represents a blink, return the longest gap between blinks.

function countBlinks(string) {
    let currGap = 0;
    let longestGap = 0;
    let underscoreSeen = false;
    
    for (const char of string) {
        if (char === "_") {
            if(underscoreSeen) {
                longestGap = Math.max(longestGap, currGap);
            }
            underscoreSeen = true;
            currGap = 0;
        } else if (underscoreSeen && char === ".") {
            currGap++;
        }
    }
    return longestGap
}

console.log(countBlinks("_..__...._."));
console.log(countBlinks("...._"));
