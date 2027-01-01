import AsyncStorage from "@react-native-async-storage/async-storage";
import type { GameState, SavedGame } from "../types";

const prefix = "chinchon:game:";
const isGameKey = (key: string) =>
  key === "chinchon-game" || key.startsWith(prefix);

export function newGameId() {
  return prefix + Date.now() + "-" + Math.random().toString(36).slice(2);
}

// Solo los datos de la partida pasan entre AsyncStorage y el store.
export function snapshot(game: GameState): GameState {
  return {
    name: game.name ?? "",
    players: game.players,
    rebuyLimit: game.rebuyLimit,
    scoreLimit: game.scoreLimit,
    round: game.round,
    history: game.history,
    currentRoundScores: game.currentRoundScores,
    gameWinnerId: game.gameWinnerId,
    gameEnded: game.gameEnded,
  };
}

function parseGame(id: string, raw: string): SavedGame {
  const game: GameState & { updatedAt?: number } = JSON.parse(raw);
  if (
    (game.name !== undefined && typeof game.name !== "string") ||
    !Array.isArray(game.players) ||
    game.players.length < 2 ||
    !game.players.every(
      (p) =>
        typeof p?.id === "string" &&
        typeof p.name === "string" &&
        Number.isFinite(p.score) &&
        Number.isInteger(p.rebuys) &&
        typeof p.isEliminated === "boolean" &&
        Number.isFinite(game.currentRoundScores?.[p.id]),
    ) ||
    !Number.isInteger(game.round) ||
    game.round < 1 ||
    !Number.isFinite(game.scoreLimit) ||
    !(game.rebuyLimit === null || Number.isInteger(game.rebuyLimit)) ||
    typeof game.gameEnded !== "boolean" ||
    (game.gameEnded
      ? !game.players.some((p) => p.id === game.gameWinnerId)
      : game.gameWinnerId !== null) ||
    !Array.isArray(game.history) ||
    !game.history.every(
      (entry) =>
        Number.isInteger(entry?.round) &&
        game.players.every((p) => Number.isFinite(entry.scores?.[p.id])),
    )
  ) {
    throw new Error("Partida no válida");
  }
  const updatedAt = game.updatedAt ?? 0;
  return {
    ...snapshot(game),
    id,
    updatedAt: Number.isFinite(updatedAt) ? updatedAt : 0,
  };
}

// Una lectura o un borrado nunca deben adelantarse al último guardado.
let pending = Promise.resolve();
function enqueue(operation: () => Promise<void>) {
  const result = pending.then(operation);
  pending = result.catch(() => {});
  return result;
}

export function saveGame(id: string, game: GameState) {
  const data = JSON.stringify({ ...snapshot(game), updatedAt: Date.now() });
  return enqueue(() => AsyncStorage.setItem(id, data));
}

export function deleteGame(id: string) {
  if (!isGameKey(id)) throw new Error("Identificador de partida no válido");
  return enqueue(() => AsyncStorage.removeItem(id));
}

export async function listGames() {
  await pending;
  const keys = (await AsyncStorage.getAllKeys()).filter(isGameKey);
  const items = keys.length ? await AsyncStorage.getMany(keys) : {};
  const games: SavedGame[] = [];
  let unreadable = 0;
  for (const [id, raw] of Object.entries(items)) {
    if (raw === null) continue;
    try {
      games.push(parseGame(id, raw));
    } catch {
      unreadable++;
    }
  }
  games.sort((a, b) => b.updatedAt - a.updatedAt);
  return { games, unreadable };
}
