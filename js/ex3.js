const randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let guessedCorrectly = false;

console.log("Welcome to Guess a Number Game!");
console.log("I'm thinking of a number between 1 and 100...");

while (!guessedCorrectly) {
    let userGuess = prompt("Enter your guess:");
    let guess = Number.parseInt(userGuess);
    attempts++;
    
    if (isNaN(guess)) {
        console.log("Please enter a valid number!");
        attempts--; 
        continue;
    }
    
    if (guess < randomNumber) {
        console.log("Too low, guess again");
    } else if (guess > randomNumber) {
        console.log("Too high, guess again");
    } else {
        console.log("Correct");
        console.log(`Correct! It took you ${attempts} attempts to guess the correct number.`);
        guessedCorrectly = true;
    }
}