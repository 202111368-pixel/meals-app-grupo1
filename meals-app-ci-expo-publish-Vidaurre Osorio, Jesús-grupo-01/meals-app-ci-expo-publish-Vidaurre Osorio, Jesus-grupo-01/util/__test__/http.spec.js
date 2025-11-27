import axios from 'axios';
import {
  addFavoriteMeal,
  updateFavoriteMeal,
  removeFavoriteMeal,
  fetchFavoriteMeals,
  fetchMeals,
  fetchCategories,
} from '../http';

jest.mock('axios');
jest.mock('../../config/firebase', () => ({
  firebaseConfig: {
    databaseURL: 'https://test-database.firebaseio.com',
  },
}));

describe('http utility', () => {
  const BASE_URL = 'https://test-database.firebaseio.com';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('addFavoriteMeal', () => {
    it('posts meal to favorites endpoint', async () => {
      const mockMeal = {
        id: '1',
        title: 'Test Meal',
        duration: 30,
      };

      axios.post.mockResolvedValue({ data: { name: 'new-id' } });

      await addFavoriteMeal(mockMeal);

      expect(axios.post).toHaveBeenCalledTimes(1);
      expect(axios.post).toHaveBeenCalledWith(
        `${BASE_URL}/favorites.json`,
        mockMeal
      );
    });

    it('handles post request correctly', async () => {
      const meal = { title: 'Pizza', duration: 45 };
      axios.post.mockResolvedValue({ data: {} });

      await expect(addFavoriteMeal(meal)).resolves.not.toThrow();
    });

    it('propagates errors from axios', async () => {
      const error = new Error('Network error');
      axios.post.mockRejectedValue(error);

      await expect(addFavoriteMeal({})).rejects.toThrow('Network error');
    });
  });

  describe('updateFavoriteMeal', () => {
    it('puts updated meal to correct endpoint', async () => {
      const mealId = 'meal-123';
      const updatedMeal = {
        title: 'Updated Meal',
        duration: 60,
      };

      axios.put.mockResolvedValue({ data: updatedMeal });

      await updateFavoriteMeal(mealId, updatedMeal);

      expect(axios.put).toHaveBeenCalledTimes(1);
      expect(axios.put).toHaveBeenCalledWith(
        `${BASE_URL}/favorites/${mealId}.json`,
        updatedMeal
      );
    });

    it('handles update request correctly', async () => {
      axios.put.mockResolvedValue({ data: {} });

      await expect(
        updateFavoriteMeal('id-1', { title: 'New Title' })
      ).resolves.not.toThrow();
    });

    it('propagates errors from axios', async () => {
      const error = new Error('Update failed');
      axios.put.mockRejectedValue(error);

      await expect(updateFavoriteMeal('id', {})).rejects.toThrow(
        'Update failed'
      );
    });
  });

  describe('removeFavoriteMeal', () => {
    it('deletes meal from correct endpoint', async () => {
      const mealId = 'meal-456';

      axios.delete.mockResolvedValue({ data: null });

      await removeFavoriteMeal(mealId);

      expect(axios.delete).toHaveBeenCalledTimes(1);
      expect(axios.delete).toHaveBeenCalledWith(
        `${BASE_URL}/favorites/${mealId}.json`
      );
    });

    it('handles delete request correctly', async () => {
      axios.delete.mockResolvedValue({ data: null });

      await expect(removeFavoriteMeal('id-1')).resolves.not.toThrow();
    });

    it('propagates errors from axios', async () => {
      const error = new Error('Delete failed');
      axios.delete.mockRejectedValue(error);

      await expect(removeFavoriteMeal('id')).rejects.toThrow('Delete failed');
    });
  });

  describe('fetchFavoriteMeals', () => {
    it('fetches and transforms favorite meals correctly', async () => {
      const mockData = {
        'meal-1': {
          title: 'Meal 1',
          duration: 30,
        },
        'meal-2': {
          title: 'Meal 2',
          duration: 45,
        },
      };

      axios.get.mockResolvedValue({ data: mockData });

      const result = await fetchFavoriteMeals();

      expect(axios.get).toHaveBeenCalledWith(`${BASE_URL}/favorites.json`);
      expect(result).toEqual([
        { id: 'meal-1', title: 'Meal 1', duration: 30 },
        { id: 'meal-2', title: 'Meal 2', duration: 45 },
      ]);
    });

    it('returns empty array when no favorites', async () => {
      axios.get.mockResolvedValue({ data: {} });

      const result = await fetchFavoriteMeals();

      expect(result).toEqual([]);
    });

    it('returns empty array when data is null', async () => {
      axios.get.mockResolvedValue({ data: null });

      const result = await fetchFavoriteMeals();

      expect(result).toEqual([]);
    });

    it('handles single favorite meal', async () => {
      const mockData = {
        'single-meal': {
          title: 'Only Meal',
          duration: 20,
        },
      };

      axios.get.mockResolvedValue({ data: mockData });

      const result = await fetchFavoriteMeals();

      expect(result).toEqual([
        { id: 'single-meal', title: 'Only Meal', duration: 20 },
      ]);
    });

    it('preserves all meal properties', async () => {
      const mockData = {
        'meal-1': {
          title: 'Complex Meal',
          duration: 30,
          complexity: 'hard',
          affordability: 'luxurious',
          imageUrl: 'https://example.com/image.jpg',
          ingredients: ['ingredient1', 'ingredient2'],
        },
      };

      axios.get.mockResolvedValue({ data: mockData });

      const result = await fetchFavoriteMeals();

      expect(result[0]).toMatchObject({
        id: 'meal-1',
        title: 'Complex Meal',
        duration: 30,
        complexity: 'hard',
        affordability: 'luxurious',
        imageUrl: 'https://example.com/image.jpg',
        ingredients: ['ingredient1', 'ingredient2'],
      });
    });

    it('propagates errors from axios', async () => {
      const error = new Error('Fetch failed');
      axios.get.mockRejectedValue(error);

      await expect(fetchFavoriteMeals()).rejects.toThrow('Fetch failed');
    });
  });

  describe('fetchMeals', () => {
    it('fetches and transforms meals correctly', async () => {
      const mockData = {
        'meal-a': {
          title: 'Meal A',
          duration: 25,
        },
        'meal-b': {
          title: 'Meal B',
          duration: 35,
        },
        'meal-c': {
          title: 'Meal C',
          duration: 50,
        },
      };

      axios.get.mockResolvedValue({ data: mockData });

      const result = await fetchMeals();

      expect(axios.get).toHaveBeenCalledWith(`${BASE_URL}/meals.json`);
      expect(result).toEqual([
        { id: 'meal-a', title: 'Meal A', duration: 25 },
        { id: 'meal-b', title: 'Meal B', duration: 35 },
        { id: 'meal-c', title: 'Meal C', duration: 50 },
      ]);
    });

    it('returns empty array when no meals', async () => {
      axios.get.mockResolvedValue({ data: {} });

      const result = await fetchMeals();

      expect(result).toEqual([]);
    });

    it('returns empty array when data is null', async () => {
      axios.get.mockResolvedValue({ data: null });

      const result = await fetchMeals();

      expect(result).toEqual([]);
    });

    it('handles large dataset', async () => {
      const mockData = {};
      for (let i = 0; i < 100; i++) {
        mockData[`meal-${i}`] = {
          title: `Meal ${i}`,
          duration: 30,
        };
      }

      axios.get.mockResolvedValue({ data: mockData });

      const result = await fetchMeals();

      expect(result.length).toBe(100);
      expect(result[0]).toMatchObject({
        id: expect.any(String),
        title: expect.any(String),
        duration: 30,
      });
    });

    it('propagates errors from axios', async () => {
      const error = new Error('Failed to fetch meals');
      axios.get.mockRejectedValue(error);

      await expect(fetchMeals()).rejects.toThrow('Failed to fetch meals');
    });
  });

  describe('fetchCategories', () => {
    it('fetches and transforms categories correctly', async () => {
      const mockData = {
        'cat-1': {
          title: 'Italian',
          color: '#ff0000',
        },
        'cat-2': {
          title: 'Asian',
          color: '#00ff00',
        },
      };

      axios.get.mockResolvedValue({ data: mockData });

      const result = await fetchCategories();

      expect(axios.get).toHaveBeenCalledWith(`${BASE_URL}/categories.json`);
      expect(result).toEqual([
        { id: 'cat-1', title: 'Italian', color: '#ff0000' },
        { id: 'cat-2', title: 'Asian', color: '#00ff00' },
      ]);
    });

    it('returns empty array when no categories', async () => {
      axios.get.mockResolvedValue({ data: {} });

      const result = await fetchCategories();

      expect(result).toEqual([]);
    });

    it('returns empty array when data is null', async () => {
      axios.get.mockResolvedValue({ data: null });

      const result = await fetchCategories();

      expect(result).toEqual([]);
    });

    it('handles single category', async () => {
      const mockData = {
        'single-cat': {
          title: 'Mexican',
          color: '#0000ff',
        },
      };

      axios.get.mockResolvedValue({ data: mockData });

      const result = await fetchCategories();

      expect(result).toEqual([
        { id: 'single-cat', title: 'Mexican', color: '#0000ff' },
      ]);
    });

    it('preserves all category properties', async () => {
      const mockData = {
        'cat-1': {
          title: 'French',
          color: '#ff00ff',
          iconName: 'restaurant',
          description: 'Fine dining',
        },
      };

      axios.get.mockResolvedValue({ data: mockData });

      const result = await fetchCategories();

      expect(result[0]).toMatchObject({
        id: 'cat-1',
        title: 'French',
        color: '#ff00ff',
        iconName: 'restaurant',
        description: 'Fine dining',
      });
    });

    it('propagates errors from axios', async () => {
      const error = new Error('Failed to fetch categories');
      axios.get.mockRejectedValue(error);

      await expect(fetchCategories()).rejects.toThrow(
        'Failed to fetch categories'
      );
    });
  });

});
