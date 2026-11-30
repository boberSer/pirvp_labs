const startBTN = document.getElementById("startBTN");
const startForm = document.getElementById("startForm");
const startDisplay = document.getElementById("startDisplay");
const startInput = document.getElementById("startInput");
const game = document.querySelector("#game");
const end = document.querySelector("#end");
const username = document.querySelector("#username");
const timer = document.querySelector("#timer");
const counts = document.querySelector("#counts");
const gameGrid = document.querySelector("#gameGrid");
const gameField = document.querySelector("#gameField");
const sound = document.querySelector("#sound");

const breakBrick = new Audio("audio/da-eto-ne-ia.mp3");
breakBrick.volume = 0.1;
const endSound = new Audio("audio/freddy-beatbox.mp3");
endSound.volume = 0.1;
const playBrickSound = () => {
    breakBrick.currentTime = 0
    breakBrick.play();

    setTimeout(() => {
        breakBrick.pause();
    }, 1500);
};
startInput.addEventListener("input", (e) => {
    if (e.target.value.length > 0) {
        startBTN.disabled = false;
    }
})

const disableSound = () => {
    sound.innerHTML = "Звук отключен!"
    breakBrick.volume = 0;
    endSound.volume = 0;
}

const enableSound = () => {
    sound.innerHTML = "Звук включен!"
    breakBrick.volume = 0.1;
    endSound.volume = 0.1;
}

const mockPlayers = [
    { name: "Alex", score: 30, time: "01:40" },
    { name: "Masha", score: 24, time: "02:15" },
    { name: "Dima", score: 12, time: "03:05" },
];

let isTester = false;
let ended = false
let paused = false

let time = {
    m1: 0,
    m2: 5,
    s1: 0,
    s2: 0,
}
let timerId = null;

const startTimer = () => {
    clearInterval(timerId);
    timer.innerHTML = `${time.m1}${time.m2}:${time.s1}${time.s2}`;
    timerId = setInterval(() => {
        if (ended || paused || isTester) return
        time.s2--
        if (time.s2 < 0) {
            time.s1 -= 1
            time.s2 = 9
        }
        if (time.s1 < 0) {
            time.m2 -= 1
            time.s1 = 5
        }
        if (time.m2 < 0) {
            time.m1 -= 1
            time.m2 = 9
        }
        timer.innerHTML = `${time.m1}${time.m2}:${time.s1}${time.s2}`;
        if (time.s1 <= 0 && time.s2 <= 0 && time.m1 <= 0 && time.m2 <= 0) endGame()
    }, 1000)
}

const renderUsername = () => {
    if (isTester) {
        localStorage.setItem("role", 'TEST')
        localStorage.setItem("username", startInput.value);
        username.innerHTML = `ТЕСТИРОВЩИК: ${localStorage.getItem("username")}`;
    } else {
        localStorage.setItem("role", 'USER')
        localStorage.setItem("username", startInput.value);
        username.textContent = localStorage.getItem("username");
    }
}

let counter = 0
const renderCounter = (i) => {
    counts.innerHTML = counter || i
}

const renderBricksField = () => {
    for (let i = 1; i < 33; i++) {
        const article = document.createElement("article");
        article.setAttribute("id", i);
        article.setAttribute("class", "brick");
        if (i <= 8) {
            article.classList.add("color-1");
        } else if (i <= 16) {
            article.classList.add("color-2");
        } else if (i <= 24) {
            article.classList.add("color-3");
        } else {
            article.classList.add("color-4");
        }
        gameGrid.appendChild(article);
    }
}

const renderGameHeader = () => {
    renderUsername()
    startTimer()
    renderCounter(0)
}

const renderPlayer = () => {
    const player = document.createElement("div");
    player.classList.add("player");
    player.setAttribute("id", "player");
    gameField.appendChild(player);
}

const renderBall = () => {
    const ball = document.createElement("div");
    const player = document.querySelector("#player");

    ballX = player.offsetLeft + player.offsetWidth / 2 - ball.offsetWidth / 2;
    ballY = player.offsetTop - ball.offsetHeight / 2;

    ball.classList.add("ball");
    ball.setAttribute("id", "ball");
    gameField.appendChild(ball);
}

const renderGameField = () => {
    renderBricksField()
    renderPlayer()
    renderBall()
}

const renderGame = () => {
    renderGameHeader()
    renderGameField()
}

const isColliding = (rectA, rectB) =>
    rectA.left < rectB.right &&
    rectA.right > rectB.left &&
    rectA.top < rectB.bottom &&
    rectA.bottom > rectB.top;

let playerX = 0
let baseLeft = null
let isLeft = false
let isRight = false
let playerVX = 0
let ac = 1.5
let maxSpeed = 10
const movePlayer = () => {
    const player = document.querySelector("#player");
    if (baseLeft === null) {
        baseLeft = player.getBoundingClientRect().left;
    }

    if (isLeft) playerVX -= ac;
    else if (isRight) playerVX += ac;
    else playerVX *= 0.85;

    if (Math.abs(playerVX) < 0.1) playerVX = 0;
    playerVX = Math.max(-maxSpeed, Math.min(playerVX, maxSpeed));

    const gridRect = gameGrid.getBoundingClientRect();
    const minLimit = -(baseLeft - gridRect.left);
    const maxLimit = gridRect.right - player.offsetWidth - baseLeft;

    playerX += playerVX;
    playerX = Math.max(minLimit, Math.min(playerX, maxLimit));

    if (playerX === minLimit || playerX === maxLimit) playerVX = 0;

    player.style.transform = `translateX(${playerX}px)`;
};

let ballX = null;
let ballY = null;
let ballDX = 4;
let ballDY = -4;
const moveBall = () => {
    const ball = document.querySelector("#ball");

    const trail = document.createElement("div");
    trail.classList.add("ball-trail");
    trail.style.left = ballX + "px";
    trail.style.top = ballY + "px";
    gameField.appendChild(trail);
    requestAnimationFrame(() => {
        trail.style.transform = "scale(0.2)";
        trail.style.opacity = "0";
    });
    setTimeout(() => trail.remove(), 200);

    ballX += ballDX;
    ballY += ballDY;
    ball.style.left = ballX + "px";
    ball.style.top  = ballY + "px";
}

const endGame = () => {
    ended = true;
    clearInterval(timerId);
    timerId = null;
    breakBrick.pause()
    endSound.play();
    game.classList.remove("flex");
    game.classList.add("none");
    end.classList.add("flex");
    end.classList.remove("none");
    const currentPlayer = {
        name: `${localStorage.getItem("username")} (Вы)`,
        score: counter,
        time: `${time.m1}${time.m2}:${time.s1}${time.s2}`,
    };

    const leaderboard = [...mockPlayers, currentPlayer]
        .sort((a, b) => b.score - a.score);

    const tbody = document.querySelector("#leaderboard tbody");
    tbody.innerHTML += leaderboard
        .map((player, index) => `                                                                                                                                                                                              
            <tr>                                                                                                                                                                                                                 
                <td>${index + 1}</td>                                                                                                                                                                                            
                <td>${player.name}</td>                                                                                                                                                                                          
                <td>${player.score}</td>                                                                                                                                                                                         
                <td>${player.time}</td>                                                                                                                                                                                          
            </tr>                                                                                                                                                                                                                
        `)
        .join("");
}

const checkPlayerCollision = () => {
    const ball = document.querySelector("#ball");
    const player = document.querySelector("#player");
    if (!ball || !player) return;

    const ballRect = ball.getBoundingClientRect();
    const playerRect = player.getBoundingClientRect();

    if (isColliding(ballRect, playerRect) && ballDY > 0) {
        ballDY = -ballDY;
    }
};

const checkWallCollision = () => {
    const ball = document.querySelector("#ball")

    const ballRect = ball.getBoundingClientRect()
    const wallRect = gameField.getBoundingClientRect()


    if (ballRect.left <= wallRect.left || ballRect.right >= wallRect.right) ballDX = -ballDX
    if (ballRect.top <= wallRect.top) ballDY = -ballDY
    if(isTester) {
        if (ballRect.bottom >= wallRect.bottom) ballDY = -ballDY
    } else {
        if (ballRect.bottom >= wallRect.bottom) endGame()
    }
}

const checkBrickCollision = () => {
    const ball = document.querySelector("#ball");
    const bricks = document.querySelectorAll(".brick");

    const ballRect = ball.getBoundingClientRect();

    for (let brick of bricks) {
        const brickRect = brick.getBoundingClientRect();
        if(brick.style.visibility === "hidden") continue

        if (
            ballRect.top <= brickRect.bottom &&
            ballRect.right >= brickRect.left &&
            ballRect.left <= brickRect.right &&
            ballRect.bottom >= brickRect.top
        ) {
            ballDY = -ballDY;
            brick.style.visibility = "hidden"
            playBrickSound()
            counter++
            renderCounter(counter)
            if(counter === 32) endGame();
            break;
        }

    }

}

document.addEventListener("keydown", (event) => {
    switch (event.key) {
        case "ArrowLeft":
            isLeft = true;
            break
        case "ArrowRight":
            isRight = true;
            break
    }
});
document.addEventListener("keyup", (event) => {
    switch (event.key) {
        case "ArrowLeft":
            isLeft = false;
            break
        case "ArrowRight":
            isRight = false;
            break
    }
});

const loop = () => {
    if (ended || paused) return

    moveBall()
    movePlayer()
    checkPlayerCollision()
    checkWallCollision()
    checkBrickCollision()

    requestAnimationFrame(loop);
}

const startGame = () => {
    startDisplay.classList.remove("flex")
    startDisplay.classList.add("none")
    game.classList.remove("none")
    game.classList.add("flex")

    ended = false

    isTester = startInput.value === "terter";
    const speeds = [-4, -3, -2, 2, 3, 4];
    ballDX = speeds[Math.floor(Math.random() * speeds.length)];
    ballDY = -4;
    requestAnimationFrame(loop)

    renderGame()
}

startForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (startInput.value.length > 0) {
        startGame();
    }
});

const pauseGame = () => {
    paused = !paused;
    if (!paused && !ended) {
        requestAnimationFrame(loop);
    }
}

document.addEventListener("keydown", (event) => {
    switch (event.key) {
        case "Space":
            pauseGame()
            break;
    }
})

const resetGame = () => {
    end.classList.remove("flex");
    end.classList.add("none");
    endSound.pause();
    counter = 0;
    paused = false;
    ended = false;
    time = { m1: 0, m2: 5, s1: 0, s2: 0 };

    playerX = 0;
    playerVX = 0;
    baseLeft = null;
    isLeft = false;
    isRight = false;

    ballDX = 4;
    ballDY = -4;

    gameGrid.innerHTML = "";
    document.querySelector("#player")?.remove();
    document.querySelector("#ball")?.remove();

    const tbody = document.querySelector("#leaderboard tbody");
    tbody.innerHTML = `
        <tr>
            <td>Место</td>
            <td>Имя</td>
            <td>Очки</td>
            <td>Оставшееся время</td>
        </tr>
    `;

    startGame();
}