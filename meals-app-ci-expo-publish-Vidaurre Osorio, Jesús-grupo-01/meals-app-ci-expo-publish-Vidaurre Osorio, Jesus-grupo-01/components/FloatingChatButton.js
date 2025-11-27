import { useState, useEffect } from "react";
import { TouchableOpacity, StyleSheet, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../store/context/theme-context";

function FloatingChatButton() {
  const navigation = useNavigation();
  const [currentRoute, setCurrentRoute] = useState(null);
  const { theme } = useTheme();

  useEffect(() => {
    const unsubscribe = navigation.addListener("state", () => {
      const state = navigation.getState();
      if (state) {
        const currentRouteName = state.routes[state.index].name;
        setCurrentRoute(currentRouteName);
      }
    });

    try {
      const state = navigation.getState();
      if (state) {
        const currentRouteName = state.routes[state.index].name;
        setCurrentRoute(currentRouteName);
      }
    } catch (error) {
      console.log("Error getting initial route:", error);
    }

    return unsubscribe;
  }, [navigation]);

  const handlePress = () => {
    navigation.navigate("Chat");
  };

  if (currentRoute === "Chat") {
    return null;
  }

  return (
    <TouchableOpacity
      style={[styles.floatingButton, { backgroundColor: theme.primary }]}
      onPress={handlePress}
      activeOpacity={0.8}
      testID="floating-chat-button"
    >
      <Ionicons name="chatbubble-ellipses" size={28} color={theme.white} />
    </TouchableOpacity>
  );
}

export default FloatingChatButton;

const styles = StyleSheet.create({
  floatingButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    zIndex: 1000,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
      },
      android: {
        elevation: 8,
      },
    }),
  },
});
