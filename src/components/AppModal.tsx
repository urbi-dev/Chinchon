import { ReactNode } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, IconButton } from "./Table";
import { colors, ui } from "../theme";

type Props = {
  title: string;
  message?: string;
  onClose: () => void;
  children?: ReactNode;
  action?: string;
  onConfirm?: () => void;
  danger?: boolean;
};

export default function AppModal({
  title,
  message,
  onClose,
  children,
  action,
  onConfirm,
  danger,
}: Props) {
  return (
    <Modal transparent animationType="fade" onRequestClose={onClose}>
      <SafeAreaView style={styles.overlay}>
        <Pressable
          accessible={false}
          onPress={onClose}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.box}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ padding: 20 }}
          >
            <View style={[ui.row, { marginBottom: 20 }]}>
              <Text
                accessibilityRole="header"
                style={[ui.title, ui.fill, { fontSize: 26, marginRight: 8 }]}
              >
                {title}
              </Text>
              <IconButton label="Cerrar" icon="close" onPress={onClose} />
            </View>
            {message && <Text style={ui.body}>{message}</Text>}
            {children}
            {action && (
              <View style={{ marginTop: 24 }}>
                <Button
                  label={action}
                  onPress={onConfirm ?? onClose}
                  tone={danger ? "danger" : "primary"}
                />
                {danger && (
                  <View style={{ marginTop: 12 }}>
                    <Button label="Cancelar" onPress={onClose} />
                  </View>
                )}
              </View>
            )}
          </ScrollView>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    padding: 16,
    backgroundColor: "#062b20a8",
    alignItems: "center",
    justifyContent: "center",
  },
  box: {
    width: "100%",
    maxWidth: 420,
    maxHeight: "100%",
    borderRadius: 24,
    borderColor: colors.deep,
    borderWidth: 2,
    backgroundColor: colors.panel,
    boxShadow: "0 5px 0 #063e2e",
  },
});
