let randomNumber = Math.floor(Math.random() * 100) + 1;
let count = 0;

function checkGuess() {
    const userGuess = Number(document.getElementById("guessInput").value);
    const message = document.getElementById("message");
    const attempts = document.getElementById("attempts");

    if (!userGuess) {
        message.textContent = "Please enter a number!";
        return;
    }

    count++;

    if (userGuess === randomNumber) {
        message.textContent = "🎉 Correct! You guessed the number!";
        attempts.textContent = `Attempts: ${count}`;
    } 
    else if (userGuess < randomNumber) {
        message.textContent = "📉 Too Low! Try again.";
        attempts.textContent = `Attempts: ${count}`;
    } 
    else {
        message.textContent = "📈 Too High! Try again.";
        attempts.textContent = `Attempts: ${count}`;
    }
}

function restartGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    count = 0;
    document.getElementById("guessInput").value = "";
    document.getElementById("message").textContent = "";
    document.getElementById("attempts").textContent = "";
}
