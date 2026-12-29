let student = {
    name : "ronak",


    reverce() {
       let result = " "; 
       for (let i =  this.name.length-1; i >= 0; i--) {
       result += this.name[i]
       
       }
       console.log(result)
    }
} 
student.reverce();


let vowels = "aeiou";

function vowels1(str) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }

    return count;
}

console.log(vowels1("javascript"));