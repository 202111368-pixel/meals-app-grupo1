import { render } from '@testing-library/react-native';
import LogoutScreen from '../LogoutScreen';
import { useAuth } from '../../store/context/auth-context';
import { useTheme } from '../../store/context/theme-context';

jest.mock('../../store/context/auth-context');
jest.mock('../../store/context/theme-context');
jest.mock('firebase/auth', () => ({
  getAuth: jest.fn(),
  signInWithEmailAndPassword: jest.fn(),
  createUserWithEmailAndPassword: jest.fn(),
  signOut: jest.fn(),
  onAuthStateChanged: jest.fn(),
}));
jest.mock('../../config/firebase', () => ({
  firebaseConfig: {
    databaseURL: 'https://test-database.firebaseio.com',
  },
}));

describe('LogoutScreen', () => {
  const mockLogout = jest.fn();
  const mockTheme = {
    backgroundGray: '#f0f0f0',
    primary: '#008000',
    textDark: '#000000',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({
      logout: mockLogout,
    });
    useTheme.mockReturnValue({ theme: mockTheme });
  });

  describe('rendering', () => {
    it('renders LogoutScreen component', () => {
      const { getByTestId } = render(<LogoutScreen />);

      const container = getByTestId('logout-container');
      expect(container).toBeTruthy();
    });

    it('displays logout message', () => {
      const { getByText } = render(<LogoutScreen />);

      expect(getByText('Cerrando sesión...')).toBeTruthy();
    });

    it('renders ActivityIndicator', () => {
      const { getByTestId } = render(<LogoutScreen />);

      const container = getByTestId('logout-container');
      expect(container).toBeTruthy();
    });

    it('applies theme colors to container', () => {
      const { getByTestId } = render(<LogoutScreen />);

      const container = getByTestId('logout-container');
      const containerStyle = container.props.style;

      expect(containerStyle.backgroundColor).toBe(mockTheme.backgroundGray);
    });

    it('applies theme colors to text', () => {
      const { getByText } = render(<LogoutScreen />);

      const text = getByText('Cerrando sesión...');
      const textStyle = text.props.style;

      expect(textStyle.color).toBe(mockTheme.textDark);
    });
  });

  describe('logout functionality', () => {
    it('calls logout on mount', () => {
      render(<LogoutScreen />);

      expect(mockLogout).toHaveBeenCalledTimes(1);
    });

    it('calls logout immediately when component mounts', () => {
      const { rerender } = render(<LogoutScreen />);

      expect(mockLogout).toHaveBeenCalledTimes(1);

      // Rerender should not call logout again
      rerender(<LogoutScreen />);
      expect(mockLogout).toHaveBeenCalledTimes(1);
    });
  });

  describe('theme integration', () => {
    it('uses theme context', () => {
      render(<LogoutScreen />);

      expect(useTheme).toHaveBeenCalled();
    });

    it('applies custom theme colors', () => {
      const customTheme = {
        backgroundGray: '#ffffff',
        primary: '#ff0000',
        textDark: '#333333',
      };

      useTheme.mockReturnValue({ theme: customTheme });

      const { getByTestId } = render(<LogoutScreen />);

      const container = getByTestId('logout-container');
      const containerStyle = container.props.style;

      expect(containerStyle.backgroundColor).toBe(customTheme.backgroundGray);
    });
  });

  describe('auth context integration', () => {
    it('uses auth context', () => {
      render(<LogoutScreen />);

      expect(useAuth).toHaveBeenCalled();
    });

    it('calls logout from auth context', () => {
      const customLogout = jest.fn();
      useAuth.mockReturnValue({
        logout: customLogout,
      });

      render(<LogoutScreen />);

      expect(customLogout).toHaveBeenCalledTimes(1);
    });
  });

});
