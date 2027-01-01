import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { version } from "../../package.json";
import { Brand } from "../components/Brand";
import { Button, Table } from "../components/Table";
import AppModal from "../components/AppModal";
import useGameStore from "../state/game-store";
import type { ScreenProps } from "../navigation";
import { colors, font, ui } from "../theme";

export default function HomeScreen({ navigation }: ScreenProps<"Home">) {
  const { catalog, refreshGames, startNewGame, loadGame } = useGameStore();
  useFocusEffect(refreshGames);
  const games = catalog && catalog !== "error" ? catalog.games : [];
  const recent = games.find((game) => !game.gameEnded) ?? games[0];
  const [guide, setGuide] = useState(false);
  const { width, height } = useWindowDimensions();
  const size = Math.max(
    200,
    Math.min(width * 0.82, height * (recent ? 0.4 : 0.48), 430),
  );
  return (
    <Table>
      <ScrollView
        contentContainerStyle={styles.center}
        showsVerticalScrollIndicator={false}
      >
        <Brand size={size} />
        <View style={[styles.actions, { marginTop: height < 650 ? 22 : 44 }]}>
          <Button
            label="Nueva partida"
            icon="add"
            onPress={() => {
              startNewGame();
              navigation.navigate("PlayerSetup");
            }}
          />
          {recent && (
            <View style={{ marginTop: 16 }}>
              <Button
                tone="outline"
                label={
                  recent.gameEnded ? "Ver resultados" : "Continuar partida"
                }
                icon={recent.gameEnded ? "trophy-outline" : "play"}
                onPress={() => {
                  loadGame(recent);
                  navigation.navigate(
                    recent.gameEnded ? "Classification" : "Game",
                  );
                }}
              />
            </View>
          )}
          <View style={{ marginTop: 16 }}>
            <Button
              tone="outline"
              label="Partidas guardadas"
              icon="albums-outline"
              onPress={() => navigation.navigate("SavedGames")}
            />
          </View>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Guía rápida"
          onPress={() => setGuide(true)}
          style={({ pressed }) => [styles.guide, pressed && { opacity: 0.65 }]}
        >
          <Ionicons name="help-circle-outline" color={colors.felt} size={21} />
          <Text style={styles.help}>Guía rápida</Text>
        </Pressable>
      </ScrollView>
      {guide && (
        <AppModal
          title="Guía rápida"
          onClose={() => setGuide(false)}
          action="Entendido"
        >
          <Text style={ui.name}>Prepara la mesa</Text>
          <Text style={styles.detail}>
            Añade al menos dos jugadores y elige el límite de puntos y los
            reenganches.
          </Text>
          <Text style={ui.name}>Anota cada ronda</Text>
          <Text style={styles.detail}>
            Toca un nombre, suma o resta puntos y pulsa «Guardar». Si al cerrar
            la ronda quedan menos de dos jugadores dentro del límite, gana quien
            tenga menos puntos.
          </Text>
          <Text style={ui.name}>¡Chinchón!</Text>
          <Text style={styles.detail}>
            Una escalera de siete cartas del mismo palo puede dar la victoria
            directa. Acordad cómo cuentan los comodines antes de empezar. Para
            dar la victoria, toca el nombre y elige «¡Chinchón!».
          </Text>
          <Text style={ui.name}>Guarda y retoma</Text>
          <Text style={styles.detail}>
            Cada partida se guarda automáticamente en este dispositivo.
            «Continuar partida» abre la última en curso. En «Partidas guardadas»
            puedes elegir otra o consultar los resultados anteriores.
          </Text>
          <Text style={ui.small}>Chinchón · v{version}</Text>
        </AppModal>
      )}
    </Table>
  );
}

const styles = StyleSheet.create({
  center: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
  },
  actions: { width: "86%", maxWidth: 370 },
  guide: { ...ui.row, marginTop: 16, paddingHorizontal: 14, minHeight: 48 },
  help: {
    fontFamily: font.bold,
    fontSize: 16,
    color: colors.felt,
    marginLeft: 7,
  },
  detail: { ...ui.body, marginTop: 4, marginBottom: 18 },
});
