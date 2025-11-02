const myName = "Theo"
console.log(myName)

const inputs = document.querySelectorAll("input")
inputs.forEach((input) => {
	console.log(input)
})

const calcCircumference = (diameter: number) => {
	return diameter * Math.PI
}

console.log(calcCircumference(2))

// Explicit types
let age: number
let character: string

age = 10
character = ""

//Arrays
let ninja: string[] = [] //Array of strings ensure you initialize with an empty array if you don't have values yet.
ninja.push("theo")

// Mixed types
let mixed: (string | number)[] = []
mixed.push("theo")
mixed.push(1)
console.log(mixed)

// Objects (dictionaries in Python)
let ninjaTwo: {
	age: number
	name: string
}
ninjaTwo = {
	age: 2,
	name: "Theo",
}
// Function Basics
let greet: Function
greet = () => {
	console.log("Hello world")
}

const add = (a: number, b: number) => {
	console.log(a + b)
}

add(5, 20)

const addOptional = (a: number, b: number, c?: string | number) => {
	console.log(a + b)
}

addOptional(5, 20)

const addDefault = (a: number, b: number, c: string | number = 5) => {
	console.log(a + b)
}

addDefault(5, 20)
