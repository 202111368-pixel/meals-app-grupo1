import { render, fireEvent } from '@testing-library/react-native';
import ThemeSelectorScreen from '../ThemeSelectorScreen';
import { useTheme } from '../../store/context/theme-context';
import { Animated } from 'react-native';

jest.mock('../../store/context/theme-context');

describe('ThemeSelectorScreen', () => {
  const mockSetTheme = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useTheme.mockReturnValue({
      currentThemeId: 'light',
      setTheme: mockSetTheme,
    });

    // Mock Animated.timing to call callback immediately
    jest.spyOn(Animated, 'timing').mockImplementation((value, config) => ({
      start: (callback) => {
        if (callback) callback({ finished: true });
      },
    }));

    jest.spyOn(Animated, 'parallel').mockImplementation((animations) => ({
      start: (callback) => {
        animations.forEach((anim) => anim.start());
        if (callback) callback({ finished: true });
      },
    }));
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('rendering', () => {
    it('renders ThemeSelectorScreen component', () => {
      const { getByText } = render(<ThemeSelectorScreen />);

      expect(getByText('Seleccionar Tema')).toBeTruthy();
    });

    it('displays header title and subtitle', () => {
      const { getByText } = render(<ThemeSelectorScreen />);

      expect(getByText('Seleccionar Tema')).toBeTruthy();
      expect(
        getByText('Cambia la apariencia de la aplicación según tu preferencia')
      ).toBeTruthy();
    });

    it('displays footer info', () => {
      const { getByText } = render(<ThemeSelectorScreen />);

      expect(getByText('Tu preferencia se guardará automáticamente')).toBeTruthy();
    });

    it('renders all four theme cards', () => {
      const { getByText } = render(<ThemeSelectorScreen />);

      expect(getByText('Claro')).toBeTruthy();
      expect(getByText('Oscuro')).toBeTruthy();
      expect(getByText('Océano')).toBeTruthy();
      expect(getByText('Atardecer')).toBeTruthy();
    });

    it('displays theme descriptions', () => {
      const { getByText } = render(<ThemeSelectorScreen />);

      expect(getByText('Tema claro con tonos verdes')).toBeTruthy();
      expect(getByText('Ideal para uso nocturno')).toBeTruthy();
      expect(getByText('Tonos azules calmantes')).toBeTruthy();
      expect(getByText('Tonos cálidos energéticos')).toBeTruthy();
    });

    it('displays color preview labels', () => {
      const { getAllByText } = render(<ThemeSelectorScreen />);

      const previewLabels = getAllByText('Vista previa:');
      expect(previewLabels.length).toBe(4);
    });

    it('displays color swatch labels', () => {
      const { getAllByText } = render(<ThemeSelectorScreen />);

      const principalLabels = getAllByText('Principal');
      const fondoLabels = getAllByText('Fondo');
      const acentoLabels = getAllByText('Acento');

      expect(principalLabels.length).toBe(4);
      expect(fondoLabels.length).toBe(4);
      expect(acentoLabels.length).toBe(4);
    });
  });

  describe('theme selection', () => {
    it('shows active theme with checkmark', () => {
      const { UNSAFE_getAllByType } = render(<ThemeSelectorScreen />);

      const Ionicons = require('@expo/vector-icons').Ionicons;
      const icons = UNSAFE_getAllByType(Ionicons);

      // Should have checkmark-circle icon for active theme
      const checkmarkIcons = icons.filter(
        (icon) => icon.props.name === 'checkmark-circle'
      );
      expect(checkmarkIcons.length).toBe(1);
    });

    it('calls setTheme when theme card is pressed', () => {
      const { getByText } = render(<ThemeSelectorScreen />);

      const darkThemeCard = getByText('Oscuro');
      fireEvent.press(darkThemeCard);

      expect(mockSetTheme).toHaveBeenCalledWith('dark');
    });

    it('calls setTheme with correct theme id for ocean theme', () => {
      const { getByText } = render(<ThemeSelectorScreen />);

      const oceanThemeCard = getByText('Océano');
      fireEvent.press(oceanThemeCard);

      expect(mockSetTheme).toHaveBeenCalledWith('ocean');
    });

    it('calls setTheme with correct theme id for sunset theme', () => {
      const { getByText } = render(<ThemeSelectorScreen />);

      const sunsetThemeCard = getByText('Atardecer');
      fireEvent.press(sunsetThemeCard);

      expect(mockSetTheme).toHaveBeenCalledWith('sunset');
    });

    it('calls setTheme with correct theme id for light theme', () => {
      const { getByText } = render(<ThemeSelectorScreen />);

      const lightThemeCard = getByText('Claro');
      fireEvent.press(lightThemeCard);

      expect(mockSetTheme).toHaveBeenCalledWith('light');
    });

    it('updates active theme when different theme is selected', () => {
      useTheme.mockReturnValue({
        currentThemeId: 'dark',
        setTheme: mockSetTheme,
      });

      const { UNSAFE_getAllByType } = render(<ThemeSelectorScreen />);

      const Ionicons = require('@expo/vector-icons').Ionicons;
      const icons = UNSAFE_getAllByType(Ionicons);

      // Should have checkmark-circle icon for dark theme
      const checkmarkIcons = icons.filter(
        (icon) => icon.props.name === 'checkmark-circle'
      );
      expect(checkmarkIcons.length).toBe(1);
    });
  });

  describe('theme features', () => {
    it('displays correct features for dark theme', () => {
      const { getByText } = render(<ThemeSelectorScreen />);

      expect(getByText('Reduce fatiga visual')).toBeTruthy();
    });

    it('displays correct features for light theme', () => {
      const { getAllByText } = render(<ThemeSelectorScreen />);

      const legibilityTexts = getAllByText('Buena legibilidad');
      expect(legibilityTexts.length).toBeGreaterThanOrEqual(1);
    });

    it('displays alternative colors feature for ocean theme', () => {
      const { getAllByText } = render(<ThemeSelectorScreen />);

      const alternativeColors = getAllByText('Colores alternativos');
      expect(alternativeColors.length).toBeGreaterThanOrEqual(2);
    });

    it('displays traditional colors feature for light and dark themes', () => {
      const { getAllByText } = render(<ThemeSelectorScreen />);

      const traditionalColors = getAllByText('Colores tradicionales');
      expect(traditionalColors.length).toBe(2);
    });
  });

  describe('theme context integration', () => {
    it('uses theme context', () => {
      render(<ThemeSelectorScreen />);

      expect(useTheme).toHaveBeenCalled();
    });

    it('uses currentThemeId from context', () => {
      useTheme.mockReturnValue({
        currentThemeId: 'ocean',
        setTheme: mockSetTheme,
      });

      render(<ThemeSelectorScreen />);

      expect(useTheme).toHaveBeenCalled();
    });

    it('uses setTheme from context', () => {
      const customSetTheme = jest.fn();
      useTheme.mockReturnValue({
        currentThemeId: 'light',
        setTheme: customSetTheme,
      });

      const { getByText } = render(<ThemeSelectorScreen />);

      const darkThemeCard = getByText('Oscuro');
      fireEvent.press(darkThemeCard);

      expect(customSetTheme).toHaveBeenCalledWith('dark');
    });
  });

  describe('theme icons', () => {
    it('displays sunny icon for light theme', () => {
      const { UNSAFE_getAllByType } = render(<ThemeSelectorScreen />);

      const Ionicons = require('@expo/vector-icons').Ionicons;
      const icons = UNSAFE_getAllByType(Ionicons);

      const sunnyIcons = icons.filter((icon) => icon.props.name === 'sunny');
      expect(sunnyIcons.length).toBeGreaterThanOrEqual(1);
    });

    it('displays moon icon for dark theme', () => {
      const { UNSAFE_getAllByType } = render(<ThemeSelectorScreen />);

      const Ionicons = require('@expo/vector-icons').Ionicons;
      const icons = UNSAFE_getAllByType(Ionicons);

      const moonIcons = icons.filter((icon) => icon.props.name === 'moon');
      expect(moonIcons.length).toBeGreaterThanOrEqual(1);
    });

    it('displays water icon for ocean theme', () => {
      const { UNSAFE_getAllByType } = render(<ThemeSelectorScreen />);

      const Ionicons = require('@expo/vector-icons').Ionicons;
      const icons = UNSAFE_getAllByType(Ionicons);

      const waterIcons = icons.filter((icon) => icon.props.name === 'water');
      expect(waterIcons.length).toBeGreaterThanOrEqual(1);
    });

    it('displays flame icon for sunset theme', () => {
      const { UNSAFE_getAllByType } = render(<ThemeSelectorScreen />);

      const Ionicons = require('@expo/vector-icons').Ionicons;
      const icons = UNSAFE_getAllByType(Ionicons);

      const flameIcons = icons.filter((icon) => icon.props.name === 'flame');
      expect(flameIcons.length).toBeGreaterThanOrEqual(1);
    });

    it('displays color-palette icon in header', () => {
      const { UNSAFE_getAllByType } = render(<ThemeSelectorScreen />);

      const Ionicons = require('@expo/vector-icons').Ionicons;
      const icons = UNSAFE_getAllByType(Ionicons);

      const colorPaletteIcons = icons.filter(
        (icon) => icon.props.name === 'color-palette'
      );
      expect(colorPaletteIcons.length).toBe(1);
    });

    it('displays information-circle-outline icon in footer', () => {
      const { UNSAFE_getAllByType } = render(<ThemeSelectorScreen />);

      const Ionicons = require('@expo/vector-icons').Ionicons;
      const icons = UNSAFE_getAllByType(Ionicons);

      const infoIcons = icons.filter(
        (icon) => icon.props.name === 'information-circle-outline'
      );
      expect(infoIcons.length).toBe(1);
    });
  });
});
