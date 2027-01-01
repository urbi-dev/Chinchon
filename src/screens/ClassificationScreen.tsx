import { Image, StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Button, Page } from "../components/Table";
import type { ScreenProps } from "../navigation";
import useGameStore from "../state/game-store";
import { colors, font, ui } from "../theme";

export default function ClassificationScreen({
  navigation,
}: ScreenProps<"Classification">) {
  const { name, players, gameWinnerId, gameEnded, history, round } =
    useGameStore();
  const ranking = [...players].sort((a, b) => {
    if (a.id === gameWinnerId) return -1;
    if (b.id === gameWinnerId) return 1;
    return Number(a.isEliminated) - Number(b.isEliminated) || a.score - b.score;
  });
  const chinchon = gameEnded && history.length < round;
  const home = () => navigation.popToTop();
  return (
    <Page
      title={gameEnded ? "Resultados" : "Clasificación"}
      saveOnBack={!gameEnded}
      onBack={() => {
        const { routes, index } = navigation.getState();
        if (routes[index - 1]?.name === "SavedGames") navigation.goBack();
        else home();
      }}
      subtitle={
        gameEnded
          ? name || undefined
          : history.length === 0
            ? "Todavía no hay rondas cerradas."
            : "Tras la ronda " + history.length
      }
      footer={
        <Button
          label={gameEnded ? "Volver al inicio" : "Continuar"}
          icon={gameEnded ? "home-outline" : "arrow-forward"}
          onPress={gameEnded ? home : navigation.goBack}
        />
      }
    >
      {gameEnded && (
        <View style={styles.winner}>
          {chinchon ? (
            <Image
              source={require("../../assets/brand/escalera.png")}
              style={{ width: 134, height: 107 }}
            />
          ) : (
            <Ionicons name="trophy" size={44} color={colors.gold} />
          )}
          <Text style={styles.winText}>
            {chinchon ? "¡Chinchón!" : "¡Victoria!"}
          </Text>
          <Text style={ui.name}>{ranking[0].name} gana la partida</Text>
        </View>
      )}
      <View style={ui.panel}>
        {ranking.map((p, i) => (
          <View
            key={p.id}
            style={[ui.listItem, { minHeight: 64 }, i > 0 && ui.divider]}
          >
            <Text style={[styles.position, i === 0 && { color: colors.felt }]}>
              {i + 1}
            </Text>
            <View style={ui.fill}>
              <Text
                style={[ui.name, p.isEliminated && { color: colors.muted }]}
              >
                {p.name}
              </Text>
              {p.isEliminated ? (
                <Text style={ui.small}>Eliminado</Text>
              ) : (
                p.rebuys > 0 && (
                  <Text style={ui.small}>Reenganches · {p.rebuys}</Text>
                )
              )}
            </View>
            <Text style={[ui.score, { marginLeft: 12 }]}>{p.score}</Text>
            <Text style={[ui.small, { marginLeft: 6 }]}>pts</Text>
          </View>
        ))}
      </View>
      <View style={{ marginTop: 20 }}>
        <Button
          tone="outline"
          label="Historial"
          icon="time-outline"
          onPress={() => navigation.navigate("ScoreHistory")}
        />
      </View>
    </Page>
  );
}
const styles = StyleSheet.create({
  position: {
    fontFamily: font.title,
    fontSize: 23,
    color: colors.muted,
    width: 38,
  },
  winner: { alignItems: "center", marginBottom: 18 },
  winText: { ...ui.title, color: colors.felt, fontSize: 30, marginVertical: 6 },
});
