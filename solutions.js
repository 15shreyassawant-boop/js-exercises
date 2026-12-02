// ============================================================
// JavaScript Practice Solutions
// Run with: node solutions.js
// ============================================================

// ------------------------------------------------------------
// 1. let, const and var + scope differences
// ------------------------------------------------------------
function declareVariables() {
  var a = "var: function-scoped";
  let b = "let: block-scoped";
  const c = "const: block-scoped, cannot be reassigned";

  if (true) {
    var a2 = "var inside block";   // leaks out of the block
    let b2 = "let inside block";   // stays inside the block
    const c2 = "const inside block"; // stays inside the block
  }

  console.log(a2);                 // works  -> var ignores block scope
  console.log(typeof b2);          // "undefined" -> let is block-scoped
  console.log(typeof c2);          // "undefined" -> const is block-scoped

  // const cannot be reassigned, but objects/arrays it points to can be mutated
  const list = [1, 2];
  list.push(3);                    // OK
  // list = [];                    // TypeError: Assignment to constant variable

  return { a, b, c };
}

/*
  Scope summary:
  - var   : function scope (or global). Hoisted and initialised as undefined.
            Can be redeclared and reassigned.
  - let   : block scope ({ }). Hoisted but in the "temporal dead zone" until
            declared. Cannot be redeclared in the same scope; can be reassigned.
  - const : block scope. Same hoisting/TDZ behaviour as let. Must be
            initialised when declared and cannot be reassigned.
*/

// ------------------------------------------------------------
// 2. fruits array + return the second fruit
// ------------------------------------------------------------
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

function getSecondFruit(arr) {
  return arr[1];
}

// ------------------------------------------------------------
// 3. push() then pop()
// ------------------------------------------------------------
function pushThenPop(arr) {
  arr.push("new element"); // adds to the end
  arr.pop();               // removes the last element (the one just added)
  return arr;
}

// ------------------------------------------------------------
// 4. map() - square each number
// ------------------------------------------------------------
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function squareNumbers(arr) {
  return arr.map((n) => n * n);
}

// ------------------------------------------------------------
// 5. filter() - keep only odd numbers (filters out evens)
// ------------------------------------------------------------
function getOddNumbers(arr) {
  return arr.filter((n) => n % 2 !== 0);
}

// ------------------------------------------------------------
// 6. person object + greeting
// ------------------------------------------------------------
const person = {
  name: "Aarav",
  age: 25,
  occupation: "Web Developer",
};

function greet(p) {
  console.log(
    `Hello, my name is ${p.name}, I am ${p.age} years old and I work as a ${p.occupation}.`
  );
}

// ------------------------------------------------------------
// 7. Area of a rectangle
// ------------------------------------------------------------
function rectangleArea({ width, height }) {
  return width * height;
}

// ------------------------------------------------------------
// 8. Object.keys()
// ------------------------------------------------------------
function getKeys(obj) {
  return Object.keys(obj);
}

// ------------------------------------------------------------
// 9. Merge two objects with Object.assign()
// ------------------------------------------------------------
function mergeObjects(obj1, obj2) {
  // {} as the target so neither original object is mutated.
  // If both have the same key, obj2's value wins.
  return Object.assign({}, obj1, obj2);
}

// ------------------------------------------------------------
// 10. reduce() - sum of numbers
// ------------------------------------------------------------
function sumNumbers(arr) {
  return arr.reduce((total, n) => total + n, 0);
}

// ============================================================
// Demo - prints the result of every exercise
// ============================================================
console.log("1. Variables:", declareVariables());
console.log("2. Second fruit:", getSecondFruit(fruits));
console.log("3. push + pop:", pushThenPop([10, 20, 30]));
console.log("4. Squared:", squareNumbers(numbers));
console.log("5. Odd numbers:", getOddNumbers(numbers));
process.stdout.write("6. Greeting: ");
greet(person);
console.log("7. Area:", rectangleArea({ width: 5, height: 10 }));
console.log("8. Keys:", getKeys({ id: 1, name: "Laptop", price: 55000 }));
console.log("9. Merged:", mergeObjects({ a: 1, b: 2 }, { b: 3, c: 4 }));
console.log("10. Sum:", sumNumbers(numbers));
