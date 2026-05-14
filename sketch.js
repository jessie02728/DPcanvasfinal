// Code partially sourced from:
//'clicking on shapes and objects' by Matthew A. Bardin, https://editor.p5js.org/mbardin/sketches/UCx9VF2wS
//'Button Styling!' by msboyles, https://editor.p5js.org/msboyles/sketches/Vdfl8pLCB_ 
//'Drawing Canvas' by dcanizares, https://editor.p5js.org/dcanizares/sketches/HklghoFlf
 
let cirX, cirY, cirD, cirR, mouseDist, squareObj, cirObj;
let img1, img2, img3, img4, button1, font1;
var drawcolor;

function preload(){ //load in assets
  img1 = loadImage('angry.png');
  img2 = loadImage('neutral.png');
  img3 = loadImage('happy.png');
  img4 = loadImage('screen.png');
  font1 = loadFont('Pixeled.ttf');
}

function setup() { //set up bg (won't appear yet) and buttons
  createCanvas(600, 500); 
  background('white')
  squareObj = new squ(350, 0, 300, 600, 'lightblue');
  
  drawcolor=0;
  button1 = createButton("...");
  button1.style ('color','hotpink');
  button1.style ('background-color','hotpink');
  button1.style ('border-color','hotpink');
  button1.position(75, 395);
  button1.mouseClicked (color2); 
  
  drawcolor=0;
  button1 = createButton("...");
  button1.position(110, 395);
  button1.style ('color','gold');
  button1.style ('background-color','gold');
  button1.style ('border-color','gold');
  button1.mouseClicked (color5); 
  
  drawcolor=0;
  button1 = createButton("...");
  button1.position(145, 395);
  button1.style ('color','lightgreen');
  button1.style ('background-color','lightgreen');
  button1.style ('border-color','lightgreen');
  button1.mouseClicked (color3);
  
  drawcolor=0;
  button1 = createButton("...");
  button1.position(180, 395);
  button1.style ('color','lightblue');
  button1.style ('background-color','lightblue');
  button1.style ('border-color','lightblue');
  button1.mouseClicked (color1); 
  
  drawcolor=0;
  button1 = createButton("...");
  button1.position(215, 395);
  button1.style ('color','white');
  button1.style ('background-color','white');
  button1.style ('border-color','black');
  button1.mouseClicked (color4); 
  
  drawcolor=0;
  button1 = createButton("...");
  button1.position(255, 395);
  button1.style ('color','black');
  button1.style ('background-color','black');
  button1.style ('border-color','black');
  button1.mouseClicked (color6); 
}
 
var points; //idk what this does but nothing works if deleted D:
points = [];
function mouseDragged(){  
}

class squ { // not possible to draw outside canvas
  constructor(x, y, w, h, color) { 
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.color = color;  
  }
  appear() { 
    push();
    fill(this.color);
    rect(this.x, this.y, this.w, this.h);
    pop();
  }
  onMouseDragged() {     
 }  
}
class cir { //sprite appears when circle is clicked
  constructor(x, y, d, color) { 
    this.x = x;
    this.y = y;
    this.d = d;
    this.color = color;
    this.r = d / 2; 
  }
  appear() { 
    push();
    fill(this.color);
    ellipse(this.x, this.y, this.d, this.d);
    pop();
  }
  onMousePressed() { 
    if (mouseIsPressed) { 
      if (this.r > dist(mouseX, mouseY, this.x, this.y)) { 
        image (img1,330,80); 
      }
    } 
  }
}

function draw() { //set up all assets except buttons
  strokeWeight (0); // bg 
  squareObj.appear();
  squareObj.onMouseDragged();
  image (img4, 0, 0); 
  
  fill ('darkred');
  text("GET TO DRAWING !!!", 370, 35, 400); 
  textSize(16);    
  textFont(font1);
  cirObj = new cir(480, 70, 50, 'yellow', stroke(drawcolor), strokeWeight(6));
  image (img2,330,80);
 
  if (mouseIsPressed){ //the actual drawing part
  stroke(drawcolor); 
  line(mouseX,mouseY,pmouseX,pmouseY);
  //rect(pmouseX, pmouseY,0.5,0.5);
  }
  
  cirR = cirD / 2; //circle borders
  mouseDist = dist(mouseX, mouseY, cirX, cirY);
  cirObj.appear(); 
  cirObj.onMousePressed();  
  
  beginShape(); //canvas borders
  for(var i in points) {
    var one_point = points[i];
    curveVertex(one_point.x, one_point.y);
  }
	endShape(); 
  
  if (mouseX < 350 && mouseY < 350){ //sprite appears when you draw
    if (mouseIsPressed){
       image (img3,330,80); 
    }
  }
}

function color1(){ //change 'brush' color when button is pressed
  drawcolor = ('lightblue');
}
function color2(){
  drawcolor = ('hotpink');
}
function color3(){
  drawcolor = ('lightgreen');
}
function color4(){
  drawcolor = ('white');
}
function color5(){
  drawcolor = ('gold');
}
function color6(){
  drawcolor = ('black');
}
