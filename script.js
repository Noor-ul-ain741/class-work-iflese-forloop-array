//  1.use if else and check student pass or fail
let name = prompt("Enter student name:");
let marks = prompt("Enter marks:");

marks = Number(marks);

let student = {
    name:  noorulain,
    marks: marks,

    checkResult: function () {
        if (this.marks >= 50) {
            return "Pass";
        } else {
            return "Fail";
        }
    }
};
console.log("Student Name:", student.name);
console.log("Marks:", student.marks);
console.log("Result:", student.checkResult());

//2.online store
let cart = [];
let items = prompt("How many items?");

for (let i = 0; i < items; i++) {
    let price = Number(prompt("Enter price of item " + (i + 1)));
    cart.push(price);
}

let total = 0;
for (let i = 0; i < cart.length; i++) {
    total += cart[i];
}

console.log("Total Bill:", total);

//3.Login System: Check email and password using if/else.

let savedEmail = prompt("Create your email:");
let savedPassword = prompt("Create your password:");

console.log("Registration Successful");


let email = prompt("Enter your email to login:");
let password = prompt("Enter your password to login:");

if (email === savedEmail && password === savedPassword) {
    console.log("Login Successful");
} else {
    console.log("Invalid Email or Password");
}

//4.product availability check
let products = [
    { name: "Laptop", stock: 5 },
    { name: "Mobile", stock: 0 },
    { name: "Headphones", stock: 10 },
    { name: "Keyboard", stock: 0 }
];
for (let i = 0; i < products.length; i++) {
    let product = products[i];

    if (product.stock > 0) {
        console.log(product.name + " is In Stock ");
    } else {
        console.log(product.name + " is Out of Stock ");
    }
}
// 5.Attendance System: Count total present students.
let totalStudents = prompt("Enter total number of students:");
let presentCount = 0;

for (let i = 0; i < totalStudents; i++) {
    let status = prompt("Is student " + (i + 1) + " present? (yes/no)");

    if (status.toLowerCase() === "yes") {
        presentCount++;
    }
}
console.log("Total Present Students:", presentCount);
//6. User Search Feature: Search a username inside an array.
let users = ["Ali", "Ahmed", "Sara", "Zain", "Hina"];

let searchName = prompt("Enter username to search:");

let found = false;

for (let i = 0; i < users.length; i++) {
    if (users[i].toLowerCase() === searchName.toLowerCase()) {
        found = true;
        break;
    }
}

if (found) {
    console.log("User found");
} else {
    console.log("User not found");
}
//7. Discount System: Apply discount if user is a member.

let price = Number(prompt("Enter total price:"));
let isMember = prompt("Are you a member? (yes/no)");
if (isMember.toLowerCase() === "yes") {
    let discount = price * 0.10;
    let finalPrice = price - discount;

    console.log("Discount applied");
    console.log("Final Price:", finalPrice);
} else {
    console.log("No discount");
    console.log("Final Price:", price);
}
//8. Movie Recommendation System: Show movies with rating greater than 3.
let object = [
    {
        name: "aag lagi basti mein",
        rating: 2.5
    },
    {
        name: "mein punjab nhi jaoon ghi",
        rating: 5
    },
    {
        name: "kal ho na ho",
        rating: 10
    }
]
const recommendedMovies = object.filter(object => object.rating > 3);

console.log(recommendedMovies);
//9. Shopping Cart Object System: Calculate total and update quantities.
const carts = {
    items: [
        { id: 1, name: "Laptop", price: 1000, quantity: 1 },
        { id: 2, name: "Mouse", price: 50, quantity: 2 },
        { id: 3, name: "Keyboard", price: 80, quantity: 1 }
    ],
    getTotal() {
        return this.items.reduce((total, item) => {
            return total + item.price * item.quantity;
        }, 0);
    },

    updateQuantity(id, newQuantity) {
        const item = this.items.find(product => product.id === id);

        if (item) {
            item.quantity = newQuantity;
            console.log(`${item.name} quantity updated to ${newQuantity}`);
        } else {
            console.log("Item not found!");
        }
    }
};
//10.Student Management System: Add students, find topper, and fail list.
const studentSystem = {
    students: [],

    addStudent(name, marks) {
        this.students.push({ name, marks });
    },
    getTopper() {
        if (this.students.length === 0) return null;

        return this.students.reduce((topper, student) => {
            return student.marks > topper.marks ? student : topper;
        });
    },
    getFailList() {
        return this.students.filter(student => student.marks < 40);
    },

    showAll() {
        return this.students;
    }
};

studentSystem.addStudent("Ali", 85);
studentSystem.addStudent("Sara", 92);
studentSystem.addStudent("Usman", 35);
studentSystem.addStudent("Ayesha", 78);
studentSystem.addStudent("Zain", 25);

const topper = studentSystem.getTopper();
console.log("Topper:", topper);

const failStudents = studentSystem.getFailList();
console.log("Fail Students:", failStudents);
console.log("All Students:", studentSystem.showAll());