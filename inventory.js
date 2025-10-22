
//sample 1

let inventory = [
    { product: "Laptop", quantity: 5 },
    { product: "Phone", quantity: 10 }
];
function addProduct(productName, qty) {
    inventory.push({ product: productName, quantity: qty });
}
function removeProduct(productName) {
    inventory = inventory.filter(item => item.product !== productName);
}
addProduct("Tablet", 3);
removeProduct("Phone");
console.log(inventory);

// 2. Student Data Storage
let students = [
    { name: "Alice", age: 20, marks: 85 },
    { name: "Bob", age: 21, marks: 78 },
    { name: "Charlie", age: 22, marks: 92 },
    { name: "David", age: 19, marks: 88 },
    { name: "Eva", age: 20, marks: 74 }
];

console.log("Student Details:");
students.forEach(student => {
    console.log(`Name: ${student.name}, Age: ${student.age}, Marks: ${student.marks}`);
});

let totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
let averageMarks = totalMarks / students.length;
console.log(`Average Marks of Students: ${averageMarks}`);



