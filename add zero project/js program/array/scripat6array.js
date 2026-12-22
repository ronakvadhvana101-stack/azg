// //    <====== (1) Print all elements of an array. ======>
// let arry = ["apple", "mango", "banana"]
// console.log(arry)

// //    <====== (2) Print all elements of an array. ======> 

// let Number = [10, 20, 30, 40, 50]
// let sum = 0
// for (let i = 0; i < Number.length; i++) {
//     sum = sum + Number[i]
// }
// console.log(sum)

// //    <====== (3) Print all elements of an array. ======>  

// let num = [10, 20, 30, 40, 50]
// let sum1 = 0;
// for (let i = 0; i < num.length; i++) {
//     sum1 = sum1 + num[i];
// }
// let average = sum / num.length;
// console.log(average)

// //    <====== (4) Print all elements of an array. ======>  

// let num2 = [10, 50, 30, 90, 20];

// let largest = num2[0];

// for(let i = 0; i < num2.length; i++) {
//     if(num2[i] > largest) {
//         largest = num2[i];
//     }
// }

// console.log(largest);

// //    <====== (4) Print all elements of an array. ======> 

//     let num1 = [10 ,30,40,20,50,1] 
//     let smallest = num1[0]

//     for(let i = 0; i < num1.length ; i++){
//         if(num1[i] < smallest) {
//              smallest = num1[i]
//         }
//     }
// console.log(smallest)

// //    <====== (4) Print all elements of an array. ======> 

//     let num3 = [1,2,3,4,5,6,]
//     let even = 0
//     let odd =  0 

//     for(let i = 0 ; i < num3.length ; i++) {
//         if(num3[i] % 2 === 0) {
//            even++
//         }else {
//             odd++
//         }

//     }
//     console.log(even)
//     console.log(odd)

//     //    <====== (4) Print all elements of an array. ======>   

//         let num4 = [10 ,20 ,30 ,40]  
//         console.log(num4.indexOf(30)) 

//    <====== (4) Print all elements of an array. ======>   

let num5 = [1, 2, 3, 4, 5, 6, 7, 8, 9]
let reverse = []

for (let i = num5.length - 1; i >= 0; i--) {
    reverse.push(num5[i])
}
console.log(reverse)

//    <====== (4) Print all elements of an array. ======>    

let array1 = [1, 22, 30, 40, 87,]
let array2 = []

for (let i = 0; i < array1.length; i++) {
    array2.push(array1[i])
}
console.log(array2 + "array2")
console.log(array1 + "array1")

//    <====== (10) Count the frequency of a specific element. ======>    

let array3 = [10, 20, 30, 10, 20, 30]
let count = 0

for (let i = 0; i < array3.length; i++) {
    if (array3[i] === 10) {
        count++
    }
}
console.log(count)

//    <====== (10) Sort array in ascending order. ======>  

let arr = [50, 10, 40, 20, 30];

arr.sort((a, b) => a - b)
console.log(arr)

//    <====== (10) Sort array in descanding order. ======>
let arr1 = [50, 10, 40, 20, 30];

arr1.sort((a, b) => b - a)
console.log(arr1)


//    <====== (10) Sort array in descanding order. ======> 

let num = [50, 40, 30, 20, 10];
let largest = 0
let secondLargest = 0

for (let i = 0; i < num.length; i++) {
    if (num[i] > largest) {
        secondLargest = largest
        largest = num[i]
    } else if (num[i] > secondLargest) {
        secondLargest = num[i];
    }
}
console.log(secondLargest);

//    <====== (15)  Remove duplicate elements from an array. ======>  

let arry = [10, 20, 30, 20, 30, 10];
let unique = [];

for (let i = 0; i < arry.length; i++) {
    if (!unique.includes(arry[i])) {
        unique.push(arry[i])
    }
}
console.log(unique)

//    <====== (16)  Merge two arrays into one array. ======>    

let arry1 = [10, 20, 30];
let arry2 = [40, 50, 60];
let arry3 = [...arry1, ...arry2];


console.log(arry3);


//    <====== (17)  Insert an element at a specific index. ======> 
let a = [10, 20, 30, 40]

a.splice(1, 0, "99")

console.log(a)

//    <====== (17)   Delete an element from a specific index. ======> 
let eliment = [10, 20, 30, 40];

eliment.splice(2, 1,)
console.log(eliment)

//    <====== (18)    Find all prime numbers in an array. ======> 

let array = [2, 3, 4, 5 , 6,7,8,9,10];
let prime = [];

for (let i = 0; i < array.length; i++) {

    let count = 0;

    for (let j = 1; j <= array[i]; j++) {

        if (array[i] % j === 0) {
            count++;
        }
    }

    if (count === 2) {
        prime.push(array[i]);
    }
}

console.log(prime);  
 
  //    <====== (18)  Separate even and odd numbers into different arrays. ======>  

    let number = [1,12,23,24,64,7,98]
    let even = [];
    let odd = [];

    for(let i = 0 ; i < number.length ; i++) {
       
        if(number[i] % 2 === 0) {
           even.push(number[i])
        }else (
             odd.push(number[i]) 
        )
       
    }
    console.log("even",even)
    console.log("odd",odd)

    

  //    <====== (18)  Separate even and odd numbers into different arrays. ======>  

    let array4 = [10,20,30,40,50]; 
    let first = array4[0];

    for (let i = 0 ; i < array4.length ; i++) {
        array4[i] = array4[i + 1]
    }
    array4[array4.length-1] = first 

    console.log(array4)


    //    <====== (18)  Rotate array left by one position. ======>  

   let arr2 = [10, 20, 30, 40, 50];

let last = arr2[arr2.length - 1];

for(let i = 0 ;  i < 2 ; i++) {
    


for(let i = arr2.length - 1; i > 0; i--) {
    arr2[i] = arr2[i - 1];
}

arr2[0] = last;
}

console.log(arr2);




