import { Image, Platform, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { colors, font, ui } from "../theme";

export function Brand({ size }: { size: number }) {
  return (
    <View style={{ alignItems: "center" }}>
      <View style={{ width: size, height: size * 0.8 }}>
        <Image
          source={require("../../assets/brand/escalera.png")}
          style={styles.image}
          accessibilityLabel="Comodín con cetro y cascabeles tras una escalera del uno al siete de oros"
        />
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <Svg viewBox="0 0 500 400" width="100%" height="100%">
            <Path
              fill={colors.gold}
              transform="translate(-8 0)"
              d="M92 68Q97 101 120 104Q96 108 92 141Q88 108 65 104Q89 100 92 68M434 119Q437 142 456 145Q437 149 434 173Q431 149 412 145Q431 142 434 119"
            />
            <Path
              fill={colors.vermilion}
              transform="translate(-14 -18)"
              d="M130 48Q132 63 144 66Q132 68 130 82Q128 68 116 66Q128 63 130 48M49 141Q51 158 63 160Q51 162 49 179Q47 162 35 160Q47 158 49 141"
            />
            <Path
              stroke={colors.felt}
              transform="translate(22 0)"
              strokeWidth={8}
              strokeLinecap="round"
              d="M352 80L371 46M369 97L403 74M377 117L399 113"
            />
          </Svg>
        </View>
      </View>
      <Text
        accessibilityRole="header"
        maxFontSizeMultiplier={1}
        style={[
          styles.title,
          {
            fontSize: size * 0.236,
            letterSpacing: -size * 0.012,
            marginTop: -size * 0.002,
            ...Platform.select({
              web: {
                textShadow: "0 2px 0 #fdfcf7, 0 5px 0 #f6b51e",
              },
              default: {
                textShadowOffset: { width: 0, height: size * 0.014 },
                textShadowColor: colors.gold,
                textShadowRadius: 0,
              },
            }),
          },
        ]}
      >
        Chinchón
      </Text>
      <View style={[ui.row, { marginTop: size * 0.024 }]}>
        <View style={styles.rule} />
        <Text
          style={[
            ui.label,
            styles.label,
            { fontSize: Math.min(14, size * 0.04) },
          ]}
        >
          Marcador de puntos
        </Text>
        <View style={styles.rule} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  image: { width: "100%", height: "100%" },
  title: {
    fontFamily: font.title,
    color: colors.felt,
    transform: [{ rotate: "-3deg" }],
  },
  label: { color: colors.deep, letterSpacing: 2.4, marginHorizontal: 12 },
  rule: { width: 26, height: 2, backgroundColor: colors.gold, borderRadius: 2 },
});
