import { useCallback, useState } from "react";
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
  const { loadGame, startNewGame, gameEnded } = useGameStore();
  const [saved, setSaved] = useState<boolean | "error" | null>(null);
  const [dialog, setDialog] = useState<"guide" | "replace" | "error" | null>(
    null,
  );
  const { width, height } = useWindowDimensions();
  const size = Math.max(210, Math.min(width * 0.82, height * 0.48, 430));
  useFocusEffect(
    useCallback(() => {
      let active = true;
      setSaved(null);
      loadGame()
        .then((exists) => {
          if (active) setSaved(exists);
        })
        .catch(() => {
          if (active) {
            setSaved("error");
            setDialog("error");
          }
        });
      return () => {
        active = false;
      };
    }, [loadGame]),
  );

  const close = () => setDialog(null);
  const begin = () => {
    close();
    startNewGame();
    navigation.navigate("PlayerSetup");
  };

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
            disabled={saved === null}
            onPress={() => (saved ? setDialog("replace") : begin())}
          />
          <View style={{ marginTop: 16 }}>
            <Button
              tone="outline"
              disabled={saved !== true}
              label={
                gameEnded && saved === true
                  ? "Ver resultados"
                  : "Continuar partida"
              }
              icon={gameEnded && saved === true ? "trophy-outline" : "play"}
              onPress={() =>
                navigation.navigate(gameEnded ? "Classification" : "Game")
              }
            />
          </View>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Guía rápida"
          onPress={() => setDialog("guide")}
          style={({ pressed }) => [styles.guide, pressed && { opacity: 0.65 }]}
        >
          <Ionicons name="help-circle-outline" color={colors.felt} size={21} />
          <Text style={styles.help}>Guía rápida</Text>
        </Pressable>
      </ScrollView>
      {dialog === "replace" && (
        <AppModal
          title="¿Nueva partida?"
          message="Esta acción borrará la partida guardada."
          action="Borrar y empezar"
          danger
          onConfirm={begin}
          onClose={close}
        />
      )}
      {dialog === "error" && (
        <AppModal
          title="No se pudo cargar"
          message="No se ha podido abrir la partida guardada."
          onClose={close}
          action="Entendido"
        />
      )}
      {dialog === "guide" && (
        <AppModal title="Guía rápida" onClose={close} action="Entendido">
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
