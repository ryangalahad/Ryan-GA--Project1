const score = document.querySelector(".score");
const monsterContainer = document.querySelector(".monsterContainer");
const clickStart = document.querySelector("#clickStart");
const firstMonster = document.querySelector("#firstMonster");
const secondMonster = document.querySelector("#secondMonster");
const thirdMonster = document.querySelector("#thirdMonster");
const fourthMonster = document.querySelector("#fourthMonster");
const bossMonster = document.querySelector("#bossMonster");
const displaygameOver = document.querySelector("#displaygameOver");
const resetBtn = document.querySelector(".reset");
const timer = document.querySelector(".timer");
const levelContainer = document.querySelector(".levelContainer");
const level = document.querySelector(".level");

let timeLeft = 30;
let firstMonsterHealth = 18;
let secondMonsterHealth = 20;
let thirdMonsterHealth = 25;
let fourthMonsterHealth = 30;
let bossMonsterHealth = 40;
let monsterHealth; // monster health selector
let monsterElement; // monster selector
let running = false;

function showDamage(x, y, text = "-1") {
  // Takes in 3 parameters, set text default to -1.
  const dmg = document.createElement("div"); // Creates an element to store floating damage text.
  dmg.textContent = text; // To show damage as -1
  dmg.style.position = "absolute"; // Positions damage at exact spot it was clicked.
  dmg.style.left = x + "px"; // Takes data from below event.pageX
  dmg.style.top = y + "px";
  dmg.style.color = "red";
  dmg.style.fontSize = "30px";
  dmg.style.font = "200px";
  dmg.style.fontWeight = "bold";
  dmg.style.transition = "all 0.4s ease-out"; // Set transition to ease out
  dmg.style.pointerEvents = "none"; // when clicked does not change to defualt text.

  document.body.appendChild(dmg); // Inserts damage element on screen to make it visible to user.

  setTimeout(() => {
    dmg.style.transform = "translateY(-40px)"; // Makes the damage move up
    dmg.style.opacity = "0"; // Set the damage to fade away
  }, 10); // Ensures after delay of 10ms, the damage element moves up.

  setTimeout(() => dmg.remove(), 500); // Ensure the element is removed from DOM after 500ms
}

function countDown() {
  // Create a function for timer. if loop will be constantly invoked.
  if (timeLeft > 0) {
    timeLeft--;
    timer.textContent--;
    console.log("Counter:", timeLeft);
    return;
  }
  if (timeLeft == 0 && timer.textContent == "0") {
    console.log("GameOver.");
    running = false;
  }
  gameOver(); // game over function invoked when both if loops are finished. I.e when the timer reaches 0.
}

gamePreview(); // This activates gamePreview

function gamePreview() {
  clickStart.addEventListener("click", startGame); // Invoke function startGame when clicked
  resetBtn.addEventListener("click", restartGame); // Initiate reset button.
}

function startGame() {
  running = true;
  setInterval(countDown, 1000); // Invoke the countDown function above. Set to every second.
  firstMonster.style.display = "block";
  levelContainer.style.color = "rgba(25, 27, 171, 1)"; // Shows user the level they are at.
  clickStart.style.display = "none"; // Makes the start menu button invisible.
  monsterContainer.addEventListener("click", (event) => {
    // Create a clicked element for each of the monster.
    // Check if the clicked element is one of the 5 monster buttons.
    if (
      event.target.id === "firstMonster" ||
      event.target.id === "secondMonster" ||
      event.target.id === "thirdMonster" ||
      event.target.id === "fourthMonster" ||
      event.target.id === "bossMonster"
    ) {
      healthPoints(); // Invoke function healthPoints.
    }
  });
  // Call each monster's health on display accordingly.
  firstMonster.textContent = firstMonsterHealth;
  secondMonster.textContent = secondMonsterHealth;
  thirdMonster.textContent = thirdMonsterHealth;
  fourthMonster.textContent = fourthMonsterHealth;
  bossMonster.textContent = bossMonsterHealth;
}

function healthPoints() {
  // function to check and update each different monster.
  if (!running) return;

  if (firstMonster.style.display != "none") {
    // If selected monster's display is not "none" (invisible)
    monsterHealth = firstMonsterHealth; // monster health = selected first monster health
    monsterElement = firstMonster; // monster element (backend) = selected first monster
  } else if (secondMonster.style.display !== "none") {
    monsterHealth = secondMonsterHealth;
    monsterElement = secondMonster;
  } else if (thirdMonster.style.display !== "none") {
    monsterHealth = thirdMonsterHealth;
    monsterElement = thirdMonster;
  } else if (fourthMonster.style.display !== "none") {
    monsterHealth = fourthMonsterHealth;
    monsterElement = fourthMonster;
  } else if (bossMonster.style.display !== "none") {
    monsterHealth = bossMonsterHealth;
    monsterElement = bossMonster;
  }

  if (monsterElement == firstMonster && monsterHealth > 0) {
    firstMonsterHealth--; // Invoke the global value
    monsterElement.textContent--;
    checkMonster(); // Will invoke the check monster function every time health points function runs
  } else if (monsterElement == secondMonster && monsterHealth > 0) {
    secondMonsterHealth--;
    monsterElement.textContent--;
    checkMonster();
  } else if (monsterElement == thirdMonster && monsterHealth > 0) {
    thirdMonsterHealth--;
    monsterElement.textContent--;
    checkMonster();
  } else if (monsterElement == fourthMonster && monsterHealth > 0) {
    fourthMonsterHealth--;
    monsterElement.textContent--;
    checkMonster();
  } else if (monsterElement == bossMonster && monsterHealth > 0) {
    bossMonsterHealth--;
    monsterElement.textContent--;
    checkMonster();
  }
  showDamage(event.pageX, event.pageY); // Invoke showDamage each time its clicked. Informs horizontal/vertical click
  // pageX shows the X-coordinate of the click. pageY for the y-coordinate.
}

function checkMonster() {
  if (firstMonsterHealth === 0 && score.textContent === "0") {
    // Invokes when fMH = 0.
    console.log("You defeated the first monster!");
    score.textContent++; // Score increases by 1 after first monster defeated.
    level.textContent++; // Level increases by 1 after first monster defeated.
    firstMonster.style.display = "none"; // When first monster is defeated (health reaches 0), its display will be invisible.
    secondMonster.style.display = "block"; // The second monster will be rendered visible by the user now.
  }
  if (secondMonsterHealth === 0 && score.textContent === "1") {
    console.log("You defeated the second monster!");
    score.textContent++;
    level.textContent++;
    secondMonster.style.display = "none";
    thirdMonster.style.display = "block";
  }

  if (thirdMonsterHealth === 0 && score.textContent === "2") {
    console.log("You defeated the third monster!");
    score.textContent++;
    level.textContent++;
    thirdMonster.style.display = "none";
    fourthMonster.style.display = "block";
  }

  if (fourthMonsterHealth === 0 && score.textContent === "3") {
    console.log("You defeated the fourth monster!");
    score.textContent++;
    level.textContent++;
    fourthMonster.style.display = "none";
    bossMonster.style.display = "block";
  }

  if (bossMonsterHealth === 0 && score.textContent === "4") {
    console.log("You defeated the BOSS monster, YOU WIN!");
    score.textContent++;
    gameOver(); // Only when the boss monster health reaches 0 it will invoke the game over function.
  }
}

function gameOver() {
  // Invoked when timer reaches 0, or boss monster defeated.
  firstMonster.style.display = "none";
  secondMonster.style.display = "none";
  thirdMonster.style.display = "none";
  fourthMonster.style.display = "none";
  bossMonster.style.display = "none";

  if (bossMonsterHealth === 0 && score.textContent === "5") {
    displaygameWon.style.display = "block";
  } else {
    displaygameOver.style.display = "block";
  }
}

function restartGame() {
  running = true; // Start the game again

  timeLeft = 30; // Resets the time.
  timer.textContent = timeLeft;

  // Reset Monster health
  firstMonsterHealth = 18;
  secondMonsterHealth = 20;
  thirdMonsterHealth = 25;
  fourthMonsterHealth = 30;
  bossMonsterHealth = 35;

  // Reset monster display and health
  firstMonster.style.display = "block";
  firstMonster.textContent = firstMonsterHealth;
  secondMonster.style.display = "none";
  secondMonster.textContent = secondMonsterHealth;
  thirdMonster.style.display = "none";
  thirdMonster.textContent = thirdMonsterHealth;
  fourthMonster.style.display = "none";
  fourthMonster.textContent = fourthMonsterHealth;
  bossMonster.style.display = "none";
  bossMonster.textContent = bossMonsterHealth;

  // Reset the score and level
  score.textContent = "0"; // Score resets to 0
  level.textContent = "1"; // Level resets to 1

  // Hide gameOver and gameWon screen,
  displaygameOver.style.display = "none";
  displaygameWon.style.display = "none";

  // Hide the start button again, as the game will restart
  clickStart.style.display = "none";

  // Start the game again
  running = true;
}
