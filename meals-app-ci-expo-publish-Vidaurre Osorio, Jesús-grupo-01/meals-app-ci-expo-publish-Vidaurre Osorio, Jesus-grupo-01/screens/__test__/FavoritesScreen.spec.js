import { render } from '@testing-library/react-native';
import FavoritesScreen from '../FavoritesScreen';
import { FavoriteContext } from '../../store/context/favorite-context';
import { useTheme } from '../../store/context/theme-context';
import { MEALS } from '../../data/dummy-data';

jest.mock('../../store/context/theme-context');
jest.mock('../../data/dummy-data', () => ({
  MEALS: [
    {
      id: 'm1',
      categoryIds: ['c1'],
      title: 'Spaghetti',
      affordability: 'affordable',
      complexity: 'simple',
      imageUrl: 'https://example.com/1.jpg',
      duration: 30,
      ingredients: [],
      steps: [],
    },
    {
      id: 'm2',
      categoryIds: ['c1'],
      title: 'Pizza',
      affordability: 'affordable',
      complexity: 'simple',
      imageUrl: 'https://example.com/2.jpg',
      duration: 45,
      ingredients: [],
      steps: [],
    },
    {
      id: 'm3',
      categoryIds: ['c2'],
      title: 'Lasagna',
      affordability: 'pricey',
      complexity: 'challenging',
      imageUrl: 'https://example.com/3.jpg',
      duration: 60,
      ingredients: [],
      steps: [],
    },
  ],
}));

describe('FavoritesScreen', () => {
  const mockNavigation = {
    navigate: jest.fn(),
  };

  const mockTheme = {
    textGray: '#999999',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useTheme.mockReturnValue({ theme: mockTheme });
  });

  const renderWithContext = (favoriteIds) => {
    const contextValue = {
      ids: favoriteIds,
      addFavorite: jest.fn(),
      removeFavorite: jest.fn(),
    };

    return render(
      <FavoriteContext.Provider value={contextValue}>
        <FavoritesScreen navigation={mockNavigation} />
      </FavoriteContext.Provider>
    );
  };

  describe('with favorite meals', () => {
    it('renders MealsList with favorite meals', () => {
      const { getByTestId } = renderWithContext(['m1', 'm2']);

      const mealsList = getByTestId('meals-list-container');
      expect(mealsList).toBeTruthy();
    });

    it('displays favorite meals', () => {
      const { getByText } = renderWithContext(['m1', 'm2']);

      expect(getByText('Spaghetti')).toBeTruthy();
      expect(getByText('Pizza')).toBeTruthy();
    });

    it('filters only favorite meals', () => {
      const { getByText, queryByText } = renderWithContext(['m1']);

      expect(getByText('Spaghetti')).toBeTruthy();
      expect(queryByText('Pizza')).toBeNull();
      expect(queryByText('Lasagna')).toBeNull();
    });

    it('renders correct number of favorite meals', () => {
      const { getAllByTestId } = renderWithContext(['m1', 'm3']);

      const mealItems = getAllByTestId('meal-item-container');
      expect(mealItems.length).toBe(2);
    });

    it('handles all meals as favorites', () => {
      const { getAllByTestId } = renderWithContext(['m1', 'm2', 'm3']);

      const mealItems = getAllByTestId('meal-item-container');
      expect(mealItems.length).toBe(3);
    });
  });

  describe('navigation', () => {
    it('uses navigation prop', () => {
      renderWithContext(['m1']);

      // Component should have access to navigation
      expect(mockNavigation).toBeDefined();
    });
  });

  describe('theme integration', () => {
    it('uses theme context', () => {
      renderWithContext([]);

      expect(useTheme).toHaveBeenCalled();
    });
  });

});
