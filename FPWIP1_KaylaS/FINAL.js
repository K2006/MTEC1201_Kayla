// TITLE: THE MISMATCHED ROBOT
// NAME: KAYLA SANTANA
// INSTRUCTIONS: MOVE MOUSE TO MAKE EYES FOLLOW CURSOR
//               CLICK CURSOR TO RESET EYES
//               PRESS SPACEBAR TO CHANGE ROBOT COLOR
//               PRESS Z TO BE HAPPY
//               PRESS X TO BE SAD
//               PRESS C TO BE SURPRISED
//               PRESS ARROW KEYS TO MOVE ROBOT
//               COLLECT COINS TO INCREASE YOUR SCORE
//               PRESS R TO RESTART
//___________________________________________________________________________________________________________________
// =============Variables====================
let expression = 'happy'          //Starting expression on robot face
let score = 0                     //Starting score 0
let eyeX = 0                      //Position of Pupils hoizontal
let eyeY = 0                      //Position of Pupils vertical
let robotX = 0                    //Position of Robot horizontal
let robotY = 0                    //Position of Robot vertical
let coins = []                    //Array: Stores all coins 
let faceColor = 'MEDIUMPURPLE'    //Starting Color of robot face
let bodyColor = 'PLUM'            //Starting Color of robot body
let limbColor = 'PURPLE'          //Starting Color of robot limbs
let detailColor = 'INDIGO'        //Starting Color of robot details
let colorPalette = [['MEDIUMPURPLE', 'PLUM', 'PURPLE', 'INDIGO'], ['BLUE', 'STEELBLUE', 'TEAL', 'MIDNIGHTBLUE'],['DARKSEAGREEN', 'PALEGREEN', 'SEAGREEN','DARKGREEN'
]]                                //Array: Color Combos of robot palette
// =============Restart Game====================
function restartGame() {        
expression = 'happy'         // facial expression reset
score = 0                    // score reset
eyeX = 0                     // Position of pupil hoizontal reset
eyeY = 0                     // Position of pupil vertical reset
robotX = 0                   // Position of Robot horizontal reset
robotY = 0                   // Position of Robot vertical reset

for (let i = 0; i < coins.length; i++){ // loop
  coins[i].x = random (50,950)          // random coin horizontal
  coins[i].y = random (50, 950)         // random coin vertical
}
}
// =============Setup==========================
function setup() {                  // As soon as Live goes on
  createCanvas(1000, 1000);         // canvas create
  coins.push(new Coin(600,450,75))  // coin 1 create
  coins.push(new Coin(200,150,75))  // coin 2 create
  coins.push(new Coin(800,350,75))  // coin 3 create
}
// =============Mouse Controls=================
function mousePressed() {
eyeX = 0                      // Position of pupil hoizontal reset
eyeY = 0                      // Position of pupil vertical reset
}
// =============Keyboard Controls===============
function keyPressed() {      //Detect Input
  if (keyCode === 32)        
    changefaceColor ()       //Spacebar will change face color
  if (key === 'z')  
    expression ='happy'     //z will change face to happy
  else if  (key === 'x')
    expression = 'sad'      //x will change face to sad
  else if (key === 'c')
    expression = 'suprised' //c will change face to surprised
  if (keyCode === RIGHT_ARROW)
    robotX = robotX + 10     //robot to right
  if (keyCode === LEFT_ARROW)
    robotX = robotX - 10     //robot to left
  if (keyCode === UP_ARROW)
    robotY = robotY - 10     //robot to up 
  if (keyCode === DOWN_ARROW)
    robotY = robotY + 10     //robot to down
  if (key === 'r')
    restartGame()            //r will restart games
}
// =============Color Change===============
function changefaceColor() {                 //change robot color
  let selectedPalette = random(colorPalette) //randomly pick a colo palette
  faceColor = selectedPalette[0]             //1st color assigned to face 
  bodyColor = selectedPalette[1]             //2nd color assigned to body 
  limbColor = selectedPalette[2]             //3rd color assigned to limb 
  detailColor = selectedPalette[3]           //4th color assigned to detail 
}
// =============Robot Face===============
function drawFace () {                   //create robot face
  strokeWeight (15)                      //create outline thickness  
  fill(faceColor)                        //fill color of face
   rect (185, 190, 180, 150, 15)         //create rectangle with rounded corners
}
//XXXXXXXXXXXXXXX-Draw Function-XXXXXXXXXXXX
function draw() {                        //updates game
  background('BEIGE');                   //sets backgound color
  push ()                                // saves draw settings
  translate (robotX, robotY)             // moves whole robot together
eyeX = lerp(eyeX, mouseX - 250, 0.05)    //smoothes movement pupil horizontally
eyeY = lerp(eyeY, mouseY - 250, 0.05)    //smoothes movement pupil vertically
// =============Face===============
stroke (bodyColor)
drawFace ()
// =============Outer Eye===============
strokeWeight (2)
  fill('WHITE')
    circle (240, 250, 50)
    square (285, 227, 48)
// =============Inner Eye===============
 noStroke();
  fill('BLACK')
    circle (240 + constrain(eyeX, -10, 10), 250 + constrain(eyeY, -10, 10), 25) //Restrain pupils from moving more than 10 pixels right or left
    square (297 + constrain(eyeX, -10, 10), 239 + constrain(eyeY, -10, 10), 24) //^ + up and down from OG position
// =============Nose===============
 noStroke();
  fill(detailColor)
    ellipse (270, 290, 20, 30)
// =============Mouth===============
 noStroke();
  fill("RED")
  if (expression === 'happy')
    arc (275, 310, 50, 30, 0, PI)           // half a circle drawn bottom arc
    else if (expression === 'sad')
      arc (275, 330, 50, 30, PI, TWO_PI)  //half circle top arc 
    else circle (275, 320, 25)            // full circle
// =============Body===============
fill (bodyColor)
rect (180, 360, 200, 200, 15)
// =============Legs===============
fill (limbColor)
rect (200, 560, 60, 150, 10)
rect (300, 560, 60, 150, 10)
// =============Neck===============
fill (limbColor)
rect (260, 344, 30, 16, )
// =============Arms===============
fill (limbColor)
rect (155, 390, 30, 150, 10)
rect (375, 390, 30, 150, 10)
// =============Shoulder===============
fill (detailColor)
circle (380, 380, 60, 100)
circle (180, 380, 60, 100)
pop ()                                 // restores orgignal push settings (used to prevent coin from moving)
//XXXXXXXXXXXXXX-End Of Robot-XXXXXXXXXXXXXXX
//
//===============Coin Collection=============
for (let i = 0; i < coins.length; i++){      //loops the coin in the array
  coins[i].display()                          //display the coin
  let distance =  dist(robotX + 250, robotY + 460, coins[i].x, coins[i].y) //checks distance between robot and coin
if (distance < 75) {                                                      //checks if distance is less than 75 pixels
  score = score + 1                                                       // add point to score
  coins[i].x = random (50,950)                                            // Random coin horizontal place
  coins[i].y = random (50, 950)                                           // Random coin vertical place                                               
}
  }
//===============Score Display=============
textSize(50) //size of text
fill('BLACK') //text color black
text(score, 30, 40) // score at certain place
}
//===============Coin Class=============
class Coin {                           //bluepint
  constructor(x,y, size) {             //starts coin properties
    this.x = x
    this.y = y 
    this.size = size                   // stores horizontal,vertical, and coin diameter
  }
  display() {                         //how coin displays
  fill ('YELLOW')                     //coin color
  circle (this.x, this.y, this.size) //draws coin 
  }
} // this: allows coin to be 3 diff coins without interferring each other
// constructor: allows when I start a new coin to rub the this properties 
