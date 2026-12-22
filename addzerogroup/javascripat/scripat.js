// ====== no-1 prgram positive nagative zero  ======

let n = 10;

if (n && typeof n === "number") {
    if (n > 0) {
        console.log("positive")
    } else if (n < 0) {
        console.log("nagative")
    } else {
        console.log("Zero")
    }
}
else {
    console.log("invalide")
}

// ====== no-2 prgram voteing======

let age = 19;

if (age && typeof age === "number") {
    if (age >= 19) {
        console.log("eligible to vote")
    }
    else {
        console.log("Cannot vote")
    }
}
else {
    console.log("only for Numeric characters and not a Alphabetic characters")
}

//   <====== program no -3 grades ======>

let grade = "ronak";

if (grade && typeof grade === "number") {
    if (grade > 95) {
        console.log("first grade")
    } else if (grade > 80) {
        console.log("seconde grade")
    } else if (grade > 75) {
        console.log("third grade")
    } else {
        console.log("faile")
    }
}
else {
    console.log("only for Numeric characters and not a Alphabetic characters")
}

//    <====== program no -4 even odd ======>

let number = 10;

if (number % 2 === 0) {
    console.log("even")
} else {
    console.log("odd")
}


//    <====== program no -5 days  ======> 
let monthNum = 700;

switch (monthNum) {
    case 1: console.log("sunday");
        break;
    case 2: console.log("monday");
        break;
    case 3: console.log("tuesday");
        break;
    case 4: console.log("wendsday");
        break;
    case 5: console.log("thurseday");
        break;
    case 6: console.log("friday");
        break;
    case 7: console.log("sturday");
        break;
    default: console.log("no vaild")
        break;
}

//  <====== new assigment ======>

// <====== assigement no -3 ======>
let number1 = 3;

if (number1 === 0) {
    console.log("number is Zero")
} else {
    console.log("number is not zero")
}

// <====== assigement no -4 ======>
let a = 10;
let b = 20;

if (a > b) {
    console.log(a + "grater");
} else if (b > a) {
    console.log(b + "grater")
} else {
    console.log("Both numbers are equal");
}
// <====== assigement no 5 ======>
let number3 = 10;
let number4 = 10;

if (number3 === number4) {
    console.log("Both numbers are equal")
} else {
    console.log("Both numbers are not equal")
}
// <====== assigement no 6 ======>
let a1 = 10;
let a2 = 20;
let a3 = 30;

if (a1 > a2 && a1 > a2) {
    console.log(a1 + "is greatest")
} else if (a2 > a1 && a2 > a3) {
    console.log(a2 + "is greatest")
} else if (a3 > a1 && a3 > a2) {
    console.log(a3 + "is greatest")
} else ("same number are equal")

// <====== assigement no 7 ======>
let b1 = 10;
let b2 = 20;
let b3 = 30;

if (a1 < a2 && a1 < a2) {
    console.log(b1 + " smallest")
} else if (a2 < a1 && a2 < a3) {
    console.log(b2 + " smallest")
} else if (a3 < a1 && a3 < a2) {
    console.log(b3 + " smallest")
} else ("same number are equal")


// <====== assigement no 8 ======>
let number5 = 100;
if (number5 % 2 === 0) {
    console.log("Divisible by 2")
} else {
    console.log("Divisible by not")
}

// <====== assigement no 9 ======>
let number6 = 100;
if (number6 % 5 === 0) {
    console.log("Divisible by 5")
} else {
    console.log("Divisible by not")
}
// <====== assigement no 10 ======>
let number7 = 15;
if (number7 % 3 === 0 && number7 % 5 === 0) {
    console.log("Divisible by both 3 and 5")
}
else {
    console.log("Divisible by not both 3 and 5")
}

// <====== assigement no 11 ======>
let marks = 45;

if (marks > 33) {
    console.log("pass")
}
else {
    console.log("fail")
}

// <====== assigement no 13 ======>
let marks2 = 5;

if (marks2 >= 85) {
    console.log("A")
} else if (marks2 >= 65) {
    console.log("B")
} else if (marks2 >= 35) {
    console.log("C")
} else {
    console.log("Fail")
}
// <====== assigement no 14 ======>

let salary = 110000;

if (salary <= 10000) {
    console.log("Eligible for Bonus.")
} else {
    console.log("Not Eligible for Bonus.")
}

// <====== assigement no 15 ======>

let number8 = 70

if (typeof number8 === "number") {
    if (number8 > 100) {
        console.log("grater than 100");
    } else if (number8 === 100) {
        console.log("equal")
    } else {
        console.log("lass then 100")
    }
}
else {
    console.log("only for a number count ")
};
// <====== assigement no 16 ======> 

let temprature = 23;

if (temprature < 22.5) {
    console.log("cold")
} else if (temprature > 22.5) {
    console.log("Hot")
}
else {
    console.log("hot and cold not")
}

// <====== assigement no 17 ======> 

let characters = "a";

if (characters >= "A" && characters <= "Z") {
    console.log("Uparcages")
}
else if (characters >= "a" && characters <= "z") {
    console.log("lowercage")
}
else {
    console.log("invalide cahrchetors")
}

// <====== assigement no 18 ======> 
let number9 = 40
if (number9 >= 10 && number9 <= 50) {
    console.log("valid")
} else {
    console.log("not valid")
}
// <====== assigement no 19  aa smajavano che  ======>

let year = 2000;
if (year % 4 === 0) {
    console.log("hm leap year")
} else if (year % 400 === 0) {
    console.log("yes leap yer")
} else {
    console.log("no")
}

// <====== assigement no 20 ======> 

let dayname = 1;

switch (dayname) {
    case 1: console.log("sunday")
        break;
    case 2: console.log("monday")
        break;
    case 3: console.log("tushday")
        break;
    case 4: console.log("wednsday")
        break;
    case 5: console.log("thursday")
        break;
    case 6: console.log("friday")
        break;
    case 7: console.log("saturday")
        break;

    default: console.log("no valide")
        break;
}

// <====== assigement no 21 ======>

let monthname = 3

switch (monthname) {
    case 1: console.log("january")
        break;
    case 2: console.log("faburyary")
        break;
    case 3: console.log("march")
        break;
    case 4: console.log("aprile")
        break;
    case 5: console.log("may")
        break;
    case 6: console.log("jun")
        break;
    case 7: console.log("julay")
        break;
    case 8: console.log("augest")
        break;
    case 9: console.log("sptember")
        break;
    case 10: console.log("octomber")
        break;
    case 11: console.log("november")
        break;
    case 12: console.log("december")
        break;
    default: console.log("no valid")
        break;
}

// <====== assigement no 22 ======>

let a4 = 20;
let b4 = 30;
let opratore = "+"

switch (opratore) {
    case "+": console.log(a4 + b4);
        break;
    case "-": console.log(a4 - b4);
        break;
    case "%": console.log(a4 % b4);
        break;
    case "/": console.log(a4 / b4);
        break;
    default: console.log(invalided);

}

// <====== assigement no 23 ======>

let onedigit = 100;

if (onedigit <= -9 && onedigit >= 9) {
    console.log("onedigite")
} else if (onedigit >= 10 && onedigit <= 99) {
    console.log("twodigite")
}
else {
    console.log("invalided")
}

// <====== assigement no 24 ======>
let catagorize = 19;

if (catagorize <= 14) {
    console.log("teen")
} else if (catagorize <= 18) {
    console.log("childe")
} else if (catagorize >= 18) {
    console.log("adult")
} else {
    console.log("catagorize is not add")
}

//  (1)     // <====== assigement date 10/31/2026 largest number  ======>

let a5 = 30
let b5 = 20
let c5 = 10

if (a5 > b5 && a5 > c5) {
    console.log("A is a largest")
} else if (b5 > a5 && b5 > c5) {
    console.log("B is a largest")
} else if (c5 > a5 && c5 > b5) {
    console.log("C is a largest")
} else {
    console.log("some number not match")
}

//  (2)     // <====== assigement date 10/31/2026  data type  check karva no che  ======> 

let name = "Ronak"

if (typeof name === "string") {
    console.log("yes correct answer")
} else {
    console.log("no")
}


//  (3)     // <====== assigement date 10/31/2026    Number Validation ======> 

let n1 = -2

if (n1 > 0) {
    console.log("positive")
} else if (n1 < 0) {
    console.log("nagative")
} else if (n1 === 0) {
    console.log("Zero")
} else {
    console.log("invalide data")
}

//  (4)     // <====== assigement date 10/31/2026    Login System ======>   

let username = "ronak"
let password = "12345"

if (username === "ronak" && password === "12345") {
    console.log("login succsesful")
}
else if (username !== "ronak" && password !== "12345") {
    console.log("invalided username and invalided password ")
}
else if (username != "ronak") {
    console.log("invalided username")
}
else if (password != "12345") {
    console.log("invalide password")
}
else {
    console.log("invalided")
}
//  (5)     // <====== assigement date 10/31/2026  (+, -, *, /). ======> 

let a10 = 10;
let b10 = 20;
let opr = "/"

switch (opr) {
    case "+": console.log(a10 + b10)
        break;
    case "-": console.log(a10 - b10)
        break;
    case "/": console.log(a10 / b10)
        break;
    case "%": console.log(a10 % b10)
        break;
    default: console.log("invalided")
        break;
}

//  (1)     // <====== assigement date 11/1/2026  Number Divisibility Checker    ======> 

let number10 = 8;

if (number10 % 2 === 0 && number10 % 3 === 0) {
    console.log("Divisible by 2 and 3");
} else if (number10 % 2 === 0) {
    console.log("Divisible by 2");
} else if (number10 % 3 === 0) {
    console.log("Divisible by 3");
} else {
    console.log("Not Divisible");
}

//  (2)     // <====== assigement date 11/1/2026  Student Result System   ======> 

let gujarati = 35;
let english = 35;
let mathas = 10;

if (
    gujarati < 0 || gujarati > 100 ||
    english < 0 || english > 100 ||
    mathas < 0 || mathas > 100
) {
    console.log("invalid data");
} else if (gujarati >= 35 && english >= 35 && mathas >= 35) {
    console.log("pass")
} else {
    console.log("fail")
}

//  (3)     // <====== assigement date 11/1/2026  ** ATM PIN Verification** ======> 

let pin = 1234;
let correctPin = 1234;

if (pin < 1000 || pin > 9999) {
    console.log("PIN must be 4 digit")
} else if (pin === correctPin) {
    console.log("Access Granted")
} else {
    console.log("Incorrect PIN")
}

//  (4)     // <====== assigement date 11/1/2026  Bank Loan Eligibility ======> 

let age1 = 21;
let salary1 = 25000;

if (age1 >= 21 && salary1 >= 25000) {
    console.log("eligible for a loan")
} else {
    console.log("not eligible for a loan")
}

//  (5)     // <====== assigement date 11/1/2026  Bank Loan Eligibility ======> 

let n2 = 20;
let n3 = 22;
if (n2 === n3) {
    console.log("number is a equal")
}else if (n2 > n3) {
  console.log(n2+"gratest number")
}else if  (n3 > n2) {
 console.log(n3+"gratest number")
}
else {
    console.log("invalided data")
}



//  (1) loop na program 


// progrma no -  (1)  //   1 to 10 using all three loops.

for (let i= 0; i <= 10 ; i++ ) {
    console.log(i)
}

let  r = 1; 
while ( r <= 10) {
    console.log(r);
    r++;
}

let i = 1
do {
 console.log(i);
 i++;
}while (i <= 10 );


// progrma no -  (2)  //   1 to 10 using all three loops.

for (let i = 1 ; i <= 20 ; i ++ ) {
    if (i % 2 === 0) {  
        console.log(i);
    } 
    console.log(i)
}
 
    //   athva ma che/=== 

for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

// ===== // progrma no -  (3)  //   numbers from 1 to 100. =====
let numeber = 1;
let sum = 0 ; 

while (numeber <= 100) {
    sum = sum + numeber ;
    numeber++;
}
console.log(sum)

// ===== // progrma no -  (3)  //   numbers from 1 to 100. =====

// let Correctpasswode = 12345 ;
// let password1 = null ;

// do { password1 = prompt ("Enter your passwode")
//     if (password1 === Correctpasswode) {
//         console.log("correct paswode")
//     } else {
//         console.log("wrong passwode")
//     }
// }while (password1 !== Correctpasswode);


// ===== // progrma no -  (4)  //  multiplication table of 5 =====

let num = 5;

for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}
