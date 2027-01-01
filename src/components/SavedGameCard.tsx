import { Pressable, StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { IconButton } from "./Table";
import { colors, font, ui } from "../theme";
import type { SavedGame } from "../types";

const names = (game: SavedGame) => game.players.map((p) => p.name).join(", ");
export const gameTitle = (game: SavedGame) => game.name || names(game);
export const gameDate = (game: SavedGame) =>
  game.updatedAt
    ? new Date(game.updatedAt).toLocaleString("es-ES", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Partida anterior";

export default function SavedGameCard({
  game,
  open,
  remove,
}: {
  game: SavedGame;
  open: () => void;
  remove: () => void;
}) {
  const winner = game.players.find((p) => p.id === game.gameWinnerId);
  const detail = winner
    ? "Gana " +
      winner.name +
      (game.history.length < game.round
        ? " · ¡Chinchón!"
        : " · " + winner.score + " puntos")
    : "Ronda " + game.round + " · Límite de " + game.scoreLimit + " puntos";
  return (
    <View style={[ui.panel, { marginTop: 12 }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          (game.gameEnded ? "Ver resultados de " : "Retomar ") +
          gameTitle(game) +
          ", " +
          detail +
          ", " +
          gameDate(game)
        }
        onPress={open}
        style={({ pressed }) => [
          styles.card,
          pressed && { backgroundColor: colors.tint },
        ]}
      >
        <View style={ui.fill}>
          <Text style={ui.name} numberOfLines={2}>
            {gameTitle(game)}
          </Text>
          {!!game.name && (
            <Text style={ui.small} numberOfLines={2}>
              {names(game)}
            </Text>
          )}
          <Text style={styles.detail}>{detail}</Text>
        </View>
        <View
          style={[
            styles.open,
            game.gameEnded && { backgroundColor: colors.gold },
          ]}
        >
          <Ionicons
            name={game.gameEnded ? "trophy" : "play"}
            color={colors.deep}
            size={20}
          />
        </View>
      </Pressable>
      <View style={styles.bottom}>
        <Ionicons name="time-outline" size={16} color={colors.muted} />
        <Text style={[ui.small, ui.fill, { marginLeft: 6 }]}>
          {gameDate(game)}
        </Text>
        <IconButton
          label={"Eliminar " + gameTitle(game)}
          icon="trash-outline"
          onPress={remove}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { ...ui.row, padding: 16 },
  detail: {
    ...ui.small,
    fontFamily: font.bold,
    color: colors.felt,
    marginTop: 8,
  },
  open: {
    width: 44,
    height: 44,
    marginLeft: 12,
    borderRadius: 22,
    backgroundColor: colors.tint,
    alignItems: "center",
    justifyContent: "center",
  },
  bottom: {
    ...ui.row,
    ...ui.divider,
    paddingLeft: 16,
    paddingRight: 6,
    paddingVertical: 4,
  },
});
