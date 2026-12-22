//  <====== 1. String Converter ======> 
const text = ("jAvAsCrIpT lEaRnInG")
const convert = {
    toUpperCase: function () {
        let result = "";
        for (let i = 0; i < text.length; i++) {
            let str = text.charCodeAt(i);

            if (str >= 97 && str <= 122) {
                result += String.fromCharCode(str - 32);
            } else (
                result += text[i]
            )
        }
        console.log(result)
    },

    toLowerCase: function () {
        let result = "";
        for (let i = 0; i < text.length; i++) {
            let str = text.charCodeAt(i);

            if (str >= 65 && str <= 90) {
                result += String.fromCharCode(str + 32);
            } else (
                result += text[i]
            )
        }
        console.log(result)
    },

    toggleCase: function () {
        let result = "";
        for (let i = 0; i < text.length; i++) {
            let str = text.charCodeAt(i);

            if (str >= 65 && str <= 90) {
                result += String.fromCharCode(str + 32);
            } else if (str >= 97 && str <= 122) {
                result += String.fromCharCode(str - 32);
            } else {
                result += text[i]
            }
        }
        console.log(result)
    },

    toCapitalize: function () {

        let result = "";

        for (let i = 0; i < text.length; i++) {

            let str = text.charCodeAt(i);

            if (i == 0 || text[i - 1] == " ") {

                if (str >= 97 && str <= 122) {
                    result += String.fromCharCode(str - 32);
                } else {
                    result += text[i];
                }

            } else {

                if (str >= 65 && str <= 90) {
                    result += String.fromCharCode(str + 32);
                } else {
                    result += text[i];
                }
            }
        }

        console.log(result);
    }
}
convert.toUpperCase();
convert.toLowerCase();
convert.toggleCase();
convert.toCapitalize();

// <====== 2. Array Manager ======>
const data = [true, 56, 56, "789", 0, -3444, "$", null, 76, false, "67.75", 2];
const arrayManager = {
    findMax: function () {
        let max = 0;
        for (let i = 0; i < data.length; i++) {
            if (data[i] > max) {
                max = data[i]
            }
        }
        return max;

    },
 findmin: function () {
        let min = [0];
        for (let i = 0; i < data.length; i++) {
            if (data[i] < min) {
                min = data[i]
            }
        }
        return min;


},

total: function () {
        let total = 0;
        for (let i = 0; i < data.length; i++) {
            if (data[i] +total) {
                if(typeof data[i] === "number") {
                    total += data[i]
                }
                
            }
        }
        return total;


},
average: function () {
        let average = 0;
        let count = 0;
        for (let i = 0; i < data.length; i++) {
            if (data[i] + average) {
                if(typeof data[i] === "number") {
                    average += data[i]
                       count++;
                }
                
            }
        }
        average = average / count
        return average;
}
}


console.log(arrayManager.findMax())
console.log(arrayManager.findmin())
console.log(arrayManager.total())
console.log(arrayManager.average())

// <====== 3. Username Formatter ======> 

    const name = " Alex Johnson "; 
    const usernameManager = {
        removeSpaces: function (){
            let result = "" ;
            for(let i = 0 ; i < name.length ; i++) {
                if(name[i] !== " ") {
                    result += name[i]
                }
            }
            return  result
        },
        countCharacters: function (){
            let name = "AlexJohnson" ; 
            let count = 0
            for(let i = 0 ; i < name.length ; i++) {
                if(name[i] += count) {
                    count++
                }
            }
            return  count
        },
        createUsername: function (){
            let name = "AlexJohnson" ; 
            let username = "";
            for(let i = 0 ; i < name.length; i++) {
                if(name[i] !== "") {
                    username += name[i]
                }
            }
              let randomNumber = Math.floor(10000 + Math.random() * 90000);

    return username + randomNumber;
        
        }   
    }

    console.log(usernameManager.removeSpaces())
    console.log(usernameManager.countCharacters())
    console.log(usernameManager.createUsername())

