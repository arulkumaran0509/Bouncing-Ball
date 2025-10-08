function getColor() {
    return Math.floor(Math.random() * 255)
}
function getPos() {
    return Math.floor(Math.random() * 200)
}
function getVel() {
    return Math.floor(Math.random() * 10) + 1 // at least speed 1
}

var balls = []
var velX = []
var velY = []
var xpos = []
var ypos = []

function create() {
    var ball = document.createElement("div");
    let x = getPos()
    let y = getPos()
    let r = getColor()
    let g = getColor()
    let b = getColor()
    let vx = getVel()
    let vy = getVel()

    ball.style.top = y + "px"
    ball.style.left = x + "px"
    ball.style.width = "50px"
    ball.style.height = "50px"
    ball.style.position = "absolute"
    ball.style.background = `rgb(${r},${g},${b})`
    ball.style.borderRadius = "50%"
    document.body.appendChild(ball)

    velX.push(vx)
    velY.push(vy)
    xpos.push(x)
    ypos.push(y)

    return ball
}

function factory(n) {
    for (let i = 0; i < n; i++) {
        balls.push(create())
    }
}

factory(5)

function move() {
    var maxW = window.innerWidth - 80 // ball size
    var maxH = window.innerHeight - 80

    for (let i = 0; i < balls.length; i++) {
        xpos[i] += velX[i]
        ypos[i] += velY[i]

        // Bounce on X
        if (xpos[i] <= 0 || xpos[i] >= maxW) {
            velX[i] = -velX[i]
        }
        // Bounce on Y
        if (ypos[i] <= 0 || ypos[i] >= maxH) {
            velY[i] = -velY[i]
        }

        balls[i].style.left = xpos[i] + "px"
        balls[i].style.top = ypos[i] + "px"
    }
}

setInterval(move, 20) 