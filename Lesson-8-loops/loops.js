/*
For loops Syntax
for (initilization; condition; update){
code to repeat}
*/
//Counting from 0 to 5
for(let i = 0; i < 5; i++) { //i++ => i+=1
    console.log(`The Number is: ${i}`)
}

console.log("======================")
// Including to 10 inclusive
for(let i = 0; i <= 10; i++) { //i++ => i+=1
    console.log(`Un Number is: ${i}`)
}

console.log("======================")
// Including to 100 inclusive by 10
for(let i = 1; i <= 100; i+=10) { //i++ => i+=1
    console.log(i)
}

console.log("======================")
// Counting Down from 20 to 10 by 1
for(let i = 20; i > 10; i--) {
    console.log(`Le Number is: ${i}`)
}

console.log("======================")
// Counting Down from 20 to 10 by 2
for(let i = 20; i > 10; i-=2) {
    console.log(`Da Number is: ${i}`)
}

// Looping through arrays 

// console.log("======================")
// games = ["Mario", "Zelda", "Pokemon"]
// for(let i = 0; i< 3; i++){ //games.length dynamically changes
//     console.log(games[i])
// }

console.log("======================")
let games = ["Mario", "Zelda", "Pokemon"]
for(let i = 0; i< games.length; i++){ //games.length dynamically changes
    console.log(games[i])
}

console.log("======================")
games = ["Mario", "Pokemon"]
for(let i = 0; i < games.length; i++) {
    console.log(games[i])
}

console.log("======================")
games = ["Mario", "Zelda", "Pokemon"]
//for of loop
for(let game of games) {
    console.log(game)
}

console.log("======================")
// pattern: Sum all numbers
let scores = [85, 92, 78, 95, 88, 65];
let total = 0
for(let score of scores) {
    total += score
}
console.log(`Total: ${total}`)
console.log(`Average: ${total/scores.length}`)

//Pattern: Find Maximum

console.log("======================")
let max = scores[0] //start with first item
for(let score of scores) {
    if (score > max) {
        max = score;
    }
}

console.log("High Score:", max)

console.log("======================")
//Pattern: Count Matches score >= 70
let passing = scores[0]
for(let score of scores) {
    if(scores >= 70) {
        passing++;
    }
}

console.log("Passing Socres", passing)

//Pattern: Build a new array
console.log("======================")
let prices = [10, 25, 15, 30]
let discounted = []
for(let price of prices) {
    discounted.push(price * 0.8)
}

console.log(discounted)

//While loop Syntax
/*
while(condition){
    //code to repeat
    //must eventually stop.
}

*/
//count 1 - 10
console.log("======================")
let count = 1
while(count<11) {
    console.log(count)
    count++;
}

console.log("======================")
let big = 100
while(big > 0) {
    console.log(big)
    big -= 10;
}

// loop CONTROL - break - stops entire loop
console.log("======================")
let key = prompt("Enter a key to exit:")
while(key !== "q") {
    console.log("Program is still running..., you pressed")
    key = prompt("Enter a key again to exit:")
}

console.log("You finally exited!")