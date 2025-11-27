import { createContext, useState, useEffect, useContext } from "react";
import { Themes } from "../../constants/Colors";

const THEME_STORAGE_KEY = "app-theme";

export const ThemeContext = createContext({
  theme: Themes.light,
  currentThemeId: "light",
  setTheme: (themeId) => {},
});

const ThemeProvider = ({ children }) => {
  const [currentThemeId, setCurrentThemeId] = useState("light");
  const [theme, setThemeState] = useState(Themes.light);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSavedTheme();
  }, []);

  const loadSavedTheme = async () => {
    try {
      // TODO: Get saved theme from storage
      const savedThemeId = currentThemeId;
      if (!Themes[savedThemeId]) {
        setCurrentThemeId("light");
        setThemeState(Themes.light);
      }
    } catch (error) {
      console.error("Error loading theme:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const setTheme = async (themeId) => {
    try {
      if (Themes[themeId]) {
        setCurrentThemeId(themeId);
        setThemeState(Themes[themeId]);
        //TODO: Save selected theme to storage
      }
    } catch (error) {
      console.error("Error saving theme:", error);
    }
  };

  const value = {
    theme,
    currentThemeId,
    setTheme,
  };

  if (isLoading) {
    return null;
  }

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export default ThemeProvider;
