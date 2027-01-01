import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import SavedGamesScreen from "../screens/SavedGamesScreen";
import PlayerSetupScreen from "../screens/PlayerSetupScreen";
import ConfigScreen from "../screens/ConfigScreen";
import GameScreen from "../screens/GameScreen";
import ScoreHistoryScreen from "../screens/ScoreHistoryScreen";
import ClassificationScreen from "../screens/ClassificationScreen";
import { colors } from "../theme";

type Routes = {
  Home: undefined;
  SavedGames: undefined;
  PlayerSetup: undefined;
  Config: undefined;
  Game: undefined;
  ScoreHistory: undefined;
  Classification: undefined;
};

export type ScreenProps<T extends keyof Routes> = NativeStackScreenProps<
  Routes,
  T
>;
const Stack = createNativeStackNavigator<Routes>();
const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.paper,
    text: colors.text,
    primary: colors.felt,
  },
};

export default function AppNavigator() {
  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="SavedGames" component={SavedGamesScreen} />
        <Stack.Screen name="PlayerSetup" component={PlayerSetupScreen} />
        <Stack.Screen name="Config" component={ConfigScreen} />
        <Stack.Screen name="Game" component={GameScreen} />
        <Stack.Screen name="ScoreHistory" component={ScoreHistoryScreen} />
        <Stack.Screen name="Classification" component={ClassificationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
