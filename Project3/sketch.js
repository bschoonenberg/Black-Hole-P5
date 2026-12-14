let particles = [];
let auraType = 1;
let auraSpeed = 1;
let auraSize = 1;
let auraIntensity = 1;

let fireSound;
let lightningSound;
let waterSound;
let windSound;
let currentSound;

function preload() {
    fireSound = loadSound("assets/fire.mp3");
    lightningSound = loadSound("assets/lightning.mp3");
    waterSound = loadSound("assets/water.mp3");
    windSound = loadSound("assets/wind.mp3");
}


function setup() {
    let canvas = createCanvas(600,600);
    canvas.parent("canvas-container");

    //create 300 particles with random position/speed/size
    for(let i = 0; i < 300; i++) {
        particles.push({
            x: random(200, 400),
            y: random(150, 450),
            speed: random(1, 3),
            size: random(2, 6),
        });
    }
}

function draw() {
    background(10);

    //save original attributes
    let oldSpeed = auraSpeed;
    let oldSize = auraSize;
    let oldIntensity = auraIntensity;

    //increase aura attributes when holding spacebar
    if (keyIsDown(32)) {
        auraSpeed *= 2;
        auraSize *= 1.5;
        auraIntensity = min(auraIntensity * 2, 3);
    }

    //draw chosen element
     if (auraType === 1) {
        drawFire();
    }

    if (auraType === 2) {
        drawLightning();
    }

    if (auraType === 3) {
        drawWater();
    }

    if (auraType === 4) {
        drawWind();
    }
    
    //shake character when holding spacebar
    if (keyIsDown(32)) {
        drawChar(width/2 + random(-3, 3), height/2 + random(-3, 3));
    } else {
        drawChar(width/2, height/2);
    }

    //restore original attributes
    auraSpeed = oldSpeed;
    auraSize = oldSize;
    auraIntensity = oldIntensity;
}

//draw character in ready stance
function drawChar(x, y,) {
    push();
    translate(x, y);

    stroke(255);
    strokeWeight(5);
    noFill();

    //head
    ellipse(10, -100, 50, 50);

    //body
    line(10, -75, -10, 30);

    //arms
    line(5, -50, 50, -40);
    line(50, -40, 100, -65);

    line(5, -50, -45, -15);
    line(-45, -15, -20, 5);

    //legs
    line(-10, 30, 45, 65);
    line(45, 65, 30, 130);

    line(-10, 30, -55, 80);
    line(-55, 80, -90, 130);

    pop();
}

//draw fire particles
function drawFire() {
    noStroke();

    //orange glow
    drawingContext.shadowBlur = 20 * auraIntensity;
    drawingContext.shadowColor = "orange";

    //adjust number of particles based on intensity
    for(let i = 0; i < 100 * auraIntensity; i++) {
        let p = particles[i];

        fill(255, random(50, 200), 0, 180);

        //adjust particle spread based on size
        let x = width/2 + (p.x - width/2) * auraSize;
        ellipse(x, p.y, p.size * auraSize);

        //move particles upward
        p.y -= p.speed * auraSpeed;

        //reset particles
        if(p.y < 150) {
            p.y = 450;
            p.x = random(200, 400);
        }
    }
}

//switch between elements using 1-2-3-4 keys
function keyPressed() {
    if (key === '1'){
        auraType = 1;
        auraSound();
    }

    if (key === '2') {
        auraType = 2;
        auraSound();
    }

    if (key === '3') {
        auraType = 3;
        auraSound();
    }

    if (key === '4') {
        auraType = 4;
        auraSound();
    }
}

//draw randomized lightning bolts
function drawLightning() {
    stroke(180, 180, 20);
    strokeWeight(2 * auraSize);

    drawingContext.shadowBlur = 20 * auraIntensity;
    drawingContext.shadowColor = "yellow";

    //adjust number of lightning bolts based on intensity
    for(let i = 0; i < 3 * auraIntensity; i++) {
        let x = width/2 + random(-100, 100) * auraSize;
        let y = random(130, 200);

        //create zigzag shape
        for(let j = 0; j < 10; j++) {
            let x2 = x + random(-10, 10);
            let y2 = y + random(20, 25);

            line(x, y, x2, y2);

            x = x2;
            y = y2;
        }
    }
}

//draw rotating water particles
function drawWater() {
    noStroke();

    drawingContext.shadowBlur = 20 * auraIntensity;
    drawingContext.shadowColor = "deepskyblue";

    //create 5 layers of water
    for(let i = 0; i < 5; i++) {

        for (let j = 0; j < 30 * auraIntensity; j++) {
            //rotate particles over time
            let angle = frameCount * 0.03 * auraSpeed + j * 0.08;

            //create circular movement using sin/cos
            let x = width/2 + cos(angle +i) * 100 * auraSize;
            let y = 180 + i * 60 + sin(angle +i) * 25 * auraSize;

            fill(40, 160, 255, 150);
            ellipse(x, y, 8, 8);
        }
    }
}

//draw rotating wind arcs
function drawWind() {
    noFill();
    stroke(230, 230, 230, 230);
    strokeWeight(2);

    drawingContext.shadowBlur = 20 * auraIntensity;
    drawingContext.shadowColor = "white";

    for (let i = 0; i < 8 * auraIntensity; i++) {
        let angle = frameCount * 0.04 * auraSpeed + i;

        //adjust spacing between arcs
        let x = width/2;
        let y = 160 + i * (40 / auraIntensity);

        arc(x, y, 220 * auraSize, 50 * auraSize, angle, angle + PI);
    }
}

//play sound for chosen element
function auraSound() {
    userStartAudio();

    //stops previous sound
    if (currentSound) {
        currentSound.stop();
    }

    //choose sound based on current element
    if (auraType === 1) {
        currentSound = fireSound;
    }

    if (auraType === 2) {
        currentSound = lightningSound;
    }

    if (auraType === 3) {
        currentSound = waterSound;
    }

    if (auraType === 4) {
        currentSound = windSound;
    }

    //loop sound
    currentSound.loop();
    currentSound.setVolume(0.3);
}

