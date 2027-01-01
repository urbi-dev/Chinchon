import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, delta, font, scoreColor, ui } from "../theme";
import { Player } from "../types";
import AppModal from "./AppModal";
import { Button } from "./Table";

interface ScoreModalProps {
  player: Player;
  roundScore: number;
  onClose: () => void;
  onSave: (amount: number) => void;
  onChinchon: () => void;
}

export default function ScoreModal({
  player,
  roundScore,
  onClose,
  onSave,
  onChinchon,
}: ScoreModalProps) {
  const [draft, setDraft] = useState(roundScore);
  const [confirm, setConfirm] = useState(false);
  if (confirm)
    return (
      <AppModal
        title="¡Chinchón!"
        message={
          "¿Dar la victoria a " + player.name + " y terminar la partida?"
        }
        onClose={() => setConfirm(false)}
        onConfirm={onChinchon}
        action="Confirmar victoria"
      >
        <View style={{ marginTop: 16 }}>
          <Button
            label="Volver a los puntos"
            tone="outline"
            onPress={() => setConfirm(false)}
          />
        </View>
      </AppModal>
    );
  return (
    <AppModal
      title={player.name}
      onClose={onClose}
      action="Guardar"
      onConfirm={() => onSave(draft - roundScore)}
    >
      <Text style={[ui.label, { textAlign: "center" }]}>
        Puntos de la ronda
      </Text>
      <Text
        accessibilityLiveRegion="polite"
        style={[styles.value, { color: scoreColor(draft) }]}
      >
        {delta(draft)}
      </Text>
      {[1, -1].map((sign) => (
        <View key={sign} style={[ui.row, { marginBottom: 12 }]}>
          {[1, 5, 10].map((n, i) => {
            const amount = sign * n;
            return (
              <Pressable
                key={amount}
                accessibilityRole="button"
                onPress={() => setDraft((v) => v + amount)}
                style={({ pressed }) => [
                  styles.key,
                  {
                    backgroundColor: sign > 0 ? "#fff0ea" : colors.tint,
                    borderColor: scoreColor(amount),
                  },
                  i > 0 && { marginLeft: 10 },
                  pressed && { opacity: 0.7 },
                ]}
              >
                <Text style={[styles.keyText, { color: scoreColor(amount) }]}>
                  {delta(amount)}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ))}
      <View style={{ marginTop: 10 }}>
        <Button
          tone="outline"
          label="¡Chinchón!"
          icon="trophy-outline"
          onPress={() => setConfirm(true)}
        />
      </View>
    </AppModal>
  );
}
const styles = StyleSheet.create({
  value: {
    fontFamily: font.title,
    textAlign: "center",
    fontSize: 48,
    marginVertical: 14,
  },
  key: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 54,
    borderWidth: 2,
    borderRadius: 14,
  },
  keyText: { fontFamily: font.bold, fontSize: 22 },
});
