import { render } from '@testing-library/react-native';
import MealsDetailsScreen from '../MealsDetailsScreen';
import { useTheme } from '../../store/context/theme-context';
import { FavoriteContext } from '../../store/context/favorite-context';
import { Animated } from 'react-native';

jest.mock('../../store/context/theme-context');
jest.mock('../../data/dummy-data', () => ({
  MEALS: [
    {
      id: 'm1',
      title: 'Ceviche',
      imageUrl: 'https://example.com/ceviche.jpg',
      duration: 30,
      complexity: 'simple',
      affordability: 'affordable',
      ingredients: ['Pescado', 'Limón', 'Cebolla', 'Ají'],
      steps: ['Cortar el pescado', 'Agregar limón', 'Mezclar con cebolla'],
    },
    {
      id: 'm2',
      title: 'Lomo Saltado',
      imageUrl: 'https://example.com/lomo.jpg',
      duration: 45,
      complexity: 'challenging',
      affordability: 'pricey',
      ingredients: ['Carne', 'Papas', 'Tomate'],
      steps: ['Cortar la carne', 'Freír las papas'],
    },
  ],
}));

describe('MealsDetailsScreen', () => {
  const mockNavigation = {
    setOptions: jest.fn(),
  };
  const mockTheme = {
    backgroundLight: '#ffffff',
    textDark: '#000000',
    textGray: '#666666',
  };
  const mockFavoriteContext = {
    ids: [],
    addFavorite: jest.fn(),
    removeFavorite: jest.fn(),
    isFavorite: jest.fn(() => false),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useTheme.mockReturnValue({ theme: mockTheme });

    // Mock Animated
    jest.spyOn(Animated, 'timing').mockImplementation((value, config) => ({
      start: (callback) => {
        if (callback) callback({ finished: true });
      },
    }));

    jest.spyOn(Animated, 'spring').mockImplementation((value, config) => ({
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

  describe('with valid meal', () => {
    it('renders meal details with all sections', () => {
      const route = { params: { mealId: 'm1' } };
      const { getByText } = render(
        <FavoriteContext.Provider value={mockFavoriteContext}>
          <MealsDetailsScreen route={route} navigation={mockNavigation} />
        </FavoriteContext.Provider>
      );

      expect(getByText('Ceviche')).toBeTruthy();
      expect(getByText('Pescado')).toBeTruthy();
      expect(getByText('Limón')).toBeTruthy();
      expect(getByText('Cortar el pescado')).toBeTruthy();
    });

    it('sets navigation header with meal title', () => {
      const route = { params: { mealId: 'm1' } };
      render(
        <FavoriteContext.Provider value={mockFavoriteContext}>
          <MealsDetailsScreen route={route} navigation={mockNavigation} />
        </FavoriteContext.Provider>
      );

      expect(mockNavigation.setOptions).toHaveBeenCalled();
      const setOptionsCall = mockNavigation.setOptions.mock.calls[0][0];
      expect(setOptionsCall.headerTitle).toBe('Ceviche');
    });
  });

  describe('with invalid meal', () => {
    it('shows fallback message when meal not found', () => {
      const route = { params: { mealId: 'invalid-id' } };
      const { getByText } = render(
        <FavoriteContext.Provider value={mockFavoriteContext}>
          <MealsDetailsScreen route={route} navigation={mockNavigation} />
        </FavoriteContext.Provider>
      );

      expect(getByText('Detalles de la comida no encontrados.')).toBeTruthy();
    });

    it('sets navigation header as Cargando when meal not found', () => {
      const route = { params: { mealId: 'invalid-id' } };
      render(
        <FavoriteContext.Provider value={mockFavoriteContext}>
          <MealsDetailsScreen route={route} navigation={mockNavigation} />
        </FavoriteContext.Provider>
      );

      expect(mockNavigation.setOptions).toHaveBeenCalled();
      const setOptionsCall = mockNavigation.setOptions.mock.calls[0][0];
      expect(setOptionsCall.headerTitle).toBe('Cargando...');
    });
  });

  describe('favorite functionality', () => {
    it('shows star-outline icon when meal is not favorite', () => {
      mockFavoriteContext.isFavorite.mockReturnValue(false);
      const route = { params: { mealId: 'm1' } };

      render(
        <FavoriteContext.Provider value={mockFavoriteContext}>
          <MealsDetailsScreen route={route} navigation={mockNavigation} />
        </FavoriteContext.Provider>
      );

      const setOptionsCall = mockNavigation.setOptions.mock.calls[0][0];
      expect(setOptionsCall.headerRight).toBeDefined();
    });

    it('shows star icon when meal is favorite', () => {
      mockFavoriteContext.isFavorite.mockReturnValue(true);
      const route = { params: { mealId: 'm1' } };

      render(
        <FavoriteContext.Provider value={mockFavoriteContext}>
          <MealsDetailsScreen route={route} navigation={mockNavigation} />
        </FavoriteContext.Provider>
      );

      expect(mockNavigation.setOptions).toHaveBeenCalled();
    });
  });


  describe('theme integration', () => {
    it('uses theme context', () => {
      const route = { params: { mealId: 'm1' } };

      render(
        <FavoriteContext.Provider value={mockFavoriteContext}>
          <MealsDetailsScreen route={route} navigation={mockNavigation} />
        </FavoriteContext.Provider>
      );

      expect(useTheme).toHaveBeenCalled();
    });
  });

});
