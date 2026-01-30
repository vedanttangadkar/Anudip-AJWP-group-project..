# Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- Java 17+ installed  
- MySQL 8.0+ running
- Git

## Step 1: Setup Frontend

```bash
# Install dependencies
npm install

# Create .env.local file (already done, but verify it exists)
# Check it contains:
cat .env.local
# Should show: NEXT_PUBLIC_API_URL=http://localhost:8080/api

# Start frontend dev server
npm run dev
```

Frontend will be available at: **http://localhost:3000**

## Step 2: Setup Backend

### 2a. Configure Database

Edit `spring-boot-backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/oxipure_db
spring.datasource.username=root
spring.datasource.password=your_mysql_password
spring.jpa.hibernate.ddl-auto=update
```

### 2b. Create Database in MySQL

```bash
# Open MySQL command line
mysql -u root -p

# Create database
CREATE DATABASE oxipure_db;
EXIT;
```

### 2c. Run Backend

```bash
# Navigate to backend
cd spring-boot-backend

# Build and run
mvn clean install
mvn spring-boot:run
```

Backend will be available at: **http://localhost:8080**

## Step 3: Verify Everything is Working

### Check Backend Status
- Open: http://localhost:8080/api/products
- Should see a JSON response with products

### Check Frontend
- Open: http://localhost:3000
- Should load the home page

### Check Connection
- Try to Sign Up at: http://localhost:3000/signup
- If you see an error with "Cannot connect to backend", the backend isn't running
- If signup succeeds, you're all set!

## Troubleshooting

### Error: "Failed to fetch" or "Cannot connect to backend"

**This means the backend is not running or not accessible**

1. **Check if backend is running:**
   ```bash
   # On Linux/Mac
   lsof -i :8080
   
   # On Windows
   netstat -ano | findstr :8080
   ```

2. **If port 8080 is not listening, start the backend:**
   ```bash
   cd spring-boot-backend
   mvn spring-boot:run
   ```

3. **Check if MySQL is running:**
   ```bash
   # Try to connect
   mysql -u root -p
   ```

4. **Check .env.local exists:**
   ```bash
   cat .env.local
   # Should output: NEXT_PUBLIC_API_URL=http://localhost:8080/api
   ```

5. **Restart frontend after backend starts:**
   - Stop frontend (Ctrl+C)
   - Wait 5 seconds
   - Run: `npm run dev`
   - Refresh browser

### Error: "Database connection refused"

1. Check MySQL is running
2. Verify credentials in `application.properties`
3. Verify database exists: `CREATE DATABASE oxipure_db;`

### Error: Maven not found

Install Maven or use the included Maven wrapper:
```bash
cd spring-boot-backend
./mvnw spring-boot:run  # Mac/Linux
mvnw.cmd spring-boot:run  # Windows
```

## Key URLs

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | Web app |
| Backend | http://localhost:8080 | API server |
| API | http://localhost:8080/api | API endpoints |
| Database | localhost:3306 | MySQL |

## Common Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | /api/auth/signup | Create account |
| POST | /api/auth/signin | Login |
| GET | /api/users/me | Get current user |
| PUT | /api/users/me | Update profile |
| GET | /api/products | List products |

## File Structure

```
project-root/
├── app/                      # Next.js app
│   ├── signup/              # Sign up page
│   ├── signin/              # Sign in page
│   └── profile/             # User profile
├── lib/
│   └── api.ts               # API client (uses NEXT_PUBLIC_API_URL)
├── .env.local               # Environment variables
├── BACKEND_SETUP.md         # Detailed backend setup
└── spring-boot-backend/     # Spring Boot backend
    ├── src/
    ├── pom.xml
    └── application.properties
```

## Next Steps

1. Make sure both frontend and backend are running
2. Visit http://localhost:3000/signup
3. Fill in the form and click "Create Account"
4. You should be redirected to your profile with your details displayed

If you continue to see errors, check:
- Browser console (F12 → Console tab)
- Backend console output
- Verify .env.local file exists with correct URL
