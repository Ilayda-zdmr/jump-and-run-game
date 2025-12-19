let player; // 360 | 455
let jumpForce = 0; 
let movement = 0;
let ground;
let platform;
let platform1;

function setup() {
    createCanvas(720, 480);
    player = createVector(width / 2, height - 50);
    platform = createVector(560, 370);
    platform1 = createVector(220, 250);
    ground = height - 50;
}
function draw() {
  background('cadetblue');
  rectMode(CENTER);

  // --- Zeichnen ---
  fill('white');
  rect(player.x, player.y, 50, 50);

  fill('green');
  rect(platform.x, platform.y, 150, 20);

  fill('darkgreen');
  rect(platform1.x, platform1.y, 150, 20);

  // --- Bewegung anwenden ---
  player.y += jumpForce;
  player.x += movement;

  // --- Links/Rechts Movement ---
  if (keyIsDown(LEFT_ARROW)) {
    movement = -5;
  } else if (keyIsDown(RIGHT_ARROW)) {
    movement = 5;
  } else {
    movement = 0;
  }

  // --- Nicht aus dem Bildschirm laufen ---
  player.x = constrain(player.x, 25, width - 25);

  // --- Stehen auf Boden/Plattform? ---
  let onGroundOrPlatform = false;

  // Boden
  if (player.y >= ground) {
    player.y = ground;
    jumpForce = 0;
    onGroundOrPlatform = true;
  }

  // Hilfsfunktion: "steht der Spieler auf Plattform p?"
  function landOnPlatform(p) {
    const halfPlayer = 25;      // Spieler ist 50x50
    const halfPlatW = 75;       // Plattformbreite 150
    const halfPlatH = 10;       // Plattformhöhe 20

    const playerBottom = player.y + halfPlayer;

    const withinX =
      player.x + halfPlayer >= p.x - halfPlatW &&
      player.x - halfPlayer <= p.x + halfPlatW;

    const withinY =
      playerBottom >= p.y - halfPlatH &&
      playerBottom <= p.y + halfPlatH;

    if (withinX && withinY && jumpForce >= 0) { // nur beim Fallen landen
      player.y = p.y - halfPlatH - halfPlayer;  // oben drauf setzen
      jumpForce = 0;
      onGroundOrPlatform = true;
    }
  }

  // Plattformen checken
  landOnPlatform(platform);
  landOnPlatform(platform1);

  // --- Schwerkraft nur wenn nicht auf Boden/Plattform ---
  if (!onGroundOrPlatform) {
    jumpForce += 0.5;
  }

  // --- Springen nur wenn man steht ---
  if (keyIsDown(32) && onGroundOrPlatform) {
    jumpForce = -12;
  }
}
