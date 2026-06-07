function setup() {
  createCanvas(400, 600);
}

function draw() {
  background(255);
  
  // 왼쪽 귀
 fill(255, 224, 189);
 ellipse(120, 160, 30, 60);

 // 오른쪽 귀
 ellipse(280, 160, 30, 60);
  
  fill(255, 224, 189);
  rect(165,230,70,50) //목
  ellipse(200,150, 150,200); //얼굴 
  arc(200,200,50,5,0,PI) // 입
  
  fill(50,50,50); // 몸통 부분
  beginShape();
  vertex(165, 280);
  vertex(30, 338);
  vertex(30, 500);
  vertex(370, 500);
  vertex(370, 338);
  vertex(235, 280);
  endShape(CLOSE);
  fill(255, 224, 189)
  arc(200,277,70,50,0,PI)// 옷 목 
  
  

 
  fill(0)
  arc(200, 108, 150, 150, PI, 0); // 머리카락 본체
  
  fill(255); 
  stroke(0);
  strokeWeight(1);
 ellipse(160, 150, 30, 15); // 왼쪽 눈 흰자
 ellipse(240, 150, 30, 15); // 오른쪽 눈 흰자

  // 동공 (검은 원)
 fill(0);
 ellipse(160, 150, 15, 15); // 왼쪽 동공
 ellipse(240, 150, 15, 15); // 오른쪽 동공 

 // 눈썹 (간단하게 선으로)
 strokeWeight(3);
 
  arc(160,123,30,10,PI,0);
  arc(240,123,30,10,PI,0);
 //line(140, 123, 180, 123); // 왼쪽 눈썹
 //line(220, 123, 260, 123); // 오른쪽 눈썹
  noFill();
 stroke(0);
 strokeWeight(3);
 // 왼쪽 안경 렌즈 테두리
 ellipse(160, 150, 60, 40);
 // 오른쪽 안경 렌즈 테두리
 ellipse(240, 150, 60, 40);

 // 안경 다리 (옆으로 뻗은 선)
 line(130, 140, 125, 130); // 왼쪽 다리
 line(270, 140, 275, 130); // 오른쪽 다리

 // 코 다리 연결 부분 (안경 가운데 연결 가느다란 선)
 line(185, 140, 215, 140);
  
  stroke(0);
 strokeWeight(2);
 noFill();
  
  
  
  stroke(0);
 strokeWeight(2);
 line(200, 160, 185, 175);
 line(185,175,190,180);   // 코
 
 
}

