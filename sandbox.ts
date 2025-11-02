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
