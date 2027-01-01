import { StyleSheet } from "react-native";

export const colors = {
  paper: "#fdfcf7",
  panel: "#ffffff",
  felt: "#006644",
  deep: "#063e2e",
  tint: "#eaf5ee",
  line: "#cfdfd5",
  text: "#162e26",
  muted: "#52675e",
  gold: "#f6b51e",
  vermilion: "#df3a27",
  red: "#b6281d",
  green: "#007148",
};

export const font = { title: "Caprasimo", body: "DMSans", bold: "DMSansBold" };

export const ui = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
  fill: { flex: 1 },
  title: {
    fontFamily: font.title,
    color: colors.deep,
    fontSize: 34,
    letterSpacing: -1,
  },
  name: { fontFamily: font.bold, fontSize: 18, color: colors.text },
  body: {
    fontFamily: font.body,
    color: colors.muted,
    fontSize: 16,
    lineHeight: 23,
  },
  small: { fontFamily: font.body, color: colors.muted, fontSize: 14 },
  label: {
    fontFamily: font.bold,
    fontSize: 12,
    letterSpacing: 1.6,
    textTransform: "uppercase",
    color: colors.felt,
  },
  panel: {
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 18,
    overflow: "hidden",
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
    minHeight: 72,
  },
  divider: { borderTopColor: colors.line, borderTopWidth: 1 },
  score: {
    fontFamily: font.bold,
    fontSize: 21,
    fontVariant: ["tabular-nums"],
    color: colors.text,
  },
});

export const delta = (n: number) => (n > 0 ? "+" + n : String(n));
export const scoreColor = (n: number) =>
  n > 0 ? colors.red : n < 0 ? colors.green : colors.text;
