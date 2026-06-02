// ==========================================
// TASK 1: Greeting Function
// ==========================================
function greetUser(name: string): void {
  console.log(`Привет, ${name}!`);
}

// ==========================================
// TASK 2: Function with Object Parameter
// ==========================================
interface Person {
  name: string;
  age: number;
  city: string;
}

function printPersonInfo(person: Person): void {
  console.log(
    `Имя: ${person.name}, Возраст: ${person.age}, Город: ${person.city}`,
  );
}

// ==========================================
// TASK 3: Simple Number Typing
// ==========================================
function squareNumber(num: number): number {
  return num * num;
}

// ==========================================
// TASK 4: Boolean Typing
// ==========================================
function isEven(num: number): boolean {
  return num % 2 === 0;
}

// ==========================================
// TASK 5: Interface for an Object
// ==========================================
interface Student {
  name: string;
  grade: number;
}

function printStudentInfo(student: Student): void {
  console.log(`Студент: ${student.name}, Оценка: ${student.grade}`);
}

// ==========================================
// TASK 6: Function with Void Return Type
// ==========================================
function logMessage(message: string): void {
  console.log(message);
}

// ==========================================
// TESTS (Optional, just to check if it works)
// ==========================================
console.log("--- Testing Task 1 ---");
greetUser("Ivan");

console.log("\n--- Testing Task 2 ---");
const myPerson: Person = { name: "Anna", age: 25, city: "Hamburg" };
printPersonInfo(myPerson);

console.log("\n--- Testing Task 3 ---");
console.log(`Square of 5 is: ${squareNumber(5)}`);

console.log("\n--- Testing Task 4 ---");
console.log(`Is 4 even? ${isEven(4)}`);
console.log(`Is 7 even? ${isEven(7)}`);

console.log("\n--- Testing Task 5 ---");
const myStudent: Student = { name: "Oleg", grade: 95 };
printStudentInfo(myStudent);

console.log("\n--- Testing Task 6 ---");
logMessage("TypeScript is strictly awesome!");
