import { render, fireEvent } from '@testing-library/react-native';
import IconButton from '../IconButton';

describe('IconButton', () => {
  it('renders correctly with provided props', () => {
    const { getByTestId, UNSAFE_getByType } = render(
      <IconButton icon="star" color="#fff" onPress={() => {}} />
    );

    const pressable = getByTestId('icon-button');
    expect(pressable).toBeTruthy();

    const Ionicons = require('@expo/vector-icons').Ionicons;
    const icon = UNSAFE_getByType(Ionicons);
    expect(icon).toBeTruthy();
  });

  it('renders with the correct icon name', () => {
    const { UNSAFE_getByType } = render(
      <IconButton icon="heart" color="red" onPress={() => {}} />
    );

    const Ionicons = require('@expo/vector-icons').Ionicons;
    const icon = UNSAFE_getByType(Ionicons);
    expect(icon.props.name).toBe('heart');
  });

  it('renders with the correct color', () => {
    const { UNSAFE_getByType } = render(
      <IconButton icon="star" color="blue" onPress={() => {}} />
    );

    const Ionicons = require('@expo/vector-icons').Ionicons;
    const icon = UNSAFE_getByType(Ionicons);
    expect(icon.props.color).toBe('blue');
  });

  it('renders with the correct size', () => {
    const { UNSAFE_getByType } = render(
      <IconButton icon="star" color="#fff" onPress={() => {}} />
    );

    const Ionicons = require('@expo/vector-icons').Ionicons;
    const icon = UNSAFE_getByType(Ionicons);
    expect(icon.props.size).toBe(24);
  });

  it('calls onPress when pressed', () => {
    const onPressMock = jest.fn();
    const { getByTestId } = render(
      <IconButton icon="star" color="#fff" onPress={onPressMock} />
    );

    const pressable = getByTestId('icon-button');
    fireEvent.press(pressable);

    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('has pressable behavior with accessible prop', () => {
    const { getByTestId } = render(
      <IconButton icon="star" color="#fff" onPress={() => {}} />
    );

    const pressable = getByTestId('icon-button');

    // Verify the component is accessible (a characteristic of Pressable)
    expect(pressable.props.accessible).toBe(true);
  });

  it('has correct container dimensions', () => {
    const { getByTestId } = render(
      <IconButton icon="star" color="#fff" onPress={() => {}} />
    );

    const pressable = getByTestId('icon-button');
    const style = pressable.props.style;

    const containerStyle = Array.isArray(style)
      ? style.find(s => s && s.width !== undefined)
      : style;

    expect(containerStyle).toMatchObject({
      width: 48,
      height: 30,
      alignItems: 'center',
      justifyContent: 'center',
    });
  });
});
