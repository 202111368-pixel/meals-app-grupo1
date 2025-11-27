import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { View, ActivityIndicator } from "react-native";
import MainDrawerNavigator from "./navigation/MainDrawerNavigator";
import AuthStackNavigator from "./navigation/AuthStackNavigator";
import FloatingChatButton from "./components/FloatingChatButton";
// Import auth to ensure Firebase is initialized
import "./config/firebase";

// React Context API
import FavoriteContextProvider from "./store/context/favorite-context";
import ThemeProvider from "./store/context/theme-context";
import AuthProvider, { useAuth } from "./store/context/auth-context";

// Redux Toolkit
//import { Provider } from "react-redux";
//import { store } from "./store/redux/favorite-redux";

function Navigation() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <View style={{ flex: 1 }}>
          <MainDrawerNavigator />
          <FloatingChatButton />
        </View>
      ) : (
        <AuthStackNavigator />
      )}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <>
      <StatusBar style="white" />
      <ThemeProvider>
        <AuthProvider>
          <FavoriteContextProvider>
            {/*<Provider store={store}> //Redux */}
            <Navigation />
            {/* </Provider> */}
          </FavoriteContextProvider>
        </AuthProvider>
      </ThemeProvider>
    </>
  );
}
