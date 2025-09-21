// Primitive:
// String, Number, Boolean, null, undefined, Symbol, bigInt

const Id = '123'
const anotherId = Symbol('123')

// console.log(Id === anotherId) // Symbol makes them unique, hence false

// Non-primitive (reference type):
// Array, Objects, Functions

const heroes = ["sam", "sam", "sam"] //arr

let obj = { //obj
  name: "samyak",
  age: 20
}

const func = () => {
  console.log("Hey JS!")
}

// ++++++++++++++++++++++++++++++

// (Copy of og data) Stack Memory (for Primitive) & 
// (Reference of og data) Heap Memory (for non-Primitive)

let myYoutubeName = "samyak channel"

let anotherName = myYoutubeName
anotherName = "code with samyak"

console.log(myYoutubeName)
console.log(anotherName)

let user = {
  name: "Samyak",
  UPI: "s@yapl"
}

let newUser = user
newUser.UPI = "j@yapl"

console.log(user.UPI)
console.log(newUser.UPI)

