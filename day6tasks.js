
//Task 1
let studentname = ["diya", "priya", "bibin", "blacky", "prema"];
console.log(studentname);

//Task 2
let name = ["divya", "selvi"];
name.push("boomika");
console.log(name);

//Task 3
let lastname = ["priya", "bibin", "lechu", "prema"];
lastname.pop();
console.log(lastname);

//Task 4
let names = ["karthiga", "diya", "bibin", "karishma", "kannan"];
let uppercase = names.map(name => name.toUpperCase());
console.log(uppercase);

//Task 5
let stud = ["Anitha", "Abisha", "bibin", " Anju", "prema"];
let aStudents = stud.filter(name => name.startsWith("A"));
console.log(aStudents);

//Task 6
let listname = ["diya", "priya", "bibin", "blacky", "prema"];
listname.forEach(listname => console.log(listname));

//Task 7
let book = { title: "The Alchemist", author: "Paulo Coelho", Price: 499 };
console.log(book);

//Task 8
let keys = Object.keys(book);
console.log(keys);

//Task 9
let values = Object.values(book);
console.log(values);

//Task 10
book.genre = "Fiction";
console.log(book);

//Task 11
delete book.price;
console.log(book);

//Task 12
let publisher = { name: "charles doe", year: 1889 };
Object.assign(book, publisher);
console.log(book);

//Task 13
let bookEntries = Object.entries(book);
console.log(bookEntries);
