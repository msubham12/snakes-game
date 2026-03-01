import { useState, useEffect } from "react";

const GRID_SIZE = 20;
const INITIAL_SNAKE = [[10, 10]];

function getRandomFood() {
  return [
    Math.floor(Math.random() * GRID_SIZE),
    Math.floor(Math.random() * GRID_SIZE),
  ];
}

function App() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState([0, 1]);
  const [food, setFood] = useState(getRandomFood());
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(200);
  const [gameStatus, setGameStatus] = useState("start");

  const startGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection([0, 1]);
    setFood(getRandomFood());
    setScore(0);
    setSpeed(200);
    setGameStatus("playing");
  };

  const endGame = () => {
    setGameStatus("gameover");
  };

  // 🔥 Movement Logic
  useEffect(() => {
    if (gameStatus !== "playing") return;

    const interval = setInterval(() => {
      setSnake((prevSnake) => {
        const newSnake = [...prevSnake];
        const head = newSnake[newSnake.length - 1];

        const newHead = [
          head[0] + direction[0],
          head[1] + direction[1],
        ];

        // Wall collision
        if (
          newHead[0] < 0 ||
          newHead[0] >= GRID_SIZE ||
          newHead[1] < 0 ||
          newHead[1] >= GRID_SIZE
        ) {
          endGame();
          return prevSnake;
        }

        // Self collision
        if (
          newSnake.some(
            (segment) =>
              segment[0] === newHead[0] &&
              segment[1] === newHead[1]
          )
        ) {
          endGame();
          return prevSnake;
        }

        newSnake.push(newHead);

        // Eating food
        if (newHead[0] === food[0] && newHead[1] === food[1]) {
          setFood(getRandomFood());
          setScore((prev) => prev + 1);
          setSpeed((prev) => Math.max(prev - 10, 80)); // 🔥 increase speed
        } else {
          newSnake.shift();
        }

        return newSnake;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [direction, food, gameStatus, speed]);

  // Controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameStatus !== "playing") return;

      switch (e.key) {
        case "ArrowUp":
          if (direction[0] !== 1) setDirection([-1, 0]);
          break;
        case "ArrowDown":
          if (direction[0] !== -1) setDirection([1, 0]);
          break;
        case "ArrowLeft":
          if (direction[1] !== 1) setDirection([0, -1]);
          break;
        case "ArrowRight":
          if (direction[1] !== -1) setDirection([0, 1]);
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction, gameStatus]);

  const cells = [];

  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      const isSnake = snake.some(
        (segment) => segment[0] === row && segment[1] === col
      );

      const isFood = food[0] === row && food[1] === col;

      cells.push(
        <div
          key={`${row}-${col}`}
          style={{
            width: 20,
            height: 20,
            backgroundColor: isSnake
              ? "#2ecc71"
              : isFood
              ? "#e74c3c"
              : "#111",
            border: "1px solid #222",
          }}
        />
      );
    }
  }

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "40px",
        color: "white",
        backgroundColor: "#000",
        minHeight: "100vh",
      }}
    >
      <h1>Snake Game</h1>

      {gameStatus === "start" && (
        <button onClick={startGame}>Start Game</button>
      )}

      {gameStatus === "gameover" && (
        <>
          <h2>Game Over</h2>
          <h3>Score: {score}</h3>
          <button onClick={startGame}>Restart</button>
        </>
      )}

      {gameStatus === "playing" && (
        <>
          <h2>Score: {score}</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${GRID_SIZE}, 20px)`,
              width: GRID_SIZE * 20,
              margin: "20px auto",
            }}
          >
            {cells}
          </div>
        </>
      )}
    </div>
  );
}

export default App;