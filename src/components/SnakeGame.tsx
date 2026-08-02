import React, { useState, useEffect, useCallback, useRef } from 'react';
import './SnakeGame.css';

interface Position {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Position[] = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION: Position = { x: 1, y: 0 };
const INITIAL_FOOD: Position = { x: 15, y: 10 };
const GAME_SPEED = 130;
const HIGH_SCORE_KEY = 'snake-high-score';

const keyToDirection: Record<string, Position> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  w: { x: 0, y: -1 },
  s: { x: 0, y: 1 },
  a: { x: -1, y: 0 },
  d: { x: 1, y: 0 },
};

const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Position>(INITIAL_FOOD);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() =>
    Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0
  );

  // Direction handling lives in refs so key presses between ticks queue up
  // instead of letting two quick presses reverse the snake into itself.
  const directionRef = useRef<Position>(INITIAL_DIRECTION);
  const directionQueueRef = useRef<Position[]>([]);

  const queueDirection = useCallback((next: Position) => {
    const queue = directionQueueRef.current;
    const last = queue.length > 0 ? queue[queue.length - 1] : directionRef.current;
    const isReverse = last.x === -next.x && last.y === -next.y;
    const isSame = last.x === next.x && last.y === next.y;
    if (!isReverse && !isSame && queue.length < 2) {
      queue.push(next);
    }
  }, []);

  const generateFood = useCallback((body: Position[]): Position => {
    let next: Position;
    do {
      next = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (body.some((seg) => seg.x === next.x && seg.y === next.y));
    return next;
  }, []);

  const scoreRef = useRef(0);
  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  const endGame = useCallback(() => {
    setIsGameOver(true);
    setHighScore((prev) => {
      const next = Math.max(prev, scoreRef.current);
      localStorage.setItem(HIGH_SCORE_KEY, String(next));
      return next;
    });
  }, []);

  const snakeRef = useRef<Position[]>(INITIAL_SNAKE);

  const resetGame = () => {
    snakeRef.current = INITIAL_SNAKE;
    setSnake(INITIAL_SNAKE);
    directionRef.current = INITIAL_DIRECTION;
    directionQueueRef.current = [];
    setFood(INITIAL_FOOD);
    setIsGameOver(false);
    setIsPaused(true);
    setScore(0);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    const queued = directionQueueRef.current.shift();
    if (queued) directionRef.current = queued;
    const dir = directionRef.current;

    const prev = snakeRef.current;
    const head = { x: prev[0].x + dir.x, y: prev[0].y + dir.y };
    const hitWall = head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE;
    // Tail moves out of the way unless we're growing, so exclude it from the check
    const body = prev.slice(0, -1);
    const hitSelf = body.some((seg) => seg.x === head.x && seg.y === head.y);

    if (hitWall || hitSelf) {
      endGame();
      return;
    }

    const next = [head, ...prev];
    if (head.x === food.x && head.y === food.y) {
      setScore((s) => s + 1);
      setFood(generateFood(next));
    } else {
      next.pop();
    }
    snakeRef.current = next;
    setSnake(next);
  }, [isGameOver, isPaused, food, generateFood, endGame]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === ' ') {
        if (isGameOver) {
          resetGame();
        } else {
          setIsPaused((p) => !p);
        }
        return;
      }
      const dir = keyToDirection[e.key];
      if (dir && !isPaused && !isGameOver) {
        queueDirection(dir);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isPaused, isGameOver, queueDirection]);

  useEffect(() => {
    const loop = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(loop);
  }, [moveSnake]);

  const handleVirtualControl = (dir: Position) => {
    if (isPaused || isGameOver) return;
    queueDirection(dir);
  };

  return (
    <div className="snake-page">
      <header className="snake-header">
        <p className="snake-kicker">
          <span className="snake-accent">~</span>/demos <span className="snake-dim">$</span> ./snake
        </p>
        <h1 className="snake-title">Snake</h1>
        <p className="snake-subtitle">
          Arrow keys or WASD to steer. Space pauses. Don't hit the walls or yourself.
        </p>
      </header>

      <div className="snake-board-wrap">
        <div className="snake-board" style={{ ['--grid-size' as string]: GRID_SIZE }}>
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = !isHead && snake.some((seg) => seg.x === x && seg.y === y);
            const isFood = food.x === x && food.y === y;
            const cls = isHead
              ? 'snake-cell snake-cell-head'
              : isBody
              ? 'snake-cell snake-cell-body'
              : isFood
              ? 'snake-cell snake-cell-food'
              : 'snake-cell';
            return <div key={i} className={cls} />;
          })}

          {(isGameOver || isPaused) && (
            <div className="snake-overlay">
              <h2 className="snake-overlay-title">{isGameOver ? 'Game over' : 'Paused'}</h2>
              <p className="snake-overlay-text">
                {isGameOver ? `Final score: ${score}` : 'Press space or hit start'}
              </p>
              <button
                className="snake-btn snake-btn-primary"
                onClick={isGameOver ? resetGame : () => setIsPaused(false)}
              >
                {isGameOver ? 'Play again' : 'Start'}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="snake-hud">
        <div className="snake-score">
          <span className="snake-score-label">score</span>
          <span className="snake-score-value">{score}</span>
        </div>
        <div className="snake-score">
          <span className="snake-score-label">high score</span>
          <span className="snake-score-value snake-accent">{highScore}</span>
        </div>
      </div>

      <div className="snake-buttons">
        <button
          className="snake-btn snake-btn-primary"
          onClick={() => (isGameOver ? resetGame() : setIsPaused((p) => !p))}
        >
          {isGameOver ? 'New game' : isPaused ? 'Start' : 'Pause'}
        </button>
        <button className="snake-btn" onClick={resetGame}>
          Reset
        </button>
      </div>

      <div className="snake-dpad" aria-label="Touch controls">
        <button className="snake-dpad-btn up" onClick={() => handleVirtualControl({ x: 0, y: -1 })}>↑</button>
        <button className="snake-dpad-btn left" onClick={() => handleVirtualControl({ x: -1, y: 0 })}>←</button>
        <button className="snake-dpad-btn right" onClick={() => handleVirtualControl({ x: 1, y: 0 })}>→</button>
        <button className="snake-dpad-btn down" onClick={() => handleVirtualControl({ x: 0, y: 1 })}>↓</button>
      </div>
    </div>
  );
};

export default SnakeGame;
