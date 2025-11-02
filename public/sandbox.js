"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const myName = "Theo";
console.log(myName);
const inputs = document.querySelectorAll("input");
inputs.forEach((input) => {
    console.log(input);
});
const calcCircumference = (diameter) => {
    return diameter * Math.PI;
};
console.log(calcCircumference(2));
// Explicit types
let age;
let character;
age = 10;
character = "";
//Arrays
let ninja = []; //Array of strings ensure you initialize with an empty array if you don't have values yet.
ninja.push("theo");
// Mixed types
let mixed = [];
mixed.push("theo");
mixed.push(1);
console.log(mixed);
// Objects (dictionaries in Python)
let ninjaTwo;
ninjaTwo = {
    age: 2,
    name: "Theo",
};
//# sourceMappingURL=sandbox.js.map