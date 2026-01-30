# API Flow Documentation

## How the Sign Up Process Works

### User Perspective (Client-Side)

```
User fills signup form
        ↓
Clicks "Create Account"
        ↓
Form validation (client-side)
        ↓
API request sent to backend
        ↓
Loading spinner shows
        ↓
One of:
├─ Success → Redirect to profile
└─ Error → Show error message
```

### Technical Flow

#### 1. Signup Page (`/app/signup/page.tsx`)

```
User submits form
        ↓
validateForm() checks:
├─ First name not empty
├─ Last name not empty  
├─ Valid email format
├─ Phone number provided
├─ Password 6+ characters
├─ Passwords match
└─ Terms agreed

If validation fails:
└─ Show field errors and stop

If validation passes:
└─ Call api.signUp(formData)
```

#### 2. API Client (`/lib/api.ts`)

```
api.signUp(formData)
        ↓
Constructs request:
├─ URL: http://localhost:8080/api/auth/signup
├─ Method: POST
├─ Headers:
│   ├─ Content-Type: application/json
│   └─ (No auth token needed for signup)
└─ Body: { firstName, lastName, email, phone, password }

Sends fetch request
        ↓
One of:
├─ Success (200-299) → Parse response
│   ├─ Get accessToken
│   ├─ Get refreshToken
│   └─ Store in localStorage
│
└─ Error (400+) → Throw with message
```

#### 3. Backend (`Spring Boot at localhost:8080`)

```
Request arrives at POST /auth/signup
        ↓
AuthController.signup()
        ↓
AuthService.registerUser(request)
        ↓
Validation:
├─ Email not already registered
├─ Password strength check
└─ Required fields present

If validation fails:
└─ Return error response

If validation passes:
├─ Hash password with bcrypt
├─ Create User entity
├─ Save to database
├─ Generate JWT tokens
└─ Return tokens + user data
```

#### 4. Response Handling (`/app/signup/page.tsx`)

```
Tokens received from backend
        ↓
setTokens() stores:
├─ accessToken → localStorage.oxipure_access_token
└─ refreshToken → localStorage.oxipure_refresh_token

router.push("/profile")
        ↓
Profile page loads (see below)
```

---

## Profile Page Load Flow

### When User Visits `/profile`

```
Profile page loads
        ↓
useEffect hook runs
        ↓
Check token exists:
├─ If NO token → redirect to /signin
└─ If token exists → Continue

Fetch user data from backend
        ↓
api.getCurrentUser()
        ↓
Sends GET /users/me
with Authorization: Bearer {token}

Backend validates token and returns user
        ↓
Display user data in form
```

### Profile Page Update Flow

```
User clicks "Edit Profile"
        ↓
Form becomes editable
        ↓
User changes fields
        ↓
User clicks "Save Changes"
        ↓
handleSave() calls api.updateProfile()
        ↓
Sends PUT /users/me
with updated data
        ↓
Backend updates database
        ↓
Display success message
        ↓
Form becomes read-only
```

---

## Token Management

### Access Token Flow

```
Signup/Login completes
        ↓
Backend returns { accessToken, refreshToken }
        ↓
Frontend stores in localStorage:
├─ oxipure_access_token = access token
└─ oxipure_refresh_token = refresh token

Every API request includes:
Authorization: Bearer {accessToken}

If token expires:
├─ Backend returns 401 Unauthorized
└─ Frontend should refresh or redirect to login
```

### Sign Out Flow

```
User clicks "Sign Out"
        ↓
api.signOut() called
        ↓
Clear localStorage tokens:
├─ Remove oxipure_access_token
└─ Remove oxipure_refresh_token

router.push("/")
        ↓
User redirected to home page
```

---

## Environment Configuration

### How Environment Variables Work

```
.env.local file exists in project root:
NEXT_PUBLIC_API_URL=http://localhost:8080/api

When app builds:
├─ process.env.NEXT_PUBLIC_API_URL becomes the value
├─ "NEXT_PUBLIC_" prefix makes it available in browser
└─ Used by API client: const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

API client uses it:
const api = new ApiClient(API_BASE_URL)

Every request goes to:
${API_BASE_URL}${endpoint}
= http://localhost:8080/api/auth/signup
```

---

## Error Handling

### Network Error (Failed to fetch)

```
User tries to signup
        ↓
api.signUp() makes fetch request
        ↓
Backend not running
        ↓
fetch() throws error: "Failed to fetch"
        ↓
catch block detects error
        ↓
ApiErrorHelp component shows:
"Cannot connect to backend at http://localhost:8080/api
Make sure the backend server is running..."
```

### Validation Error

```
User submits form
        ↓
Backend validation fails (e.g., email already exists)
        ↓
Backend returns 400 with: { message: "Email already registered" }
        ↓
API client throws error with message
        ↓
catch block calls setErrors({ submit: error.message })
        ↓
ApiErrorHelp shows validation error message
```

### Token Expired Error

```
User makes authenticated request
        ↓
Backend returns 401 Unauthorized
        ↓
API client detects 401
        ↓
Should refresh token or redirect to signin
        ↓
User sent to login page
```

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│ User Browser (localhost:3000)                               │
│ ┌───────────────────────────────────────────────────────┐   │
│ │ React Components                                      │   │
│ │ ├─ Signup Page                                        │   │
│ │ ├─ Signin Page                                        │   │
│ │ └─ Profile Page                                       │   │
│ └─────────────┬───────────────────────────────────────┘   │
│               │                                             │
│ ┌─────────────▼───────────────────────────────────────┐   │
│ │ API Client (/lib/api.ts)                            │   │
│ │ ├─ Reads NEXT_PUBLIC_API_URL from .env.local        │   │
│ │ ├─ Constructs requests to backend                   │   │
│ │ ├─ Manages tokens in localStorage                   │   │
│ │ └─ Handles errors                                   │   │
│ └─────────────┬───────────────────────────────────────┘   │
│               │                                             │
│ ┌─────────────▼───────────────────────────────────────┐   │
│ │ Browser localStorage                                │   │
│ │ ├─ oxipure_access_token                             │   │
│ │ └─ oxipure_refresh_token                            │   │
│ └───────────────────────────────────────────────────────┘   │
│                                                             │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP Requests
                           │ (JSON)
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ Backend (localhost:8080)                                    │
│ ┌───────────────────────────────────────────────────────┐   │
│ │ Spring Boot Server                                    │   │
│ │ ├─ AuthController → signup, signin, logout           │   │
│ │ ├─ UserController → get profile, update profile      │   │
│ │ ├─ ProductController → list products                 │   │
│ │ └─ Other endpoints                                   │   │
│ └─────────────┬───────────────────────────────────────┘   │
│               │                                             │
│ ┌─────────────▼───────────────────────────────────────┐   │
│ │ Business Logic (Services)                           │   │
│ │ ├─ AuthService → register, authenticate             │   │
│ │ ├─ UserService → manage user data                   │   │
│ │ └─ ProductService → manage products                 │   │
│ └─────────────┬───────────────────────────────────────┘   │
│               │                                             │
│ ┌─────────────▼───────────────────────────────────────┐   │
│ │ Database (MySQL)                                    │   │
│ │ ├─ users table                                      │   │
│ │ ├─ products table                                   │   │
│ │ ├─ orders table                                     │   │
│ │ └─ Other tables                                     │   │
│ └───────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Common Issues and Flow

### Issue: "Failed to fetch"

```
User tries signup
    ↓
API request goes to http://localhost:8080/api/auth/signup
    ↓
Backend NOT RUNNING
    ↓
fetch throws "Failed to fetch"
    ↓
catch block catches error
    ↓
Detects "Failed to fetch" message
    ↓
Throws new error with helpful message:
"Cannot connect to backend at http://localhost:8080/api..."
    ↓
Shows in UI with instructions to start backend
```

**Fix:** Start backend with `mvn spring-boot:run`

### Issue: "Validation Error"

```
User submits form with invalid data
    ↓
Backend receives request
    ↓
Backend validates:
  - Email format? ✓
  - Email unique? ✗ (already exists)
    ↓
Backend returns 400 error:
{ message: "Email already registered" }
    ↓
API client detects error status
    ↓
Throws error with message
    ↓
Shows in UI: "Email already registered"
```

**Fix:** Use different email or check if account exists

### Issue: "Token Expired"

```
User performs action after long time
    ↓
API request sent with old token
    ↓
Backend validation fails (token expired)
    ↓
Backend returns 401 Unauthorized
    ↓
(Future enhancement: Refresh token automatically)
    ↓
Currently: Show login error and redirect to signin
```

**Fix:** Sign in again to get new token

---

## Summary

The entire flow works like this:

1. **Frontend sends request** with form data
2. **API Client** formats request and adds authentication
3. **Backend receives** and validates data
4. **Database stores** the data
5. **Backend returns** tokens and user info
6. **Frontend stores** tokens and redirects to profile
7. **Profile loads** and fetches user data using token
8. **User can edit** profile and changes sync with backend

All this is orchestrated through the environment variable `NEXT_PUBLIC_API_URL` that tells the frontend where the backend lives.
