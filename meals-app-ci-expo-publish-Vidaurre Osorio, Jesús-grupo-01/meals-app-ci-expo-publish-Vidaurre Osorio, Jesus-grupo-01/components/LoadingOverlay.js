import { View, ActivityIndicator, StyleSheet } from "react-native";

import { useTheme } from "../store/context/theme-context";

function LoadingOverlay() {
  const { theme } = useTheme();

  return (
    <View
      style={[styles.container, { backgroundColor: theme.primaryLight }]}
      testID="loading-overlay-container"
    >
      <ActivityIndicator size="large" color={theme.textLight} />
    </View>
  );
}

export default LoadingOverlay;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
});
