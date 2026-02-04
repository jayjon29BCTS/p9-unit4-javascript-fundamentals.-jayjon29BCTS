// let num = Math.floor((Math.random()*10)+1);
// let win = false;
// while(!win) {
//     let chosen = prompt(`Guess the number 1-10!`);
//     if(chosen == num) {
//         alert("You Win!");
//         win = true
//     }
//     else if(chosen < num) {
//         alert(`Too low!`);
//     }
//     else {
//         alert(`Too high!`);
//     }
// }






//Alternative Solution
let secret = Math.floor(Math.random() * 2) + 1
while(true) {
    let guess = Number(prompt("Guess number 1-10:"))
    if(guess < secret) {
        alert("Too low! Try again!")
    } else if(guess > secret) {
        alert("Too High! Try again!")
    } else {
        //correct guess
        alert("You win! It was " + secret)
        break
    }    
}