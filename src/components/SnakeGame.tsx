import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { Trophy, RefreshCw, Zap } from 'lucide-react';

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const SPEED_MS = 150;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const lastDirection = useRef<Direction>(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      const onSnake = currentSnake.some(
        segment => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    lastDirection.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (lastDirection.current !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
        case 's':
          if (lastDirection.current !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
          if (lastDirection.current !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
          if (lastDirection.current !== 'LEFT') setDirection('RIGHT');
          break;
        case ' ':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = { ...head };

        switch (direction) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        lastDirection.current = direction;

        // Collision Check: Walls
        if (
          newHead.x < 0 || 
          newHead.x >= GRID_SIZE || 
          newHead.y < 0 || 
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Collision Check: Self
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Collision Check: Food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const next = s + 10;
            if (next > highScore) setHighScore(next);
            return next;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameLoop = setInterval(moveSnake, SPEED_MS);
    return () => clearInterval(gameLoop);
  }, [direction, food, gameOver, isPaused, generateFood, highScore]);

  // Drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = '#0a0a0f'; // Dark background matching theme deeper void
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid (Subtle)
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
       ctx.beginPath();
       ctx.moveTo(i * cellSize, 0);
       ctx.lineTo(i * cellSize, canvas.height);
       ctx.stroke();
       ctx.beginPath();
       ctx.moveTo(0, i * cellSize);
       ctx.lineTo(canvas.width, i * cellSize);
       ctx.stroke();
    }

    // Draw Food
    ctx.fillStyle = '#a855f7'; // Purple glow
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#a855f7';
    ctx.beginPath();
    ctx.arc(food.x * cellSize + cellSize/2, food.y * cellSize + cellSize/2, cellSize/2 - 4, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw Snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#ffffff' : '#22d3ee'; // White head, cyan body
      ctx.shadowBlur = isHead ? 20 : 10;
      ctx.shadowColor = isHead ? '#ffffff' : '#22d3ee';
      
      const padding = isHead ? 1 : 2;
      const r = 4; // Rounded corners for snake
      const x = segment.x * cellSize + padding;
      const y = segment.y * cellSize + padding;
      const w = cellSize - padding * 2;
      const h = cellSize - padding * 2;
      
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, [r]);
      ctx.fill();
    });

    ctx.shadowBlur = 0; // Reset for performance
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Header Info */}
      <div className="mb-6 flex gap-12 text-center">
        <div>
          <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono mb-1">Score</div>
          <div className="text-3xl font-mono text-cyan-glow font-bold leading-none">
            {score.toString().padStart(5, '0')}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono mb-1">Level</div>
          <div className="text-3xl font-mono text-purple-glow font-bold leading-none">
            {Math.floor(score / 50) + 1}
          </div>
        </div>
      </div>

      {/* Game Window */}
      <div className="relative w-[480px] h-[480px] bg-black/60 border-2 border-white/10 rounded-2xl overflow-hidden shadow-2xl group">
        {/* Internal Grids */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }} 
        />
        
        <canvas
          ref={canvasRef}
          width={480}
          height={480}
          className="block w-full h-full relative z-10"
        />

        {/* Gradient Overlay for extra glass feel */}
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 to-transparent pointer-events-none z-20" />

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center gap-8 z-30">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
            >
              <h2 className="text-4xl font-bold text-white mb-2 tracking-tighter uppercase">GAME<span className="text-purple-glow">OVER</span></h2>
              <p className="font-mono text-cyan-glow text-lg">FINAL_SCORE: {score}</p>
            </motion.div>
            <button
              onClick={resetGame}
              className="px-8 py-4 bg-white text-black font-bold text-sm rounded-full shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-105 transition-all flex items-center gap-3 uppercase"
            >
              <RefreshCw className="w-5 h-5" /> Initialize Reboot
            </button>
          </div>
        )}

        {/* Pause Overlay */}
        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-30">
             <div className="px-6 py-3 glass-panel rounded-full text-cyan-glow font-bold tracking-[0.2em] animate-pulse">
                SYSTEM_SUSPENDED
             </div>
          </div>
        )}
      </div>

      {/* Controls Legend */}
      <div className="flex gap-4">
        <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase font-bold tracking-widest text-white/40">
          WASD to Navigation
        </div>
        <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase font-bold tracking-widest text-white/40">
          Space to Pause
        </div>
      </div>
    </div>
  );
}
