import { render, fireEvent, waitFor } from '@testing-library/react-native';
import ChatScreen from '../ChatScreen';
import { useTheme } from '../../store/context/theme-context';

jest.mock('../../store/context/theme-context');

// Mock timers for setTimeout
jest.useFakeTimers();

describe('ChatScreen', () => {
  const mockTheme = {
    backgroundGray: '#f0f0f0',
    primary: '#008000',
    white: '#ffffff',
    textDark: '#000000',
    textDarkGray: '#666666',
    textGray: '#999999',
    textLightGray: '#cccccc',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useTheme.mockReturnValue({ theme: mockTheme });
  });

  describe('initial rendering', () => {
    it('renders ChatScreen with welcome message', () => {
      const { getByText } = render(<ChatScreen />);

      expect(
        getByText(
          'Hola! Bienvenido al chat de Comidas Peruanas. ¿En qué puedo ayudarte?'
        )
      ).toBeTruthy();
    });

    it('renders input field with placeholder', () => {
      const { getByPlaceholderText } = render(<ChatScreen />);

      expect(getByPlaceholderText('Escribe un mensaje...')).toBeTruthy();
    });
  });

  describe('sending messages', () => {
    it('sends user message when send button is pressed', () => {
      const { getByPlaceholderText, getByText, UNSAFE_getAllByType } = render(
        <ChatScreen />
      );

      const input = getByPlaceholderText('Escribe un mensaje...');
      fireEvent.changeText(input, 'Hola, ¿qué platillos tienen?');

      const TouchableOpacity = require('react-native').TouchableOpacity;
      const buttons = UNSAFE_getAllByType(TouchableOpacity);
      const sendButton = buttons[0]; // First TouchableOpacity is send button

      fireEvent.press(sendButton);

      expect(getByText('Hola, ¿qué platillos tienen?')).toBeTruthy();
    });

    it('clears input after sending message', () => {
      const { getByPlaceholderText, UNSAFE_getAllByType } = render(<ChatScreen />);

      const input = getByPlaceholderText('Escribe un mensaje...');
      fireEvent.changeText(input, 'Test message');

      const TouchableOpacity = require('react-native').TouchableOpacity;
      const buttons = UNSAFE_getAllByType(TouchableOpacity);
      const sendButton = buttons[0];

      fireEvent.press(sendButton);

      expect(input.props.value).toBe('');
    });

    it('does not send empty message', () => {
      const { getByPlaceholderText, UNSAFE_getAllByType } = render(<ChatScreen />);

      const input = getByPlaceholderText('Escribe un mensaje...');
      fireEvent.changeText(input, '   '); // Only whitespace

      const TouchableOpacity = require('react-native').TouchableOpacity;
      const buttons = UNSAFE_getAllByType(TouchableOpacity);
      const sendButton = buttons[0];

      fireEvent.press(sendButton);

      // Input should still have the whitespace since message wasn't sent
      expect(input.props.value).toBe('   ');
    });

    it('generates bot response after user message', async () => {
      const { getByPlaceholderText, UNSAFE_getAllByType, getByText } = render(
        <ChatScreen />
      );

      const input = getByPlaceholderText('Escribe un mensaje...');
      fireEvent.changeText(input, 'Necesito ayuda');

      const TouchableOpacity = require('react-native').TouchableOpacity;
      const buttons = UNSAFE_getAllByType(TouchableOpacity);
      fireEvent.press(buttons[0]);

      // Fast-forward timer to trigger bot response
      jest.runAllTimers();

      await waitFor(() => {
        expect(
          getByText(
            'Gracias por tu mensaje. Estoy aquí para ayudarte con información sobre las comidas peruanas.'
          )
        ).toBeTruthy();
      });
    });
  });

});
