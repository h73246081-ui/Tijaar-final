# Auth API Contract (Frontend Expectations)

This app uses cookie-based auth (Laravel Sanctum/JWT via HTTP-only cookies). No tokens are attached manually by the frontend; backend must set cookies on login/register and clear them on logout. Responses should follow Laravel defaults: `message`, `errors` (error bag), and appropriate HTTP status codes.

## Base
- `BASE_URL = VITE_API_BASE_URL` (see `.env`)
- All requests: `Content-Type: application/json`
- Cookies: `withCredentials=true`

## Endpoints

### Login
- `POST /auth/login`
- Body:
  ```json
  { "email": "user@example.com", "password": "secret" }
  ```
- Success `200`:
  ```json
  { "message": "Login successful", "user": { "id": 1, "name": "John", "email": "user@example.com", "role": "customer" } }
  ```
  - Sets auth cookie.
- Validation `422`:
  ```json
  { "message": "The given data was invalid.", "errors": { "email": ["These credentials do not match our records."] } }
  ```

### Register
- `POST /auth/register`
- Body (adjust roles/fields as needed):
  ```json
  { "name": "John Doe", "email": "john@example.com", "password": "secret", "password_confirmation": "secret", "role": "customer", "phone": "+971501234567" }
  ```
- Success `201`:
  ```json
  { "message": "Registration successful", "user": { "id": 1, "name": "John Doe", "email": "john@example.com", "role": "customer", "phone": "+971501234567" } }
  ```
  - Sets auth cookie.
- Validation `422`: standard Laravel error bag.

### Forgot Password (OTP flow)
1) Send OTP
   - `POST /auth/forgot-password`
   - Body:
     ```json
     { "email": "user@example.com" }
     ```
   - Success `200`:
     ```json
     { "message": "OTP sent to your email." }
     ```
2) Verify OTP
   - `POST /auth/verify-otp`
   - Body:
     ```json
     { "email": "user@example.com", "otp": "123456" }
     ```
   - Success `200`:
     ```json
     { "message": "OTP verified." }
     ```
3) Reset Password (after OTP verified)
   - `POST /auth/reset-password`
   - Body:
     ```json
     { "email": "user@example.com", "otp": "123456", "password": "new-secret", "password_confirmation": "new-secret" }
     ```
   - Success `200`:
     ```json
     { "message": "Password reset successfully." }
     ```
- Validation `422`: standard Laravel error bag for each step.

### Current User (session check)
- `GET /auth/me`
- Success `200`:
  ```json
  { "user": { "id": 1, "name": "John", "email": "user@example.com", "role": "customer", "phone": "+971501234567" } }
  ```
- Unauthorized `401`:
  ```json
  { "message": "Unauthenticated." }
  ```

### Update User Profile
- `PUT /users/{id}`
- Body (example):
  ```json
  { "name": "John Doe", "phone": "+971501234567", "avatar": "https://cdn/app/avatar.jpg" }
  ```
- Success `200`:
  ```json
  { "message": "Profile updated.", "user": { "id": 1, "name": "John Doe", "email": "user@example.com", "role": "customer", "phone": "+971501234567", "avatar": "https://cdn/app/avatar.jpg" } }
  ```
- Validation `422`: Laravel error bag.

### Logout
- `POST /auth/logout`
- Success `200`:
  ```json
  { "message": "Logged out." }
  ```
  - Clears auth cookie.

## HTTP Status Expectations
- 200/201: success
- 401: unauthenticated (frontend will auto-logout)
- 403: forbidden (optional message)
- 404: not found
- 422: validation (`message`, `errors`)
- 500: generic server error

## Frontend integration notes
- Axios is configured with `withCredentials` and will surface `message`/`errors` globally via Snackbar.
- No Authorization header is sent; rely on cookies.
- On `401`, frontend clears session and redirects to login. Ensure unauthenticated responses use 401 with `{ "message": "Unauthenticated." }`.

