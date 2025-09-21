// Strings in JS

let name = "samyak"
let repoCount = {
  year2021: 0,
  year2022: 1
}

// console.log(`Hey! My name is ${name.toUpperCase()} & the count of my repos on gh in 2021 was ${repoCount.year2021}.`)

const gameName = new String("samyakcord")

//console.log(gameName.charAt(8))
//console.log(gameName.indexOf('c'))

const newStr = gameName.slice(-9, 8) // start from 10 + (-9) = 1
//console.log(newStr)

const newStr01 = "    Samyak     "
// console.log(newStr01)
// console.log(newStr01.trim());

const url = "https://www.youtube.com/watch?v=sscX432bMZo&t=78s"
// console.log(url.replace('.com', '.in'))

// console.log(url.includes('samy'))

let superHero = "shakti-maan-india"

console.log(superHero.split('-'))