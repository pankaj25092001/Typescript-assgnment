// //======================================================
// // ASSIGNMENT: Apply types to the below JS Assignments.
// //======================================================

// 1. Greet Function with User Object
// Assignment: Add types to user and the function parameters and return value.
type User = {
  firstName: string;
  lastName: string;
};

function greetUser(user: User): string {
  return `Hello, ${user.firstName} ${user.lastName}!`;
}

const user: User = { firstName: "Sara", lastName: "Ali" };
console.log("hello")


// question number 2: Answer to question number 


function sumArray(numbers: number[]): number {
  return numbers.reduce((acc, num) => acc + num, 0);
}

const nums: number[] = [3, 7, 9];


// // 3. Find Maximum Value (with Nullable)
// // Assignment: Add types for arrays and handle the nullable return value.

function findMax(arr: number[]): number | null {
  if (arr.length === 0) return null;
  return Math.max(...arr);
}


// // 4. Product Inventory — Objects in an Array
// // Assignment: Add types for product objects, arrays, and the function.


type Product = {
  name: string;
  price: number;
};

const products: Product[] = [
  { name: "Pen", price: 12 },
  { name: "Laptop", price: 1200 },
];

function getProductNames(items: Product[]): string[] {
  return items.map(item => item.name);
}


// // 5. Task Processor with Function Type and Union
// // Assignment:
// // Define union types for tasks
// // Type the tasks array and the function arguments/return
  type task= {
    type: "email";
    address: string;
  } | {
    type: "log";
    message: string;
  }
const tasks: task[] = [
  { type: "email", address: "test@test.com" },
  { type: "log", message: "User logged in" }
];

function processTask(task: task): string {
  if (task.type === "email") {
    // send email
    return `Sent email to ${task.address}`;
  } else if (task.type === "log") {
    // log message
    return `Log: ${task.message}`;
  }
}

// // 6. Order System
// // Assignments:
// // Type all functions and objects.
// // Use Partial<> for updates and Readonly<> for summary input.

// const defaultOrder = {
//   id: 0,
//   customer: "John",
//   items: [],
//   status: "pending"
// };