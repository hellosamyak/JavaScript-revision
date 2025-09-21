// Conversion of datatypes in JS

let score = "samyak123"
let revisedScore = "49"
// console.log(typeof score);

let value = Number(score)
let newValue = Number(revisedScore)

// console.table([value, typeof value])
// console.table([newValue, typeof newValue])

// "33" => 33
// "samyak123" => NaN
// true => 1; false => 0
// null => 0
// umdefined => NaN

let isLoggedIn = 1
let booleanIsLoggedIn = Boolean(isLoggedIn)

// console.table([isLoggedIn, booleanIsLoggedIn])

// 1 => true; 0 => false
// "" => false
// "xyz" => true

let some = 33
let newSome = String(some)

// console.table([some, typeof some, newSome, typeof newSome])

// OPERATIONS in JS

let val = 3
let negVal = -val;
// console.log(negVal)

let str1 = "s"
let str2 = 1

let str3 = str1 + str2

console.log(str3)
console.log(typeof str3)

// let newStr = Number(str3)
// console.table([newStr, typeof newStr])