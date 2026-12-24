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

// // 20. Find students who scored more than 60 marks. ======>  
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
  let palindrome = 0 ; 
    while (num > 0) {
     digit = num % 10 ; 
     palindrome = palindrome * 10 + digit; 
     num = Math.floor(num / 10)

  }
     if (palindrome === original) {
      console.log("palindrome")
     }else {
        console.log("not palindrome")
     }
}
palindromeNumber(121);  

//   11 ===>  
    
function CountVowels(str) {
let count = 0; 
for (let  i= 0; i < str.length; i++) {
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
let fact = 1 ;
    for (let  i = 1; i <= num; i++) {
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
for(let i = 0 ; i <= row ; i++) {
    let str  = "" ;
    for (let j = 0 ; j <= i ; j++) {
        str += "*"
    }
    console.log(str)
}

// 14/ ==== >   


let rows = 5 ;
for(let i = rows ; i >= 1 ; i--) {
   let str1 = ""
   for(let j = 1 ; j <= i ; j++) {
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
let last = num[num.length-1]
console.log(first)
console.log(last)