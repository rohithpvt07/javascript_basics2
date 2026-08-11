// Task 1 - Variables - Student Details

let studentName = "Rohith";
const age = 23;
var course = "Python Full Stack";
let mark = 85;

console.log(studentName);
console.log(age);
console.log(course);
console.log(mark);
console.log("----------------------------------------------");

// Output:
// a) Rohith
// b) 23
// c) Python Full Stack
// d) 85




// Task 2 - User Input

// let name = prompt("Enter your name:");
// let userAge = prompt("Enter your age:");

// console.log(name);
// alert(userAge);

// console.log("----------------------------------------------");

// Output:
// a) Name will be displayed in the console.
// b) Age will be displayed in the alert box.

// Example:
// If the name is Rohith and age is 23:
// Console: Rohith
// Alert: 23


// Output:
// a) Name will be displayed in the console.
// b) Age will be displayed in the console.

// Example:
// Enter your name: Rohith
// Enter your age: 23
// Rohith
// Age: 23




// Task 3 - Data Types

let myName = "Rohith";
let myNumber = 23;
let isDeveloper = true;
let myAddress;
let myValue = null;

console.log(myName, typeof myName);
console.log(myNumber, typeof myNumber);
console.log(isDeveloper, typeof isDeveloper);
console.log(myAddress, typeof myAddress);
console.log(myValue, typeof myValue);

console.log("----------------------------------------------");

// Output:
// a) Rohith string
// b) 23 number
// c) true boolean
// d) undefined undefined
// e) null object


// Task 4 - Array - Shopping List

let shoppingList = [
    "Shirt",
    "Pant",
    "Shoes",
    "Watch",
    "Bag",
    "Cap"
];

console.log(shoppingList[0]);
console.log(shoppingList[2]);
console.log(shoppingList[5]);
console.log(shoppingList);

console.log("----------------------------------------------");

// Output:
// a) Shirt
// b) Shoes
// c) Cap
// d) [ 'Shirt', 'Pant', 'Shoes', 'Watch', 'Bag', 'Cap' ]


// Task 5 - Object - Employee Details

let employee = {
    name: "Arun",
    age: 25,
    role: "Developer",
    salary: 30000
};

console.log(employee.name);
console.log(employee.age);
console.log(employee.role);
console.log(employee.salary);

console.log("----------------------------------------------");

// Output:
// a) Arun
// b) 25
// c) Developer
// d) 30000


// Task 6 - Arithmetic Operator - Bill Calculator

let productPrice = 500;
let quantity = 3;

let totalPrice = productPrice * quantity;
let discount = 100;
let finalAmount = totalPrice - discount;

console.log("Total Price:", totalPrice);
console.log("Discount:", discount);
console.log("Final Amount:", finalAmount);

console.log("----------------------------------------------");

// Output:
// a) Total Price: 1500
// b) Discount: 100
// c) Final Amount: 1400

// Note:
// * is used to calculate the total price.
// - is used to subtract the discount.
// + and / are not needed for the final calculation here.


// Task 7 - Comparison Operators

console.log(25 > 20);
console.log(15 < 10);
console.log(50 == "50");
console.log(50 === "50");
console.log(100 != "100");
console.log(100 !== "100");

console.log("----------------------------------------------");

// Output:
// a) true
// b) false
// c) true
// d) false
// e) false
// f) true


// Task 8 - Logical Operators

console.log(10 > 5 && 20 > 15 || 5 > 10);

console.log(10 < 5 || 20 >= 20 && 5 == "5");

console.log(15 === "15" || 10 > 5 && 8 < 3);

console.log(20 >= 20 && 5 !== "5" || 10 < 5);

console.log(25 < 20 || 30 == "30" && 10 >= 10);

console.log("----------------------------------------------");

// Output:
// a) true
// b) true
// c) false
// d) true
// e) true

// Note:
// && is checked before ||.


// Task 9 - Ternary Operator - Login

let passwordCorrect = true;

let loginMessage = passwordCorrect
    ? "Login successful"
    : "Invalid password";

console.log(loginMessage);

console.log("----------------------------------------------");

// Output:
// a) Login successful


// Task 10 - Type Casting - Marks

let mark1 = "80";
let mark2 = "70";

let totalMarks = Number(mark1) + Number(mark2);

console.log(totalMarks);

console.log("----------------------------------------------");

// Output:
// a) 150


// Task 11 - Voting Eligibility

let votingAge = 20;

if (votingAge >= 18) {
    console.log("You can vote");
} else {
    console.log("You cannot vote");
}

console.log("----------------------------------------------");

// Output:
// a) You can vote


// Task 12 - Student Grade

let studentMark = 85;

if (studentMark > 100 || studentMark < 0) {
    console.log("Invalid Mark");
} else if (studentMark >= 90) {
    console.log("A Grade");
} else if (studentMark >= 75) {
    console.log("B Grade");
} else if (studentMark >= 50) {
    console.log("C Grade");
} else {
    console.log("Fail");
}

console.log("----------------------------------------------");

// Output:
// a) B Grade


// Task 13 - Time Greeting

let time = 15;

if (time >= 1 && time <= 6) {
    console.log("Early Morning");
} else if (time >= 7 && time <= 12) {
    console.log("Good Morning");
} else if (time >= 13 && time <= 15) {
    console.log("Good Afternoon");
} else if (time >= 16 && time <= 19) {
    console.log("Good Evening");
} else if (time >= 20 && time <= 24) {
    console.log("Good Night");
} else {
    console.log("Invalid Time");
}

console.log("----------------------------------------------");

// Output:
// a) Good Afternoon


// Task 14 - Nested If - Job Eligibility

let candidateAge = 23;
let height = 175;
let weight = 75;

if (candidateAge >= 21) {

    if (height >= 170) {

        if (weight >= 70) {
            console.log("Candidate is eligible");
        } else {
            console.log("Candidate is not eligible because weight is below 70 kg");
        }

    } else {
        console.log("Candidate is not eligible because height is below 170 cm");
    }

} else {
    console.log("Candidate is not eligible because age is below 21");
}

console.log("----------------------------------------------");

// Output:
// a) Candidate is eligible


// Task 15 - Switch - Traffic Light

let trafficLight = "green";

switch (trafficLight) {

    case "red":
        console.log("Stop the vehicle");r
        break;

    case "yellow":
        console.log("Get ready");
        break;

    case "green":
        console.log("Go");
        break;

    default:
        console.log("Invalid traffic light");
}

console.log("----------------------------------------------");

// Output:
// a) Go