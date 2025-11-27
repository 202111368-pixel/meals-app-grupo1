import { render, fireEvent, waitFor } from '@testing-library/react-native';
import LoginScreen from '../LoginScreen';
import { useAuth } from '../../store/context/auth-context';
import { useTheme } from '../../store/context/theme-context';
import { Alert } from 'react-native';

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

jest.spyOn(Alert, 'alert');

describe('LoginScreen', () => {
  const mockLogin = jest.fn();
  const mockNavigation = {
    navigate: jest.fn(),
  };
  const mockTheme = {
    backgroundGray: '#f0f0f0',
    primary: '#008000',
    white: '#ffffff',
    textDark: '#000000',
    textDarkGray: '#666666',
    backgroundGreenLight: '#e0f0e0',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    Alert.alert.mockClear();
    useAuth.mockReturnValue({
      login: mockLogin,
    });
    useTheme.mockReturnValue({ theme: mockTheme });
  });

  describe('rendering', () => {
    it('renders LoginScreen with all elements', () => {
      const { getByText, getByPlaceholderText } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      expect(getByText('Bienvenido')).toBeTruthy();
      expect(getByText('Ingresa a tu cuenta')).toBeTruthy();
      expect(getByPlaceholderText('correo@ejemplo.com')).toBeTruthy();
      expect(getByPlaceholderText('Ingresa tu contraseña')).toBeTruthy();
      expect(getByText('Iniciar Sesión')).toBeTruthy();
      expect(getByText('¿No tienes una cuenta?')).toBeTruthy();
      expect(getByText('Regístrate')).toBeTruthy();
    });

    it('renders input labels', () => {
      const { getByText } = render(<LoginScreen navigation={mockNavigation} />);

      expect(getByText('Correo Electrónico')).toBeTruthy();
      expect(getByText('Contraseña')).toBeTruthy();
    });
  });

  describe('login functionality', () => {
    it('calls login with valid credentials', async () => {
      mockLogin.mockResolvedValue({ success: true });

      const { getByPlaceholderText, getByText } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByPlaceholderText('correo@ejemplo.com');
      const passwordInput = getByPlaceholderText('Ingresa tu contraseña');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');

      const loginButton = getByText('Iniciar Sesión');
      fireEvent.press(loginButton);

      await waitFor(() => {
        expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'password123');
      });
    });

    it('shows error for user-not-found', async () => {
      mockLogin.mockResolvedValue({
        success: false,
        error: 'auth/user-not-found',
      });

      const { getByPlaceholderText, getByText } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      fireEvent.changeText(getByPlaceholderText('correo@ejemplo.com'), 'test@example.com');
      fireEvent.changeText(getByPlaceholderText('Ingresa tu contraseña'), 'password123');
      fireEvent.press(getByText('Iniciar Sesión'));

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Error de inicio de sesión',
          'No existe una cuenta con este correo'
        );
      });
    });

    it('shows error for wrong-password', async () => {
      mockLogin.mockResolvedValue({
        success: false,
        error: 'auth/wrong-password',
      });

      const { getByPlaceholderText, getByText } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      fireEvent.changeText(getByPlaceholderText('correo@ejemplo.com'), 'test@example.com');
      fireEvent.changeText(getByPlaceholderText('Ingresa tu contraseña'), 'wrongpassword');
      fireEvent.press(getByText('Iniciar Sesión'));

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Error de inicio de sesión',
          'Contraseña incorrecta'
        );
      });
    });

    it('shows error for invalid-email', async () => {
      mockLogin.mockResolvedValue({
        success: false,
        error: 'auth/invalid-email',
      });

      const { getByPlaceholderText, getByText } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      fireEvent.changeText(getByPlaceholderText('correo@ejemplo.com'), 'invalid-email');
      fireEvent.changeText(getByPlaceholderText('Ingresa tu contraseña'), 'password123');
      fireEvent.press(getByText('Iniciar Sesión'));

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Error de inicio de sesión',
          'Correo electrónico inválido'
        );
      });
    });

    it('shows error for invalid-credential', async () => {
      mockLogin.mockResolvedValue({
        success: false,
        error: 'auth/invalid-credential',
      });

      const { getByPlaceholderText, getByText } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      fireEvent.changeText(getByPlaceholderText('correo@ejemplo.com'), 'test@example.com');
      fireEvent.changeText(getByPlaceholderText('Ingresa tu contraseña'), 'wrongpassword');
      fireEvent.press(getByText('Iniciar Sesión'));

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Error de inicio de sesión',
          'Credenciales inválidas. Verifica tu correo y contraseña'
        );
      });
    });

    it('shows generic error for unknown errors', async () => {
      mockLogin.mockResolvedValue({
        success: false,
        error: 'unknown-error',
      });

      const { getByPlaceholderText, getByText } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      fireEvent.changeText(getByPlaceholderText('correo@ejemplo.com'), 'test@example.com');
      fireEvent.changeText(getByPlaceholderText('Ingresa tu contraseña'), 'password123');
      fireEvent.press(getByText('Iniciar Sesión'));

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Error de inicio de sesión',
          'Ocurrió un error al iniciar sesión'
        );
      });
    });
  });


  describe('navigation', () => {
    it('navigates to Signup screen when Regístrate is pressed', () => {
      const { getByText } = render(<LoginScreen navigation={mockNavigation} />);

      const signupLink = getByText('Regístrate');
      fireEvent.press(signupLink);

      expect(mockNavigation.navigate).toHaveBeenCalledWith('Signup');
    });
  });

  describe('loading state', () => {
    it('disables inputs during login', async () => {
      mockLogin.mockImplementation(
        () => new Promise((resolve) => setTimeout(() => resolve({ success: true }), 100))
      );

      const { getByPlaceholderText, getByText } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      const emailInput = getByPlaceholderText('correo@ejemplo.com');
      const passwordInput = getByPlaceholderText('Ingresa tu contraseña');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');

      const loginButton = getByText('Iniciar Sesión');
      fireEvent.press(loginButton);

      await waitFor(() => {
        expect(emailInput.props.editable).toBe(false);
        expect(passwordInput.props.editable).toBe(false);
      });
    });

    it('shows loading indicator during login', async () => {
      mockLogin.mockImplementation(
        () => new Promise((resolve) => setTimeout(() => resolve({ success: true }), 100))
      );

      const { getByPlaceholderText, getByText, UNSAFE_getAllByType } = render(
        <LoginScreen navigation={mockNavigation} />
      );

      fireEvent.changeText(getByPlaceholderText('correo@ejemplo.com'), 'test@example.com');
      fireEvent.changeText(getByPlaceholderText('Ingresa tu contraseña'), 'password123');
      fireEvent.press(getByText('Iniciar Sesión'));

      await waitFor(() => {
        const ActivityIndicator = require('react-native').ActivityIndicator;
        const indicators = UNSAFE_getAllByType(ActivityIndicator);
        expect(indicators.length).toBeGreaterThan(0);
      });
    });
  });

  describe('theme integration', () => {
    it('uses theme context', () => {
      render(<LoginScreen navigation={mockNavigation} />);

      expect(useTheme).toHaveBeenCalled();
    });
  });

  describe('auth context integration', () => {
    it('uses auth context', () => {
      render(<LoginScreen navigation={mockNavigation} />);

      expect(useAuth).toHaveBeenCalled();
    });
  });
});
