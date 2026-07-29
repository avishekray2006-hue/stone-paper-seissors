let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choi");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock", "paper", "seissors"];
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
};

const drawGame = () => {
    msg.innerText = "Game Draw!";
};

const playGame = (userChoice) => {
    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "seissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }

        if (userWin) {
            userScore++;
            userScorePara.innerText = userScore;
            msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
        } else {
            compScore++;
            compScorePara.innerText = compScore;
            msg.innerText = `You Lose! ${compChoice} beats ${userChoice}`;
        }
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.querySelector("img").id;
        playGame(userChoice);
    });
});