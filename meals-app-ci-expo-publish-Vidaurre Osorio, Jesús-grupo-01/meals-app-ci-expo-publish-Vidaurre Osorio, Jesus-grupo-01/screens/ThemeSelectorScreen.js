import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { useRef, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Themes } from '../constants/Colors';
import { useTheme } from '../store/context/theme-context';

const ThemeSelectorScreen = () => {
  const { currentThemeId, setTheme } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleThemeChange = (themeId) => {
    setTheme(themeId);
  };

  const themeData = [
    {
      id: 'light',
      name: 'Claro',
      icon: 'sunny',
      description: 'Tema claro con tonos verdes',
      theme: Themes.light,
    },
    {
      id: 'dark',
      name: 'Oscuro',
      icon: 'moon',
      description: 'Ideal para uso nocturno',
      theme: Themes.dark,
    },
    {
      id: 'ocean',
      name: 'Océano',
      icon: 'water',
      description: 'Tonos azules calmantes',
      theme: Themes.ocean,
    },
    {
      id: 'sunset',
      name: 'Atardecer',
      icon: 'flame',
      description: 'Tonos cálidos energéticos',
      theme: Themes.sunset,
    },
  ];

  const renderThemeCard = (themeInfo, index) => {
    const isActive = themeInfo.id === currentThemeId;

    return (
      <Animated.View
        key={themeInfo.id}
        style={[
          styles.themeCard,
          isActive && styles.themeCardActive,
          {
            opacity: fadeAnim,
            transform: [
              {
                translateY: slideAnim.interpolate({
                  inputRange: [0, 30],
                  outputRange: [0, 30 * (index + 1)],
                }),
              },
            ],
          },
        ]}
      >
        <TouchableOpacity
          style={styles.themeCardContent}
          activeOpacity={0.7}
          onPress={() => handleThemeChange(themeInfo.id)}
        >
          {/* Header de la tarjeta */}
          <View style={styles.themeCardHeader}>
            <View style={styles.themeCardTitleContainer}>
              <View
                style={[
                  styles.themeIconContainer,
                  { backgroundColor: themeInfo.theme.primary + '20' },
                ]}
              >
                <Ionicons
                  name={themeInfo.icon}
                  size={24}
                  color={themeInfo.theme.primary}
                />
              </View>
              <View style={styles.themeTitleTextContainer}>
                <Text style={styles.themeCardTitle}>{themeInfo.name}</Text>
                <Text style={styles.themeCardDescription}>
                  {themeInfo.description}
                </Text>
              </View>
            </View>
            {isActive && (
              <View style={styles.activeCheckContainer}>
                <Ionicons name="checkmark-circle" size={28} color="#4CAF50" />
              </View>
            )}
          </View>

          {/* Preview de colores */}
          <View style={styles.colorPreviewContainer}>
            <Text style={styles.colorPreviewLabel}>Vista previa:</Text>
            <View style={styles.colorSwatches}>
              <View
                style={[
                  styles.colorSwatch,
                  styles.colorSwatchLarge,
                  { backgroundColor: themeInfo.theme.primary },
                ]}
              >
                <Text style={styles.colorLabel}>Principal</Text>
              </View>
              <View style={styles.colorSwatchColumn}>
                <View
                  style={[
                    styles.colorSwatch,
                    styles.colorSwatchSmall,
                    { backgroundColor: themeInfo.theme.backgroundLight },
                  ]}
                >
                  <Text
                    style={[
                      styles.colorLabelSmall,
                      { color: themeInfo.theme.textDark },
                    ]}
                  >
                    Fondo
                  </Text>
                </View>
                <View
                  style={[
                    styles.colorSwatch,
                    styles.colorSwatchSmall,
                    { backgroundColor: themeInfo.theme.primaryLight },
                  ]}
                >
                  <Text style={styles.colorLabelSmall}>Acento</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Características */}
          <View style={styles.featuresContainer}>
            <View style={styles.featureItem}>
              <Ionicons name="eye-outline" size={16} color="#666" />
              <Text style={styles.featureText}>
                {themeInfo.id === 'dark' ? 'Reduce fatiga visual' : 'Buena legibilidad'}
              </Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="color-palette-outline" size={16} color="#666" />
              <Text style={styles.featureText}>
                {themeInfo.id === 'light' || themeInfo.id === 'dark'
                  ? 'Colores tradicionales'
                  : 'Colores alternativos'}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View
          style={[
            styles.header,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.headerIconContainer}>
            <Ionicons name="color-palette" size={32} color="#008000" />
          </View>
          <Text style={styles.headerTitle}>Seleccionar Tema</Text>
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
          </View>
          <Text style={styles.headerSubtitle}>
            Cambia la apariencia de la aplicación según tu preferencia
          </Text>
        </Animated.View>

        {/* Theme Cards */}
        <View style={styles.themesContainer}>
          {themeData.map((theme, index) => renderThemeCard(theme, index))}
        </View>

        {/* Footer Info */}
        <Animated.View
          style={[
            styles.footerInfo,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <Ionicons name="information-circle-outline" size={20} color="#666" />
          <Text style={styles.footerText}>
            Tu preferencia se guardará automáticamente
          </Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
};

export default ThemeSelectorScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#52b78820',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1a1a1a',
    letterSpacing: -0.5,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
  },
  divider: {
    width: 60,
    height: 4,
    backgroundColor: '#008000',
    borderRadius: 2,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6c757d',
    fontWeight: '400',
    letterSpacing: 0.2,
    lineHeight: 24,
  },
  themesContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    gap: 16,
  },
  themeCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  themeCardActive: {
    borderColor: '#4CAF50',
    shadowColor: '#4CAF50',
    shadowOpacity: 0.15,
  },
  themeCardContent: {
    padding: 20,
  },
  themeCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  themeCardTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  themeIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  themeTitleTextContainer: {
    flex: 1,
  },
  themeCardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  themeCardDescription: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '400',
  },
  activeCheckContainer: {
    marginLeft: 8,
  },
  colorPreviewContainer: {
    marginBottom: 16,
  },
  colorPreviewLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6c757d',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  colorSwatches: {
    flexDirection: 'row',
    gap: 10,
  },
  colorSwatchColumn: {
    flex: 1,
    gap: 10,
  },
  colorSwatch: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  colorSwatchLarge: {
    width: 100,
    height: 100,
  },
  colorSwatchSmall: {
    flex: 1,
    minHeight: 45,
  },
  colorLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  colorLabelSmall: {
    fontSize: 11,
    fontWeight: '600',
    color: '#fff',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  featuresContainer: {
    flexDirection: 'row',
    gap: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  featureText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
    flex: 1,
  },
  footerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 16,
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  footerText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
});