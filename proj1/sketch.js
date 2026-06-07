function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(200, 245, 255);
  strokeWeight(20);
  line(0,400,600,400);
  
  strokeWeight(5);
  rectMode(CORNER);
  //풍차
  fill(210,180,140)
  rect(60,250,120,145);
  
  fill(139, 69, 19)
  arc(120,248, 120, 160, radians(180), radians(360) );
  
  
  circle(120,200,5); //중심점 
  
  //strokeWeight(5)
  //line(120,200,120,400)
 

  
  fill(255,127,80);
  quad(0,200,60,230,120,200,60,170);//대각선이 120,60
  
  fill(255,127,80);
  quad(120,320,150,260,120,200,90,260);
  
  fill(255,127,80);
  quad(240,200,180,230,120,200,180,170);
  
  fill(255,127,80);
  quad(120,200,90,140,120,80,150,140); 
  
  
  stroke(101, 67, 33)
  fill(123,58,30);
  rectMode(CENTER);
  
  //사각형 중심점
  rect(450, 290, 170, 210);
  stroke(0)
  
  stroke(0, 100, 0)
  fill(0,225,0);
  triangle(310, 185, 590, 185, 450, 80);
  stroke(0)
  //태양
  noStroke()
  fill(255,0,0);
  circle(600,0,100);
  stroke(0)
  
  
  //창문
  stroke(0,0,255)
  fill(255);
  circle(450,260,80);
  
  
  line(410,260,490,260);
  
  line(450,220,450,300);
  
  stroke(0)
  //집문
  stroke(0, 100, 0)
  rectMode(CORNER);
  fill(255, 255, 153)
  rect(425,320,50,70)
  stroke(0)
  //집문 손잡이
  circle(465,350,5)
  
  //풍차문
  rectMode(CENTER);
  fill(255, 255, 153)
  rect(120,360,50,70)  
  //풍차문 손잡이
  circle(135,360,5)
  

  
}
