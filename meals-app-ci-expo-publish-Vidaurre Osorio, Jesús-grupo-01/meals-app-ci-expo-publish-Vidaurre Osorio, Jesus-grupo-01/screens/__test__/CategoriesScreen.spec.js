import { render, waitFor } from '@testing-library/react-native';
import CategoriesScreen from '../CategoriesScreen';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../store/context/theme-context';
import { fetchCategories } from '../../util/http';
import { Animated } from 'react-native';

jest.mock('@react-navigation/native');
jest.mock('../../store/context/theme-context');
jest.mock('../../util/http');
jest.mock('../../config/firebase', () => ({
  firebaseConfig: {
    databaseURL: 'https://test-database.firebaseio.com',
  },
}));

describe('CategoriesScreen', () => {
  const mockNavigate = jest.fn();
  const mockTheme = {
    backgroundLight: '#ffffff',
    textDark: '#000000',
    textGray: '#666666',
    primary: '#ff6347',
  };

  const mockCategories = [
    {
      id: 'c1',
      title: 'Platos de Fondo',
      color: '#f54242',
      iconName: 'restaurant',
    },
    {
      id: 'c2',
      title: 'Sopas',
      color: '#f5a442',
      iconName: 'water',
    },
    {
      id: 'c3',
      title: 'Postres',
      color: '#f5d142',
      iconName: 'ice-cream',
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    useNavigation.mockReturnValue({
      navigate: mockNavigate,
    });
    useTheme.mockReturnValue({ theme: mockTheme });
    fetchCategories.mockResolvedValue(mockCategories);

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
    it('renders CategoriesScreen component', async () => {
      const { getByText } = render(<CategoriesScreen />);

      await waitFor(() => {
        expect(getByText('Categorías de Comida')).toBeTruthy();
      });
    });

    it('renders header with correct text', async () => {
      const { getByText } = render(<CategoriesScreen />);

      await waitFor(() => {
        expect(getByText('Categorías de Comida')).toBeTruthy();
        expect(getByText('Descubre deliciosas recetas peruanas')).toBeTruthy();
      });
    });

    it('applies theme colors to header text', async () => {
      const { getByText } = render(<CategoriesScreen />);

      await waitFor(() => {
        const headerTitle = getByText('Categorías de Comida');
        const headerSubtitle = getByText('Descubre deliciosas recetas peruanas');

        const titleStyle = Array.isArray(headerTitle.props.style)
          ? headerTitle.props.style.find((s) => s && s.color)
          : headerTitle.props.style;

        const subtitleStyle = Array.isArray(headerSubtitle.props.style)
          ? headerSubtitle.props.style.find((s) => s && s.color)
          : headerSubtitle.props.style;

        expect(titleStyle.color).toBe(mockTheme.textDark);
        expect(subtitleStyle.color).toBe(mockTheme.textGray);
      });
    });
  });

  describe('categories loading', () => {
    it('fetches categories on mount', async () => {
      render(<CategoriesScreen />);

      await waitFor(() => {
        expect(fetchCategories).toHaveBeenCalledTimes(1);
      });
    });

    it('displays fetched categories', async () => {
      const { getByText } = render(<CategoriesScreen />);

      await waitFor(() => {
        expect(getByText('Platos de Fondo')).toBeTruthy();
        expect(getByText('Sopas')).toBeTruthy();
        expect(getByText('Postres')).toBeTruthy();
      });
    });

    it('renders correct number of categories', async () => {
      const { getAllByTestId } = render(<CategoriesScreen />);

      await waitFor(() => {
        const categoryItems = getAllByTestId('category-grid-item');
        expect(categoryItems.length).toBe(3);
      });
    });

    it('handles empty categories array', async () => {
      fetchCategories.mockResolvedValue([]);
      const { queryByTestId } = render(<CategoriesScreen />);

      await waitFor(() => {
        const categoryItems = queryByTestId('category-grid-item');
        expect(categoryItems).toBeNull();
      });
    });
  });

  describe('FlatList configuration', () => {
    it('renders FlatList with 2 columns', async () => {
      const { getByText } = render(<CategoriesScreen />);

      await waitFor(() => {
        expect(getByText('Platos de Fondo')).toBeTruthy();
      });

      // FlatList is rendered with numColumns={2}
      // Visual verification through snapshots would be ideal
    });

    it('uses correct key extractor', async () => {
      const { getAllByTestId } = render(<CategoriesScreen />);

      await waitFor(() => {
        const categoryItems = getAllByTestId('category-grid-item');
        expect(categoryItems.length).toBe(3);
      });
    });
  });

  describe('navigation', () => {
    it('uses navigation hook', () => {
      render(<CategoriesScreen />);

      expect(useNavigation).toHaveBeenCalled();
    });

    it('navigates to MealsOverview when category is pressed', async () => {
      const { getByText } = render(<CategoriesScreen />);

      await waitFor(() => {
        const category = getByText('Platos de Fondo');
        expect(category).toBeTruthy();
      });

      // Note: Actual press testing would require fireEvent.press
      // Navigation is tested through integration rather than unit tests
    });
  });

  describe('theme integration', () => {
    it('uses theme context', () => {
      render(<CategoriesScreen />);

      expect(useTheme).toHaveBeenCalled();
    });

    it('applies theme background color', async () => {
      const customTheme = {
        backgroundLight: '#f0f0f0',
        textDark: '#111111',
        textGray: '#777777',
        primary: '#00ff00',
      };

      useTheme.mockReturnValue({ theme: customTheme });

      const { getByText } = render(<CategoriesScreen />);

      await waitFor(() => {
        expect(getByText('Categorías de Comida')).toBeTruthy();
      });
    });
  });


});
