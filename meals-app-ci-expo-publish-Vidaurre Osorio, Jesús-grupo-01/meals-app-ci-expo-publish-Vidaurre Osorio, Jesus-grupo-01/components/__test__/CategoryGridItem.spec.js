import { render, fireEvent } from '@testing-library/react-native';
import CategoryGridItem from '../CategoryGridItem';
import { LinearGradient } from 'expo-linear-gradient';

describe('CategoryGridItem', () => {
  const defaultProps = {
    title: 'Test Category',
    color: '#FF6347',
    iconName: 'pizza',
    onPress: jest.fn(),
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with provided props', () => {
    const { getByText, getByTestId } = render(
      <CategoryGridItem {...defaultProps} />
    );

    expect(getByText('Test Category')).toBeTruthy();
    expect(getByTestId('category-grid-item')).toBeTruthy();
  });

  it('displays the correct title', () => {
    const { getByText } = render(<CategoryGridItem {...defaultProps} />);
    const titleElement = getByText('Test Category');
    expect(titleElement).toBeTruthy();
  });

  it('renders icon with correct props', () => {
    const { UNSAFE_getByType } = render(<CategoryGridItem {...defaultProps} />);
    const Ionicons = require('@expo/vector-icons').Ionicons;
    const icon = UNSAFE_getByType(Ionicons);

    expect(icon.props.name).toBe('pizza');
    expect(icon.props.size).toBe(40);
  });

  it('calls onPress when pressed', () => {
    const onPressMock = jest.fn();
    const { getByTestId } = render(
      <CategoryGridItem {...defaultProps} onPress={onPressMock} />
    );

    const pressable = getByTestId('category-pressable');
    fireEvent.press(pressable);

    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('renders LinearGradient with correct colors', () => {
    const { UNSAFE_getByType } = render(<CategoryGridItem {...defaultProps} />);
    const gradient = UNSAFE_getByType(LinearGradient);

    expect(gradient).toBeTruthy();
    expect(gradient.props.colors).toEqual([
      '#FF6347',
      '#FF6347dd',
      '#FF6347bb',
    ]);
  });

  it('applies correct gradient start and end positions', () => {
    const { UNSAFE_getByType } = render(<CategoryGridItem {...defaultProps} />);
    const gradient = UNSAFE_getByType(LinearGradient);

    expect(gradient.props.start).toEqual({ x: 0, y: 0 });
    expect(gradient.props.end).toEqual({ x: 1, y: 1 });
  });

  it('renders decorative line', () => {
    const { getByTestId } = render(<CategoryGridItem {...defaultProps} />);
    const decorativeLine = getByTestId('decorative-line');
    expect(decorativeLine).toBeTruthy();
  });

  it('has correct grid item styling', () => {
    const { getByTestId } = render(<CategoryGridItem {...defaultProps} />);
    const gridItem = getByTestId('category-grid-item');

    const itemStyle = gridItem.props.style;

    expect(itemStyle.flex).toBe(1);
    expect(itemStyle.margin).toBe(16);
    expect(itemStyle.height).toBe(150);
    expect(itemStyle.borderRadius).toBe(16);
  });

  it('handles different colors correctly', () => {
    const customColor = '#00FF00';
    const { UNSAFE_getByType } = render(
      <CategoryGridItem {...defaultProps} color={customColor} />
    );
    const gradient = UNSAFE_getByType(LinearGradient);

    expect(gradient.props.colors).toEqual([
      '#00FF00',
      '#00FF00dd',
      '#00FF00bb',
    ]);
  });

  it('handles different icon names', () => {
    const { UNSAFE_getByType } = render(
      <CategoryGridItem {...defaultProps} iconName="fast-food" />
    );
    const Ionicons = require('@expo/vector-icons').Ionicons;
    const icon = UNSAFE_getByType(Ionicons);

    expect(icon.props.name).toBe('fast-food');
  });

  it('renders with different titles', () => {
    const { getByText } = render(
      <CategoryGridItem {...defaultProps} title="Italian Cuisine" />
    );

    expect(getByText('Italian Cuisine')).toBeTruthy();
  });

  it('getGradientColors function generates correct gradient array', () => {
    const { UNSAFE_getByType } = render(<CategoryGridItem {...defaultProps} />);
    const gradient = UNSAFE_getByType(LinearGradient);

    expect(gradient.props.colors).toHaveLength(3);
    expect(gradient.props.colors[0]).toBe(defaultProps.color);
    expect(gradient.props.colors[1]).toContain(defaultProps.color);
    expect(gradient.props.colors[2]).toContain(defaultProps.color);
  });
});
