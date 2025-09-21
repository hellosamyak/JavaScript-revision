// Numbers & Maths in JS

const score = 100
// console.log(score)

const balance = new Number(500.9099888888)
// console.log(balance)
// console.log(balance.toString().length)
// console.log(balance.toFixed(2))
// console.log(balance.toPrecision(5))

const hundreds = 200000
// console.log(hundreds.toLocaleString('en-US'))
// console.log(hundreds.toLocaleString('en-IN'))

// +++++++++++++++++++++++ Maths +++++++++++++++++++++++

//console.log(Math.min(-1, 3.00, 0.01))

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min)