import { useEffect, useState } from "react";
import { View } from "react-native";
import {
  useNavigation,
  usePreventRemove,
  type NavigationAction,
} from "@react-navigation/native";
import useGameStore from "../state/game-store";
import AppModal from "./AppModal";
import { Button } from "./Table";

// También protege el botón físico de Android y la salida desde Resultados.
export default function SaveGuard() {
  const { saveStatus, saveGame } = useGameStore();
  const navigation = useNavigation();
  const [exit, setExit] = useState<NavigationAction | null>(null);
  const [dismissed, setDismissed] = useState(false);
  usePreventRemove(saveStatus !== "saved", ({ data }) => setExit(data.action));

  useEffect(() => {
    if (saveStatus !== "error") setDismissed(false);
    if (exit && saveStatus === "saved") navigation.dispatch(exit);
  }, [exit, navigation, saveStatus]);

  if (saveStatus !== "error" || (dismissed && !exit)) return null;
  return (
    <AppModal
      title="No se pudo guardar"
      message="Tus últimos cambios siguen en pantalla. Comprueba el espacio disponible y vuelve a intentarlo."
      onClose={() => {
        setExit(null);
        setDismissed(true);
      }}
    >
      <View style={{ marginTop: 20 }}>
        <Button label="Reintentar" onPress={saveGame} />
        {exit && (
          <View style={{ marginTop: 12 }}>
            <Button
              tone="danger"
              label="Salir sin guardar"
              onPress={() => navigation.dispatch(exit)}
            />
          </View>
        )}
      </View>
    </AppModal>
  );
}
