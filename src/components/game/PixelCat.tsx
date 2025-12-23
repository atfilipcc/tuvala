"use client";

import { useState, useEffect, useCallback, useRef } from "react";

type Direction = "down" | "up" | "left" | "right";
type Character = "samuel" | "luna";
type GameState = "inactive" | "selecting" | "playing" | "pong";

interface Position {
  x: number;
  y: number;
}

interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

// Pong game constants
const PONG_WIDTH = 500;
const PONG_HEIGHT = 350;
const PADDLE_WIDTH = 12;
const PADDLE_HEIGHT = 70;
const BALL_SIZE = 12;
const BALL_SPEED = 5;
const PADDLE_SPEED = 6;
const AI_SPEED = 4;

// Sprite paths for Samuel (Maine Coon cat) and Luna (Keeshond dog)
const SPRITE_PATHS = {
  samuel: {
    down: "/sprites/samuel-down.png",
    up: "/sprites/samuel-up.png",
    left: "/sprites/samuel-left.png",
    right: "/sprites/samuel-right.png",
  },
  luna: {
    down: "/sprites/luna-down.png",
    up: "/sprites/luna-up.png",
    left: "/sprites/luna-left.png",
    right: "/sprites/luna-right.png",
  },
};

// Sprite display size
const SPRITE_SIZE = 96;

export function PixelCat() {
  const [gameState, setGameState] = useState<GameState>("inactive");
  const [character, setCharacter] = useState<Character>("samuel");
  const [position, setPosition] = useState<Position>({ x: 100, y: 100 });
  const [direction, setDirection] = useState<Direction>("down");
  const [isMoving, setIsMoving] = useState(false);
  const [walkFrame, setWalkFrame] = useState(0);
  const [idleFrame, setIdleFrame] = useState(0);
  const [keysPressed, setKeysPressed] = useState<Set<string>>(new Set());

  // Pong game state
  const [playerPaddle, setPlayerPaddle] = useState(
    PONG_HEIGHT / 2 - PADDLE_HEIGHT / 2
  );
  const [aiPaddle, setAiPaddle] = useState(PONG_HEIGHT / 2 - PADDLE_HEIGHT / 2);
  const [ball, setBall] = useState<Ball>({
    x: PONG_WIDTH / 2,
    y: PONG_HEIGHT / 2,
    vx: BALL_SPEED,
    vy: 0,
  });
  const [pongScore, setPongScore] = useState({ player: 0, ai: 0 });
  const [pongStarted, setPongStarted] = useState(false);
  const pongKeysRef = useRef<Set<string>>(new Set());
  const ballRef = useRef<Ball>({
    x: PONG_WIDTH / 2,
    y: PONG_HEIGHT / 2,
    vx: BALL_SPEED,
    vy: 0,
  });
  const playerPaddleRef = useRef(PONG_HEIGHT / 2 - PADDLE_HEIGHT / 2);
  const aiPaddleRef = useRef(PONG_HEIGHT / 2 - PADDLE_HEIGHT / 2);

  const SPEED = 7;
  const SCROLL_MARGIN = 100;

  // Reset pong game
  const resetPong = useCallback(() => {
    const startDir = Math.random() > 0.5 ? 1 : -1;
    setPlayerPaddle(PONG_HEIGHT / 2 - PADDLE_HEIGHT / 2);
    setAiPaddle(PONG_HEIGHT / 2 - PADDLE_HEIGHT / 2);
    setBall({
      x: PONG_WIDTH / 2,
      y: PONG_HEIGHT / 2,
      vx: BALL_SPEED * startDir,
      vy: (Math.random() - 0.5) * 4,
    });
    ballRef.current = {
      x: PONG_WIDTH / 2,
      y: PONG_HEIGHT / 2,
      vx: BALL_SPEED * startDir,
      vy: (Math.random() - 0.5) * 4,
    };
    playerPaddleRef.current = PONG_HEIGHT / 2 - PADDLE_HEIGHT / 2;
    aiPaddleRef.current = PONG_HEIGHT / 2 - PADDLE_HEIGHT / 2;
    setPongStarted(false);
  }, []);

  const resetPongBall = useCallback((scoredOnPlayer: boolean) => {
    const dir = scoredOnPlayer ? -1 : 1;
    ballRef.current = {
      x: PONG_WIDTH / 2,
      y: PONG_HEIGHT / 2,
      vx: BALL_SPEED * dir,
      vy: (Math.random() - 0.5) * 4,
    };
    setBall(ballRef.current);
  }, []);

  // Toggle game mode with 'G' key
  useEffect(() => {
    const handleToggle = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "g" && !e.metaKey && !e.ctrlKey) {
        setGameState((prev) => {
          if (prev === "inactive") return "selecting";
          if (prev === "selecting") return "inactive";
          if (prev === "playing") return "inactive";
          if (prev === "pong") return "playing";
          return "inactive";
        });
      }
      // Press F to enter Pong while playing
      // if (e.key.toLowerCase() === "f" && gameState === "playing") {
      //   setGameState("pong");
      //   resetPong();
      //   setPongScore({ player: 0, ai: 0 });
      // }
    };
    window.addEventListener("keydown", handleToggle);
    return () => window.removeEventListener("keydown", handleToggle);
  }, [gameState, resetPong]);

  // Pong key handlers
  useEffect(() => {
    if (gameState !== "pong") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (["w", "s", "ArrowUp", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        pongKeysRef.current.add(e.key.toLowerCase());
      }
      if (e.code === "Space" && !pongStarted) {
        setPongStarted(true);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      pongKeysRef.current.delete(e.key.toLowerCase());
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [gameState, pongStarted]);

  // Pong game loop
  useEffect(() => {
    if (gameState !== "pong") return;

    const gameLoop = setInterval(() => {
      // Move player paddle
      const keys = pongKeysRef.current;
      if (keys.has("w") || keys.has("arrowup")) {
        playerPaddleRef.current = Math.max(
          0,
          playerPaddleRef.current - PADDLE_SPEED
        );
      }
      if (keys.has("s") || keys.has("arrowdown")) {
        playerPaddleRef.current = Math.min(
          PONG_HEIGHT - PADDLE_HEIGHT,
          playerPaddleRef.current + PADDLE_SPEED
        );
      }
      setPlayerPaddle(playerPaddleRef.current);

      if (!pongStarted) return;

      // Move ball
      ballRef.current.x += ballRef.current.vx;
      ballRef.current.y += ballRef.current.vy;

      // Ball collision with top/bottom walls
      if (
        ballRef.current.y <= 0 ||
        ballRef.current.y >= PONG_HEIGHT - BALL_SIZE
      ) {
        ballRef.current.vy *= -1;
        ballRef.current.y = Math.max(
          0,
          Math.min(PONG_HEIGHT - BALL_SIZE, ballRef.current.y)
        );
      }

      // Ball collision with player paddle (right side)
      if (
        ballRef.current.x + BALL_SIZE >= PONG_WIDTH - PADDLE_WIDTH - 20 &&
        ballRef.current.x <= PONG_WIDTH - 20 &&
        ballRef.current.y + BALL_SIZE >= playerPaddleRef.current &&
        ballRef.current.y <= playerPaddleRef.current + PADDLE_HEIGHT &&
        ballRef.current.vx > 0
      ) {
        ballRef.current.vx *= -1.05; // Speed up slightly
        const hitPos =
          (ballRef.current.y - playerPaddleRef.current) / PADDLE_HEIGHT;
        ballRef.current.vy = (hitPos - 0.5) * 8;
        ballRef.current.x = PONG_WIDTH - PADDLE_WIDTH - 20 - BALL_SIZE;
      }

      // Ball collision with AI paddle (left side)
      if (
        ballRef.current.x <= PADDLE_WIDTH + 20 &&
        ballRef.current.x >= 20 &&
        ballRef.current.y + BALL_SIZE >= aiPaddleRef.current &&
        ballRef.current.y <= aiPaddleRef.current + PADDLE_HEIGHT &&
        ballRef.current.vx < 0
      ) {
        ballRef.current.vx *= -1.05;
        const hitPos =
          (ballRef.current.y - aiPaddleRef.current) / PADDLE_HEIGHT;
        ballRef.current.vy = (hitPos - 0.5) * 8;
        ballRef.current.x = PADDLE_WIDTH + 20;
      }

      // AI movement
      const aiCenter = aiPaddleRef.current + PADDLE_HEIGHT / 2;
      const ballCenter = ballRef.current.y + BALL_SIZE / 2;
      if (aiCenter < ballCenter - 10) {
        aiPaddleRef.current = Math.min(
          PONG_HEIGHT - PADDLE_HEIGHT,
          aiPaddleRef.current + AI_SPEED
        );
      } else if (aiCenter > ballCenter + 10) {
        aiPaddleRef.current = Math.max(0, aiPaddleRef.current - AI_SPEED);
      }
      setAiPaddle(aiPaddleRef.current);

      // Scoring
      if (ballRef.current.x < 0) {
        setPongScore((s) => ({ ...s, player: s.player + 1 }));
        resetPongBall(false);
      } else if (ballRef.current.x > PONG_WIDTH) {
        setPongScore((s) => ({ ...s, ai: s.ai + 1 }));
        resetPongBall(true);
      }

      setBall({ ...ballRef.current });
    }, 1000 / 60);

    return () => clearInterval(gameLoop);
  }, [gameState, pongStarted, resetPongBall]);

  // Handle key presses
  useEffect(() => {
    if (gameState !== "playing") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        [
          "w",
          "a",
          "s",
          "d",
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
        ].includes(e.key)
      ) {
        e.preventDefault();
        setKeysPressed((prev) => new Set(prev).add(e.key.toLowerCase()));
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      setKeysPressed((prev) => {
        const next = new Set(prev);
        next.delete(e.key.toLowerCase());
        return next;
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [gameState]);

  // Movement logic with page scrolling
  const move = useCallback(() => {
    if (keysPressed.size === 0) {
      setIsMoving(false);
      return;
    }

    setIsMoving(true);
    let dx = 0;
    let dy = 0;

    if (keysPressed.has("w") || keysPressed.has("arrowup")) {
      dy -= SPEED;
      setDirection("up");
    }
    if (keysPressed.has("s") || keysPressed.has("arrowdown")) {
      dy += SPEED;
      setDirection("down");
    }
    if (keysPressed.has("a") || keysPressed.has("arrowleft")) {
      dx -= SPEED;
      setDirection("left");
    }
    if (keysPressed.has("d") || keysPressed.has("arrowright")) {
      dx += SPEED;
      setDirection("right");
    }

    setPosition((prev) => {
      // Calculate new viewport position
      let newX = prev.x + dx;
      let newY = prev.y + dy;

      // Check if we should scroll instead of stopping at edge
      const maxScrollX =
        document.documentElement.scrollWidth - window.innerWidth;
      const maxScrollY =
        document.documentElement.scrollHeight - window.innerHeight;

      // At left edge, try to scroll left
      if (newX < SCROLL_MARGIN && dx < 0 && window.scrollX > 0) {
        window.scrollBy({ left: dx, top: 0, behavior: "instant" });
      }
      // At right edge, try to scroll right
      if (
        newX > window.innerWidth - SPRITE_SIZE - SCROLL_MARGIN &&
        dx > 0 &&
        window.scrollX < maxScrollX
      ) {
        window.scrollBy({ left: dx, top: 0, behavior: "instant" });
      }
      // At top edge, try to scroll up
      if (newY < SCROLL_MARGIN && dy < 0 && window.scrollY > 0) {
        window.scrollBy({ left: 0, top: dy, behavior: "instant" });
      }
      // At bottom edge, try to scroll down
      if (
        newY > window.innerHeight - SPRITE_SIZE - SCROLL_MARGIN &&
        dy > 0 &&
        window.scrollY < maxScrollY
      ) {
        window.scrollBy({ left: 0, top: dy, behavior: "instant" });
      }

      // Clamp position to viewport
      newX = Math.max(0, Math.min(window.innerWidth - SPRITE_SIZE, newX));
      newY = Math.max(0, Math.min(window.innerHeight - SPRITE_SIZE, newY));

      return { x: newX, y: newY };
    });
  }, [keysPressed]);

  // Game loop
  useEffect(() => {
    if (gameState !== "playing") return;
    const gameLoop = setInterval(move, 1000 / 60);
    return () => clearInterval(gameLoop);
  }, [gameState, move]);

  // Walk animation loop (fast)
  useEffect(() => {
    if (gameState !== "playing" || !isMoving) return;
    const animLoop = setInterval(() => {
      setWalkFrame((prev) => (prev + 1) % 2);
    }, 120);
    return () => clearInterval(animLoop);
  }, [gameState, isMoving]);

  // Idle animation loop (slower, 8 frames) - runs during selection and when idle
  useEffect(() => {
    if (gameState === "inactive") return;
    if (gameState === "playing" && isMoving) return;
    const idleLoop = setInterval(() => {
      setIdleFrame((prev) => (prev + 1) % 8);
    }, 400);
    return () => clearInterval(idleLoop);
  }, [gameState, isMoving]);

  const selectCharacter = (char: Character) => {
    setCharacter(char);
    setGameState("playing");
  };

  if (gameState === "inactive") {
    return (
      <div className="fixed bottom-4 left-4 z-[9999] text-xs text-foreground-muted opacity-50 hover:opacity-100 transition-opacity">
        Press{" "}
        <kbd className="px-1.5 py-0.5 bg-background-secondary rounded border border-border text-[10px]">
          G
        </kbd>{" "}
        for pet mode
      </div>
    );
  }

  if (gameState === "selecting") {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
        <div className="bg-background border border-border rounded-xl p-6 shadow-2xl">
          <h2 className="font-playfair text-xl text-center mb-4 text-foreground">
            Choose your companion
          </h2>
          <div className="flex gap-6">
            <button
              onClick={() => selectCharacter("samuel")}
              className="flex flex-col items-center p-4 rounded-lg border-2 border-transparent hover:border-accent hover:bg-accent/10 transition-all"
            >
              <div
                className="w-20 h-20 mb-2 flex items-center justify-center"
                style={{ imageRendering: "pixelated" }}
              >
                <CatSprite
                  direction="down"
                  walkFrame={0}
                  idleFrame={idleFrame}
                  isMoving={false}
                />
              </div>
              <span className="font-medium text-foreground">Samuel</span>
              <span className="text-xs text-foreground-muted">Maine Coon</span>
            </button>
            <button
              onClick={() => selectCharacter("luna")}
              className="flex flex-col items-center p-4 rounded-lg border-2 border-transparent hover:border-accent hover:bg-accent/10 transition-all"
            >
              <div
                className="w-20 h-20 mb-2 flex items-center justify-center"
                style={{ imageRendering: "pixelated" }}
              >
                <DogSprite
                  direction="down"
                  walkFrame={0}
                  idleFrame={idleFrame}
                  isMoving={false}
                />
              </div>
              <span className="font-medium text-foreground">Luna</span>
              <span className="text-xs text-foreground-muted">Keeshond</span>
            </button>
          </div>
          <p className="text-center text-xs text-foreground-muted mt-4">
            Press G to cancel
          </p>
        </div>
      </div>
    );
  }

  // Pong mini-game
  if (gameState === "pong") {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80">
        <div className="relative">
          {/* Game container */}
          <div
            className="relative overflow-hidden rounded-xl border-4 border-accent/50"
            style={{
              width: PONG_WIDTH,
              height: PONG_HEIGHT,
              background: "linear-gradient(180deg, #0a0a12 0%, #1a1a25 100%)",
            }}
          >
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 border-l-2 border-dashed border-white/20" />

            {/* Score display */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-12 font-bold text-3xl text-white/80">
              <span>{pongScore.ai}</span>
              <span>{pongScore.player}</span>
            </div>

            {/* AI Paddle (left) - opponent's colors */}
            <div
              className="absolute"
              style={{
                left: 20,
                top: aiPaddle,
                width: PADDLE_WIDTH,
                height: PADDLE_HEIGHT,
                background:
                  character === "samuel"
                    ? "linear-gradient(90deg, #6a6a6a, #9a9a9a, #6a6a6a)" // Luna colors
                    : "linear-gradient(90deg, #4a4038, #6b5f54, #4a4038)", // Samuel colors
                borderRadius: 4,
                boxShadow:
                  character === "samuel"
                    ? "0 0 10px rgba(154, 154, 154, 0.5)"
                    : "0 0 10px rgba(107, 95, 84, 0.5)",
              }}
            />

            {/* Player Paddle (right) - player's colors */}
            <div
              className="absolute"
              style={{
                right: 20,
                top: playerPaddle,
                width: PADDLE_WIDTH,
                height: PADDLE_HEIGHT,
                background:
                  character === "samuel"
                    ? "linear-gradient(90deg, #4a4038, #6b5f54, #4a4038)" // Samuel colors
                    : "linear-gradient(90deg, #6a6a6a, #9a9a9a, #6a6a6a)", // Luna colors
                borderRadius: 4,
                boxShadow:
                  character === "samuel"
                    ? "0 0 10px rgba(107, 95, 84, 0.5)"
                    : "0 0 10px rgba(154, 154, 154, 0.5)",
              }}
            />

            {/* Ball */}
            <div
              className="absolute rounded-full"
              style={{
                left: ball.x,
                top: ball.y,
                width: BALL_SIZE,
                height: BALL_SIZE,
                background: "radial-gradient(circle at 30% 30%, #fff, #ccc)",
                boxShadow: "0 0 15px rgba(255, 255, 255, 0.8)",
              }}
            />

            {/* AI (opponent) on left paddle */}
            <div
              className="absolute pointer-events-none"
              style={{
                left: 20 - 18,
                top: aiPaddle + PADDLE_HEIGHT / 2 - 24,
                width: 48,
                height: 48,
                imageRendering: "pixelated",
              }}
            >
              {character === "samuel" ? (
                <DogSprite
                  direction="right"
                  walkFrame={0}
                  idleFrame={idleFrame}
                  isMoving={false}
                />
              ) : (
                <CatSprite
                  direction="right"
                  walkFrame={0}
                  idleFrame={idleFrame}
                  isMoving={false}
                />
              )}
            </div>
            {/* Player on right paddle */}
            <div
              className="absolute pointer-events-none"
              style={{
                right: 20 - 18,
                top: playerPaddle + PADDLE_HEIGHT / 2 - 24,
                width: 48,
                height: 48,
                imageRendering: "pixelated",
              }}
            >
              {character === "samuel" ? (
                <CatSprite
                  direction="left"
                  walkFrame={0}
                  idleFrame={idleFrame}
                  isMoving={false}
                />
              ) : (
                <DogSprite
                  direction="left"
                  walkFrame={0}
                  idleFrame={idleFrame}
                  isMoving={false}
                />
              )}
            </div>

            {/* Start prompt */}
            {!pongStarted && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center bg-black/60 px-8 py-4 rounded-lg">
                  <p className="text-white text-xl font-medium mb-2">
                    Pet Pong
                  </p>
                  <p className="text-white/60 text-xs mb-2">
                    {character === "samuel"
                      ? "Samuel vs Luna"
                      : "Luna vs Samuel"}
                  </p>
                  <p className="text-white/70 text-sm">Press SPACE to start!</p>
                  <p className="text-white/50 text-xs mt-2">
                    W/S or ↑/↓ to move
                  </p>
                </div>
              </div>
            )}

            {/* Win condition */}
            {(pongScore.player >= 5 || pongScore.ai >= 5) && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                <div className="text-center">
                  <p className="text-white text-2xl font-bold mb-2">
                    {pongScore.player >= 5
                      ? `${character === "samuel" ? "Samuel" : "Luna"} Wins!`
                      : `${character === "samuel" ? "Luna" : "Samuel"} Wins!`}
                  </p>
                  <p className="text-white/70 text-sm mt-4">Press G to exit</p>
                </div>
              </div>
            )}
          </div>

          {/* Instructions */}
          <div className="mt-4 text-center text-foreground-muted text-sm">
            <p>W/S or ↑/↓ to move • First to 5 wins • G to exit</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="fixed top-4 left-4 z-[9999] bg-background/90 backdrop-blur-sm border border-border rounded-lg p-3 text-sm">
        <div className="font-medium text-accent mb-1">
          {character === "samuel" ? "🐱 Samuel" : "🐕 Luna"}
        </div>
        <div className="text-foreground-muted text-xs">
          WASD / Arrows to move
          {/* <br />
          Press F for Pong */}
          <br />
          Press G to exit
        </div>
      </div>

      <div
        className="fixed z-[9998] pointer-events-none"
        style={{
          left: position.x,
          top: position.y,
          width: SPRITE_SIZE,
          height: SPRITE_SIZE,
          imageRendering: "pixelated",
        }}
      >
        {character === "samuel" ? (
          <CatSprite
            direction={direction}
            walkFrame={walkFrame}
            idleFrame={idleFrame}
            isMoving={isMoving}
          />
        ) : (
          <DogSprite
            direction={direction}
            walkFrame={walkFrame}
            idleFrame={idleFrame}
            isMoving={isMoving}
          />
        )}
      </div>
    </>
  );
}

interface SpriteProps {
  direction: Direction;
  walkFrame: number;
  idleFrame: number;
  isMoving: boolean;
}

// Samuel - Maine Coon sprite using PNG images
function CatSprite({ direction }: SpriteProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={SPRITE_PATHS.samuel[direction]}
      alt="Samuel the cat"
      style={{
        width: `${SPRITE_SIZE}px`,
        height: `${SPRITE_SIZE}px`,
        minWidth: `${SPRITE_SIZE}px`,
        minHeight: `${SPRITE_SIZE}px`,
        imageRendering: "pixelated",
        display: "block",
      }}
    />
  );
}

// Luna - Keeshond sprite using PNG images
function DogSprite({ direction }: SpriteProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={SPRITE_PATHS.luna[direction]}
      alt="Luna the dog"
      style={{
        width: `${SPRITE_SIZE}px`,
        height: `${SPRITE_SIZE}px`,
        minWidth: `${SPRITE_SIZE}px`,
        minHeight: `${SPRITE_SIZE}px`,
        imageRendering: "pixelated",
        display: "block",
      }}
    />
  );
}
