import { render } from '@testing-library/react-native';
import { ActivityIndicator } from 'react-native';
import LoadingOverlay from '../LoadingOverlay';
import { useTheme } from '../../store/context/theme-context';

jest.mock('../../store/context/theme-context');

describe('LoadingOverlay', () => {
  const mockTheme = {
    primaryLight: '#f0f0f0',
    textLight: '#333333',
  };

  beforeEach(() => {
    useTheme.mockReturnValue({ theme: mockTheme });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', () => {
    const { getByTestId } = render(<LoadingOverlay />);
    const container = getByTestId('loading-overlay-container');
    expect(container).toBeTruthy();
  });

  it('displays an ActivityIndicator', () => {
    const { UNSAFE_getByType } = render(<LoadingOverlay />);
    const activityIndicator = UNSAFE_getByType(ActivityIndicator);
    expect(activityIndicator).toBeTruthy();
  });

  it('applies correct size to ActivityIndicator', () => {
    const { UNSAFE_getByType } = render(<LoadingOverlay />);
    const activityIndicator = UNSAFE_getByType(ActivityIndicator);
    expect(activityIndicator.props.size).toBe('large');
  });

  it('applies theme color to ActivityIndicator', () => {
    const { UNSAFE_getByType } = render(<LoadingOverlay />);
    const activityIndicator = UNSAFE_getByType(ActivityIndicator);
    expect(activityIndicator.props.color).toBe(mockTheme.textLight);
  });

  it('applies theme background color to container', () => {
    const { getByTestId } = render(<LoadingOverlay />);
    const container = getByTestId('loading-overlay-container');

    const containerStyle = Array.isArray(container.props.style)
      ? container.props.style.find(s => s && s.backgroundColor)
      : container.props.style;

    expect(containerStyle.backgroundColor).toBe(mockTheme.primaryLight);
  });

  it('has correct container styling', () => {
    const { getByTestId } = render(<LoadingOverlay />);
    const container = getByTestId('loading-overlay-container');

    const baseStyle = Array.isArray(container.props.style)
      ? container.props.style.find(s => s && s.flex)
      : container.props.style;

    expect(baseStyle).toMatchObject({
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
    });
  });

  it('uses the theme context', () => {
    render(<LoadingOverlay />);
    expect(useTheme).toHaveBeenCalled();
  });
});
