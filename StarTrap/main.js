let game = document.getElementById("game");
let message = document.getElementById("message");

let items = ["⭐", "⭐", "⭐", "⭐", "⭐", "💣"];
let score = 0;
let finished = false;

const sounds = {
  "⭐": "star",
  "💣": "bomb",
};

function playSound(item) {
  const audio = new Audio(`./sounds/${sounds[item]}.mp3`);

  console.log(audio.src);

  audio.play().catch(function (error) {
    console.log("Audio error:", error);
  });
}

function startGame() {
  game.innerHTML = "";
  score = 0;
  finished = false;
  message.textContent = "";

  items.sort(() => Math.random() - 0.5);

  items.forEach(function (item) {
    let box = document.createElement("button");
    box.textContent = "?";
    box.className = "box";

    box.onclick = function () {
      if (finished || box.textContent !== "?") {
        return;
      }

      box.textContent = item;
      playSound(item);

      if (item === "💣") {
        message.textContent = "წააგე!";
        finished = true;
      } else {
        score++;

        if (score === 5) {
          message.textContent = "მოიგე!";
          finished = true;
        }
      }
    };

    game.appendChild(box);
  });
}

startGame();
