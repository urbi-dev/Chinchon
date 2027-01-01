import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Avatar, Button, IconButton, Page } from "../components/Table";
import SaveGuard from "../components/SaveGuard";
import ScoreModal from "../components/ScoreModal";
import type { ScreenProps } from "../navigation";
import useGameStore from "../state/game-store";
import { colors, delta, scoreColor, ui } from "../theme";
import type { Player } from "../types";

export default function GameScreen({ navigation }: ScreenProps<"Game">) {
  const {
    name,
    players,
    currentRoundScores,
    updateRoundScore,
    nextRound,
    round,
    chinchonWin,
    gameEnded,
    rebuyLimit,
    scoreLimit,
  } = useGameStore();
  const { width, height } = useWindowDimensions();
  const [selected, select] = useState<Player | null>(null);
  const standings = () => navigation.navigate("Classification");
  const advance = () => {
    if (!gameEnded) nextRound();
    standings();
  };
  return (
    <Page
      saveOnBack={!gameEnded}
      title={"Ronda " + round}
      subtitle={
        gameEnded
          ? "Partida terminada"
          : (name ? name + " · " : "") +
            "Límite de " +
            scoreLimit +
            " puntos  ·  Reenganches " +
            (rebuyLimit ?? "∞")
      }
      right={
        <View style={ui.row}>
          <IconButton
            icon="time-outline"
            label="Historial"
            onPress={() => navigation.navigate("ScoreHistory")}
          />
          <View style={{ marginLeft: 8 }}>
            <IconButton
              icon="trophy-outline"
              label="Clasificación"
              onPress={standings}
            />
          </View>
        </View>
      }
      onBack={navigation.goBack}
      footer={
        <Button
          label={gameEnded ? "Ver resultados" : "Siguiente ronda"}
          icon={gameEnded ? "trophy-outline" : "arrow-forward"}
          onPress={advance}
        />
      }
    >
      <SaveGuard />
      <View style={[ui.row, { marginBottom: 10, paddingHorizontal: 14 }]}>
        <Text style={[styles.column, ui.fill]}>Jugador</Text>
        <Text style={[styles.column, styles.total]}>Total</Text>
        <Text style={[styles.column, styles.round]}>Ronda</Text>
      </View>
      <View style={ui.panel}>
        {players.map((p, i) => {
          const score = currentRoundScores[p.id] ?? 0;
          const disabled = gameEnded || p.isEliminated;
          return (
            <Pressable
              key={p.id}
              accessibilityRole="button"
              accessibilityLabel={
                p.name +
                ", total " +
                p.score +
                (p.isEliminated
                  ? ", eliminado"
                  : gameEnded
                    ? ""
                    : ", ronda " + score)
              }
              disabled={disabled}
              style={({ pressed }) => [
                ui.listItem,
                i > 0 && ui.divider,
                pressed && { backgroundColor: colors.tint },
                p.isEliminated && { opacity: 0.7 },
              ]}
              onPress={() => select(p)}
            >
              {width >= 360 && <Avatar name={p.name} index={i} />}
              <View style={ui.fill}>
                <Text style={ui.name}>{p.name}</Text>
                {p.isEliminated ? (
                  <Text style={ui.small}>Eliminado</Text>
                ) : (
                  p.rebuys > 0 && (
                    <Text style={ui.small}>Reeng. {p.rebuys}</Text>
                  )
                )}
              </View>
              <Text style={[ui.score, styles.total]}>{p.score}</Text>
              <View style={[styles.round, styles.edit]}>
                <Text
                  style={[ui.score, { fontSize: 17, color: scoreColor(score) }]}
                >
                  {disabled ? "—" : delta(score)}
                </Text>
                {!disabled && (
                  <Ionicons
                    name="pencil"
                    size={14}
                    color={colors.muted}
                    style={{ marginLeft: 5 }}
                  />
                )}
              </View>
            </Pressable>
          );
        })}
      </View>
      {!gameEnded && height >= 620 && (
        <Text style={[ui.body, { textAlign: "center", marginTop: 16 }]}>
          Toca un jugador para anotar sus puntos.
        </Text>
      )}
      {selected && (
        <ScoreModal
          player={selected}
          roundScore={currentRoundScores[selected.id] ?? 0}
          onClose={() => select(null)}
          onSave={(amount) => {
            updateRoundScore(selected.id, amount);
            select(null);
          }}
          onChinchon={() => {
            chinchonWin(selected.id);
            select(null);
            standings();
          }}
        />
      )}
    </Page>
  );
}
const styles = StyleSheet.create({
  column: { ...ui.label, letterSpacing: 1, fontSize: 11 },
  total: { width: 58, textAlign: "center" },
  round: { width: 74, textAlign: "center" },
  edit: {
    ...ui.row,
    minHeight: 42,
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: colors.tint,
  },
});
