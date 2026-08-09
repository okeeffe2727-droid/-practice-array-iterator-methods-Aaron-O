//task 1
let fruits = ["apple", "banana", "cherry"];
fruits.push("orange");
fruits.shift()
fruits.unshift("grape")
console.log(`fruits = ${fruits}`);

//task 2
let colors = ["red", "blue", "green", "blue", "yellow"];
let includesResult = colors.includes("blue")
let firstIndex = colors.indexOf("blue")
let lastIndexOf = colors.lastIndexOf("blue")

let colorArr = [includesResult, firstIndex, lastIndexOf]
console.log(`colorsArr = ${colorArr}`);

//task 3
let teamA = ["Alice", "Bob"];
let teamB = ["Charlie", "Diana"];

let allTeams = teamA.concat(teamB);
allTeams.push("Eve")
console.log(`allTeams = ${allTeams}`)

//task 4
let numbers = [10, 20, 30, 40, 50];
let middleNumbers = numbers.slice(1,3)
console.log(`middleNumbers = ${middleNumbers}`)
numbers.splice(3, 2, 60, 70);
console.log(`numbers = ${numbers}`);

//task 5
let scores = [85, 70, 95, 60, 75];
scores.sort((a, b) => a - b).reverse();
console.log(`scores = ${scores}`);