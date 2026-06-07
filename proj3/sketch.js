// wasd 로 눈 위치 조절  q, e로 볼 색 변경 space로 머리카락이동 o로 저장
let leftPupilX = 160;
let rightPupilX = 240;
let leftPupilY = 150;
let rightPupilY = 150;

let pupilMoveRange = 7; // 
let mouthOpen = false;  // 

let cheekColor;
let hair = 108;

function setup() {
  createCanvas(400, 600);
  
  cheekColor = color(255, 224, 189, 150);
}

function draw() {
  background(255);

  // 귀
  fill(255, 224, 189);
  ellipse(120, 160, 30, 60); // 왼쪽 귀
  ellipse(280, 160, 30, 60); // 오른쪽 귀

  // 목과 얼굴
  fill(255, 224, 189);
  rect(165, 230, 70, 50);  // 목
  ellipse(200, 150, 150, 200); // 얼굴

  // 볼 - 여기에 현재 색깔로 채우기
  noStroke();
  fill(cheekColor);
  ellipse(130, 180, 40, 30); // 왼쪽 볼
  ellipse(270, 180, 40, 30); // 오른쪽 볼
  stroke(0);
  // 입 - 클릭에 따라 모양 바뀜
  let mouthHeight = mouthOpen ? 40 : 5; 
  fill(255, 224, 189);
  arc(200, 200, 50, mouthHeight, 0, PI);

  // 몸통
  fill(50, 50, 50);
  beginShape();
  vertex(165, 280);
  vertex(30, 338);
  vertex(30, 500);
  vertex(370, 500);
  vertex(370, 338);
  vertex(235, 280);
  endShape(CLOSE);

  // 옷 목 부분
  fill(255, 224, 189);
  arc(200, 277, 70, 50, 0, PI);

  // 머리카락
  fill(0);
  arc(200, hair, 150, 150, PI, 0);

  // 눈 흰자
  fill(255);
  stroke(0);
  strokeWeight(1);
  ellipse(160, 150, 30, 15);
  ellipse(240, 150, 30, 15);

  // 동공 위치 제한용 함수
  function limit(val, base) {
    return constrain(val, base - pupilMoveRange, base + pupilMoveRange);
  }

  // 동공 위치 제한
  leftPupilX = limit(leftPupilX, 160);
  rightPupilX = limit(rightPupilX, 240);
  leftPupilY = limit(leftPupilY, 150);
  rightPupilY = limit(rightPupilY, 150);

  // 동공 그리기
  fill(0);
  ellipse(leftPupilX, leftPupilY, 15, 15);
  ellipse(rightPupilX, rightPupilY, 15, 15);

  // 눈썹
  strokeWeight(3);
  noFill();
  arc(160, 123, 30, 10, PI, 0);
  arc(240, 123, 30, 10, PI, 0);

  // 안경 테두리
  strokeWeight(3);
  ellipse(160, 150, 60, 40);
  ellipse(240, 150, 60, 40);

  // 안경 다리
  line(130, 140, 125, 130);
  line(270, 140, 275, 130);

  // 안경 가운데 연결 선
  line(185, 140, 215, 140);

  // 코
  strokeWeight(2);
  noFill();
  line(200, 160, 185, 175);
  line(185, 175, 190, 180);
}

// wasd 로 눈 위치 조절  q, e로 볼 색 변경 space로 머리카락이동 o로 저장
function keyPressed() {
  if (key === 'a') { // 왼쪽
    leftPupilX = max(160 - pupilMoveRange, leftPupilX - 6);
    rightPupilX = max(240 - pupilMoveRange, rightPupilX - 6);
  } else if (key === 'd') {  // 오른쪽
    leftPupilX = min(160 + pupilMoveRange, leftPupilX + 6);
    rightPupilX = min(240 + pupilMoveRange, rightPupilX + 6);
  } else if (key === 'w') {  // 위
    leftPupilY = max(150 - pupilMoveRange, leftPupilY - 6);
    rightPupilY = max(150 - pupilMoveRange, rightPupilY - 6);
  } else if (key === 's') {  // 아래
    leftPupilY = min(150 + pupilMoveRange, leftPupilY + 6);
    rightPupilY = min(150 + pupilMoveRange, rightPupilY + 6);
  } else if (key === 'q' || key === 'Q') { // 볼 빨갛게
    cheekColor = color(255, 100, 100, 150);
  } else if (key === 'e' || key === 'E') { // 볼 원래색
    cheekColor = color(255, 224, 189, 150);
  } else if (key === ' ') {
    hair = constrain(hair - 10, 10, 108);
  } if (key === 'o') {
   saveGif('mySketch', 10,10);
  }
}

// 마우스 클릭
function mousePressed() {
  mouthOpen = !mouthOpen;
}