function setup() {
    createCanvas(600,600);
}

function draw() {
    background(15);

    drawChar(width/2, height/2);
}

function drawChar(x, y) {
    push();
    translate(x, y);

    stroke(255);
    strokeWeight(5);
    noFill();

    //head
    ellipse(0, 100, 50, 50);

    //body
    line(0, 75, 0, 40);

    //arms
    line(0, 50, 55, 15);
    line(0, 50, -55, 15);

    //legs
    line(0, 40, -40, 130);
    line(0, 40, 40, 130);

    pop();
}



