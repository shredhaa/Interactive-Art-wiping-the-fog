let imgFog, imgScene;
let fogLayer;

function preload() {
  imgFog = loadImage("condensation.png");
  imgScene = loadImage("scene.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight);

  // create a layer to hold the fog
  fogLayer = createGraphics(windowWidth, windowHeight);
  fogLayer.image(imgFog, 0, 0, width, height);
}

function draw() {
  image(imgScene, 0, 0, width, height);

  // show fog layer on top
  image(fogLayer, 0, 0);

  // erase when mouse is hovering
  fogLayer.erase();
    for (let r = 40; r > 0; r -= 5) {
   map(r, 0, 40, 0, 80);
    fogLayer.ellipse(mouseX, mouseY, 90, 90); 
  }

  fogLayer.noErase();
}
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  fogLayer.resizeCanvas(windowWidth, windowHeight);
  fogLayer.image(imgFog, 0, 0, width, height);
}