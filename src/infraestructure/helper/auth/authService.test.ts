import { describe, it, expect, vi, beforeEach } from 'vitest';
import { authService } from './authService';
import {
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
} from 'firebase/auth';

// Mock Firebase auth functions
vi.mock('firebase/auth');
vi.mock('../../firebase/config', () => ({
  auth: { currentUser: null },
}));

describe('authService.register', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should call createUserWithEmailAndPassword with correct parameters', async () => {
    // Arrange
    const email = 'test@example.com';
    const password = 'password123';
    const mockUserCredential = {
      user: {
        uid: '123',
        email: email,
        displayName: null,
      },
    };

    vi.mocked(createUserWithEmailAndPassword).mockResolvedValue(
      mockUserCredential as any
    );
    vi.mocked(sendEmailVerification).mockResolvedValue();

    // Act
    await authService.register(email, password);

    // Assert
    expect(createUserWithEmailAndPassword).toHaveBeenCalledWith(
      expect.anything(), // auth object
      email,
      password
    );
  });

  it('should send email verification after creating user', async () => {
    // Arrange
    const email = 'test@example.com';
    const password = 'password123';
    const mockUser = {
      uid: '123',
      email: email,
      displayName: null,
    };
    const mockUserCredential = {
      user: mockUser,
    };

    vi.mocked(createUserWithEmailAndPassword).mockResolvedValue(
      mockUserCredential as any
    );
    vi.mocked(sendEmailVerification).mockResolvedValue();

    // Act
    await authService.register(email, password);

    // Assert
    expect(sendEmailVerification).toHaveBeenCalledWith(mockUser);
  });

  it('should update user profile with displayName if provided', async () => {
    // Arrange
    const email = 'test@example.com';
    const password = 'password123';
    const displayName = 'Test User';
    const mockUser = {
      uid: '123',
      email: email,
      displayName: null,
    };
    const mockUserCredential = {
      user: mockUser,
    };

    vi.mocked(createUserWithEmailAndPassword).mockResolvedValue(
      mockUserCredential as any
    );
    vi.mocked(updateProfile).mockResolvedValue();
    vi.mocked(sendEmailVerification).mockResolvedValue();

    // Act
    await authService.register(email, password, displayName);

    // Assert
    expect(updateProfile).toHaveBeenCalledWith(mockUser, { displayName });
  });

  it('should not update profile if displayName is not provided', async () => {
    // Arrange
    const email = 'test@example.com';
    const password = 'password123';
    const mockUser = {
      uid: '123',
      email: email,
      displayName: null,
    };
    const mockUserCredential = {
      user: mockUser,
    };

    vi.mocked(createUserWithEmailAndPassword).mockResolvedValue(
      mockUserCredential as any
    );
    vi.mocked(sendEmailVerification).mockResolvedValue();

    // Act
    await authService.register(email, password);

    // Assert
    expect(updateProfile).not.toHaveBeenCalled();
  });

  it('should return the UserCredential after successful registration', async () => {
    // Arrange
    const email = 'test@example.com';
    const password = 'password123';
    const mockUserCredential = {
      user: {
        uid: '123',
        email: email,
        displayName: null,
      },
      providerId: 'password',
      operationType: 'signIn',
    };

    vi.mocked(createUserWithEmailAndPassword).mockResolvedValue(
      mockUserCredential as any
    );
    vi.mocked(sendEmailVerification).mockResolvedValue();

    // Act
    const result = await authService.register(email, password);

    // Assert
    expect(result).toEqual(mockUserCredential);
  });

  it('should throw error if createUserWithEmailAndPassword fails', async () => {
    // Arrange
    const email = 'test@example.com';
    const password = 'password123';
    const mockError = new Error('auth/email-already-in-use');

    vi.mocked(createUserWithEmailAndPassword).mockRejectedValue(mockError);

    // Act & Assert
    await expect(authService.register(email, password)).rejects.toThrow(
      'auth/email-already-in-use'
    );

    // Ensure subsequent operations were not called
    expect(updateProfile).not.toHaveBeenCalled();
    expect(sendEmailVerification).not.toHaveBeenCalled();
  });

  it('should throw error if updateProfile fails', async () => {
    // Arrange
    const email = 'test@example.com';
    const password = 'password123';
    const displayName = 'Test User';
    const mockUser = {
      uid: '123',
      email: email,
      displayName: null,
    };
    const mockUserCredential = {
      user: mockUser,
    };
    const mockError = new Error('Failed to update profile');

    vi.mocked(createUserWithEmailAndPassword).mockResolvedValue(
      mockUserCredential as any
    );
    vi.mocked(updateProfile).mockRejectedValue(mockError);

    // Act & Assert
    await expect(
      authService.register(email, password, displayName)
    ).rejects.toThrow('Failed to update profile');

    // Ensure email verification was not called
    expect(sendEmailVerification).not.toHaveBeenCalled();
  });

  it('should throw error if sendEmailVerification fails', async () => {
    // Arrange
    const email = 'test@example.com';
    const password = 'password123';
    const mockUser = {
      uid: '123',
      email: email,
      displayName: null,
    };
    const mockUserCredential = {
      user: mockUser,
    };
    const mockError = new Error('Failed to send verification email');

    vi.mocked(createUserWithEmailAndPassword).mockResolvedValue(
      mockUserCredential as any
    );
    vi.mocked(sendEmailVerification).mockRejectedValue(mockError);

    // Act & Assert
    await expect(authService.register(email, password)).rejects.toThrow(
      'Failed to send verification email'
    );
  });

  it('should complete full registration flow in correct order', async () => {
    // Arrange
    const email = 'test@example.com';
    const password = 'password123';
    const displayName = 'Test User';
    const mockUser = {
      uid: '123',
      email: email,
      displayName: null,
    };
    const mockUserCredential = {
      user: mockUser,
    };

    const callOrder: string[] = [];

    vi.mocked(createUserWithEmailAndPassword).mockImplementation(async () => {
      callOrder.push('createUser');
      return mockUserCredential as any;
    });

    vi.mocked(updateProfile).mockImplementation(async () => {
      callOrder.push('updateProfile');
    });

    vi.mocked(sendEmailVerification).mockImplementation(async () => {
      callOrder.push('sendVerification');
    });

    // Act
    await authService.register(email, password, displayName);

    // Assert - Check the order of operations
    expect(callOrder).toEqual([
      'createUser',
      'updateProfile',
      'sendVerification',
    ]);
  });

  it('should handle user creation without user object in response', async () => {
    // Arrange
    const email = 'test@example.com';
    const password = 'password123';
    const mockUserCredential = {
      user: null, // No user object
    };

    vi.mocked(createUserWithEmailAndPassword).mockResolvedValue(
      mockUserCredential as any
    );

    // Act
    const result = await authService.register(email, password);

    // Assert
    expect(result).toEqual(mockUserCredential);
    expect(updateProfile).not.toHaveBeenCalled();
    expect(sendEmailVerification).not.toHaveBeenCalled();
  });
});
