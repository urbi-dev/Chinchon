import { useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import SavedGameCard, {
  gameDate,
  gameTitle,
} from "../components/SavedGameCard";
import AppModal from "../components/AppModal";
import { Button, Mark, Page } from "../components/Table";
import type { ScreenProps } from "../navigation";
import useGameStore from "../state/game-store";
import { deleteGame } from "../state/saved-games";
import { colors, ui } from "../theme";
import type { SavedGame } from "../types";

export default function SavedGamesScreen({
  navigation,
}: ScreenProps<"SavedGames">) {
  const { catalog, refreshGames, loadGame, startNewGame } = useGameStore();
  useFocusEffect(refreshGames);
  const [selected, setSelected] = useState<SavedGame | null>(null);
  const [deleteFailed, setDeleteFailed] = useState(false);

  async function remove() {
    if (!selected) return;
    setSelected(null);
    try {
      await deleteGame(selected.id);
      refreshGames();
    } catch {
      setDeleteFailed(true);
    }
  }

  return (
    <Page
      title="Mis partidas"
      subtitle="Guardadas en este dispositivo"
      onBack={navigation.goBack}
    >
      {catalog === "error" ? (
        <View style={styles.empty}>
          <Text style={ui.body}>No se pudieron leer las partidas.</Text>
          <Button label="Reintentar" onPress={refreshGames} />
        </View>
      ) : !catalog ? (
        <ActivityIndicator
          color={colors.felt}
          accessibilityLabel="Cargando partidas"
        />
      ) : (
        <>
          {catalog.unreadable > 0 && (
            <Text
              accessibilityRole="alert"
              style={[ui.body, { marginBottom: 16 }]}
            >
              Algunas partidas no se han podido leer. Se conservan en este
              dispositivo.
            </Text>
          )}
          {!catalog.games.length && !catalog.unreadable && (
            <View style={styles.empty}>
              <Mark size={76} />
              <Text style={[ui.name, { marginTop: 16 }]}>
                Aún no hay partidas
              </Text>
              <Text
                style={[ui.body, { textAlign: "center", marginVertical: 16 }]}
              >
                Empieza una partida y se guardará aquí desde la primera ronda.
              </Text>
              <Button
                label="Nueva partida"
                icon="add"
                onPress={() => {
                  startNewGame();
                  navigation.navigate("PlayerSetup");
                }}
              />
            </View>
          )}
          {[false, true].map((final) => {
            const games = catalog.games.filter(
              (game) => game.gameEnded === final,
            );
            if (!games.length) return null;
            return (
              <View key={String(final)} style={{ marginBottom: 24 }}>
                <Text accessibilityRole="header" style={ui.label}>
                  {final ? "Finalizadas" : "En curso"} · {games.length}
                </Text>
                {games.map((game) => (
                  <SavedGameCard
                    key={game.id}
                    game={game}
                    open={() => {
                      loadGame(game);
                      navigation.navigate(final ? "Classification" : "Game");
                    }}
                    remove={() => setSelected(game)}
                  />
                ))}
              </View>
            );
          })}
        </>
      )}
      {selected && (
        <AppModal
          title="¿Eliminar partida?"
          message={
            "Se borrará «" +
            gameTitle(selected) +
            "» (" +
            gameDate(selected) +
            ") con todo su historial. Esta acción no se puede deshacer."
          }
          danger
          action="Eliminar partida"
          onConfirm={remove}
          onClose={() => setSelected(null)}
        />
      )}
      {deleteFailed && (
        <AppModal
          title="No se pudo eliminar"
          message="Vuelve a intentarlo más tarde."
          action="Entendido"
          onClose={() => setDeleteFailed(false)}
        />
      )}
    </Page>
  );
}

const styles = StyleSheet.create({
  empty: { alignItems: "center", paddingVertical: 36 },
});
