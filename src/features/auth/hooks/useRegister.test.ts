import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useRegister } from './useRegister';
import { helper } from '../../../infraestructure/helper';

// Mock the helper
vi.mock('../../../infraestructure/helper', () => ({
  helper: {
    auth: {
      register: vi.fn(),
    },
    utils: {
      alert: {
        promise: vi.fn(),
        info: vi.fn(),
      },
      error: {
        getFirebaseErrorMessage: vi.fn(),
        getErrorMessage: vi.fn(),
      },
    },
  },
}));

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});


describe('useRegister Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  it('should successfully register a user, display success toast, and navigate to login', async () => {
    // Arrange
    const mockRegisterData = {
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      terms: true,
    };

    const mockUserCredential = {
      user: { uid: '123', email: 'test@example.com' },
    };

    // Mock successful registration
    vi.mocked(helper.auth.register).mockResolvedValue(mockUserCredential as any);
    vi.mocked(helper.utils.alert.promise).mockImplementation(async (promise) => {
      return await promise;
    });

    // Act
    const { result } = renderHook(() => useRegister());

    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe(null);

    // Submit registration
    await act(async () => {
      await result.current.submitRegister(mockRegisterData);
    });

    // Assert
    expect(helper.auth.register).toHaveBeenCalledWith(
      mockRegisterData.email,
      mockRegisterData.password
    );

    expect(helper.utils.alert.promise).toHaveBeenCalledWith(
      expect.any(Promise),
      {
        loading: 'Registrando usuario...',
        success: '¡Cuenta creada exitosamente!',
        error: expect.any(Function),
      },
      {
        successDuration: 3000,
        errorDuration: 4000,
      }
    );

    expect(helper.utils.alert.info).toHaveBeenCalledWith(
      '¡Verifique la cuenta en su correo electronico!'
    );

    // Fast-forward time to trigger navigation
    await act(async () => {
      vi.advanceTimersByTime(4000);
    });

    expect(mockNavigate).toHaveBeenCalledWith('/login');
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe(null);
  });

  it('should handle registration errors, display error toast, and set error state', async () => {
    // Arrange
    const mockRegisterData = {
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      terms: true,
    };

    const mockError = new Error('auth/email-already-in-use');
    const errorMessage = 'El correo electrónico ya está en uso';

    // Mock failed registration
    const rejectedPromise = Promise.reject(mockError);
    vi.mocked(helper.auth.register).mockReturnValue(rejectedPromise as any);
    vi.mocked(helper.utils.alert.promise).mockImplementation((promise) => promise);
    vi.mocked(helper.utils.error.getErrorMessage).mockReturnValue(errorMessage);

    // Act
    const { result } = renderHook(() => useRegister());

    await act(async () => {
      await result.current.submitRegister(mockRegisterData).catch(() => {});
    });

    // Assert
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe(errorMessage);

    expect(helper.auth.register).toHaveBeenCalledWith(
      mockRegisterData.email,
      mockRegisterData.password
    );

    expect(helper.utils.error.getErrorMessage).toHaveBeenCalledWith(mockError);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('should set loading state correctly during registration', async () => {
    // Arrange
    const mockRegisterData = {
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      terms: true,
    };

    const mockUserCredential = {
      user: { uid: '123', email: 'test@example.com' },
    };

    vi.mocked(helper.auth.register).mockResolvedValue(mockUserCredential as any);
    vi.mocked(helper.utils.alert.promise).mockImplementation(async (promise) => {
      return await promise;
    });

    // Act
    const { result } = renderHook(() => useRegister());

    expect(result.current.loading).toBe(false);

    // Start and complete registration
    await act(async () => {
      await result.current.submitRegister(mockRegisterData);
    });

    // Assert loading state is false after completion
    expect(result.current.loading).toBe(false);
  });
});
