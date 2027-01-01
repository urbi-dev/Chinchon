import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { Button, IconButton, Page } from "../components/Table";
import type { ScreenProps } from "../navigation";
import useGameStore from "../state/game-store";
import { colors, font, ui } from "../theme";

type StepperProps = {
  label: string;
  hint: string;
  value: number | null;
  decrease: () => void;
  increase: () => void;
  minimum?: number;
};
function Stepper({
  label,
  hint,
  value,
  decrease,
  increase,
  minimum,
}: StepperProps) {
  return (
    <View style={[ui.panel, styles.setting]}>
      <Text style={ui.name}>{label}</Text>
      <Text style={[ui.small, { marginTop: 5 }]}>{hint}</Text>
      <View style={styles.controls}>
        <IconButton
          label={"Reducir " + label.toLowerCase()}
          icon="remove"
          disabled={value === minimum}
          onPress={decrease}
        />
        <Text
          accessibilityLiveRegion="polite"
          accessibilityLabel={value === null ? "Sin límite" : String(value)}
          style={[styles.value, value === null && { fontFamily: font.body }]}
        >
          {value ?? "∞"}
        </Text>
        <IconButton
          label={"Aumentar " + label.toLowerCase()}
          icon="add"
          onPress={increase}
        />
      </View>
    </View>
  );
}

export default function ConfigScreen({ navigation }: ScreenProps<"Config">) {
  const {
    players,
    rebuyLimit,
    setRebuyLimit,
    scoreLimit,
    setScoreLimit,
    beginGame,
    saveStatus,
  } = useGameStore();
  const [name, setName] = useState("");
  const start = async () => {
    if (saveStatus === "saving") return;
    const saved = await beginGame(name);
    if (!saved || !navigation.isFocused()) return;
    navigation.reset({
      index: 1,
      routes: [{ name: "Home" }, { name: "Game" }],
    });
  };
  return (
    <Page
      title="Configuración"
      subtitle={players.length + " jugadores en la mesa"}
      onBack={navigation.goBack}
      footer={
        <>
          {saveStatus === "error" && (
            <Text
              accessibilityRole="alert"
              style={[ui.small, { color: colors.red, marginBottom: 8 }]}
            >
              No se pudo guardar la partida. Comprueba el espacio disponible y
              vuelve a intentarlo.
            </Text>
          )}
          <Button
            label="Empezar partida"
            icon="play"
            disabled={saveStatus === "saving"}
            onPress={start}
          />
        </>
      }
    >
      <Text style={ui.label}>Nombre de la partida</Text>
      <TextInput
        accessibilityLabel="Nombre de la partida"
        placeholder="Opcional, p. ej. Domingo en casa"
        placeholderTextColor={colors.muted}
        maxLength={60}
        value={name}
        onChangeText={setName}
        style={styles.input}
        returnKeyType="done"
      />
      <Text style={[ui.small, { marginBottom: 20 }]}>
        Se guardará automáticamente en este dispositivo.
      </Text>
      <Stepper
        label="Límite de puntos"
        hint="Si lo superas, tendrás que reengancharte."
        value={scoreLimit}
        minimum={50}
        decrease={() => setScoreLimit(scoreLimit - 10)}
        increase={() => setScoreLimit(scoreLimit + 10)}
      />
      <Stepper
        label="Reenganches"
        hint="Veces que puedes volver a entrar. Usa ∞ para jugar sin límite."
        value={rebuyLimit}
        decrease={() =>
          setRebuyLimit(
            rebuyLimit === null ? 10 : rebuyLimit === 0 ? null : rebuyLimit - 1,
          )
        }
        increase={() => setRebuyLimit(rebuyLimit === null ? 0 : rebuyLimit + 1)}
      />
    </Page>
  );
}
const styles = StyleSheet.create({
  input: {
    ...ui.panel,
    ...ui.body,
    color: colors.text,
    minHeight: 52,
    paddingHorizontal: 14,
    marginVertical: 10,
    borderRadius: 14,
  },
  setting: { padding: 20, marginBottom: 16 },
  controls: { ...ui.row, justifyContent: "space-between", marginTop: 20 },
  value: {
    flex: 1,
    textAlign: "center",
    fontFamily: font.title,
    fontSize: 32,
    color: colors.felt,
  },
});
