import { useFonts } from "expo-font";
import Ionicons from "@expo/vector-icons/Ionicons";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppNavigator from "./src/navigation";

export default function App() {
  const [loaded, error] = useFonts({
    ...Ionicons.font,
    Caprasimo: require("./assets/fonts/Caprasimo.ttf"),
    DMSans: require("./assets/fonts/DMSans-Medium.ttf"),
    DMSansBold: require("./assets/fonts/DMSans-ExtraBold.ttf"),
  });
  if (!loaded && !error) return null;
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <AppNavigator />
    </SafeAreaProvider>
  );
}
