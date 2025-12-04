import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RegisterScreen } from './RegisterScreen';
import { BrowserRouter } from 'react-router-dom';
import * as useRegisterHook from '../hooks/useRegister';

// Mock the useRegister hook
vi.mock('../hooks/useRegister');

// Mock components that might cause issues
vi.mock('../../shared/ui/ButtonAnim', () => ({
  ButtonAnim: ({ text, loading, type, onClick }: any) => (
    <button type={type} onClick={onClick} disabled={loading}>
      {loading ? 'Loading...' : text}
    </button>
  ),
}));

vi.mock('../../shared/ui/InputField', () => ({
  InputField: ({ label, registration, error, type, placeholder, id }: any) => (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        {...registration}
        aria-invalid={!!error}
      />
      {error && <p role="alert">{error.message}</p>}
    </div>
  ),
}));

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('RegisterScreen Component', () => {
  const mockSubmitRegister = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useRegisterHook.useRegister).mockReturnValue({
      loading: false,
      error: null,
      submitRegister: mockSubmitRegister,
    });
  });

  it('should correctly display validation errors for invalid input', async () => {
    // Arrange
    const user = userEvent.setup();
    renderWithRouter(<RegisterScreen />);

    // Act - Submit form without filling any fields
    const submitButton = screen.getByRole('button', { name: /crear mi cuenta/i });
    await user.click(submitButton);

    // Assert - Check for validation errors
    await waitFor(() => {
      expect(screen.getByText(/al menos 3 caracteres/i)).toBeInTheDocument();
      expect(screen.getByText(/el correo es obligatorio/i)).toBeInTheDocument();
      expect(screen.getByText(/mínimo de 6 caracteres/i)).toBeInTheDocument();
      expect(screen.getByText(/confirma tu contraseña/i)).toBeInTheDocument();
    });

    // Form should not be submitted
    expect(mockSubmitRegister).not.toHaveBeenCalled();
  });

  it('should display error for invalid email format', async () => {
    // Arrange
    const user = userEvent.setup();
    renderWithRouter(<RegisterScreen />);

    // Act - Fill in invalid email
    const emailInput = screen.getByPlaceholderText('tucorreo@gmail.com');
    await user.type(emailInput, 'invalid-email');

    const submitButton = screen.getByRole('button', { name: /crear mi cuenta/i });
    await user.click(submitButton);

    // Assert
    await waitFor(() => {
      expect(screen.getByText(/formato de correo no válido/i)).toBeInTheDocument();
    });

    expect(mockSubmitRegister).not.toHaveBeenCalled();
  });

  it('should display error for username that is too short', async () => {
    // Arrange
    const user = userEvent.setup();
    renderWithRouter(<RegisterScreen />);

    // Act - Fill in short username
    const usernameInput = screen.getByPlaceholderText('Usuario123');
    await user.type(usernameInput, 'ab'); // Only 2 characters

    const submitButton = screen.getByRole('button', { name: /crear mi cuenta/i });
    await user.click(submitButton);

    // Assert
    await waitFor(() => {
      expect(screen.getByText(/al menos 3 caracteres/i)).toBeInTheDocument();
    });

    expect(mockSubmitRegister).not.toHaveBeenCalled();
  });

  it('should display error for password that is too short', async () => {
    // Arrange
    const user = userEvent.setup();
    renderWithRouter(<RegisterScreen />);

    // Act - Fill in short password
    const passwordInputs = screen.getAllByPlaceholderText('********');
    await user.type(passwordInputs[0], '12345'); // Only 5 characters

    const submitButton = screen.getByRole('button', { name: /crear mi cuenta/i });
    await user.click(submitButton);

    // Assert
    await waitFor(() => {
      expect(screen.getByText(/mínimo de 6 caracteres/i)).toBeInTheDocument();
    });

    expect(mockSubmitRegister).not.toHaveBeenCalled();
  });

  it('should display error when passwords do not match', async () => {
    // Arrange
    const user = userEvent.setup();
    renderWithRouter(<RegisterScreen />);

    // Act - Fill in non-matching passwords
    const passwordInputs = screen.getAllByPlaceholderText('********');
    await user.type(passwordInputs[0], 'password123');
    await user.type(passwordInputs[1], 'password456'); // Different password

    const submitButton = screen.getByRole('button', { name: /crear mi cuenta/i });
    await user.click(submitButton);

    // Assert
    await waitFor(() => {
      expect(screen.getByText(/las contraseñas no coinciden/i)).toBeInTheDocument();
    });

    expect(mockSubmitRegister).not.toHaveBeenCalled();
  });

  it('should successfully submit form with valid data', async () => {
    // Arrange
    const user = userEvent.setup();
    renderWithRouter(<RegisterScreen />);

    // Act - Fill in all fields with valid data
    const usernameInput = screen.getByPlaceholderText('Usuario123');
    const emailInput = screen.getByPlaceholderText('tucorreo@gmail.com');
    const passwordInputs = screen.getAllByPlaceholderText('********');
    const termsCheckbox = screen.getByRole('checkbox');

    await user.type(usernameInput, 'testuser');
    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInputs[0], 'password123');
    await user.type(passwordInputs[1], 'password123');
    await user.click(termsCheckbox);

    const submitButton = screen.getByRole('button', { name: /crear mi cuenta/i });
    await user.click(submitButton);

    // Assert
    await waitFor(() => {
      expect(mockSubmitRegister).toHaveBeenCalledWith(
        expect.objectContaining({
          username: 'testuser',
          email: 'test@example.com',
          password: 'password123',
          confirmPassword: 'password123',
          terms: true,
        }),
        expect.anything() // The form event
      );
    });
  });

  it('should display error message from hook when registration fails', () => {
    // Arrange
    const errorMessage = 'El correo electrónico ya está en uso';
    vi.mocked(useRegisterHook.useRegister).mockReturnValue({
      loading: false,
      error: errorMessage,
      submitRegister: mockSubmitRegister,
    });

    // Act
    renderWithRouter(<RegisterScreen />);

    // Assert
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
  });

  it('should disable submit button when loading', () => {
    // Arrange
    vi.mocked(useRegisterHook.useRegister).mockReturnValue({
      loading: true,
      error: null,
      submitRegister: mockSubmitRegister,
    });

    // Act
    renderWithRouter(<RegisterScreen />);

    // Assert
    const submitButton = screen.getByRole('button', { name: /loading/i });
    expect(submitButton).toBeDisabled();
  });

  it('should not allow form submission when terms are not accepted', async () => {
    // Arrange
    const user = userEvent.setup();
    renderWithRouter(<RegisterScreen />);

    // Act - Fill in all fields except terms
    const usernameInput = screen.getByPlaceholderText('Usuario123');
    const emailInput = screen.getByPlaceholderText('tucorreo@gmail.com');
    const passwordInputs = screen.getAllByPlaceholderText('********');

    await user.type(usernameInput, 'testuser');
    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInputs[0], 'password123');
    await user.type(passwordInputs[1], 'password123');
    // Don't check the terms checkbox

    const submitButton = screen.getByRole('button', { name: /crear mi cuenta/i });
    await user.click(submitButton);

    // Assert - Form should not be submitted without terms
    expect(mockSubmitRegister).not.toHaveBeenCalled();
  });
});
