// --- Keyboard Controlled Game ---
let player;
let balls = [];
let score = 0;
let lives = 3;

function setup() {
  createCanvas(800, 500);
  player = new Player();
  // create 5 balls at start
  for(let i=0;i<5;i++){
    balls.push(new Ball());
  }
  textAlign(CENTER,CENTER);
  textSize(20);
}

function draw() {
  background(50, 150, 200); // sky blue

  // Display score and lives
  fill(255);
  text("Score: "+score, 70, 30);
  text("Lives: "+lives, 730, 30);

  // Show and update player
  player.show();
  player.move();

  // Update and show balls
  for(let b of balls){
    b.update();
    b.show();
    if(b.hits(player)){
      lives--;
      b.reset();
      if(lives<=0){
        noLoop();
        fill(255,0,0);
        textSize(40);
        text("Game Over! Final Score: "+score, width/2, height/2);
      }
    }
    if(b.collect(player)){
      score++;
    }
  }
}

// --- Player Class ---
class Player {
  constructor(){
    this.x = width/2;
    this.y = height - 50;
    this.size = 50;
    this.speed = 5;
  }

  show(){
    fill(255, 255, 0);
    rect(this.x, this.y, this.size, this.size);
  }

  move(){
    if(keyIsDown(LEFT_ARROW) && this.x>0){
      this.x -= this.speed;
    }
    if(keyIsDown(RIGHT_ARROW) && this.x < width-this.size){
      this.x += this.speed;
    }
    if(keyIsDown(UP_ARROW) && this.y>0){
      this.y -= this.speed;
    }
    if(keyIsDown(DOWN_ARROW) && this.y < height-this.size){
      this.y += this.speed;
    }
  }
}

// --- Ball Class ---
class Ball {
  constructor(){
    this.reset();
    this.size = 30;
    this.speed = random(2,5);
  }

  reset(){
    this.x = random(width);
    this.y = random(-500, -50);
    this.size = 30;
    this.speed = random(2,5);
  }

  update(){
    this.y += this.speed;
    if(this.y > height){
      this.reset();
    }
  }

  show(){
    fill(255,0,0);
    ellipse(this.x, this.y, this.size);
  }

  hits(player){
    return (player.x < this.x + this.size/2 &&
            player.x + player.size > this.x - this.size/2 &&
            player.y < this.y + this.size/2 &&
            player.y + player.size > this.y - this.size/2);
  }

  collect(player){
    // small green collectible ball
    if(random(1000)<1){ // chance to spawn collectible
      this.collectible = {x:random(width), y:random(height/2), size:20};
    }
    if(this.collectible){
      if(player.x < this.collectible.x + this.collectible.size/2 &&
         player.x + player.size > this.collectible.x - this.collectible.size/2 &&
         player.y < this.collectible.y + this.collectible.size/2 &&
         player.y + player.size > this.collectible.y - this.collectible.size/2){
           score++;
           this.collectible = null;
           return true;
         }
      fill(0,255,0);
      ellipse(this.collectible.x, this.collectible.y, this.collectible.size);
    }
    return false;
  }
}