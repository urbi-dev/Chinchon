import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { beforeEach, test } from "node:test";
import storage from "@react-native-async-storage/async-storage/jest";

// Ejecuta el store real con la implementación en memoria de AsyncStorage.
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "@react-native-async-storage/async-storage") {
      return next(specifier + "/jest", context);
    }
    if (specifier === "./saved-games") return next("./saved-games.ts", context);
    return next(specifier, context);
  },
});
const { default: store } = await import("../src/state/game-store.ts");
const { deleteGame, listGames } = await import("../src/state/saved-games.ts");
hooks.deregister();

const game = store.getState;
const initial = {
  players: ["Ana", "Luis"].map((name, i) => ({
    id: String(i),
    name,
    score: 0,
    rebuys: 0,
    isEliminated: false,
  })),
  rebuyLimit: 1,
  scoreLimit: 90,
  round: 1,
  history: [],
  currentRoundScores: { 0: 0, 1: 0 },
  gameWinnerId: null,
  gameEnded: false,
};

beforeEach(async () => {
  await storage.clear();
  game().startNewGame();
  store.setState(initial);
});

test("dos partidas del mismo nombre conservan por separado la ronda abierta y el resultado", async () => {
  await game().beginGame("Domingo");
  const first = game().gameId;
  game().updateRoundScore("0", 10);
  game().nextRound();
  game().updateRoundScore("1", -5);
  game().startNewGame();
  store.setState(initial);
  await game().beginGame("Domingo");
  const second = game().gameId;
  assert.notEqual(first, second);
  game().chinchonWin("1");

  const { games } = await listGames();
  assert.equal(games.length, 2);
  assert.equal(games.find((g) => g.id === second).gameWinnerId, "1");
  game().loadGame(games.find((g) => g.id === first));
  assert.equal(game().gameEnded, false);
  assert.equal(game().round, 2);
  assert.equal(game().players[0].score, 10);
  assert.equal(game().history[0].scores["0"], 10);
  assert.equal(game().currentRoundScores["1"], -5);
  assert.equal(game().scoreLimit, 90);
  assert.equal(game().rebuyLimit, 1);
  game().updateRoundScore("1", 1);
  await deleteGame(first);
  assert.deepEqual(
    (await listGames()).games.map((g) => g.id),
    [second],
  );
});

test("la partida anterior se conserva y un registro dañado no oculta los demás", async () => {
  await storage.setItem("chinchon-game", JSON.stringify(initial));
  await storage.setItem("chinchon:game:broken", "{");
  await storage.setItem("other", "intacto");
  await game().beginGame("Nueva");
  const { games, unreadable } = await listGames();
  assert.equal(unreadable, 1);
  assert.deepEqual(
    games.map((g) => g.name),
    ["Nueva", ""],
  );
  game().loadGame(games[1]);
  game().updateRoundScore("0", 91);
  game().nextRound();
  const result = (await listGames()).games.find(
    (g) => g.id === "chinchon-game",
  );
  assert.equal(result.gameEnded, true);
  assert.equal(result.gameWinnerId, "1");
  assert.equal(await storage.getItem("chinchon:game:broken"), "{");
  assert.equal(await storage.getItem("other"), "intacto");
});

test("los cambios fallidos se pueden reintentar sin perder los puntos", async (t) => {
  await game().beginGame("");
  const write = t.mock.method(storage, "setItem", async () => {
    throw new Error("Sin espacio");
  });
  game().updateRoundScore("0", 7);
  assert.equal((await listGames()).games[0].currentRoundScores["0"], 0);
  assert.equal(game().saveStatus, "error");
  write.mock.restore();
  assert.equal(await game().saveGame(), true);
  assert.equal(game().saveStatus, "saved");
  assert.equal((await listGames()).games[0].currentRoundScores["0"], 7);
});

test("retomar conserva los reenganches y eliminaciones tras varias escrituras seguidas", async () => {
  const extra = { ...initial.players[0], name: "Rosa", id: "2" };
  store.setState({
    players: [...initial.players, extra],
    currentRoundScores: { ...initial.currentRoundScores, 2: 0 },
  });
  await game().beginGame("Mesa de tres");
  game().updateRoundScore("0", 91);
  game().updateRoundScore("1", 10);
  game().nextRound();
  game().updateRoundScore("0", 85);
  game().nextRound();
  game().updateRoundScore("1", 3);
  const { games } = await listGames();
  game().startNewGame();
  game().loadGame(games[0]);
  assert.equal(game().players[0].rebuys, 1);
  assert.equal(game().players[0].isEliminated, true);
  assert.equal(game().round, 3);
  assert.equal(game().currentRoundScores["1"], 3);
  assert.equal(game().history.length, 2);
});
