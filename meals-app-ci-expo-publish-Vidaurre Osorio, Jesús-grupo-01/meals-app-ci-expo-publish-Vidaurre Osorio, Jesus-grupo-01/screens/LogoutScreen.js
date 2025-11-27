import { useEffect } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { useAuth } from "../store/context/auth-context";
import { useTheme } from "../store/context/theme-context";

function LogoutScreen() {
  const { logout } = useAuth();
  const { theme } = useTheme();

  useEffect(() => {
    logout();
  }, []);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: theme.backgroundGray,
    },
    text: {
      marginTop: 16,
      fontSize: 16,
      color: theme.textDark,
    },
  });

  return (
    <View style={styles.container} testID="logout-container">
      <ActivityIndicator size="large" color={theme.primary} />
      <Text style={styles.text}>Cerrando sesión...</Text>
    </View>
  );
}

export default LogoutScreen;
