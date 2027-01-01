export type Player = {
  id: string;
  name: string;
  score: number;
  rebuys: number;
  isEliminated: boolean;
};

export type GameState = {
  name: string;
  players: Player[];
  rebuyLimit: number | null; // null for infinite
  scoreLimit: number;
  round: number;
  history: { round: number; scores: Record<string, number> }[];
  currentRoundScores: Record<string, number>;
  gameWinnerId: string | null;
  gameEnded: boolean;
};

export type SavedGame = GameState & { id: string; updatedAt: number };
