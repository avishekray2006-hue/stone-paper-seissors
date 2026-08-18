
let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


// Generate Computer Choice
const genCompChoice = () => {

    const options = ["rock", "paper", "scissors"];

    const randomIndex = Math.floor(Math.random() * options.length);

    return options[randomIndex];
};


// Game Draw
const drawGame = () => {

    msg.innerText = "Game Draw! 🤝";

};


// Show Winner
const showWinner = (userWin, userChoice, compChoice) => {

    if (userWin) {

        userScore++;

        userScorePara.innerText = userScore;

        msg.innerText =
            `You Win! 🎉 ${userChoice} beats ${compChoice}`;

    } else {

        compScore++;

        compScorePara.innerText = compScore;

        msg.innerText =
            `You Lose! 😢 ${compChoice} beats ${userChoice}`;

    }

};


// Play Game
const playGame = (userChoice) => {

    const compChoice = genCompChoice();

    console.log("You:", userChoice);
    console.log("Computer:", compChoice);


    // Draw
    if (userChoice === compChoice) {

        drawGame();

        return;
    }


    let userWin = true;


    // Rock
    if (userChoice === "rock") {

        userWin = compChoice === "scissors";

    }

    // Paper
    else if (userChoice === "paper") {

        userWin = compChoice === "rock";

    }

    // Scissors
    else if (userChoice === "scissors") {

        userWin = compChoice === "paper";

    }


    showWinner(userWin, userChoice, compChoice);

};


// Click Event
choices.forEach((choice) => {

    choice.addEventListener("click", () => {

        const userChoice = choice.querySelector("img").id;

        playGame(userChoice);

    });

});
