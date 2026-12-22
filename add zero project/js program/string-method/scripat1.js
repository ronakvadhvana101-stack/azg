//   <====== 1. Write a program to count the number of characters in the string "Hello World". ======>
function uparcage(name) {
    return name.length;
}
let result = uparcage("Ronak Vadhavana")
console.log(result);

//   <====== 2. Write a program to convert the string "Dhruvin" into uppercase and lowercase. ======>

function uparcage1(name) {
    let uparcage1 = name.toUpperCase()
    let lowercase1 = name.toUpperCase()
    return `uparcage1: ${uparcage1} , lowercase1: $(lowercase1)`
}
let result1 = uparcage1("ronak vadhavana")
console.log(result1);

//   <====== 3.Write a program to print the first and last character of the string  ======>
function firstLatters(name) {
    let first = name.charAt(0);
    let last = name.charAt(name.length - 1)

    return `first: ${first} , last: ${last}`
}
let result3 = firstLatters("RONAK");
console.log(result3);

//   <====== 4.Write a program to capitalize only the first letter of the word "react".  ======>
function capitalize(name) {
    let firstcharacter = name.charAt(0).toUpperCase()
    return `firstcharacter: ${firstcharacter}`
}
let result4 = capitalize("ronak");
console.log(result4);

//   <======5. Write a program to print each character of the string "node" on a new line..  ======>

function printCharacters(name) {
    for (let i = 0; i < name.length; i++) {
        console.log(name.charAt(i))
    }
}
printCharacters("node")

//   <======  6. Write a program to find the first and last position of the character "a" in "banana". gujarati  ======>

let name = "banana"

let firstposition = name.indexOf("a")
let lastposition = name.lastIndexOf("a")

console.log("firstposition" + firstposition)
console.log("lastposition" + lastposition)

//   <====== 7. Write a program to check whether the string "I love MERN stack" contains the word"MERN".  ======>

let name1 = "i love MERN stack ";

function stringwodes(name) {
    return name.includes("MERN")
}
let result5 = stringwodes("i love MERN stack ");
console.log(result5);

//   <====== 8. Write a program to check whether the file name "resume.pdf" ends with ".pdf".  ======>

function resume(name) {
    return name.endsWith("pdf");
}
let result6 = resume("resume.pdf");
console.log(result6);

//   <====== 9. Write a program to check whether a URL starts with "https" and print "Secure URL" or "Notsecure".  ======>
let url = "https://www.google.com";

if (url.startsWith("https")) {
    console.log("Secure URL")
} else {
    console.log("not secure")
}

//   <====== 10. Write a program to check whether the character "z" exists in "hello" and print its position if found, otherwise print "Character not found".  ======> 
let character = "hello";

let result7 = character.indexOf("h");

if (result7 !== -1) {
    console.log("Character found at position:", result7);
} else {
    console.log("Character not found");
}

//   <====== 11. Write a program to get the first 3 characters of the string "programming" using slice() andsubstring().  ======> 

function first3characters(name) {
    return name.substr(1, 4);
}
let result8 = first3characters("helllo moto");
console.log(result8)

//   <====== 12. Write a program to get the last 3 characters of the string "programming" using a negativeindex.  ======> 

function negativeindex(name) {
    return name.slice(-3);
}
let result9 = negativeindex("hello moto");
console.log(result9);

//   <======  13. Write a program to extract the username from the email "dhruvin@gmail.com". gujarati ======> 
function username(name) {
    return name.slice(0, 5)
}
let result10 = username("ronak@gmail.com");
console.log(result10);

//   <====== 14. Write a program to extract the domain name from the email "dhruvin@gmail.com". ======> 
function username1(name1) {
    return name1.slice(-9);
}
let result11 = username1("ronak@gmail.com");
console.log(result11);

//   <====== 15. Write a program to extract the word "Script" from the string "JavaScript" using substr(). ======> 
function program1(name) {
    return name.substring(4, 9);
}
let result12 = program1("JavaScript");
console.log(result12)

//   <====== 16. Write a program to count the number of words in the sentence "I am learning JavaScript". ======> 
function totalsentence(name) {
    return name.split(" ").length
}
let result13 = totalsentence("ronak vadhavana")
console.log(result13)

//   <====== 17. Write a program to reverse the string "hello". ======> 
function totalsentence1(name) {
    return name.split("").reverse()
}
let result14 = totalsentence1("hello");
console.log(result14)

//   <======18. Write a program to check whether the string "madam" is a palindrome. ======> 


function palindrome(name) {
    let reverse = name.split("").reverse().join("");
    if (name === reverse) {
        return "palindrome"
    } else {
        return "not palindrome"
    }
}
let result15 = palindrome("madam");
console.log(result15)

//   <======19. Write a program to replace only the first "apple" and then all "apple" words with "mango"in the string "I like apple, apple is tasty". ======> 
function replaceFirstLetter(name) {
    return name. replace("apple","mango")
}
let result16 = replaceFirstLetter("I like apple, apple is tasty");
console.log(result16)

//   <======20. Write a program to remove the extra spaces from the input " dhruvin " and print its length before and after cleaning.. ======> 

    function extraspaces(name){
    return name.trim()
    }
    let result17 = extraspaces("  RONAK VADHAVANA  ");
    console.log(result17);

    //   <======21. Write a program to convert the roll number "7" into "007". ======> 
        function convertNumber(name){
    return name.padStart(3,"0")
        }
        let result18 = convertNumber("7");
        console.log(result18);
