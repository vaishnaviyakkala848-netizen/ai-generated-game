import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GRID_SIZE, INITIAL_SPEED } from '../constants';
import { Trophy, Play, RotateCcw, Pause } from 'lucide-react';

interface SnakeGameProps {
  onScoreUpdate: (score: number) => void;
  accentColor: string;
}

export default function SnakeGame({ onScoreUpdate, accentColor }: SnakeGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(true);
  const [highScore, setHighScore] = useState(0);
  
  const snakeRef = useRef([{ x: 10, y: 10 }]);
  const foodRef = useRef({ x: 5, y: 5 });
  const directionRef = useRef({ x: 1, y: 0 });
  const nextDirectionRef = useRef({ x: 1, y: 0 });
  const lastUpdateRef = useRef(0);
  const gameLoopRef = useRef<number>(0);

  const spawnFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      // Don't spawn on snake
      if (!snakeRef.current.some(segment => segment.x === newFood?.x && segment.y === newFood?.y)) {
        break;
      }
    }
    foodRef.current = newFood;
  }, []);

  const resetGame = () => {
    snakeRef.current = [{ x: 10, y: 10 }];
    directionRef.current = { x: 1, y: 0 };
    nextDirectionRef.current = { x: 1, y: 0 };
    setScore(0);
    onScoreUpdate(0);
    setGameOver(false);
    setPaused(false);
    spawnFood();
  };

  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        if (directionRef.current.y === 0) nextDirectionRef.current = { x: 0, y: -1 };
        break;
      case 'ArrowDown':
        if (directionRef.current.y === 0) nextDirectionRef.current = { x: 0, y: 1 };
        break;
      case 'ArrowLeft':
        if (directionRef.current.x === 0) nextDirectionRef.current = { x: -1, y: 0 };
        break;
      case 'ArrowRight':
        if (directionRef.current.x === 0) nextDirectionRef.current = { x: 1, y: 0 };
        break;
      case ' ':
        setPaused(p => !p);
        break;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  const update = useCallback((timestamp: number) => {
    if (paused || gameOver) return;

    if (timestamp - lastUpdateRef.current > INITIAL_SPEED) {
      lastUpdateRef.current = timestamp;
      directionRef.current = nextDirectionRef.current;

      const head = { ...snakeRef.current[0] };
      head.x += directionRef.current.x;
      head.y += directionRef.current.y;

      // Check walls
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameOver(true);
        return;
      }

      // Check self
      if (snakeRef.current.some(segment => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        return;
      }

      const newSnake = [head, ...snakeRef.current];

      // Check food
      if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
        setScore(s => {
          const newScore = s + 10;
          onScoreUpdate(newScore);
          if (newScore > highScore) setHighScore(newScore);
          return newScore;
        });
        spawnFood();
      } else {
        newSnake.pop();
      }

      snakeRef.current = newSnake;
    }

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Draw
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Grid lines (subtle)
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 0.5;
        for (let i = 0; i <= GRID_SIZE; i++) {
          ctx.beginPath();
          ctx.moveTo(i * (canvas.width / GRID_SIZE), 0);
          ctx.lineTo(i * (canvas.width / GRID_SIZE), canvas.height);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, i * (canvas.width / GRID_SIZE));
          ctx.lineTo(canvas.width, i * (canvas.width / GRID_SIZE));
          ctx.stroke();
        }

        const cellSize = canvas.width / GRID_SIZE;

        // Food
        ctx.shadowBlur = 15;
        ctx.shadowColor = accentColor === 'fuchsia' ? '#d946ef' : accentColor === 'cyan' ? '#06b6d4' : '#84cc16';
        ctx.fillStyle = ctx.shadowColor;
        ctx.beginPath();
        ctx.arc(
          foodRef.current.x * cellSize + cellSize / 2,
          foodRef.current.y * cellSize + cellSize / 2,
          cellSize / 3,
          0,
          Math.PI * 2
        );
        ctx.fill();

        // Snake
        ctx.shadowBlur = 10;
        snakeRef.current.forEach((segment, i) => {
          ctx.fillStyle = i === 0 ? '#ffffff' : ctx.shadowColor;
          ctx.fillRect(
            segment.x * cellSize + 1,
            segment.y * cellSize + 1,
            cellSize - 2,
            cellSize - 2
          );
        });
      }
    }

    gameLoopRef.current = requestAnimationFrame(update);
  }, [paused, gameOver, spawnFood, onScoreUpdate, accentColor, highScore]);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(gameLoopRef.current);
  }, [update]);

  return (
    <div className="w-full max-w-[480px] space-y-8 flex flex-col items-center z-20">
      <div className="relative p-1 bg-gradient-to-br from-fuchsia-500 via-transparent to-[#00ffff] border-2 border-white/5">
        <div className="bg-black overflow-hidden relative group">
          <canvas
            ref={canvasRef}
            width={440}
            height={440}
            className="w-full aspect-square block bg-black"
          />

          <AnimatePresence>
            {(gameOver || paused) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-20"
              >
                {gameOver ? (
                  <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="space-y-4">
                    <h3 className="text-5xl font-black text-rose-500 glitch-text italic uppercase">SIGNAL_LOST</h3>
                    <p className="text-white/40 font-mono text-[10px] tracking-[0.5em] uppercase">Re-establishing neural link...</p>
                    <button
                      onClick={resetGame}
                      className="mt-4 px-10 py-3 bg-rose-500 text-white font-black hover:bg-rose-600 transition-all uppercase italic text-sm border-2 border-white/20 shadow-[0_0_20px_rgba(244,63,94,0.4)]"
                    >
                      [ REBOOT ]
                    </button>
                  </motion.div>
                ) : (
                  <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="space-y-6">
                    <h3 className="text-5xl font-black text-[#00ffff]/20 italic uppercase tracking-widest">IDLE_STATE</h3>
                    <button
                      onClick={() => setPaused(false)}
                      className="px-10 py-3 bg-[#00ffff] text-black font-black hover:bg-white transition-all uppercase italic text-sm shadow-[0_0_20px_rgba(0,255,255,0.4)]"
                    >
                      [ EXECUTE ]
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex gap-24 font-pixel">
        <div className="text-center group">
          <p className="text-[14px] font-bold text-[#00ffff]/40 uppercase tracking-[0.3em] mb-2 group-hover:text-fuchsia-500 transition-colors">SIGNAL_STRENGTH</p>
          <p className="text-5xl font-bold text-[#00ffff] tabular-nums glitch-text">{score.toLocaleString().padStart(6, '0')}</p>
        </div>
        <div className="text-center group">
          <p className="text-[14px] font-bold text-white/20 uppercase tracking-[0.3em] mb-2 group-hover:text-cyan-400 transition-colors">MAX_CAPACITY</p>
          <p className="text-5xl font-bold text-fuchsia-500 tabular-nums opacity-60">{highScore.toLocaleString().padStart(6, '0')}</p>
        </div>
      </div>
    </div>
  );
}
