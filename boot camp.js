button = []
function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(222);
  fill (0)
  ellipse(mouseX, mouseY, 50, 50)
  for (let i = 0; i <3; i++){
    let x = 50 + (i * 30);
    let y = height - 20;
    ellipse(x, y, 20, 20);
  } 
  
}
//h