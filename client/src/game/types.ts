// Design reminder: Margem de Voo combina mecânicas claras de arcade com a leveza tátil de uma folha de caderno ilustrada.

export type GameMode = "ready" | "playing" | "gameover";

export type GameSnapshot = {
  mode: GameMode;
  score: number;
  best: number;
};

export type GameUIBridge = (snapshot: GameSnapshot) => void;

export const WORLD_WIDTH = 16;
export const PIPE_WIDTH = 1.62;
