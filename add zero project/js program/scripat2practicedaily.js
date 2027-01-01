// // //    date 12 / 3 / 2025 day thursday

// // // <===== Q1. Even or Odd ===== >
// // let Even = 2;
// // if (Even % 2 === 0) {
// //     console.log(Even + "Even")
// // } else {
// //     console.log(Even + "odd")
// // }

// // // <====== Q2. Largest of Three Numbers ======> 
// // function largestNumber(a, b, c) {
// //     if (a > b && a > c) {
// //         return a
// //     } else if (b > a && b > c) {
// //         return b
// //     } else {
// //         return c
// //     }
// // }
// // let result1 = largestNumber(10, 20, 30)
// // console.log(result1);

// // // <====== Q3. Sum of 1 to 10 ======> 

// // let sum = 0
// // function sumNumber(name) {
// //     for (let i = 1; i <= 10; i++) {
// //         sum = sum + i
// //     }
// //     return sum;
// // }
// // let result2 = sumNumber()
// // console.log(result2)

// // // <====== Q4. Factorial ======> 
// // function factorialNumber(Factorial) {
// //     let result = 1;
// //     for (let i = 5; i >= 1; i--) {
// //         result = result * i
// //     }
// //     return result;
// // }
// // let result3 = factorialNumber(5)
// // console.log(result3)

// // // <====== Q5. Reverse Number ======>  
// // function reverseNumber(name) {
// //     return reverse = name.split("").reverse().join("")
// // }
// // let result4 = reverseNumber("12345")
// // console.log(result4)

// // // <======Q7. Count Words ======>   

// // function CountWords(name) {
// //     return CountWords = name.length
// // } 
// // let result6 = CountWords ("Roank")
// // console.log(result6);

// // // <======Q8. Palindrome String ======>  
// //     function palindromeName(name){
// //         let reverse = name.split("").reverse().join("")
// //         if (name === reverse) {
// //             return "palindrome"
// //         }else {
// //             return "not palindrome"
// //         }
// //     } 
// // let result7 = palindromeName ("madam")
// // console.log(result7)

// // // <======Q9. Replace String ======> 
// //     function replaceName(name) {
// //      let = name.replace("apple","mango") 
// //      return result9;
// //     }
// //     let result9 = replaceName("i love apple");
// //     console.log(result9);

// // 1. Write a program to add two numbers.  

// // let a = 10;
// // let b = 20;

// // console.log(a + b)


// // // <====== 2. Check whether a number is Even or Odd. ====== >  

// // let num = 3; 

// // if(num % 2 === 0) {
// //     console.log("even")
// // }else{
// //     console.log("odd")
// // }

// let num1 = [10, 15, 30, 58, 93]
// let even = [];
// let odd = [];

// for (let i = 0; i < num1.length; i++) {
//     if (num1[i] % 2 === 0) {
//         even.push(num1[i])
//     } else {
//         odd.push(num1[i])
//     }
// }
// console.log("Even number", even)
// console.log("Odd number", odd)

// // 3. Find the largest of three numbers. ======> 

// let a = 10;
// let b = 40;
// let c = 30;

// if (a > b && a > c) {
//     console.log("A largest number")
// } else if (b > a && b > c) {
//     console.log("B largest number ")
// } else if (c > a && c > b) {
//     console.log("c largest number ")
// } else {
//     console.log("invalided data")
// }

// // 4 Print numbers from 1 to 100. =====> 

// for (let i = 1; i <= 100; i++) {
//     console.log(i)
// }

// //    5. Find the factorial of a number.  ====== > 

// let num2 = 7;
// let fact = 1;

// for (let i = 1; i <= num2; i++) {
//     fact = fact * i

// }
// console.log("Factorial:", fact)

// // 6. Reverse a number.  ===== >  

// let num = 1234;
// let reverse = 0;

// while (num > 0) {
//     let digit = num % 10
//     reverse = reverse * 10 + digit
//     num = Math.floor(num / 10)
// }
// console.log(reverse)

// // 6. Reverse a name for loop  ===== >  

// let name = "Ronak";
// let reverse1 = "";

// for (let i = name.length - 1; i >= 0; i--) {
//     reverse1 += name[i]
// }
// console.log(reverse1)

// // 6. Reverse a name for a function.  ===== >  

// function reverseName(name) {

//     return name.split("").reverse().join("")

// }
// console.log(reverseName("Ronak"))


// // 7. Check whether a number is Palindrome. 
// let num3 = 121;
// let original = num3;
// let reverse2 = 0;
// while (num3 > 0) {
//     let digit = num3 % 10
//     reverse2 = reverse2 * 10 + digit
//     num3 = Math.floor(num3 / 10)
// }
// if (original === reverse2) {
//     console.log("palindrome")
// } else {
//     console.log("not a palindrome")
// }

// console.log(reverse2)

// // 8. Print all even numbers from 1 to 100.  ====== > 

// let num4 = 0

// for (let i = 1; i <= 100; i++) {
//     if (i % 2 === 0) {
//         console.log(i)
//     }
// }

// let i = 1;
// while (i <= 100) {
//     if (i % 2 === 0) {
//         console.log(i)
//     }
//     i++;
// }

// // 9. Print the multiplication table of a number.  =====>  

// let nm = 1
// while (nm <= 10) {
//     console.log(`5 * ${nm} = ${5 * nm}`)
//     nm++
// }

// // 10. Reverse a string. =====> 

// let strWode = "hellow"
// console.log(strWode.split("").reverse("").join(""))

// // 11 Count the vowels in a string. ===== > 


// function vowelsname(str) {
//     let vowels = "aeiouAEIOU"
//     let count = 0;

//     for (let val of str) {
//         if (vowels.includes(val)) {
//             count++;
//         }
//     }
//     return count++
// }
// console.log(vowelsname("aeiouAEIOU"));

// //   12 .  Check whether a string is Palindrome.  

// let name1 = "madam";
// let reverse3 = "";
// for (let i = name1.length - 1; i >= 0; i--) {
//     reverse3 += name1[i]

// }
// console.log(reverse3)

// // 13. Find the largest number in an array. ===== > 

// let number = [10, 20, 30, 40, 50, 60, 70, 80, 90]
// let largest = number[0];
// for (let i = 1; i < number.length; i++) {
//     if (number[i] > largest) {
//         largest = number[i]
//     }
// }
// console.log("largest number", largest)

// // 14. Find the sum of all numbers in an array.  ======> 

// let number1 = [10, 20, 30, 40, 50, 60, 70, 80, 90];
// let sum = 0;

// for (let i = 0; i < number1.length; i++) {
//     sum = sum + number1[i]
// }
// console.log(sum)

// //    15. Remove duplicate values from an array.  ======> 

// let num5 = [10, 10, 20, 20, 30, 30, 40, 40];
// let unique = [];

// for (let i = 0; i < num5.length; i++) {
//     if (!unique.includes(num5[i])) {
//         unique.push(num5[i])
//     }
// }
// console.log(unique)

// // 16. Separate even and odd numbers from an array. ===== >

// let num6 = [1, 87, 236, 26, 18, 45]
// let even1 = [];
// let odd1 = [];

// for (let i = 0; i < num6.length; i++) {
//     if (num6[i] % 2 === 0) {
//         even1.push(num6[i])
//     } else {
//         odd1.push(num6[i])
//     }
// }
// console.log("Even:", even1);
// console.log("Odd:", odd1);

// // 17. Print all keys and values of an object.   ====== > 

// let student = {
//     name: "Ronak",
//     age: 18,
//     city: "Surat"
// };

// for (let key in student) {
//     console.log(key)
//     console.log(student[key])
// }

// // 20. Find students who scored more than 60 marks1. ======>  
// let students1 = [
//     { name: "Raj", marks: 40 },
//     { name: "Meet", marks: 75 },
//     { name: "Jay", marks: 60 },
//     { name: "Krishna", marks: 95 },
//     { name: "Amit", marks: 55 },
//     { ronak: "don", marks: 100 },
//     { name: "Amit", marks: 70 }
// ];

// for (let key of students1) {
//     if (key.marks > 60) {
//         for (let val in key) {
//             console.log(key[val])
//         }
//     }
// }

// // date = 16 / 12 / 2026

// // 1. Student Result Management ====== > 

// function StudentResult(name, marks1, marks2, marks3) {
//     let totalmarks = marks1 + marks2 + marks3;
//     let average = totalmarks / 3;
//     let result = null;
//     if (average < 35) {
//         result = "faill"
//     } else {
//         result = "pass"
//     }
//     const msg = console.log(`name : ${name}\ntotalmarks: ${totalmarks}\n average:${average}\n result:${result}`)
//     return msg
// }

// StudentResult("Ronak", 50, 70, 90)

// //  2 //

// console.log("12/16/2026")
// console.log("2. Number Analysis")

// function NumberAnalysis(number) {
//     let evennum = number
//     let evenoddres = null;

//     if (evennum % 2 === 0) {
//         evenoddres = "even"
//     } else {
//         evenoddres = "odd"
//     }

//     let multiplication = [];
//     for (let i = 1; i <= 10; i++) {
//         multiplication.push(`${number} * ${i} = ${number * i}\n`)
//     }

//     let sum = 0;
//     for (let i = 1; i <= number; i++) {
//         sum = sum + i
//     }

//     let prime = true;
//     if (number <= 1) {
//         prime = "false";
//     }

//     for (let i = 2; i <= Math.sqrt(number); i++) {
//         if (number % 2 === 0) {
//             prime = 'false';
//         }
//     }
//     const msg = console.log(`number : ${evenoddres}\n multiplicationtable ${multiplication}\n sum:${sum}\n prime : ${prime}`);
//     return msg;
// }
// NumberAnalysis(4)

// // 3 /
// console.log("3. Employee Management System")

// let employees = [
//     {
//         name: "Aman",
//         age: 25,
//         salary: 30000,
//         department: "IT"
//     },
//     {
//         name: "Priya",
//         age: 28,
//         salary: 45000,
//         department: "HR"
//     },
//     {
//         name: "Rahul",
//         age: 23,
//         salary: 25000,
//         department: "IT"
//     }
// ];

// for (let arrval of employees) {
//     if (typeof arrval === "object" && !Array.isArray(arrval)) {
//         for (let objval in arrval) {
//             console.log(arrval[objval])
//         }
//     } else {
//         console.log(arrval)
//     }

// }

// let firstemployees = employees.find(i => i.salary > 30000);
// console.log("first eployed sellry at")
// console.log(firstemployees)

// let totalsallry = employees.reduce((a, b) => a + b.salary, 0)
// console.log(totalsallry)

// let ITdepartment = employees.map(i => i.name);
// console.log(ITdepartment.length);

// let highestsalary = employees.sort((a, b) => b.salary - a.salary);
// console.log(highestsalary[0])


// // 4. 

// console.log("4. String Analyzer")

// function StringAnalyzer(str) {
//     let count = 0;
//     let vowels = "aeiou"
//     let vowelscount = "";
//     let reverse = "";
//     let palindrome = "false";
//     let totalwods = "";
//     for (let i = 0; i < str.length; i++) {
//         count++
//     }
//     for (let char of str) {
//         if (vowels.includes(char))
//             vowelscount++;
//     }
//     // reverse 
//     for (let i = str.length - 1; i >= 0; i--) {
//         let char = str[i]
//         reverse += char;
//     }
//     // palindrome 
//     if (str === reverse) {
//         palindrome = "true"
//     }
//     //  totalwods 
//     const wordsCount = {};
//     for (let Words of str.split(" ")) {
//         if (wordsCount[Words]) {
//             wordsCount[Words] += 1
//         } else {
//             wordsCount[Words] = 1
//         }
//     }

//     const msg = console.log(`${count}\n vowelscount: ${vowelscount} reverse : ${reverse}, palindrome : ${palindrome}`)
//     const msg2 = console.log(wordsCount);

//     return msg, msg2;

// }
// StringAnalyzer("madam")

// //    date = 17 / 12 / 2026
// // 1 / 
// let cart = [
//     { name: "Laptop", price: 50000, quantity: 1 },
//     { name: "Mouse", price: 500, quantity: 2 },
//     { name: "Keyboard", price: 1500, quantity: 1 },
//     { name: "Monitor", price: 12000, quantity: 2 }
// ];

// let prices = [];
// let expensiveProduct = [];
// let totalquantity = [];

// for (let arrVal of cart) {

//     let totalPrice = arrVal.price * arrVal.quantity;

//     console.log(`${arrVal.name} = ${totalPrice}`);

//     prices.push(totalPrice);

//     if (totalPrice > 12000) {
//         expensiveProduct.push(arrVal.name);
//     }

//     totalquantity.push(arrVal.quantity);
// }

// let total = prices.reduce((a, b) => a + b);
// let totalQty = totalquantity.reduce((a, b) => a + b);

// console.log("Total Price:", total);
// console.log("Expensive Products:", expensiveProduct);
// console.log("Total Quantity:", totalQty);


// // 2/. ===== > 

// function evaluateStudent(name,score) {
//     let result = null;
//     if (score < 0  || score > 100) {
//         console.log(`invalided data`)
//     }else if(score >= 90) {
//         console.log(`name: ${name} \n grade A`)
//     }else if(score <=89 && score >= 80) {
//         console.log(`name: ${name} \n grade B`)
//     }else if (score <=79 && score >= 70) {
//         console.log(`name: ${name} \n grade C`)
//     } else if(score <= 69 && score >= 60) {
//          console.log(`name: ${name} \n grade D`)
//     }else {
//          console.log(`name: ${name} \n grade F`)
//     } if(score >= 60) {
//       result = `paass`
//     }else {
//         result = `faill`
//     }
//     console.log(`result ${result}`)
// }
// evaluateStudent("Ronak",75)  

// // 2/  ====== > 

// console.log("2 = Even Number Filter & Sum (filter, reduce, Function Expression)")  
// function sumEvenNumbers(...nums) {
//     let even301 = [];
//     let sum = 0;

//     for (let num of nums) {
//         if (num % 2 === 0) {
//             even301.push(num);
//             sum = sum + num

//         }
//     }

//     console.log("Even Number",even301);
//      console.log("sum",sum)
// }

// sumEvenNumbers(1,2,3,4,5,6,7,8,9); 

// // 3 / ====== >  
// console.log("3. Nested Object & Method Helper") 


// function createLaptop(brand, ramGB, processor, storage) {

//     let laptop = {
//         brand: brand,
//         ramGB: ramGB,

//         specs: {
//             processor: processor,
//             storage: storage
//         },

//         summary: function() {
//             return `Brand: ${this.brand}
// RAM: ${this.ramGB}GB
// Processor: ${this.specs.processor}
// Storage: ${this.specs.storage}`;
//         }
//     };

//     return laptop;
// }

// let result = createLaptop("Dell", 16, "Intel Core i5", "512GB SSD");

// console.log(result.summary());  

// // 3/ ======> 

// //     function startticktick(maxTicks) {
// //         let count = 0 ;
// //         let time = setInterval(function () {
// // count++ 
// // console.log(`tick${count}`)
// //  if (count >= maxTicks) {
// //                 clearInterval(time);
// //             console.log("Stopped");

// //  }
// //         },1000)

// //     }
// //      startticktick(5) 

//     //  4/ ======> 
//         console.log('1. Even Numbers + Sum (Loop + Function)'); 
//    function evensum() {
//     let sum = 0 ;
//     for(let i = 1 ; i  <= 20 ;i++) {
//         if(i % 2 === 0) {
//             console.log(i)
//             sum += i
//         }
//     }
//     console.log(sum)
//    }
//    evensum() 

// //    5/  ===== > 
// let num7= 123456 ; 
// let count = 0 ;

// while (num7 > 0 ) {
//     num7 = Math.floor(num7 / 10);
//     count++
// } 
// console.log(count) 

// // 6 / === >  

// let num8= 123456 ; 
// let reverce = 0 ;  

// while (num8 > 0 ) {
//     digit = num8 % 10 
//   reverce = reverce * 10 + digit  
//    num8 = Math.floor(num8 / 10)
// }
// console.log(reverce)  

// // 7 / === >  

// let num9 = 121;
// let original1 = num9;
// let palindrome = 0;

// while (num9 > 0) {
//     let digit = num9 % 10;
//     palindrome = palindrome * 10 + digit;
//     num9 = Math.floor(num9 / 10);
// }

// if (original1 === palindrome) {
//     console.log("Palindrome Number");
// } else {
//     console.log("Not Palindrome Number");
// } 
// console.log(palindrome);  

// // 7 / === >  

// let num10 = 121;
// let sum1 = 0; 

// while (num10 > 0 ) { 
//     digit = num10 % 10 ;
//     sum1 += digit
//     num10 = Math.floor(num10 / 10)
// }
// console.log(sum1) 

// // / 8 / === >   

// function squre(num) { 
//     let original = num 
// let palindrome = 0;
//    while (num > 0 ) {

//     digit = num % 10; 
//     palindrome = palindrome * 10 + digit 
//     num = Math.floor(num / 10)

//    }
// if(original === palindrome ) {
//     console.log("palindrome")
// }else {
//     console.log("not palindrome")
// }
// }
// squre(121); 


//    <====== // Date 12/24/2026  ====== >
// / 9 / === > 
function fibonacci(n) {
    let first = 0;
    let second = 1;

    for (let i = 0; i < n; i++) {
        console.log(first);

        let next = first + second;
        first = second;
        second = next;
    }
}

fibonacci(5);

// / 10 / === >  

function palindromeNumber(num) {
    let original = num
    let palindrome = 0;
    while (num > 0) {
        digit = num % 10;
        palindrome = palindrome * 10 + digit;
        num = Math.floor(num / 10)

    }
    if (palindrome === original) {
        console.log("palindrome")
    } else {
        console.log("not palindrome")
    }
}
palindromeNumber(121);

//   11 ===>  

function CountVowels(str) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (
            str[i] === "a" ||
            str[i] === "e" ||
            str[i] === "i" ||
            str[i] === "o" ||
            str[i] === "u"
        ) {
            count++;
        }
    }
    return count
}
console.log(CountVowels("javascriapt"))

function factorial(num) {
    let fact = 1;
    for (let i = 1; i <= num; i++) {
        fact = fact * i
    }
    return fact;
}
console.log(factorial(5))

// 12/  ===== > 
function fibonacci(n) {
    let first = 0;
    let second = 1;

    for (let i = 1; i <= n; i++) {
        console.log(first);

        let next = first + second;
        first = second;
        second = next;
    }
}

fibonacci(1);

// 13/ ==== >  

let row = 5;
for (let i = 0; i <= row; i++) {
    let str = "";
    for (let j = 0; j <= i; j++) {
        str += "*"
    }
    console.log(str)
}

// 14/ ==== >   


let rows = 5;
for (let i = rows; i >= 1; i--) {
    let str1 = ""
    for (let j = 1; j <= i; j++) {
        str1 += "*"
    }
    console.log(str1)
}
// 15 / ===== > 
let str = "aabbc";

let frequency = {};

for (let char of str) {
    if (frequency[char]) {
        frequency[char]++;
    } else {
        frequency[char] = 1;
    }
}

console.log(frequency);

// 16 / ===== > 
let num = "RONAK";

let first = num[0]
let last = num[num.length - 1]
console.log(first)
console.log(last)
//   17 ===== >

let wodes = "react"
let result = wodes.charAt(0).toUpperCase("") + wodes.slice("1")
console.log(result)
//   18 ===== > 

let str1 = "madam"
let palindrome = "";
for (let i = str1.length - 1; i >= 0; i--) {
    palindrome += str1.charAt(i)
    if (str1 === palindrome) {
        console.log("palindrome")
    } else {
        console.log("not a palindrome");

    }
}

// 19 / ==== >   

let star = 5;

for (let i = 1; i <= star; i++) {
    let all = ""
    for (let j = 0; j < i; j++) {
        all += "*";
    }
    console.log(all)
}

// 20 / ======>  

let str2 = "aabbcc"
let frequency1 = {};
for (let char of str2) {
    if (frequency1[char]) {
        frequency1[char]++;
    } else {
        frequency1[char] = 1
    }
} console.log(frequency1)

// 21 / ======>

let str3 = "aabbcc";

for (let i = 0; i < str.length; i++) {
    let count = 0;

    for (let j = 0; j <= str3.length; j++) {
        if (str3[i] === str3[j]) {
            count++;
        }
    }
    if (count === 1) {
        console.log(str3[i])
    }
}

// 22 / ==== >  
let str4 = "aabbcc";
let result2 = "";

for (let i = 0; i < str4.length; i++) {
    let char = str4.charAt(i);

    if (!result2.includes(char)) {
        result2 += char;
    }
}

console.log(result2);

// 23 ===== > 

let worde = "hello worde"
let reverce = "";

for (let i = worde.length - 1; i >= 0; i--) {
    reverce += worde.charAt(i);
}
console.log(reverce)

// 25 / ====== >  

let a = "listen";
let b = "silent";

let result1 = a.toLowerCase().split("").sort().join("");
let result3 = b.toLowerCase().split("").sort().join("");

if (result1 === result3) {
    console.log(true)
} else {
    console.log(false)
}

// 26 / ======>  

let str5 = "ronak";
let palindrome1 = "";
for (let i = str5.length - 1; i >= 0; i--) {
    palindrome1 += str5
}
if (str5 === palindrome1) {
    console.log(true)
} else {
    console.log(false)
}

// 27 / ======> 

let char = 'Abc@123'
let UpperCase = ""
let LowerCase = ""
let digit12 = ""
let special = ""

for (let i = 0; i <= char.length; i++) {
    if (char[i] >= "A" && char[i] <= "Z") {
        UpperCase += char[i]
    } else if (char[i] >= "a" && char[i] <= "z") {
        LowerCase += char[i]
    } else if (char[i] >= "0" && char[i] <= "9") {
        digit12 += char[i]
    } else {
        special += char[i]
    }
}

console.log("UpperCase" + UpperCase)
console.log("LowerCase" + LowerCase)
console.log("digit12" + digit12)
console.log("special" + special)

// 28 / ====== >  
let str6 = "AbC";
let result4 = "";

for (let i = 0; i < str6.length; i++) {
    let char = str6.charAt(i);

    if (char === char.toUpperCase()) {
        result4 += char.toLowerCase();
    } else {
        result4 += char.toUpperCase();
    }
}

console.log(result4);

// 29 / ====== > 

let wodes1 = "a@b#1";
let special1 = "";

for (let i = 0; i < wodes1.length; i++) {
    let char = wodes1.charAt(i);

    if (/[a-zA-Z0-9 ]/.test(char)) {
        special1 += char;
    }
}

console.log(special1);


// 30 / ====== > 
let str7 = "hello world";

let words = str7.split(" ");
let result5 = words[0];

for (let i = 1; i < words.length; i++) {
    result5 += words[i].charAt(0).toUpperCase() + words[i].slice(1);
}

console.log(result5);

// date = 12 /27 /2026  ====== > 
// 1 / 
let arr = 12345;
let reverse = 0;
while (arr > 0) {
    digit12 = arr % 10;
    reverse = reverse * 10 + digit12
    arr = Math.floor(arr / 10)
}
console.log(reverse)
// 2 / =====> 
let num1 = [12345];
let reverse1 = 0;

for (let char of num1) {
    let result = char.toString();
    reverse1 = result.split("").reverse("").join("");
}
console.log(reverse1)

// 3 / =====>  
function CountVowels(arr) {
    let count = 0;
    let vowels = "aeiou"
    for (let i = 0; i < arr.length; i++) {
        if (vowels.includes(arr[i])) {
            count++
        }
    }
    return count
}
console.log(CountVowels("javascript"));

// 4 /  

let arr1 = [10, 20, 30, 59, 48, 70, 100];
let largest = 0
for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] > largest) {
        largest = arr1[i]
    }

}
console.log("largest" + largest);

// 5 / ======> 
let arr2 = [10, 20, 30, 20, 30, 10];
for (let i = 0; i < arr2.length; i++) {
    for (let j = i + 1; j < arr2.length; j++) {
        if (arr2[i] == arr2[j]) {
            console.log(arr2[i])
        }

    }

}

// 6 / ======>

let arr3 = "madam"
function palindromeWodes(str) {
    let palindrome = "";
    palindrome = str.split("").reverse("").join("");
    if (str === palindrome) {
        return "palindrome"
    } else {
        return "not palindrome"
    }
}

console.log(palindromeWodes(arr3))

// 7 / ======> 
let arr4 = [10, 20, 30];
let sum = 0;
for (let i = 0; i < arr4.length; i++) {
    sum += arr4[i]
}
console.log(sum)

// 8 / ======> 
let arr5 = [1, 2, 3, 4, 5, 6, 7, 8];
let even = [];
let odd = [];

for (let i = 0; i < arr5.length; i++) {
    if (arr5[i] % 2 === 0) {
        even.push(arr5[i])
    } else {
        odd.push(arr5[i]);
    }
}
console.log("Total Even:", even);
console.log("Total Odd:", odd);

// 9 / ======> 

let marks = [45, 78, 90, 32, 65, 88];

let result6 = marks.filter(a => a > 60)
console.log(result6)

// 9 / ======> 
let str8 = "hello";
let ar = {};

for (let i = 0; i < str8.length; i++) {
    let ch = str[i];

    if (ar[ch]) {
        ar[ch]++;
    } else {
        ar[ch] = 1
    }
}
console.log(ar)

// Date 12/28/2026  ====== > 

// 1 / ======> 
let num2 = [10, 20, 30, 83, 91];
let largest1 = 0;
let second = 0;

for (let i = 0; i < num2.length; i++) {
    if (num2[i] > largest1) {
        second = largest1
        largest1 = num2[i]
    } else if (num2[i] > second && num2[i] !== largest) {
        second = num2[i]
    }
}

console.log("second" + second)

// 2 / ======>  
let str9 = "javascripat"
let frequency2 = {};
for (let i = 0; i < str9.length; i++) {
    let char = str9[i];

    if (frequency2[char]) {
        frequency2[char]++;
    } else {
        frequency2[char] = 1;
    }

}
console.log(frequency2);

// 3 / ======>
let arry = [10, 25, 5, 40, 30, 15];
let largest2 = 0;
let second1 = 0;

for (let i = 0; i < arry.length; i++) {
    if (arry[i] > largest2) {
        second1 = largest2
        largest2 = arry[i]
    } else if (arry[i] > second1 && arry[i] !== largest2) {
        second1 = arry[i]
    }

}
console.log(second1);
console.log(largest2)

// 4 / ======> 
let wodes2 = "javascript programming";
let Consonants = 0;
let vowels = 0;

for (let i = 0; i < wodes2.length; i++) {
    let char = wodes2[i]
    if ("aeiou".includes(wodes2[i])) {
        vowels++;
    } else if (wodes2[i] !== "") {
        Consonants++;
    }
}
console.log(vowels)
console.log(Consonants)

// 5 / ======>  

let students = [
    { name: "Rahul", marks: 75 },
    { name: "Amit", marks: 45 },
    { name: "Priya", marks: 85 },
    { name: "Neha", marks: 55 },
    { name: "Jay", marks: 90 }
];
for (let key of students) {
    if (key["marks"] >= 60) {
        console.log(key["name"])
    }
}

// Date 12/29/2026 ======> 
// 1/ ======>   
let arr6 = [1, 2, 3, 4, 6, 7, 8, 9, 10];
let missing = ""

for (let i = 1; i <= 10; i++) {
    if (!arr6.includes(i)) {
        missing = i
    }
}
console.log(missing)

// 2/ ======>
let arr7 = [2, 3, 4, 2, 5, 2, 3, 4, 2];
let maxCount = 0;
let mostFrequent = 0;

for (let i = 0; i < arr7.length; i++) {
    let count = 0;
    for (let j = 0; j < arr7.length; j++) {
        if (arr7[i] === arr7[j]) {
            count++
        }
    }
    if (count > maxCount) {
        maxCount = count;
        mostFrequent = arr7[i]
    }
}
console.log("Most Frequent Number:", mostFrequent);
console.log("Maximum Count:", maxCount);

// 3/ ======>

let str0 = "i am learning javascript";
let result0 = "";

let words0 = str0.split(" ");

for (let i = 0; i < words0.length; i++) {

    let firstLetter = words0[i].charAt(0).toUpperCase();

    let remainingLetter = words0[i].slice(1);

    result0 += firstLetter + remainingLetter + " ";

}

console.log(result0.trim());

// 4/ ======> 

let employees = [
    { name: "Rahul", salary: 25000 },
    { name: "Amit", salary: 45000 },
    { name: "Priya", salary: 35000 },
    { name: "Jay", salary: 20000 },
    { name: "Neha", salary: 50000 }
];

for (const key of employees) {
    if (key.salary > 30000) {
        console.log(key.name)
    }
}
// 5/ ======> 
let arr8 = [1, 2, 3, 4, 5];
let arr9 = [3, 4, 5, 6, 7];

let arr10 = [];
let arrq = arr8.concat(arr9);

for (let i = 0; i < arrq.length; i++) {
    if (!arr10.includes(arrq[i])) {
        arr10.push(arrq[i])
    }
}
console.log(arr10)

// date 12/30/2026 ======>
// 1/ ====== >  
let marks1 = [85, 67, 92, 45, 78];
let total = 0;
let highest = marks1[0];
let lowest = marks1[0];
for (let i = 0; i < marks1.length; i++) {

    total += marks1[i];

    if (marks1[i] > highest) {
        highest = marks1[i]
    } if (marks1[i] < lowest) {
        lowest = marks1[i]
    }
}
let average = total / marks1.length;

let grad;
if (average >= 90) {
    grad = "A grade"
} else if (average >= 70) {
    grad = "B grade"
} else if (average >= 50) {
    grade = "C grade"
} else {
    grad = "FAIL"
}

console.log("total", total);
console.log("highest", highest);
console.log("lowest", lowest);
console.log("average", average);
console.log("grad", grad);

// 2/ ====== >  
let str10 = "javascript programming";
let frequency0 = {};

for (let i = 0; i < str10.length; i++) {
    let char = str10[i];

    if (char === " ") {
        continue;
    }
    if (frequency0[char]) {
        frequency0[char]++;
    } else {
        frequency0[char] = 1;
    }
}
console.log("frequency0", frequency0);

let employees1 = [
    { name: "Amit", salary: 25000 },
    { name: "Rahul", salary: 45000 },
    { name: "Neha", salary: 55000 },
    { name: "Priya", salary: 35000 }
];

let totalSalary = 0;
let highestsalary = employees1[0].salary;
let highestName = employees1[0].name;

for (let val of employees1) {

    totalSalary += val.salary;

    if (val.salary > 40000) {
        console.log("High Salary:", val.name);
    }

    if (val.salary > highestsalary) {
        highestsalary = val.salary;
        highestName = val.name;
    }

    let increment = val.salary * 10 / 100;
    let updatedSalary = val.salary + increment;

    console.log("Updated Salary:", val.name, updatedSalary.toFixed(2));
}

let average0 = totalSalary / employees1.length;

console.log("Total Salary Expense:", totalSalary);
console.log("Average Salary:", average0);
console.log("Highest Salary:", highestsalary);
console.log("Highest Name:", highestName);


// date 12/31/2026 ====== >
// 1/ =====> 
let numbers = [1, 2, 3, 5, 6, 8, 9, 10];
let sum1 = 0;
let missingNumber = [];
for (let i = 0; i < numbers.length; i++) {
    sum1 += numbers[i]
    if (!numbers.includes(i)) {
        missingNumber.push([i])
    }
}
console.log("sum1", sum1)
console.log("missingNumber", missingNumber)

// 2/ =====> 
let str01 = "JavaScript is a programming language";
let word = "";
let words01 = [];
let logestWord = "";
let smallWord = "";


for (let i = 0; i < str01.length; i++) {
    if (str01[i] !== " ") {
        word += str01[i];
    } else {
        words01.push(word);
        word = "";
    }


}
words01.push(word);

logestWord = words01[0]
smallWord = words01[0]
for (let i = 0; i < words01.length; i++) {
    if (words01[i].length > logestWord.length) {
        logestWord = words01[i];
    } else if (words01[i].length < smallWord.length) {
        smallWord = words01[i]
    }
}

console.log("words01", words01);
console.log("logestWord", logestWord.length)
console.log("logestWord", logestWord)
console.log("smallWord", smallWord)

// 3/ ====== >  

let numbers0 = [2, 5, 8, 11, 15, 17, 20, 23];
let prime = [];
let noneprime = [];
let primesum = 0;
for (let i = 0; i < numbers0.length; i++) {
    let num = numbers0[i]
    let isPrime = true
    if (num < 2) {
        isPrime = false
    }
    for (let j = 2; j < num; j++) {
        if (num % j === 0) {
            isPrime = false
            break;
        }
    }
    if (isPrime) {
        prime.push(num);
        primesum += num
    } else {
        noneprime.push(num)
    }
}
console.log("prime", prime);
console.log("noneprime", noneprime);
console.log("primesum", primesum)

// 4/ ====== > 
let products = [
    { name: "Laptop", price: 60000, discount: 10 },
    { name: "Mobile", price: 25000, discount: 5 },
    { name: "Watch", price: 5000, discount: 15 },
    { name: "Headphone", price: 3000, discount: 20 }
];
let discountprise = 0;
let finalprice = 0;
let totalPrice = 0;
let highestDiscount = 0;

for (let key of products) {
    for (let val in key) {
   if (val === "discount") {
    console.log(key[val])
   }
    }
     discountprise = key.price * key.discount / 100 ;
     finalprice = key.price - discountprise
    totalPrice += finalprice;
 
    if (key.discount > highestDiscount ) {
        highestDiscount= key.discount
    }
    if (key.price > 10000) {
        console.log("Above 10000:", key.name, key.price);
    }
     console.log("Product:", key.name);
    console.log("Original Price:", key.price);
    console.log("Discount Price:", discountprise);
    console.log("Final Price:", finalprice);
    console.log("-------------------");
    console.log("highestDiscount" , highestDiscount)
}