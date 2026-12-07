let ball;

function setup() {
  createCanvas(windowWidth-100, windowHeight-100);
  // Spawn the ball at the center with a radius of 25
  ball = new Ball(width / 2, height / 2, 25);
}

function draw() {
  background(30);

  ball.handleInput();
  ball.update();
  ball.checkEdges();
  ball.display();
}

class Ball {
  constructor(x, y, radius) {
    this.pos = createVector(x, y);
    this.vel = p5.Vector.random2D().mult(this.speed); // Random direction, speed of 4
    this.r = radius;
    this.color = color(100, 200, 255);
    this.speed = 4;
  }

  handleInput() {
    let dir = createVector(0, 0);

    // Arrow keys or WASD (A=65, D=68, W=87, S=83)
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) dir.x -= 1;
    if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) dir.x += 1;
    if (keyIsDown(UP_ARROW) || keyIsDown(87)) dir.y -= 1;
    if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) dir.y += 1;

    // Redirect the ball when any direction key is pressed
    if (dir.mag() > 0) {
      dir.normalize().mult(this.speed);
      this.vel = dir;
    }
  }

  update() {
    this.pos.add(this.vel);
  }

  checkEdges() {
    // Bounce off left and right walls
 
    // Bounce off top and bottom walls
  }

  display() {
    noStroke();
    fill(this.color);
    circle(this.pos.x, this.pos.y, this.r * 2);
  }
}