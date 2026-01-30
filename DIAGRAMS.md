# System Diagrams

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  BROWSER (localhost:3000)                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ React Components (Next.js)                           │   │
│  │ ├─ Signup Page                                       │   │
│  │ ├─ Signin Page                                       │   │
│  │ └─ Profile Page                                      │   │
│  │                                                      │   │
│  │ Each page displays user interface and handles user  │   │
│  │ input. When user clicks buttons, pages call API.    │   │
│  └───────────────┬──────────────────────────────────────┘   │
│                  │                                           │
│  ┌───────────────▼──────────────────────────────────────┐   │
│  │ API Client (/lib/api.ts)                            │   │
│  │ ├─ Reads API URL from .env.local                    │   │
│  │ ├─ Makes HTTP requests to backend                   │   │
│  │ ├─ Adds authentication tokens                       │   │
│  │ ├─ Handles errors with helpful messages            │   │
│  │ └─ Returns responses to components                  │   │
│  └───────────────┬──────────────────────────────────────┘   │
│                  │                                           │
│  ┌───────────────▼──────────────────────────────────────┐   │
│  │ localStorage                                        │   │
│  │ ├─ oxipure_access_token                             │   │
│  │ └─ oxipure_refresh_token                            │   │
│  │                                                      │   │
│  │ Stores user authentication tokens locally           │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                             │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTP Requests (JSON)
                       │ Uses .env.local API URL:
                       │ http://localhost:8080/api
                       │
                       ▼
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│  BACKEND SERVER (localhost:8080)                             │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ Spring Boot Application                               │  │
│  │ ├─ AuthController → /auth/signup, /auth/signin        │  │
│  │ ├─ UserController → /users/me, PUT /users/me          │  │
│  │ ├─ ProductController → /products                      │  │
│  │ └─ Other Controllers                                  │  │
│  │                                                       │  │
│  │ Receives HTTP requests from frontend                 │  │
│  └────────────────┬─────────────────────────────────────┘  │
│                   │                                         │
│  ┌────────────────▼─────────────────────────────────────┐  │
│  │ Service Layer                                        │  │
│  │ ├─ AuthService → Authentication logic               │  │
│  │ ├─ UserService → User management                    │  │
│  │ ├─ ProductService → Product management              │  │
│  │ └─ Validation & Business Logic                      │  │
│  │                                                      │  │
│  │ Handles all business logic and validation           │  │
│  └────────────────┬─────────────────────────────────────┘  │
│                   │                                         │
│  ┌────────────────▼─────────────────────────────────────┐  │
│  │ Repository Layer                                     │  │
│  │ ├─ UserRepository                                    │  │
│  │ ├─ ProductRepository                                │  │
│  │ └─ Other Repositories                               │  │
│  │                                                      │  │
│  │ Handles database queries                            │  │
│  └────────────────┬─────────────────────────────────────┘  │
│                   │                                         │
│  ┌────────────────▼─────────────────────────────────────┐  │
│  │ Database (MySQL)                                     │  │
│  │ ├─ users table → User accounts                       │  │
│  │ ├─ products table → Product catalog                 │  │
│  │ ├─ orders table → Order history                     │  │
│  │ └─ Other tables                                      │  │
│  │                                                      │  │
│  │ Persistent data storage                             │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## Request Flow - Sign Up

```
1. USER FILLS FORM
   ┌─────────────────┐
   │ First Name      │
   │ Last Name       │
   │ Email           │
   │ Phone           │
   │ Password        │
   │ Terms Checkbox  │
   └─────────────────┘

2. USER CLICKS "CREATE ACCOUNT"
         │
         ▼
   ┌─────────────────────┐
   │ Form Validation     │
   │ (Client-Side)       │
   ├─────────────────────┤
   │ ✓ Not Empty        │
   │ ✓ Valid Email      │
   │ ✓ Passwords Match  │
   │ ✓ Terms Agreed     │
   └─────────────────────┘

3. VALID? YES
         │
         ▼
   ┌──────────────────────────┐
   │ api.signUp({            │
   │   firstName,            │
   │   lastName,             │
   │   email,                │
   │   phone,                │
   │   password              │
   │ })                       │
   └──────────────┬───────────┘
                  │
4. API CLIENT CONSTRUCTS REQUEST
         │
         ▼
   ┌───────────────────────────┐
   │ POST Request              │
   ├───────────────────────────┤
   │ URL: http://localhost:... │
   │      /api/auth/signup     │
   │                           │
   │ Headers:                  │
   │ Content-Type: app/json    │
   │                           │
   │ Body: {                   │
   │   firstName: "John"       │
   │   lastName: "Doe"         │
   │   email: "john@test.com"  │
   │   phone: "9876543210"     │
   │   password: "Test@123"    │
   │ }                         │
   └───────────────┬───────────┘
                   │
5. SENT TO BACKEND (HTTP)
         │
         ▼
   ┌──────────────────────────┐
   │ Backend Receives         │
   │ AuthController.signup()  │
   └───────────┬──────────────┘
               │
6. BACKEND VALIDATES
         │
         ▼
   ┌───────────────────────┐
   │ Check:                │
   │ ✓ Email not taken    │
   │ ✓ Data format valid  │
   │ ✓ Password strength  │
   │ ✓ Required fields    │
   └───────────┬───────────┘
               │
7. IF VALID - CREATE USER
         │
         ▼
   ┌────────────────────────┐
   │ 1. Hash password       │
   │ 2. Create User entity  │
   │ 3. Save to database    │
   │ 4. Generate JWT tokens │
   │ 5. Return response     │
   └────────────┬───────────┘
                │
8. RESPONSE SENT (JSON)
         │
         ▼
   ┌──────────────────────────┐
   │ {                        │
   │   "success": true,       │
   │   "data": {              │
   │     "accessToken": "...",│
   │     "user": {            │
   │       "id": 1,           │
   │       "firstName": "John"│
   │     }                    │
   │   }                      │
   │ }                        │
   └────────────┬─────────────┘
                │
9. FRONTEND RECEIVES
         │
         ▼
   ┌──────────────────────────┐
   │ Store Tokens:            │
   │ localStorage[            │
   │   'oxipure_access_token' │
   │ ] = "..."                │
   └────────────┬─────────────┘
                │
10. REDIRECT TO PROFILE
         │
         ▼
   ┌──────────────────────┐
   │ router.push(         │
   │   "/profile"         │
   │ )                    │
   └────────────┬─────────┘
                │
11. PROFILE PAGE LOADS
         │
         ▼
   ┌──────────────────────┐
   │ Display user info:   │
   │ ├─ Name: John Doe    │
   │ ├─ Email: john@...   │
   │ ├─ Phone: 9876543210 │
   │ └─ Other data        │
   └──────────────────────┘
```

---

## Error Flow - Backend Not Running

```
1. USER TRIES TO SIGN UP
         │
         ▼
   ┌──────────────────┐
   │ Form Valid? YES  │
   │ Submit request   │
   └────────┬─────────┘
            │
2. API CLIENT MAKES FETCH
         │
         ▼
   ┌─────────────────────────────────┐
   │ fetch(                          │
   │   "http://localhost:8080/api..." │
   │ )                                │
   └────────────┬────────────────────┘
                │
3. BACKEND NOT RUNNING
         │
         ▼
   ┌──────────────────────────┐
   │ No server listening on   │
   │ port 8080                │
   │                          │
   │ Network Error!           │
   └────────────┬─────────────┘
                │
4. CATCH ERROR
         │
         ▼
   ┌──────────────────────────────┐
   │ Detect:                      │
   │ error.message ===            │
   │ "Failed to fetch"            │
   │                              │
   │ YES - Network issue!         │
   └────────────┬─────────────────┘
                │
5. THROW HELPFUL ERROR
         │
         ▼
   ┌──────────────────────────────────────┐
   │ throw new Error(                     │
   │   "Cannot connect to backend at      │
   │    http://localhost:8080/api.        │
   │    Make sure the backend server      │
   │    is running..."                    │
   │ )                                    │
   └────────────┬───────────────────────┘
                │
6. CATCH IN COMPONENT
         │
         ▼
   ┌────────────────────────────┐
   │ setErrors({                │
   │   submit: error.message    │
   │ })                         │
   └────────────┬───────────────┘
                │
7. RENDER ERROR COMPONENT
         │
         ▼
   ┌──────────────────────────────────────┐
   │ <ApiErrorHelp error={error.message}> │
   │                                      │
   │ Shows:                               │
   │ ├─ Error icon                        │
   │ ├─ "Cannot connect to backend..."    │
   │ ├─ Instructions to fix:              │
   │ │  1. Start Spring Boot backend      │
   │ │  2. Check port 8080                │
   │ │  3. Verify .env.local              │
   │ │  4. Refresh page                   │
   │ └─ Link to BACKEND_SETUP.md          │
   └──────────────────────────────────────┘
```

---

## Data Flow - Profile Updates

```
PROFILE PAGE LOADS
        │
        ▼
┌──────────────────────┐
│ Check for token      │
│ in localStorage      │
└────────┬─────────────┘
         │ Token exists
         ▼
┌────────────────────────────┐
│ api.getCurrentUser()       │
│ GET /users/me              │
│ Authorization: Bearer {...}│
└────────┬───────────────────┘
         │
         ▼
┌────────────────────────────┐
│ Backend:                   │
│ 1. Validate token          │
│ 2. Extract user ID         │
│ 3. Query database          │
│ 4. Return user data        │
└────────┬───────────────────┘
         │
         ▼
┌────────────────────────────┐
│ Frontend receives:         │
│ {                          │
│   firstName: "John"        │
│   lastName: "Doe"          │
│   email: "john@test.com"   │
│   phone: "9876543210"      │
│   address: "..."           │
│ }                          │
└────────┬───────────────────┘
         │
         ▼
┌────────────────────────────┐
│ Display in form            │
│ (read-only initially)      │
└────────┬───────────────────┘
         │
         ▼
USER CLICKS "EDIT PROFILE"
         │
         ▼
┌────────────────────────────┐
│ Make form editable         │
│ Show Save button           │
└────────┬───────────────────┘
         │
         ▼
USER UPDATES FIELDS
         │
         ▼
USER CLICKS "SAVE CHANGES"
         │
         ▼
┌────────────────────────────┐
│ api.updateProfile({        │
│   firstName: "Jane"        │
│   lastName: "Smith"        │
│   ...                      │
│ })                         │
│ PUT /users/me              │
└────────┬───────────────────┘
         │
         ▼
┌────────────────────────────┐
│ Backend:                   │
│ 1. Validate token          │
│ 2. Validate data           │
│ 3. Update database         │
│ 4. Return updated user     │
└────────┬───────────────────┘
         │
         ▼
┌────────────────────────────┐
│ Frontend receives:         │
│ {                          │
│   firstName: "Jane"        │
│   lastName: "Smith"        │
│   ...                      │
│ }                          │
└────────┬───────────────────┘
         │
         ▼
┌────────────────────────────┐
│ 1. Update state            │
│ 2. Show success message    │
│ 3. Make form read-only     │
│ 4. Display updated data    │
└────────────────────────────┘
```

---

## Token Management Flow

```
SIGNUP/SIGNIN SUCCESS
         │
         ▼
┌──────────────────────────┐
│ Backend returns:         │
│ {                        │
│   "accessToken": "abc...",
│   "refreshToken": "def...",
│   "user": { ... }        │
│ }                        │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│ api.setTokens()          │
│ Stores in localStorage:  │
│                          │
│ oxipure_access_token     │
│ oxipure_refresh_token    │
└────────┬─────────────────┘
         │
         ▼
REDIRECT TO PROFILE
         │
         ▼
┌──────────────────────────┐
│ Subsequent API calls     │
│ automatically include:   │
│                          │
│ Authorization:           │
│ Bearer {accessToken}     │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│ Backend validates token: │
│                          │
│ ✓ Valid signature?       │
│ ✓ Not expired?           │
│ ✓ User exists?           │
└────────┬─────────────────┘
         │
         ▼ Valid
┌──────────────────────────┐
│ Process request          │
│ Return user's data       │
└──────────────────────────┘
         │
         ▼ Invalid
┌──────────────────────────┐
│ Return 401 Unauthorized  │
│ Frontend should:         │
│ 1. Clear tokens          │
│ 2. Redirect to signin    │
└──────────────────────────┘

SIGN OUT
         │
         ▼
┌──────────────────────────┐
│ api.signOut()            │
│ Removes from localStorage:
│                          │
│ oxipure_access_token     │
│ oxipure_refresh_token    │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│ Redirect to home         │
│ User is logged out       │
└──────────────────────────┘
```

---

## Configuration Flow

```
PROJECT START
        │
        ▼
┌───────────────────────────┐
│ .env.local file           │
│                           │
│ NEXT_PUBLIC_API_URL=      │
│ http://localhost:8080/api │
└────────┬──────────────────┘
         │
         ▼
┌───────────────────────────┐
│ Next.js Build             │
│ (or Dev Mode)             │
│                           │
│ Reads .env.local          │
│ Sets environment vars     │
└────────┬──────────────────┘
         │
         ▼
┌───────────────────────────┐
│ lib/api.ts:               │
│                           │
│ const API_BASE_URL =      │
│   process.env.            │
│   NEXT_PUBLIC_API_URL     │
│ || default                │
└────────┬──────────────────┘
         │
         ▼
┌───────────────────────────┐
│ ApiClient uses:           │
│ API_BASE_URL              │
│                           │
│ For all API calls         │
└────────┬──────────────────┘
         │
         ▼
┌───────────────────────────┐
│ Every fetch goes to:      │
│ ${API_BASE_URL}${endpoint}│
│                           │
│ Example:                  │
│ http://localhost:8080/api │
│ /auth/signup              │
└───────────────────────────┘
```

---

## Port Usage

```
MACHINE (Your Computer)
│
├─ Port 3000
│  └─ Frontend (Next.js)
│     └─ Browser opens: http://localhost:3000
│
├─ Port 8080
│  └─ Backend (Spring Boot)
│     └─ API: http://localhost:8080/api
│
└─ Port 3306
   └─ MySQL Database
      └─ Data storage
```

---

## Summary

- **Frontend (Port 3000)** ← You interact with this
  - Makes requests to backend
  - Uses environment variable to find backend
  
- **API Client** ← Handles communication
  - Reads NEXT_PUBLIC_API_URL
  - Formats requests
  - Handles errors
  
- **Backend (Port 8080)** ← Processes requests
  - Validates data
  - Queries database
  - Returns responses
  
- **MySQL (Port 3306)** ← Stores data
  - User information
  - Product data
  - Order history

All connected by HTTP and a configuration file!
