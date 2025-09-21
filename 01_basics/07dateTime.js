// Dates in JS

let myDate = new Date()
// console.log(myDate)
// console.log(myDate.toString())
// console.log(myDate.toDateString())
// console.log(myDate.toISOString())
// console.log(myDate.toLocaleDateString())
// console.log(myDate.toLocaleString())
// console.log(myDate.toLocaleTimeString())
// console.log(myDate.toTimeString())
// console.log(myDate.toUTCString())
// console.log(myDate.toJSON())
// console.log(typeof myDate)

let createdDate = new Date(2026, 5, 5)
let newDate = new Date("12-09-2011")
// console.log(newDate.toDateString())

let myTimeStamp = Date.now()
// console.log(myTimeStamp)
// console.log(newDate.getTime())
// console.log(myTimeStamp > newDate)

let myNewDate = new Date()
// console.log(myNewDate)
// console.log(myNewDate.getFullYear());
// console.log(myNewDate.getDay());
// console.log(myNewDate.getDate());
// console.log(myNewDate.getMinutes());
console.log(myNewDate.toLocaleString('default', {
  weekday: "short",
  timeZoneName: "shortGeneric"
}))
