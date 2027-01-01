import { create } from "zustand";
import type { GameState, Player, SavedGame } from "../types";
import { listGames, newGameId, saveGame, snapshot } from "./saved-games";

interface ChinchonGameState extends GameState {
  gameId: string | null;
  saveStatus: "saving" | "saved" | "error";
  catalog: Awaited<ReturnType<typeof listGames>> | "error" | null;
  refreshGames: () => void;
  beginGame: (name: string) => Promise<boolean>;
  addPlayer: (name: string) => void;
  removePlayer: (id: string) => void;
  updateRoundScore: (id: string, amount: number) => void;
  setRebuyLimit: (limit: number | null) => void;
  setScoreLimit: (limit: number) => void;
  nextRound: () => void;
  saveGame: () => Promise<boolean>;
  loadGame: (game: SavedGame) => void;
  startNewGame: () => void;
  chinchonWin: (winnerId: string) => void;
}

const initialGame: GameState = {
  name: "",
  players: [],
  rebuyLimit: null,
  scoreLimit: 100,
  round: 1,
  history: [],
  currentRoundScores: {},
  gameWinnerId: null,
  gameEnded: false,
};

let latestWrite: Promise<void> | undefined;
let latestRead: ReturnType<typeof listGames> | undefined;

const useGameStore = create<ChinchonGameState>((set, get) => ({
  ...initialGame,
  gameId: null,
  saveStatus: "saved",
  catalog: null,

  refreshGames: () => {
    set({ catalog: null });
    const read = listGames();
    latestRead = read;
    read.then(
      (catalog) => {
        if (latestRead === read) set({ catalog });
      },
      () => {
        if (latestRead === read) set({ catalog: "error" });
      },
    );
  },

  addPlayer: (name: string) => {
    const newPlayer: Player = {
      id: Date.now().toString(),
      name,
      score: 0,
      rebuys: 0,
      isEliminated: false,
    };
    set((state) => {
      const newPlayers = [...state.players, newPlayer];
      const newCurrentScores = {
        ...state.currentRoundScores,
        [newPlayer.id]: 0,
      };
      return { players: newPlayers, currentRoundScores: newCurrentScores };
    });
  },

  removePlayer: (id: string) => {
    set((state) => {
      const newPlayers = state.players.filter((p) => p.id !== id);
      const newCurrentScores = { ...state.currentRoundScores };
      delete newCurrentScores[id];
      return { players: newPlayers, currentRoundScores: newCurrentScores };
    });
  },

  updateRoundScore: (id: string, amount: number) => {
    set((state) => ({
      currentRoundScores: {
        ...state.currentRoundScores,
        [id]: (state.currentRoundScores[id] || 0) + amount,
      },
    }));
    get().saveGame();
  },

  setRebuyLimit: (limit: number | null) => {
    set({ rebuyLimit: limit });
  },

  setScoreLimit: (limit: number) => {
    set({ scoreLimit: limit });
  },

  nextRound: () => {
    const {
      players,
      rebuyLimit,
      history,
      currentRoundScores,
      round,
      scoreLimit,
    } = get();

    // 1. Save current round scores to history
    if (get().gameEnded) return;
    const roundHistory = { round, scores: { ...currentRoundScores } };
    const newHistory = [...history, roundHistory];

    // 2. Add round scores to total scores
    const playersWithNewTotal = players.map((p) => ({
      ...p,
      score: p.score + (currentRoundScores[p.id] || 0),
    }));

    // 3. Apply elimination and rebuy logic
    const playersInGame = playersWithNewTotal.filter((p) => !p.isEliminated);
    const playersOverLimit = playersInGame.filter((p) => p.score > scoreLimit); // Cambiado >= por >

    if (playersInGame.length - playersOverLimit.length < 2) {
      // Not enough players to continue, game ends
      const winner = playersInGame.sort((a, b) => a.score - b.score)[0];
      set({
        gameWinnerId: winner.id,
        gameEnded: true,
        players: playersWithNewTotal,
        history: newHistory,
      });
      get().saveGame();
      return;
    }

    const highestScoreUnderLimit = Math.max(
      ...playersInGame.filter((p) => p.score <= scoreLimit).map((p) => p.score) // Cambiado < por <=
    );

    const updatedPlayers = playersWithNewTotal.map((player) => {
      if (player.isEliminated) return player;

      if (player.score > scoreLimit) {
        // Cambiado >= por >
        if (rebuyLimit !== null && player.rebuys >= rebuyLimit) {
          return { ...player, isEliminated: true };
        } else {
          return {
            ...player,
            score: highestScoreUnderLimit,
            rebuys: player.rebuys + 1,
          };
        }
      }
      return player;
    });

    // 4. Reset round scores and increment round number
    const newCurrentScores = Object.keys(currentRoundScores).reduce(
      (acc, key) => ({ ...acc, [key]: 0 }),
      {}
    );

    set({
      players: updatedPlayers,
      history: newHistory,
      round: round + 1,
      currentRoundScores: newCurrentScores,
    });

    get().saveGame();
  },

  beginGame: (name) => {
    set({ gameId: newGameId(), name: name.trim() });
    return get().saveGame();
  },

  saveGame: async () => {
    const game = get();
    if (!game.gameId) return false;
    const write = saveGame(game.gameId, game);
    latestWrite = write;
    set({ saveStatus: "saving" });
    try {
      await write;
      if (latestWrite === write) set({ saveStatus: "saved" });
      return true;
    } catch {
      if (latestWrite === write) set({ saveStatus: "error" });
      return false;
    }
  },

  loadGame: (game) => {
    latestWrite = undefined;
    set({ ...snapshot(game), gameId: game.id, saveStatus: "saved" });
  },

  startNewGame: () => {
    latestWrite = undefined;
    set({ ...initialGame, gameId: null, saveStatus: "saved" });
  },

  chinchonWin: (winnerId: string) => {
    set(() => {
      return { gameWinnerId: winnerId, gameEnded: true };
    });
    get().saveGame();
  },
}));

export default useGameStore;
