//    < ===============================Array vs Object =============================== >

// < ====== (1)  BASIC - array OF Object ====== > 

let data = [
    { name: "Amit", age: 20 },
    { name: "Riya", age: 22 },
    { name: "Karan", age: 21 }
];

for (let student of data) {
    for (let key in student) {
        console.log(key, student[key])
    }
}


// < ====== (2)   Object with Array ====== > 
let data1 = {
    name: "Rahul",
    skills: ["HTML", "CSS", "JavaScript"]
};

for (let key in data1) {
    console.log(key)
    if (Array.isArray(data1[key])) {
        for (let skill of data1[key]) {
            console.log(skill)
        }
    } else {
        console.log(data1[key]);
    }
}

// < ====== (3)  Array of Objects With Inner Arrays ====== >  

let data2 = {
    name: "India",
    languages: ["Hindi", "English", "Gujarati", "Bengali"]
};

console.log(data.name);
for (let languages of data2.languages) {
    console.log(languages)
}

// < ====== (4)  Array of Objects With Inner Arrays ====== > 


let data3 = [
    { name: "Aman", marks: [45, 50, 55] },
    { name: "Sneha", marks: [70, 75, 80] },
    { name: "Vikram", marks: [60, 62, 65] }
];

for (let student of data3) {
    console.log(student.name)
    for (let marks of student.marks) {
        console.log(marks)
    }
}

// < ====== (5)  Object With Nested Object ====== > 


let data4 = {
    username: "dhruv101",
    email: "test@example.com",
    address: {
        city: "Ahmedabad",
        state: "Gujarat",
        pincode: 380001
    }
};

for (let key in data4) {
    console.log(key);

    if (typeof data4[key] === "object" && data4[key] !== null) {

        for (let Innerkey in data4[key]) {
            console.log(Innerkey, data4[key][Innerkey]);
        }

    } else {
        console.log(data4[key]);
    }
}



//  6. MEDIUM — Array of Objects Containing Objects

let data5 = [
    {
        name: "Rohan",
        department: { deptName: "Sales", floor: 2 }
    },
    {
        name: "Priya",
        department: { deptName: "HR", floor: 4 }
    }
];

for (let student in data5) {

    for (let key in data5[student]) {

        if (typeof data5[student][key] === "object" &&
            data5[student][key] !== null) {

            for (let Innerkey in data5[student][key]) {
                console.log(Innerkey, data5[student][key][Innerkey]);
            }

        } else {
            console.log(key, data5[student][key]);
        }
    }
}


//  7. HARD — Nested Array → Object → Array
let data6 = [
    {
        category: "Fiction",
        books: [
            { title: "Harry Potter" },
            { title: "Narnia" }
        ]
    },
    {
        category: "Science",
        books: [
            { title: "Brief History of Time" },
            { title: "Cosmos" }
        ]
    }
];

for (let key in data6) {
    console.log(key)
    for (let key in data6) {
        console.log(data6[key].category)
        for (Innerkey in data6[key]) {
            if (Innerkey === "books") {
                for (let books of data6[key][Innerkey]) {
                    console.log(books.title)
                }
            }
        }
    }
}


// <====== // 8. HARD — Object → Array → Object → Array  ======>

let data7 = {
    institute: "Add Zero Group",
    students: [
        {
            name: "Rakesh",
            courses: ["React", "Node", "MongoDB"]
        },
        {
            name: "Megha",
            courses: ["HTML", "CSS", "JavaScript"]
        }
    ]
};

for (let key in data7) {

    console.log(key);


    if (Array.isArray(data7[key])) {
        for (let val of data7[key]) {
            console.log(val.name)
            for (let Innerkey in val) {
                if (Innerkey === "courses") {
                    for (let courses of val[Innerkey]) {
                        console.log(courses)
                    }
                }
            }
        }
    }
}


// <====== 9. VERY HARD — Deep Nested Structure ====== >
let data8 = {
    company: "TechSoft",
    employees: [
        {
            name: "Anil",
            projects: [
                { id: 1, title: "E-Commerce App" },
                { id: 2, title: "CRM Dashboard" }
            ]
        },
        {
            name: "Reema",
            projects: [
                { id: 3, title: "School ERP" },
                { id: 4, title: "Portfolio Builder" }
            ]
        }
    ]
};

for (let key in data8) {
    console.log(key);

    if (Array.isArray(data8[key])) {

        for (let student of data8[key]) {

            console.log(student.name)

            for (let projects of student.projects) {

                console.log(projects.id)

                console.log(projects.title)
            }
        }
    }

}


// <===== 10. VERY HARD — Multi-Level Mixed (Object + Array + Object + Array + Object) ======>
let data9 = {
    university: "Global University",
    departments: [
        {
            deptName: "Computer Science",
            teachers: [
                {
                    student: "Dr. Aman",
                    subjects: ["OS", "DBMS", "Networking"]
                },
                {
                    student: "Dr. Sara",
                    subjects: ["AI", "ML"]
                }
            ]
        },
        {
            deptName: "Mechanical",
            teachers: [
                {
                    name: "Mr. Raj",
                    subjects: ["Thermodynamics", "Fluid Mechanics"]
                }
            ]
        }
    ]
};


for (let key in data9) {

    console.log(key);
    console.log(data9[key]);

    if (Array.isArray(data9[key])) {

        for (let dept of data9[key]) {

            console.log(dept.deptName);
            for (let teachers of  dept.teachers) {
                console.log(teachers.name)
                for (let subjects of teachers.subjects) {
                    console.log(subjects)
                }
            }
        }
    }
}

// const countFrequency = [1, 1, 2, 3, 4, 5];
// const count = {};

// for (let char of countFrequency) {
//     if (count[char]) {
//         count[char] += 1;
//     } else {
//         count[char] = 1;
//     }
// }

// console.log(count);  


// 10.
console.log('\n10. VERY HARD — Multi-Level Mixed (Object + Array + Object + Array + Object)');
let data10 = {
    university: "Global University",
    departments: [
        {
            deptName: "Computer Science",
            teachers: [
                {
                    student: "Dr. Aman",
                    subjects: ["OS", "DBMS", "Networking"]
                },
                {
                    student: "Dr. Sara",
                    subjects: ["AI", "ML"]
                }
            ]
        },
        {
            deptName: "Mechanical",
            teachers: [
                {
                    name: "Mr. Raj",
                    subjects: ["Thermodynamics", "Fluid Mechanics"]
                }
            ]
        }
    ],
    ss: 'a'
};

for (let objVal in data10) {
    if (Array.isArray(data10[objVal])) {
        for (let arrVal of data10[objVal]) {
            for (let objVal2 in arrVal) {
                if (Array.isArray(arrVal[objVal2])) {
                    for (let arrVal2 of arrVal[objVal2]) {
                        if (!Array.isArray(arrVal2)) {
                            for (let objVal3 in arrVal2) {
                                if (Array.isArray(arrVal2[objVal3])) {
                                    for (let arrVal3 of arrVal2[objVal3]) {
                                        console.log(arrVal3);
                                    }
                                } else {
                                    console.log(arrVal2[objVal3]);
                                }
                            }
                        } else {
                            console.log(arrVal2);
                        }
                    }
                } else {
                    console.log(arrVal[objVal2]);
                }
            }
        }
    } else if (typeof data10[objVal] === 'object' && !Array.isArray(data10[objVal])) {
        for (let objVal4 in data10[objVal]) {
            console.log(data10[objVal][objVal4]);
        }
    } else {
        console.log(data10[objVal]);
    }
}