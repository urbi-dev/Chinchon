import { ComponentProps, ReactNode } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { colors, font, ui } from "../theme";

type Icon = ComponentProps<typeof Ionicons>["name"];
type Action = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  icon?: Icon;
};

export function Button({
  label,
  onPress,
  icon,
  disabled,
  tone = "primary",
}: Action & { tone?: "primary" | "outline" | "danger" }) {
  const color = disabled
    ? "#64766d"
    : tone === "primary"
      ? colors.panel
      : tone === "danger"
        ? colors.red
        : colors.felt;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        tone === "primary" && styles.primary,
        tone === "danger" && { borderColor: colors.red },
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      {icon && (
        <Ionicons
          name={icon}
          color={color}
          size={22}
          style={{ marginRight: 10 }}
        />
      )}
      <Text style={[styles.buttonLabel, { color }]}>{label}</Text>
    </Pressable>
  );
}

export function IconButton({
  icon,
  label,
  onPress,
  disabled,
}: Action & { icon: Icon }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.icon,
        disabled && { opacity: 0.4 },
        pressed && styles.pressed,
      ]}
    >
      <Ionicons name={icon} size={22} color={colors.felt} />
    </Pressable>
  );
}

export function Mark({ size = 42 }: { size?: number }) {
  return (
    <Image
      source={require("../../assets/brand/mark.png")}
      style={{ width: size, height: size }}
      accessible={false}
    />
  );
}

export function Table({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={[ui.fill, { backgroundColor: colors.paper }]}>
      {children}
    </SafeAreaView>
  );
}

type PageProps = {
  title: string;
  saveOnBack?: boolean;
  subtitle?: string;
  onBack: () => void;
  right?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
};

export function Page({
  title,
  saveOnBack,
  subtitle,
  onBack,
  right,
  children,
  footer,
  wide,
}: PageProps) {
  return (
    <Table>
      <KeyboardAvoidingView
        style={ui.fill}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={[styles.page, wide && { maxWidth: 1000 }]}>
          <View style={[ui.row, styles.header]}>
            {saveOnBack ? (
              <>
                <Pressable
                  accessibilityLabel="Guardar y salir"
                  accessibilityRole="button"
                  onPress={onBack}
                  style={({ pressed }) => [
                    ui.row,
                    ui.fill,
                    { minHeight: 44 },
                    pressed && styles.pressed,
                  ]}
                >
                  <Ionicons name="arrow-back" size={22} color={colors.felt} />
                  <Text style={styles.save}>Guardar y salir</Text>
                </Pressable>
                <Mark size={38} />
              </>
            ) : (
              <>
                <IconButton icon="arrow-back" label="Volver" onPress={onBack} />
                <View style={[ui.row, ui.fill, { justifyContent: "center" }]}>
                  <Mark size={38} />
                  <Text style={styles.brand}>Chinchón</Text>
                </View>
                <View style={{ width: 44 }} />
              </>
            )}
          </View>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
          >
            <View style={[ui.row, { marginBottom: subtitle ? 8 : 24 }]}>
              <Text accessibilityRole="header" style={[ui.title, ui.fill]}>
                {title}
              </Text>
              {right}
            </View>
            {subtitle && (
              <Text style={[ui.body, { marginBottom: 24 }]}>{subtitle}</Text>
            )}
            {children}
          </ScrollView>
          {footer && <View style={styles.footer}>{footer}</View>}
        </View>
      </KeyboardAvoidingView>
    </Table>
  );
}

const playerColors = [colors.gold, "#a9dfbf", "#ffae96", "#9acbf4"];
export function Avatar({ name, index }: { name: string; index: number }) {
  return (
    <View
      style={[
        styles.avatar,
        { backgroundColor: playerColors[index % playerColors.length] },
      ]}
    >
      <Text accessible={false} aria-hidden style={styles.initial}>
        {Array.from(name)[0]?.toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    ...ui.row,
    minHeight: 58,
    borderWidth: 2,
    borderColor: colors.felt,
    borderRadius: 16,
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  buttonLabel: {
    fontSize: 19,
    fontFamily: font.bold,
    flexShrink: 1,
    textAlign: "center",
  },
  primary: {
    backgroundColor: colors.felt,
    borderColor: colors.deep,
    boxShadow: "0 4px 0 #063e2e",
  },
  pressed: { opacity: 0.72, transform: [{ scale: 0.98 }] },
  disabled: {
    backgroundColor: "#eef2ee",
    borderColor: colors.line,
    boxShadow: [],
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
  },
  page: { width: "100%", maxWidth: 640, alignSelf: "center", flex: 1 },
  header: { paddingHorizontal: 20, paddingVertical: 12 },
  save: {
    marginLeft: 8,
    fontFamily: font.bold,
    fontSize: 16,
    color: colors.felt,
  },
  brand: {
    marginLeft: 7,
    color: colors.felt,
    fontFamily: font.title,
    fontSize: 23,
    letterSpacing: -0.9,
  },
  content: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 24 },
  footer: { paddingHorizontal: 20, paddingBottom: 24, paddingTop: 12 },
  avatar: {
    height: 38,
    width: 38,
    borderRadius: 19,
    borderWidth: 2,
    borderColor: colors.deep,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  initial: { fontFamily: font.title, fontSize: 20, color: colors.deep },
});
