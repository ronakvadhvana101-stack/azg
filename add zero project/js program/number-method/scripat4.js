// 1. Write a program to convert the string "10" into a number using Number() and print itstype using typeof.

let num = "10"

let result = Number(num)

console.log(result)
console.log(typeof result)

// 2. Write a program to convert the strings "25" and "75" into numbers and print their sum.

let a = 25
let b = 75

let result1 = Number("25") + Number("75")
console.log(result1)

// 3. Write a program to convert the string "10.5" into an integer using parseInt(). =====>
    let integerNumber = 10.5 

let result2 = parseInt(integerNumber) 
console.log(result2)

// 4. Write a program to extract the number from the string "100px" using parseInt(). ======>

let extractthenumberstring = "100px"

let result3 = parseInt(extractthenumberstring)
console.log(result3)

// 5. Write a program to convert the string "3.14" into a decimal number usingparseFloat().

    let decimalnumber = "3.14"

    let result4 = parseFloat(decimalnumber)
    console.log(result4)

    // 6. Write a program to check whether the value "hello" is NaN using isNaN().

    let  checkavalue = "Ronak"

    let result5 = isNaN(checkavalue)
    console.log(result5)
    console.log(typeof result5)

    // function checkavalue(name){
    //  let result = isNaN()
    //  return result
    // }
    // let resultq = checkavalue("Ronak")
    // console.log(resultq)

    // 7. Write a program to convert "abc" using Number() and print "Invalid number" if theresult is NaN, otherwise "Valid number".

    let convertNumber = "abc"

    let result7 = Number(convertNumber)
    
    if(isNaN(result7)) {
        console.log("Invalid number")
    }else {
        console.log("valide number")
    }
    
// 8. Write a program to check whether the result of 10/0 is a finite number using isFinite().

let finitenumber = 10/0

let result8 = isFinite(finitenumber)
console.log(result8)
    
// 9. Write a program to convert the number 123 into a string using toString() and print itslength. 

let NumberStringConvert = 123 ;
 
let result9 = NumberStringConvert.toString().length
console.log(result9)

// 10. Write a program to convert the number 255 into a binary string using toString(2).
let value = 255

let result10 = value.toString(2)
console.log(result10)

// 11. Write a program to format the number 12.345 to 2 decimal places using toFixed()

let num1 = 12.123 

let result11 = num1.toFixed(2)
console.log(result11)

// 12. Write a program to calculate the total price of 3 items costing 99.99 each and showthe result with 2 decimal places.

let price = 99.99
let totalprice = price * 3 ;

let result12 = totalprice.toFixed(2)
console.log(result12)

// 13. Write a program to round the numbers 4.6 and 4.4 to the nearest integer using Math.round().

let number = 4.6 
let number1 = 4.4

let result13 = Math.round(number)
let result14 = Math.round(number1)
console.log(result13) 
console.log(result14) 

// 14. Write a program to round down the number 4.9 using Math.floor().

let roundDownNumber = 4.9 ;

let result15 = Math.floor(roundDownNumber)
console.log(result15)

// 15. Write a program to round up the number 4.1 using Math.ceil().
let roundDownNumber1 = 4.1 ;

let result16 = Math.ceil(roundDownNumber1)
console.log(result16)

// 16. Write a program to find 2 raised to the power 3 using Math.pow(). 
let raisedthePower = 2 ;

let result17 = Math.pow(raisedthePower ,3)
console.log(result17)

// 17. Write a program to find the square of the number 12 using Math.pow()

let squareNumber = 12 

let result18 = Math.pow(squareNumber , 2)
console.log(result18)

// 18. Write a program to find the square root of 16 and 81 using Math.sqrt().

let number2 = 16;
let number3 = 81;

let result19 = Math.sqrt(number2)
let result20 = Math.sqrt(number3)

console.log(result19)
console.log(result20)

// 19. Write a program to find the smallest of the numbers 2, 5 and 1 using Math.min().

    let smallestNumber = "1.2.3"

    let result21 = Math.min(1 , 2 , 3)
    console.log(result21)

// 20. Write a program to find the largest of the numbers 2, 5 and 1 using Math.max().
 let largestNumber = "1.2.3"

    let result22 = Math.max(1 , 2 , 3)
    console.log(result22)

    // 21. Write a program to find the smallest and largest numbers in the array [10, 4, 25, 8]using Math.min(), Math.max() and the spread operator. 

    let smallestandlargest = [10 , 4 , 25 , 8] ;

    let result23 = Math.min(10 , 4 , 25 , 8);
    let result24 = Math.max(10 , 4 , 25 , 8);

    console.log(result23);
    console.log(result24);




let person = { name: "Dhruvin", age: 25 };
let { name, age } = person;
console.log(name); // Dhruvin
console.log(age); // 25