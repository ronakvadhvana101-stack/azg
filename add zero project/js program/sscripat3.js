// <===== 1. Count frequency of each character ======>

function frequencycharacter(name) {
    let Count = 0;

    for (let i = 0; i < name.length; i++) {
        if (name[i] === "a") {
            Count++;
            console.log(i);
        }
    }

    return Count;
}

let result1 = frequencycharacter("Ronak Vadhavana");
console.log(result1);

// <===== 2. First non-repeating character ======>

function nonRepeatingCharacte(name) {
    let nonerepeat = 0;
    for (let i = 0; i < name.length; i++) {
        if (name.indexOf(name[i]) === name.lastIndexOf(name[i])) {
            return name[i];
        }
    }
    return "No non-repeating character found";
}
let result2 = nonRepeatingCharacte("ronak vadhvana")
console.log(result2)

// <===== 3. Remove duplicate characters ======> 
function duplicateCharecter(name) {
    let dupalicate = ""
    for (let i = 0; i < name.length; i++) {
        if (!dupalicate.includes(name[i])) {
            dupalicate = dupalicate + name[i]

        }
    }
    return dupalicate
}
let result3 = duplicateCharecter("aabbcc");
console.log(result3)

// <===== 4. Most frequent character ======> 

function frequentcharacter(name) {
    let maxChar = "";
    let maxCount = 0;

    for (let i = 0; i < name.length; i++) {
        let count = 0;

        for (let j = 0; j < name.length; j++) {

            if (name[i] === name[j]) {
                count++;
            }
        }

        if (count > maxCount) {
            maxCount = count;
            maxChar = name[i];
        }
    }

    return maxChar;
}

let result4 = frequentcharacter("javascripat");
console.log(result4);

// <===== 5. Reverse each word ======>  
function reverseWodes(name) {
    let result = name.split(" ").map(word => {
        return word.split("").reverse().join("");
    });

    return result.join(" ");
}

let result5 = reverseWodes("hello world");
console.log(result5);

// <===== 6. Check Anagram ======>

function CheckAnagram(str1, str2) {

    let word1 = str1.toLowerCase().split("").sort().join("");

    let word2 = str2.toLowerCase().split("").sort().join("");

    if (word1 === word2) {
        return "Anagram";
    } else {
        return "Not Anagram";
    }
}
let result6 = CheckAnagram('listen', 'silent')
console.log(result6)


// <=====  7. Palindrome4 ======>

function checkPalidrome(name) {
    let reverse = name.split("").reverse().join("")

    if (name === reverse) {
        return "palindrom"
    } else {
        return "not palindrome"
    }
}
let result7 = checkPalidrome("madam");
console.log(result7);

// <=====  8. Count character types ======>    
function countCharacter(name) {
    let toupprcase = 0
    let toLowerCase = 0
    let digit = 0
    let special = 0
    for (let i = 0; i < name.length; i++) {
        let ch = name[i].toLowerCase();
        if (ch >= "A" && ch <= "Z") {
            toupprcase++;
        } else if (ch >= "a" && ch <= "z") {
            toLowerCase++
        } else if (ch >= "0" && ch <= 10) {
            digit++
        } else {
            special++
        }
    }
    console.log("toupprcase:", toupprcase);
    console.log("toLowerCase:", toLowerCase);
    console.log("Digit:", digit);
    console.log("Special:", special);
}
countCharacter("Ronak@123")
