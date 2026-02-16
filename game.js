const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let birdImg = new Image();
birdImg.src = "bird.png";

let gameOverImg = new Image();
gameOverImg.src = "gameover.png";

let bird = {
    x: 80,
    y: 200,
    width: 60,
    height: 60,
    gravity: 0.6,
    lift: -10,
    velocity: 0
};

let pipes = [];
let running = false;

document.addEventListener("keydown", e=>{
    if(e.code === "Space") bird.velocity = bird.lift;
});

canvas.addEventListener("click", ()=>{
    bird.velocity = bird.lift;
});

function startGame(){
    document.getElementById("menu").style.display = "none";
    canvas.style.display = "block";
    running = true;
    bird.y = 200;
    pipes = [];
    loop();
}

function drawCenteredGameOver(){
    ctx.fillStyle = "rgba(0,0,0,0.4)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    let w = 220;
    let h = 220;
    ctx.drawImage(
        gameOverImg,
        canvas.width/2 - w/2,
        canvas.height/2 - h/2,
        w,
        h
    );

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Game Over 😭", canvas.width/2, canvas.height/2 + 140);
}

function loop(){
    if(!running) return;

    ctx.clearRect(0,0,canvas.width,canvas.height);

    // bird physics
    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    ctx.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);

    // pipes
    if(Math.random() < 0.02){
        pipes.push({
            x: canvas.width,
            gap: 140,
            top: Math.random()*200
        });
    }

    ctx.fillStyle = "#ff4da6";
    ctx.font = "14px Arial";
    ctx.textAlign = "left";

    pipes.forEach(p=>{
        p.x -= 2;

        ctx.fillRect(p.x, 0, 50, p.top);
        ctx.fillRect(p.x, p.top + p.gap, 50, canvas.height);

        ctx.fillStyle = "white";
        ctx.fillText("Accounts", p.x - 5, p.top - 5);
        ctx.fillText("Applied Maths", p.x - 15, p.top + p.gap + 20);
        ctx.fillStyle = "#ff4da6";

        // collision
        if(
            bird.x < p.x + 50 &&
            bird.x + bird.width > p.x &&
            (bird.y < p.top || bird.y + bird.height > p.top + p.gap)
        ){
            running = false;
            drawCenteredGameOver();
        }
    });

    requestAnimationFrame(loop);
}