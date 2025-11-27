import { render } from '@testing-library/react-native';
import MealsOverviewScreen from '../MealsOverviewScreen';
import { useNavigation } from '@react-navigation/native';
import { MEALS } from '../../data/dummy-data';

jest.mock('@react-navigation/native');
jest.mock('../../data/dummy-data', () => ({
  MEALS: [
    {
      id: 'm1',
      categoryIds: ['c1', 'c2'],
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

describe('MealsOverviewScreen', () => {
  const mockNavigate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useNavigation.mockReturnValue({
      navigate: mockNavigate,
    });
  });

  it('renders MealsList component', () => {
    const route = { params: { categoryId: 'c1' } };
    const { getByTestId } = render(<MealsOverviewScreen route={route} />);

    const mealsList = getByTestId('meals-list-container');
    expect(mealsList).toBeTruthy();
  });

  it('filters meals by category ID', () => {
    const route = { params: { categoryId: 'c1' } };
    const { getByText } = render(<MealsOverviewScreen route={route} />);

    // Should show meals with categoryId 'c1'
    expect(getByText('Spaghetti')).toBeTruthy();
    expect(getByText('Pizza')).toBeTruthy();
  });

  it('filters meals correctly for different category', () => {
    const route = { params: { categoryId: 'c2' } };
    const { getByText, queryByText } = render(
      <MealsOverviewScreen route={route} />
    );

    // Should show meals with categoryId 'c2'
    expect(getByText('Spaghetti')).toBeTruthy();
    expect(getByText('Lasagna')).toBeTruthy();
  });

  it('renders correct number of meals for category', () => {
    const route = { params: { categoryId: 'c1' } };
    const { getAllByTestId } = render(<MealsOverviewScreen route={route} />);

    const mealItems = getAllByTestId('meal-item-container');
    expect(mealItems.length).toBe(2); // m1 and m2
  });

  it('handles category with no meals', () => {
    const route = { params: { categoryId: 'c99' } };
    const { getByTestId } = render(<MealsOverviewScreen route={route} />);

    // Should still render MealsList even with empty array
    const mealsList = getByTestId('meals-list-container');
    expect(mealsList).toBeTruthy();
  });

  it('uses navigation hook', () => {
    const route = { params: { categoryId: 'c1' } };
    render(<MealsOverviewScreen route={route} />);

    expect(useNavigation).toHaveBeenCalled();
  });

  it('extracts categoryId from route params', () => {
    const route = { params: { categoryId: 'c2' } };
    const { getByText } = render(<MealsOverviewScreen route={route} />);

    // Verify correct meals are shown based on categoryId
    expect(getByText('Lasagna')).toBeTruthy();
  });

  describe('meal filtering', () => {
    it('filters meals that include the category ID', () => {
      const route = { params: { categoryId: 'c1' } };
      const { getAllByTestId } = render(<MealsOverviewScreen route={route} />);

      const mealItems = getAllByTestId('meal-item-container');
      expect(mealItems.length).toBe(2);
    });

    it('shows meals with multiple categories correctly', () => {
      const route = { params: { categoryId: 'c2' } };
      const { getByText } = render(<MealsOverviewScreen route={route} />);

      // m1 has both c1 and c2, should appear in c2 results
      expect(getByText('Spaghetti')).toBeTruthy();
      expect(getByText('Lasagna')).toBeTruthy();
    });
  });

  describe('edge cases', () => {
    it('handles undefined categoryId gracefully', () => {
      const route = { params: {} };
      const { getByTestId } = render(<MealsOverviewScreen route={route} />);

      const mealsList = getByTestId('meals-list-container');
      expect(mealsList).toBeTruthy();
    });

    it('handles null route params gracefully', () => {
      const route = { params: { categoryId: null } };
      const { getByTestId } = render(<MealsOverviewScreen route={route} />);

      const mealsList = getByTestId('meals-list-container');
      expect(mealsList).toBeTruthy();
    });
  });

  describe('MealsList integration', () => {
    it('passes filtered meals to MealsList', () => {
      const route = { params: { categoryId: 'c1' } };
      const { getAllByTestId } = render(<MealsOverviewScreen route={route} />);

      const mealItems = getAllByTestId('meal-item-container');
      expect(mealItems.length).toBeGreaterThan(0);
    });

    it('displays meal titles correctly', () => {
      const route = { params: { categoryId: 'c1' } };
      const { getByText } = render(<MealsOverviewScreen route={route} />);

      expect(getByText('Spaghetti')).toBeTruthy();
      expect(getByText('Pizza')).toBeTruthy();
    });
  });
});
