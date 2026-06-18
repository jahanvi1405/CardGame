const cardsArray = [
    { name: "card1", img: "images/1up.png" },
    { name: "card2", img: "images/blueshell.png" },
    { name: "card3", img: "images/bobomb.png" },
    { name: "card4", img: "images/bulletbill.png" },
    { name: "card5", img: "images/coin.png" },
    { name: "card6", img: "images/goomba.png" },
    { name: "card7", img: "images/mushroom.png" },
    { name: "card8", img: "images/star.png" },
    { name: "card9", img: "images/peach.png" },
    { name: "card10", img: "images/luigi.png" },
    { name: "card11", img: "images/mario.png" },
    { name: "card12", img: "images/thwomp.png" }
];

const game = document.getElementById("game");

const grid = document.createElement("section");
grid.classList.add("grid");
game.appendChild(grid);

// Duplicate and shuffle cards
let gameGrid = cardsArray.concat(cardsArray);
gameGrid.sort(() => 0.5 - Math.random());

let count = 0;
let firstGuess = "";
let secondGuess = "";
let score = 0;
let moves = 0;

// Create cards
gameGrid.forEach(item => {
    const card = document.createElement("div");

    card.classList.add("card");

    card.dataset.name = item.name;
    card.dataset.image = item.img;

    // Show question mark initially
    card.style.backgroundImage = "url('images/question.gif')";

    grid.appendChild(card);
});

// Match function
function match() {

    const selected = document.querySelectorAll(".selected");

    if (firstGuess === secondGuess) {

        score += 10;
        document.getElementById("score").textContent = score;

        selected.forEach(card => {
            card.classList.add("match");
            card.classList.remove("selected");
        });

    } else {

        selected.forEach(card => {
            card.style.backgroundImage = "url('images/question.gif')";
            card.classList.remove("selected");
        });

    }

    count = 0;
    firstGuess = "";
    secondGuess = "";

    // Win condition
    if (document.querySelectorAll(".match").length === gameGrid.length) {

        clearInterval(timer);

        setTimeout(() => {
            document.getElementById("win-popup").style.display = "block";
        }, 500);
    }
}

// Card click event
grid.addEventListener("click", function (event) {

    let clicked = event.target;

    if (
        clicked.nodeName === "SECTION" ||
        clicked.classList.contains("selected") ||
        clicked.classList.contains("match")
    ) {
        return;
    }

    if (count < 2) {

        count++;

        // Reveal image
        clicked.style.backgroundImage = `url('${clicked.dataset.image}')`;

        clicked.classList.add("selected");

        if (count === 1) {

            firstGuess = clicked.dataset.name;

        } else {

            secondGuess = clicked.dataset.name;

            moves++;
            document.getElementById("moves").textContent = moves;

            setTimeout(match, 500);
        }
    }
});

// Timer
let time = 60;

const timer = setInterval(() => {

    time--;
    document.getElementById("timer").textContent = time;

    if (time === 0) {

        clearInterval(timer);

        alert("Game Over!");

        // Disable clicks
        grid.style.pointerEvents = "none";
    }

}, 1000);

// Restart button
document.getElementById("restart").addEventListener("click", () => {
    location.reload();
});

// Theme button
document.getElementById("theme").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});