//  program no (1) 1 number print 10  //
for (i = 1; i <= 10; i++) {
    console.log(i)
}

//  program no (2) even number //

let even = 10;
if (even % 2 === 0) {
    console.log(even + "EVEN")
} else {
    console.log("invalid")
}

//  program no (3) odd number //

let odd = 9;
if (odd % 2 === 1) {
    console.log(odd + "odd")
} else {
    console.log("invalid")
}

//  program no (4) odd number // 

let n = 1;
let sum = 0;
while (n <= 10) {
    sum = sum + n;
    n++;
}
console.log(sum)

//  program no (5) multiplictio table // 
let num = 2
for (let i = 1; i <= 10; i++) {
    console.log(num + "*" + i + "=" + (num * i))
}

//  program no (6)positive nagative and zero number // 

let num1 = 0;

if (num1 > 0) {
    console.log("positive")
} else if (num1 < 0) {
    console.log("nagative")
} else {
    console.log("zero")
}

//  program no (7) voting count //

let age = 12;

if (age >= 18) {
    console.log("elible for a voting")
} else {
    console.log("not eligible voting")
}

//  program no (8) Greatest Number// 

let n1 = 20;
let n2 = 20;

if (n1 > n2) {
    console.log(n1 + "gratest number ")
} else if (n1 == n2) {
    console.log("equle")
}
else {
    console.log(n2 + "gretest number")
}

//  program no (9)divide by 5/ 

let num2 = 25;
if (num2 % 5 === 0) {
    console.log("divisible number")
} else {
    console.log("not divible number")
}

//  program no (10) student result//

let marks = 59;
if (typeof marks === "number") {

    if (marks >= 33) {
        console.log("pass")
    } else {
        console.log("faill")
    }
} else {
    console.log("ather data no valided ")
}

//  program no (11) Marks and Grade//

let marks2 = 100;

if (marks2 >= 90) {
    console.log("A grade")
} else if (marks2 >= 75) {
    console.log("B grade")
} else if (marks2 >= 60) {
    console.log("C grade")
} else if (marks2 >= 33) {
    console.log("D grade")
} else {
    console.log("fail")
}

//  program no (12) Marks and Grade//

let num3 = 35;

if (num3 % 5 === 0 && num3 % 10 === 0) {
    console.log("number is devide by 5 and 10")
} else {
    console.log("not divide by 5 and 10")
}

//  program no (13) Marks and Grade//  

let year = 2024;

if (year % 400 === 0) {
    console.log("leap year")
} else if (year % 100 === 0) {
    console.log("not leap year")
} else if (year % 4 === 0) {
    console.log(" Leap Year");
} else {
    console.log("not leap year")
}

//  program no (14) Marks and Grade//   

let n3 = 10;
let n4 = 20;
let opr = "*"

switch (opr) {
    case "+": console.log(n3 + n4);
        break;
    case "-": console.log(n3 - n4);
        break;
    case "*": console.log(n3 * n4);
        break;
    case "/": console.log(n3 / n4);
        break;
    default: console.log("invalided")
}

//  program no (15) greatest number//

let a = 50;
let b = 20;
let c = 30;

if (a > b && a > c) {
    console.log(a + "gratest number")
} else if (b > a && b > c) {
    console.log(b + "gratest number")
} else if (c > a && c > a) {
    console.log(c + "gratest number")
} else {
    console.log("some number are equle")
}


//  program no (16) passwode// 

let Correctpasswode = "Ronak123";
let passwode = "Ronak123";

if (Correctpasswode === passwode) {
    console.log("login is a successful")
} else if (Correctpasswode !== passwode) {
    console.log("not a correct passwode ")
} else {
    console.log("invalided passwode")
}

//  program no (17)1 to 10 number print//  

for (let i = 1; i <= 10; i++) {
    console.log(i)
}

//  program no (18) 1 to 50 number even //   

for (let e = 1; e <= 50; e++) {
    if (e % 2 === 0)
        console.log(e)
}

//  program no (19) Multiplication Table //

let num4 = 5;

for (let i = 1; i <= 10; i++) {
    console.log(num + "*" + i + "=" + (num * i))
}

//  program no (20) Multiplication Table //

let num5 = 1;
let sum1 = 0;

while (num5 <= 10) {
    sum1 = sum1 + num5;
    num5++
}
console.log(sum1)

//  program no (21) Vowel / Consonant //
let char = "b";

if (
    char === "a" ||
    char === "e" ||
    char === "i" ||
    char === "o" ||
    char === "u"
) {
    console.log("Vowel");
} else {
    console.log("Consonant");
}

//  program no (22)temprature //

let temprature = 20;

if (temprature >= 30) {
    console.log("hot")
} else {
    console.log("Noramal")
}

//  program no (23)temprature // 

let n5 = 38;

if (typeof n5 === "number") {
    if (n5 >= 10 && n5 <= 100) {
        console.log("number is bettwine 10 and 100")
    } else {
        console.log("not a number is bettwine 10 and 100")
    }
} else {
    console.log("ather data not a validade")
}

//  program no (24)  Discount Calculator//

let shopping = 6000;

if (shopping >= 5000) {
    let discount = shopping * 10 / 100;
    let finalprice = shopping - discount

    console.log("discount" + discount)
    console.log("finalprice" + finalprice)
} else {
    console.log("no discount")
    console.log("final price" + shopping)
}

//  program no (25)  Discount Calculator//

let buying = 1000;
let selling = 600;

if (buying > selling) {
    console.log("profit" + (buying - selling))
} else if (buying < selling) {
    console.log("loss" + (buying - selling))
} else if (buying === selling) {
    console.log("no profiy no loss")
} else {
    console.log("no valided data")
}

//  program no (26)  Triangle//

let b1 = 4;
let a1 = 5;
let c1 = 6;

if (b1 + a1 > c1 && b1 + c1 > b1 && a1 + b1 > a1) {
    console.log("Valid Triangle")
} else {
    console.log("not Valid Triangle")
}

//  program no (27) Character Check//

let Character1 = "A";

if (Character1 >= "A" && Character1 <= "Z") {
    console.log("uparcase")
} else if (Character1 >= "a" && Character1 <= "z") {
    console.log("lowercase")
} else {
    console.log("Not an Alphabet");
}

//  program no (28) Counting 1 to 100 number// 
for (let n = 1; n <= 100; n++) {
    console.log(n)
}

//  program no (29) Even Numbers// 

for (let n = 2; n <= 10; n += 2) {
    console.log(n)
}
//  program no (30) odd Numbers// 

for (let n = 1; n <= 10; n += 2) {
    console.log(n)
}

//  program no (31) Multiplication Tables//

let num6 = 5
for (let i = 1; i < 10; i++) {
    console.log(num6 + "*" + i + "=" + (num6 * i))
}
//  program no (32)Reverse Counting//

let n6 = 100;

while (n6 >= 1) {
    console.log(n6)
    n6--;
}
//  program no (33)Sum of Numbers 100 to 1 bettwince//

let n7 = 1;
let sum2 = 0;

while (n7 <= 100) {
    sum2 = sum2 + n7;
    n7++;
}
console.log("total sum2" + sum2)

//  program no (34)Sum of Numbers 100 to 1 bettwince//
let num8 = 5;
let r = 1;
let fact = 1;

while (r <= num8) {
    fact = fact * r;
    r++;
}
console.log(fact)

//  program no (35) 1 to 10 number find out to odd numbers//

let odd1 = 1;
let sum3 = 0;
while (odd1 <= 10) {
    if (odd1 % 2 === 1) {
        sum3 = sum3 + odd1
    }
    odd1++
}

console.log(sum3)

//  program no (36) 1 to 10 number find out to odd numbers//
let num7 = 123;
let sum4 = 0;

while (num > 0) {
    let digit = num7 % 10;
    sum4 = sum4 + digit;
    num7 = Math.floor(num7 / 10);
}

console.log(sum4);

//  program no (37) 1 to 10 number find out to odd numbers//

let num9 = 1234;
let reverse = 0;

while (num9 > 0) {
    let digit = num9 % 10;

    reverse = reverse * 10 + digit;

    num9 = Math.floor(num9 / 10);
}

console.log(reverse);

//  program no (38) 1 to 10 number find out to odd numbers//
let a2 = 10;
let b2 = 20;
console.log(typeof a2 === number)

