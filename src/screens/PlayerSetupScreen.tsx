import { useRef, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Avatar, Button, IconButton, Page } from "../components/Table";
import type { ScreenProps } from "../navigation";
import useGameStore from "../state/game-store";
import { colors, font, ui } from "../theme";

export default function PlayerSetupScreen({
  navigation,
}: ScreenProps<"PlayerSetup">) {
  const [name, setName] = useState("");
  const input = useRef<React.ComponentRef<typeof TextInput>>(null);
  const { players, addPlayer, removePlayer } = useGameStore();
  const add = () => {
    if (!name.trim()) return;
    addPlayer(name.trim());
    setName("");
    input.current?.focus();
  };
  return (
    <Page
      title="Jugadores"
      subtitle="Añade al menos dos personas para empezar."
      onBack={navigation.goBack}
      footer={
        <Button
          label="Siguiente"
          icon="arrow-forward"
          disabled={players.length < 2}
          onPress={() => navigation.navigate("Config")}
        />
      }
    >
      <View style={ui.row}>
        <TextInput
          ref={input}
          accessibilityLabel="Nombre del jugador"
          style={styles.input}
          placeholder="Nombre del jugador"
          placeholderTextColor="#52675e"
          value={name}
          autoCapitalize="words"
          autoCorrect={false}
          onChangeText={setName}
          returnKeyType="done"
          submitBehavior="submit"
          onSubmitEditing={add}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Añadir jugador"
          onPress={add}
          disabled={!name.trim()}
          style={({ pressed }) => [
            styles.add,
            !name.trim() && { opacity: 0.6 },
            pressed && { opacity: 0.75 },
          ]}
        >
          <Ionicons name="add" size={30} color={colors.deep} />
        </Pressable>
      </View>
      <Text style={[ui.label, { marginTop: 30, marginBottom: 12 }]}>
        En la mesa · {players.length}
      </Text>
      {players.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="people-outline" color={colors.muted} size={38} />
          <Text style={[ui.body, { marginTop: 8 }]}>¿Quién juega hoy?</Text>
        </View>
      ) : (
        <View style={ui.panel}>
          {players.map((p, i) => (
            <View key={p.id} style={[ui.listItem, i > 0 && ui.divider]}>
              <Avatar name={p.name} index={i} />
              <Text style={[ui.name, ui.fill, { marginRight: 8 }]}>
                {p.name}
              </Text>
              <IconButton
                icon="close"
                label={"Quitar a " + p.name}
                onPress={() => removePlayer(p.id)}
              />
            </View>
          ))}
        </View>
      )}
    </Page>
  );
}
const styles = StyleSheet.create({
  input: {
    flex: 1,
    minWidth: 0,
    backgroundColor: colors.panel,
    color: colors.deep,
    fontFamily: font.body,
    fontSize: 17,
    minHeight: 56,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.deep,
  },
  add: {
    width: 56,
    height: 56,
    marginLeft: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.gold,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.deep,
    boxShadow: "0 3px 0 #063e2e",
  },
  empty: {
    alignItems: "center",
    paddingVertical: 36,
    borderColor: colors.line,
    borderStyle: "dashed",
    borderWidth: 2,
    borderRadius: 18,
  },
});
