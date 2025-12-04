# Test Documentation

## Overview
This document describes the comprehensive unit test suite added for the registration feature of the application.

## Test Setup

### Testing Dependencies
- **Vitest**: Modern, fast unit test framework
- **@testing-library/react**: Testing utilities for React components
- **@testing-library/user-event**: User interaction simulation
- **@testing-library/jest-dom**: Custom DOM matchers
- **jsdom**: DOM environment for Node.js

### Configuration Files
- `vite.config.ts`: Vitest configuration integrated with Vite
- `src/test/setup.ts`: Global test setup with mocks for Firebase and react-hot-toast

## Test Coverage

### 1. useRegister Hook Tests (`src/features/auth/hooks/useRegister.test.ts`)

**Purpose**: Test the registration hook functionality including success and error handling.

**Test Cases**:
- ✅ Successfully registers a user, displays success toast, and navigates to login
  - Verifies `helper.auth.register` is called with correct parameters
  - Confirms success toast is displayed
  - Checks navigation to `/login` after 4 seconds
  - Validates loading and error states

- ✅ Handles registration errors, displays error toast, and sets error state
  - Tests error handling when registration fails
  - Verifies error message is set correctly
  - Confirms no navigation occurs on error
  - Validates loading state returns to false

- ✅ Sets loading state correctly during registration
  - Tests that loading is false initially
  - Verifies loading is false after completion

### 2. RegisterScreen Component Tests (`src/features/auth/pages/RegisterScreen.test.tsx`)

**Purpose**: Test the registration form UI, validation, and user interactions.

**Test Cases**:
- ✅ Correctly displays validation errors for invalid input
  - Tests empty form submission
  - Verifies all field validation errors appear
  - Confirms form is not submitted with invalid data

- ✅ Displays error for invalid email format
  - Tests email validation regex
  - Ensures proper error message is shown

- ✅ Displays error for username that is too short
  - Tests username minimum length validation
  - Verifies error message for usernames < 3 characters

- ✅ Displays error for password that is too short
  - Tests password minimum length validation
  - Verifies error message for passwords < 6 characters

- ✅ Displays error when passwords do not match
  - Tests password confirmation validation
  - Ensures matching error is displayed

- ✅ Successfully submits form with valid data
  - Tests complete registration flow with valid inputs
  - Verifies `submitRegister` is called with correct data
  - Validates all form fields are properly captured

- ✅ Displays error message from hook when registration fails
  - Tests error state display from useRegister hook
  - Verifies error messages are shown to user

- ✅ Disables submit button when loading
  - Tests loading state UI behavior
  - Confirms button is disabled during submission

- ✅ Does not allow form submission when terms are not accepted
  - Tests terms and conditions validation
  - Ensures form cannot be submitted without acceptance

### 3. RegisterSchema Validation Tests (`src/features/auth/schemas/RegisterSchema.test.ts`)

**Purpose**: Test Zod schema validation rules for the registration form.

**Test Groups**:

#### Password Matching (3 tests)
- ✅ Validates matching passwords
- ✅ Rejects non-matching passwords
- ✅ Validates identical complex passwords

#### Username Validation (3 tests)
- ✅ Accepts valid username with minimum length (3 chars)
- ✅ Rejects username that is too short (< 3 chars)
- ✅ Rejects username that is too long (> 30 chars)

#### Email Validation (3 tests)
- ✅ Accepts valid email format
- ✅ Rejects invalid email format
- ✅ Rejects empty email

#### Password Validation (4 tests)
- ✅ Accepts password with minimum length (6 chars)
- ✅ Rejects password that is too short (< 6 chars)
- ✅ Rejects password that is too long (> 30 chars)
- ✅ Rejects empty confirm password

#### Terms Validation (2 tests)
- ✅ Accepts when terms are accepted
- ✅ Rejects when terms are not accepted

#### Complete Form Validation (2 tests)
- ✅ Rejects completely empty form
- ✅ Reports multiple validation errors

### 4. AuthService Tests (`src/infraestructure/helper/auth/authService.test.ts`)

**Purpose**: Test Firebase authentication service integration.

**Test Cases**:
- ✅ Calls createUserWithEmailAndPassword with correct parameters
  - Verifies Firebase auth function is called correctly
  - Tests parameter passing

- ✅ Sends email verification after creating user
  - Confirms email verification is triggered
  - Tests the verification flow

- ✅ Updates user profile with displayName if provided
  - Tests profile update functionality
  - Verifies displayName is set correctly

- ✅ Does not update profile if displayName is not provided
  - Tests optional displayName parameter
  - Ensures updateProfile is not called unnecessarily

- ✅ Returns the UserCredential after successful registration
  - Verifies return value structure
  - Tests successful registration response

- ✅ Throws error if createUserWithEmailAndPassword fails
  - Tests error propagation
  - Verifies subsequent operations are not called

- ✅ Throws error if updateProfile fails
  - Tests profile update error handling
  - Ensures email verification is not sent on profile error

- ✅ Throws error if sendEmailVerification fails
  - Tests email verification error handling
  - Verifies error propagation

- ✅ Completes full registration flow in correct order
  - Tests operation sequence: createUser → updateProfile → sendVerification
  - Validates proper execution order

- ✅ Handles user creation without user object in response
  - Tests edge case handling
  - Ensures graceful handling of missing user object

## Running Tests

### Run All Tests
```bash
npm run test
```

### Run Tests Once (CI Mode)
```bash
npm run test:run
```

### Run Tests with UI
```bash
npm run test:ui
```

## Test Results Summary
- **Total Test Files**: 4
- **Total Tests**: 39
- **Passing Tests**: 39 ✅
- **Failing Tests**: 0
- **Test Coverage**: Complete coverage of registration feature

## Mocking Strategy

### Firebase Auth
All Firebase auth functions are mocked in `src/test/setup.ts`:
- `createUserWithEmailAndPassword`
- `signInWithEmailAndPassword`
- `updateProfile`
- `sendEmailVerification`
- And more...

### React Hot Toast
Toast notifications are mocked to prevent actual toast displays during tests.

### React Router
`useNavigate` is mocked to test navigation without actual route changes.

### Helper Module
The helper module is mocked in individual tests to control authentication behavior.

## Best Practices Followed

1. **AAA Pattern**: All tests follow Arrange-Act-Assert pattern
2. **Isolation**: Each test is independent and can run in any order
3. **Descriptive Names**: Test names clearly describe what is being tested
4. **Mock Management**: Mocks are cleared between tests to prevent interference
5. **Async Handling**: Proper use of `async/await` and `waitFor` for async operations
6. **User-Centric**: Component tests use user interactions rather than implementation details

## Future Enhancements

Potential areas for additional test coverage:
- Integration tests combining multiple components
- E2E tests for complete registration flow
- Performance testing for form validation
- Accessibility testing (a11y)
- Visual regression testing
