let userInput = prompt("Please enter a number between 1 and 100:")

let num = Number.parseInt(userInput);

if (isNaN(num) || userInput === null || userInput.trim() === "") {       
    console.log(`Sorry, ${userInput} is not a valid entry.`);
} else if (num < 1 || num > 100) {
    console.log(`Sorry, ${num} is not a valid entry.`);
} else {    
    console.log(`Thank you! You entered ${num}, a valid number.`);
}