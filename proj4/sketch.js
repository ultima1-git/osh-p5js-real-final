function setup() {
  createCanvas(600, 400);
  angleMode(DEGREES);
  colorMode(HSB, 360, 100, 100);
  rectMode(CORNER);
}

function draw() {
  background(0, 0, 100); 

  let t = millis() / 1000;
  let rotationSpeed = 90;
  const centerX = 120;
  const centerY = 200;

  // 바닥
  stroke(0);
  strokeWeight(20);
  line(0, 400, 600, 400);

  // 풍차 몸통 - 색상 극적으로 변화
  let bodyHue = (t * 360 * 2) % 360;
  fill(bodyHue, 80, 80);
  stroke(0);
  strokeWeight(2);
  rect(120, 320, 120, 145);

  // 풍차 아치 - 색상 변화
  let arcHue = (360 - (t * 480)) % 360;
  fill(arcHue, 90, 70);
  arc(centerX, centerY + 48, 120, 160, 180, 360);

  // 풍차 중심 - 크기와 색 변화
  let centerHue = (t * 300) % 360;
  fill(centerHue, 90, 90);
  noStroke();
  let centerSize = 8 + 40 * sin(t * 10);
  circle(centerX, centerY, centerSize);
  stroke(0);

  // 풍차 날개 - 회전 및 흔들림
  push();
  translate(centerX, centerY);
  let shakeAngle = 100 * sin(t * 12);
  let rot = (frameCount * rotationSpeed / 60) % 360;
  rotate(rot + shakeAngle);
  let wingLength = 120 + 30 * cos(t * 7);
  fill((bodyHue + 180) % 360, 95, 95);
  quad(0, 0, wingLength * 0.5, wingLength * 0.25, wingLength, 0, wingLength * 0.5, -wingLength * 0.25);
  rotate(180);
  quad(0, 0, wingLength * 0.5, wingLength * 0.25, wingLength, 0, wingLength * 0.5, -wingLength * 0.25);
  pop();

  // 집 지붕 - 온화한 색상 변화
  let roofHueBase = (t * 180) % 360;
  let roofHue = (roofHueBase + 90) % 360;
  let roofSat = map(sin(t), -1, 1, 50, 80);
  let roofBright = map(cos(t * 0.9), -1, 1, 65, 85);
  fill(roofHue, roofSat, roofBright);
  stroke(0);
  strokeWeight(1);
  triangle(310, 185, 590, 185, 450, 80);

  // 집 몸통 - 온화한 색상 변화 + 크기 변화
  let houseHue = (roofHueBase + 180) % 360;
  let houseSat = map(sin(t * 1.2), -1, 1, 50, 80);
  let houseBright = map(cos(t * 1.5), -1, 1, 55, 75);
  fill(houseHue, houseSat, houseBright);
  rectMode(CENTER);
  let houseWidth = 170 + 500 * sin(t * 2);
  let houseHeight = 210 + 90 * cos(t * 1.7);
  rect(450, 290, houseWidth, houseHeight);

  // 태양 - 깜빡임 효과
  noStroke();
  let sunBright = map(sin(t * 15), -1, 1, 150, 255);
  fill(0, 100, sunBright);
  circle(600, 0, 100);
  stroke(0);

  // 창문 - 파랑 색상 밝기 변화
  let blueSat = map(sin(t * 10), -1, 1, 50, 100);
  let blueBright = map(cos(t * 8), -1, 1, 60, 100);
  stroke(210, blueSat, blueBright);
  fill(255);
  circle(450, 260, 80);
  line(410, 260, 490, 260);
  line(450, 220, 450, 300);

  // 집 문 - 색상과 밝기 강도 변화
  let doorHue = (t * 360) % 360;
  let doorBright = map(sin(t * 9), -1, 1, 140, 255);
  fill(doorHue, 90, doorBright);
  stroke(120, 100, 40);
  rectMode(CORNER);
  rect(425, 320, 50, 70);
  fill(150);
  circle(465, 350, 5);

  // 풍차 문 - 크기와 색상 변화
  let windDoorSize = 50 + 100 * sin(t * 8);
  fill(doorHue, 90, doorBright);
  rectMode(CENTER);
  rect(centerX, 360, windDoorSize, 70);
  fill(100);
  circle(centerX + 15, 360, 5 + 30 * sin(t * 12));
  
  
}
function keyPressed() {
 if (key === 's') {
 saveGif('마이 스케치 최종', 5);
 }
}