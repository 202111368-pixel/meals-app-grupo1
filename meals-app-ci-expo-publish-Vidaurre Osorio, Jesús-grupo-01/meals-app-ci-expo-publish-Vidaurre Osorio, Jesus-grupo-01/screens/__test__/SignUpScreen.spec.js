import { render, fireEvent, waitFor } from '@testing-library/react-native';
import SignUpScreen from '../SignUpScreen';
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

// Mock Alert
jest.spyOn(Alert, 'alert');

describe('SignUpScreen', () => {
  const mockSignup = jest.fn();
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
      signup: mockSignup,
    });
    useTheme.mockReturnValue({ theme: mockTheme });
  });

  describe('rendering', () => {
    it('renders SignUpScreen component', () => {
      const { getAllByText } = render(<SignUpScreen navigation={mockNavigation} />);

      const crearCuentaElements = getAllByText('Crear Cuenta');
      expect(crearCuentaElements.length).toBe(2); // Title and button
    });

    it('displays header with icon and title', () => {
      const { getAllByText, getByText } = render(<SignUpScreen navigation={mockNavigation} />);

      const crearCuentaElements = getAllByText('Crear Cuenta');
      expect(crearCuentaElements.length).toBeGreaterThanOrEqual(1);
      expect(getByText('Regístrate para acceder a todas las comidas')).toBeTruthy();
    });

    it('renders email input field', () => {
      const { getByPlaceholderText } = render(
        <SignUpScreen navigation={mockNavigation} />
      );

      expect(getByPlaceholderText('correo@ejemplo.com')).toBeTruthy();
    });

    it('renders password input field', () => {
      const { getByPlaceholderText } = render(
        <SignUpScreen navigation={mockNavigation} />
      );

      expect(getByPlaceholderText('Mínimo 6 caracteres')).toBeTruthy();
    });

    it('renders confirm password input field', () => {
      const { getByPlaceholderText } = render(
        <SignUpScreen navigation={mockNavigation} />
      );

      expect(getByPlaceholderText('Confirma tu contraseña')).toBeTruthy();
    });

    it('renders signup button', () => {
      const { getAllByText } = render(<SignUpScreen navigation={mockNavigation} />);

      const crearCuentaElements = getAllByText('Crear Cuenta');
      expect(crearCuentaElements.length).toBeGreaterThanOrEqual(1);
    });

    it('renders password requirements', () => {
      const { getByText } = render(<SignUpScreen navigation={mockNavigation} />);

      expect(
        getByText('• La contraseña debe tener al menos 6 caracteres')
      ).toBeTruthy();
      expect(
        getByText('• Se recomienda usar letras, números y símbolos')
      ).toBeTruthy();
    });

    it('renders login navigation link', () => {
      const { getByText } = render(<SignUpScreen navigation={mockNavigation} />);

      expect(getByText('¿Ya tienes una cuenta?')).toBeTruthy();
      expect(getByText('Inicia Sesión')).toBeTruthy();
    });

    it('renders input labels', () => {
      const { getByText } = render(<SignUpScreen navigation={mockNavigation} />);

      expect(getByText('Correo Electrónico')).toBeTruthy();
      expect(getByText('Contraseña')).toBeTruthy();
      expect(getByText('Confirmar Contraseña')).toBeTruthy();
    });
  });

  describe('form validation', () => {
    it('shows alert when email is empty', async () => {
      const { getAllByText } = render(<SignUpScreen navigation={mockNavigation} />);

      const signupButton = getAllByText('Crear Cuenta')[1]; // Button is second instance
      fireEvent.press(signupButton);

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Error',
          'Por favor completa todos los campos'
        );
      });
    });

    it('shows alert when password is empty', async () => {
      const { getByPlaceholderText, getAllByText } = render(
        <SignUpScreen navigation={mockNavigation} />
      );

      const emailInput = getByPlaceholderText('correo@ejemplo.com');
      fireEvent.changeText(emailInput, 'test@example.com');

      const signupButton = getAllByText('Crear Cuenta')[1];
      fireEvent.press(signupButton);

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Error',
          'Por favor completa todos los campos'
        );
      });
    });

    it('shows alert when passwords do not match', async () => {
      const { getByPlaceholderText, getAllByText } = render(
        <SignUpScreen navigation={mockNavigation} />
      );

      const emailInput = getByPlaceholderText('correo@ejemplo.com');
      const passwordInput = getByPlaceholderText('Mínimo 6 caracteres');
      const confirmPasswordInput = getByPlaceholderText('Confirma tu contraseña');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.changeText(confirmPasswordInput, 'password456');

      const signupButton = getAllByText('Crear Cuenta')[1];
      fireEvent.press(signupButton);

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Error',
          'Las contraseñas no coinciden'
        );
      });
    });

    it('shows alert when password is less than 6 characters', async () => {
      const { getByPlaceholderText, getAllByText } = render(
        <SignUpScreen navigation={mockNavigation} />
      );

      const emailInput = getByPlaceholderText('correo@ejemplo.com');
      const passwordInput = getByPlaceholderText('Mínimo 6 caracteres');
      const confirmPasswordInput = getByPlaceholderText('Confirma tu contraseña');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, '12345');
      fireEvent.changeText(confirmPasswordInput, '12345');

      const signupButton = getAllByText('Crear Cuenta')[1];
      fireEvent.press(signupButton);

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Error',
          'La contraseña debe tener al menos 6 caracteres'
        );
      });
    });

    it('trims whitespace from inputs', async () => {
      const { getByPlaceholderText, getAllByText } = render(
        <SignUpScreen navigation={mockNavigation} />
      );

      const emailInput = getByPlaceholderText('correo@ejemplo.com');
      fireEvent.changeText(emailInput, '   ');

      const signupButton = getAllByText('Crear Cuenta')[1];
      fireEvent.press(signupButton);

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Error',
          'Por favor completa todos los campos'
        );
      });
    });
  });

  describe('signup functionality', () => {
    it('calls signup with valid credentials', async () => {
      mockSignup.mockResolvedValue({ success: true });

      const { getByPlaceholderText, getAllByText } = render(
        <SignUpScreen navigation={mockNavigation} />
      );

      const emailInput = getByPlaceholderText('correo@ejemplo.com');
      const passwordInput = getByPlaceholderText('Mínimo 6 caracteres');
      const confirmPasswordInput = getByPlaceholderText('Confirma tu contraseña');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.changeText(confirmPasswordInput, 'password123');

      const signupButton = getAllByText('Crear Cuenta')[1];
      fireEvent.press(signupButton);

      await waitFor(() => {
        expect(mockSignup).toHaveBeenCalledWith('test@example.com', 'password123');
      });
    });

    it('shows success alert on successful signup', async () => {
      mockSignup.mockResolvedValue({ success: true });

      const { getByPlaceholderText, getAllByText } = render(
        <SignUpScreen navigation={mockNavigation} />
      );

      const emailInput = getByPlaceholderText('correo@ejemplo.com');
      const passwordInput = getByPlaceholderText('Mínimo 6 caracteres');
      const confirmPasswordInput = getByPlaceholderText('Confirma tu contraseña');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.changeText(confirmPasswordInput, 'password123');

      const signupButton = getAllByText('Crear Cuenta')[1];
      fireEvent.press(signupButton);

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Cuenta creada',
          'Tu cuenta ha sido creada exitosamente',
          [{ text: 'OK' }]
        );
      });
    });

    it('shows error alert for email-already-in-use', async () => {
      mockSignup.mockResolvedValue({
        success: false,
        error: 'auth/email-already-in-use',
      });

      const { getByPlaceholderText, getAllByText } = render(
        <SignUpScreen navigation={mockNavigation} />
      );

      const emailInput = getByPlaceholderText('correo@ejemplo.com');
      const passwordInput = getByPlaceholderText('Mínimo 6 caracteres');
      const confirmPasswordInput = getByPlaceholderText('Confirma tu contraseña');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.changeText(confirmPasswordInput, 'password123');

      const signupButton = getAllByText('Crear Cuenta')[1];
      fireEvent.press(signupButton);

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Error de registro',
          'Este correo ya está registrado'
        );
      });
    });

    it('shows error alert for invalid-email', async () => {
      mockSignup.mockResolvedValue({
        success: false,
        error: 'auth/invalid-email',
      });

      const { getByPlaceholderText, getAllByText } = render(
        <SignUpScreen navigation={mockNavigation} />
      );

      const emailInput = getByPlaceholderText('correo@ejemplo.com');
      const passwordInput = getByPlaceholderText('Mínimo 6 caracteres');
      const confirmPasswordInput = getByPlaceholderText('Confirma tu contraseña');

      fireEvent.changeText(emailInput, 'invalid-email');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.changeText(confirmPasswordInput, 'password123');

      const signupButton = getAllByText('Crear Cuenta')[1];
      fireEvent.press(signupButton);

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Error de registro',
          'Correo electrónico inválido'
        );
      });
    });

    it('shows error alert for weak-password', async () => {
      mockSignup.mockResolvedValue({
        success: false,
        error: 'auth/weak-password',
      });

      const { getByPlaceholderText, getAllByText } = render(
        <SignUpScreen navigation={mockNavigation} />
      );

      const emailInput = getByPlaceholderText('correo@ejemplo.com');
      const passwordInput = getByPlaceholderText('Mínimo 6 caracteres');
      const confirmPasswordInput = getByPlaceholderText('Confirma tu contraseña');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'weak123'); // 7 chars to pass client validation
      fireEvent.changeText(confirmPasswordInput, 'weak123');

      const signupButton = getAllByText('Crear Cuenta')[1];
      fireEvent.press(signupButton);

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Error de registro',
          'La contraseña es muy débil'
        );
      });
    });

    it('shows generic error for unknown errors', async () => {
      mockSignup.mockResolvedValue({
        success: false,
        error: 'unknown-error',
      });

      const { getByPlaceholderText, getAllByText } = render(
        <SignUpScreen navigation={mockNavigation} />
      );

      const emailInput = getByPlaceholderText('correo@ejemplo.com');
      const passwordInput = getByPlaceholderText('Mínimo 6 caracteres');
      const confirmPasswordInput = getByPlaceholderText('Confirma tu contraseña');

      fireEvent.changeText(emailInput, 'test@example.com');
      fireEvent.changeText(passwordInput, 'password123');
      fireEvent.changeText(confirmPasswordInput, 'password123');

      const signupButton = getAllByText('Crear Cuenta')[1];
      fireEvent.press(signupButton);

      await waitFor(() => {
        expect(Alert.alert).toHaveBeenCalledWith(
          'Error de registro',
          'Ocurrió un error al crear la cuenta'
        );
      });
    });
  });

});
