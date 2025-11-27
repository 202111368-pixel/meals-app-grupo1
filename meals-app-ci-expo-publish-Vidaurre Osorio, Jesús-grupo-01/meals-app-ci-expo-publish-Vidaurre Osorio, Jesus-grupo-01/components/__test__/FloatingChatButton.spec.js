import { render, fireEvent, waitFor } from '@testing-library/react-native';
import FloatingChatButton from '../FloatingChatButton';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../store/context/theme-context';

jest.mock('@react-navigation/native');
jest.mock('../../store/context/theme-context');

describe('FloatingChatButton', () => {
  const mockNavigate = jest.fn();
  const mockGetState = jest.fn();
  const mockAddListener = jest.fn();

  const mockTheme = {
    primary: '#007AFF',
    white: '#FFFFFF',
  };

  beforeEach(() => {
    jest.clearAllMocks();

    useTheme.mockReturnValue({ theme: mockTheme });

    mockGetState.mockReturnValue({
      index: 0,
      routes: [{ name: 'Home' }],
    });

    mockAddListener.mockReturnValue(jest.fn());

    useNavigation.mockReturnValue({
      navigate: mockNavigate,
      getState: mockGetState,
      addListener: mockAddListener,
    });
  });

  it('renders correctly when not on Chat screen', () => {
    const { getByTestId } = render(<FloatingChatButton />);
    const button = getByTestId('floating-chat-button');
    expect(button).toBeTruthy();
  });

  it('does not render when on Chat screen', () => {
    mockGetState.mockReturnValue({
      index: 0,
      routes: [{ name: 'Chat' }],
    });

    const { queryByTestId } = render(<FloatingChatButton />);
    const button = queryByTestId('floating-chat-button');
    expect(button).toBeNull();
  });

  it('navigates to Chat screen when pressed', () => {
    const { getByTestId } = render(<FloatingChatButton />);
    const button = getByTestId('floating-chat-button');

    fireEvent.press(button);

    expect(mockNavigate).toHaveBeenCalledWith('Chat');
  });

  it('applies theme primary color to button', () => {
    const { getByTestId } = render(<FloatingChatButton />);
    const button = getByTestId('floating-chat-button');

    const buttonStyle = Array.isArray(button.props.style)
      ? button.props.style.find(s => s && s.backgroundColor)
      : button.props.style;

    expect(buttonStyle.backgroundColor).toBe(mockTheme.primary);
  });

  it('displays chat icon with correct color', () => {
    const { UNSAFE_getByType } = render(<FloatingChatButton />);
    const Ionicons = require('@expo/vector-icons').Ionicons;
    const icon = UNSAFE_getByType(Ionicons);

    expect(icon.props.name).toBe('chatbubble-ellipses');
    expect(icon.props.color).toBe(mockTheme.white);
    expect(icon.props.size).toBe(28);
  });

  it('has correct button styling', () => {
    const { getByTestId } = render(<FloatingChatButton />);
    const button = getByTestId('floating-chat-button');

    // Verify the button has the floating button styling
    const buttonStyle = Array.isArray(button.props.style)
      ? button.props.style.find(s => s && s.position)
      : button.props.style;

    expect(buttonStyle.position).toBe('absolute');
    expect(buttonStyle.bottom).toBe(20);
    expect(buttonStyle.right).toBe(20);
  });

  it('adds navigation listener on mount', () => {
    render(<FloatingChatButton />);
    expect(mockAddListener).toHaveBeenCalledWith('state', expect.any(Function));
  });

  it('updates route when navigation state changes', () => {
    let stateListener;
    mockAddListener.mockImplementation((event, callback) => {
      if (event === 'state') {
        stateListener = callback;
      }
      return jest.fn();
    });

    const { queryByTestId, rerender } = render(<FloatingChatButton />);

    // Initially on Home screen, button should be visible
    expect(queryByTestId('floating-chat-button')).toBeTruthy();

    // Simulate navigation to Chat screen
    mockGetState.mockReturnValue({
      index: 0,
      routes: [{ name: 'Chat' }],
    });

    if (stateListener) {
      stateListener();
    }

    rerender(<FloatingChatButton />);
  });

  it('handles navigation getState error gracefully', () => {
    const consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();

    mockGetState.mockImplementation(() => {
      throw new Error('Navigation error');
    });

    const { queryByTestId } = render(<FloatingChatButton />);

    // Should still render but handle error
    expect(consoleLogSpy).toHaveBeenCalledWith(
      'Error getting initial route:',
      expect.any(Error)
    );

    consoleLogSpy.mockRestore();
  });
});
