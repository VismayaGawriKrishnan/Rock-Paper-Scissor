function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3);
    if (randomNumber === 0) {
        return "rock";
    } else if (randomNumber === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    let choice = prompt("Enter Rock, Paper or Scissors:");
    while (choice !== null) {
        const lowerChoice = choice.trim().toLowerCase();
        if (["rock", "paper", "scissors"].includes(lowerChoice)) {
            return lowerChoice;
        }
        choice = prompt("Invalid input. Please enter Rock, Paper, or Scissors:");
    }
    return null; // Handle cancellation
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        console.log(`You chose: ${humanChoice}`);
        console.log(`Computer chose: ${computerChoice}`);

        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
        } else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            humanScore++;
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        } else {
            computerScore++;
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        }

        console.log(`Score => Human: ${humanScore} | Computer: ${computerScore}`);
        console.log("----------------------");
    }

    for (let i = 0; i < 5; i++) {
        console.log(`--- Round ${i + 1} ---`);
        const humanChoice = getHumanChoice();
        
        if (humanChoice === null) {
            console.log("Game cancelled by the user.");
            return;
        }

        playRound(humanChoice, getComputerChoice());
    }

    console.log("===== FINAL RESULT =====");

    if (humanScore > computerScore) {
        console.log(`You won the game! (${humanScore}-${computerScore})`);
    } else if (computerScore > humanScore) {
        console.log(`Computer won the game! (${computerScore}-${humanScore})`);
    } else {
        console.log(`The game ended in a tie! (${humanScore}-${computerScore})`);
    }
}

playGame();
