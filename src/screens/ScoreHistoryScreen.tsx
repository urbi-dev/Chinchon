import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Page } from "../components/Table";
import type { ScreenProps } from "../navigation";
import useGameStore from "../state/game-store";
import { colors, delta, font, scoreColor, ui } from "../theme";

export default function ScoreHistoryScreen({
  navigation,
}: ScreenProps<"ScoreHistory">) {
  const { players, history, gameWinnerId } = useGameStore();
  const [width, setWidth] = useState(0);
  const cell = { width: Math.max(92, (width - 76) / players.length) };
  const overflow = cell.width * players.length + 76 > width;
  return (
    <Page wide title="Historial" onBack={navigation.goBack}>
      {history.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="time-outline" color={colors.felt} size={48} />
          <Text style={[ui.name, { marginVertical: 12 }]}>
            Aún no hay rondas
          </Text>
          <Text style={[ui.body, { textAlign: "center" }]}>
            Los puntos aparecerán aquí al terminar cada ronda.
          </Text>
        </View>
      ) : (
        <>
          <View
            style={ui.panel}
            onLayout={(e) => setWidth(e.nativeEvent.layout.width - 2)}
          >
            <ScrollView horizontal>
              <View>
                <View style={styles.row}>
                  <Text style={styles.round}>Ronda</Text>
                  {players.map((p) => (
                    <Text
                      key={p.id}
                      style={[styles.name, cell, p.isEliminated && styles.out]}
                    >
                      {p.name}
                      {p.id === gameWinnerId ? " ★" : ""}
                    </Text>
                  ))}
                </View>
                <View
                  style={[
                    styles.row,
                    ui.divider,
                    { backgroundColor: colors.felt },
                  ]}
                >
                  <Text style={[styles.round, { color: colors.panel }]}>
                    Total
                  </Text>
                  {players.map((p) => (
                    <Text
                      key={p.id}
                      style={[styles.points, cell, { color: colors.panel }]}
                    >
                      {p.score}
                    </Text>
                  ))}
                </View>
                {history.map((h) => (
                  <View key={h.round} style={[styles.row, ui.divider]}>
                    <Text style={styles.round}>{h.round}</Text>
                    {players.map(({ id }) => (
                      <Text
                        key={id}
                        style={[
                          styles.points,
                          cell,
                          { color: scoreColor(h.scores[id]) },
                        ]}
                      >
                        {h.scores[id] == null ? "—" : delta(h.scores[id])}
                      </Text>
                    ))}
                  </View>
                ))}
              </View>
            </ScrollView>
          </View>
          {overflow && (
            <Text style={[ui.body, { marginTop: 12 }]}>
              Desliza la tabla para ver a todos los jugadores.
            </Text>
          )}
          {players.some((p) => p.rebuys > 0) && (
            <Text style={[ui.body, { marginTop: 12 }]}>
              El total incluye los ajustes por reenganche.
            </Text>
          )}
        </>
      )}
    </Page>
  );
}

const styles = StyleSheet.create({
  empty: { alignItems: "center", paddingVertical: 48 },
  row: { ...ui.row, minHeight: 54, paddingVertical: 12 },
  round: {
    color: colors.felt,
    fontFamily: font.bold,
    fontSize: 15,
    width: 76,
    textAlign: "center",
  },
  name: { ...ui.name, fontSize: 16, textAlign: "center", paddingHorizontal: 6 },
  out: { textDecorationLine: "line-through", color: colors.muted },
  points: { ...ui.score, textAlign: "center", fontSize: 18 },
});
