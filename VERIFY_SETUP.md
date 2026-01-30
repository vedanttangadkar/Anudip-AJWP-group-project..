# Setup Verification Checklist

Use this checklist to verify your setup is correct before troubleshooting.

## Frontend Setup

- [ ] Node.js installed: `node --version` (should be 18+)
- [ ] npm installed: `npm --version` (should be 9+)
- [ ] Dependencies installed: `npm install` completed successfully
- [ ] `.env.local` file exists in project root
- [ ] `.env.local` contains: `NEXT_PUBLIC_API_URL=http://localhost:8080/api`
- [ ] Frontend running: `npm run dev` started without errors
- [ ] Frontend accessible: http://localhost:3000 loads in browser

## Backend Setup

- [ ] Java installed: `java -version` (should be 17+)
- [ ] Maven installed: `mvn --version`
- [ ] Navigate to: `cd spring-boot-backend`
- [ ] `application.properties` configured with database details
- [ ] MySQL database created: `CREATE DATABASE oxipure_db;`
- [ ] MySQL user created with credentials in `application.properties`

## Backend Running

- [ ] Backend started: `mvn spring-boot:run` (or `./mvnw spring-boot:run`)
- [ ] No connection errors in backend console
- [ ] Backend accessible: http://localhost:8080 responds
- [ ] API accessible: http://localhost:8080/api/products returns JSON

## Database Setup

- [ ] MySQL running on port 3306
- [ ] Database `oxipure_db` created
- [ ] User credentials correct in `application.properties`
- [ ] Tables created automatically by Hibernate (check after first run)

## Sign Up Test

1. Open http://localhost:3000/signup in browser
2. Fill in all fields:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Phone: 9876543210
   - Password: Test@123
   - Confirm Password: Test@123
   - Check "I agree to terms"
3. Click "Create Account"

### Expected Results

✅ **Success Path:**
- Form validates without errors
- Loading spinner appears briefly
- Redirected to http://localhost:3000/profile
- Profile displays your name and email
- No console errors (F12 → Console tab)

❌ **Error Path - "Failed to fetch":**
- Check if backend is running
- Check if port 8080 is listening
- Check `.env.local` file
- Refresh page
- Restart backend and frontend

❌ **Error Path - Validation errors:**
- Check all fields are filled
- Check phone is 10 digits
- Check password is 6+ characters
- Check passwords match

## Quick Diagnostic Commands

### Check if ports are listening

**Linux/Mac:**
```bash
# Check frontend port 3000
lsof -i :3000

# Check backend port 8080
lsof -i :8080

# Check MySQL port 3306
lsof -i :3306
```

**Windows:**
```bash
# Check all ports
netstat -ano | findstr "3000\|8080\|3306"
```

### Test backend API directly

**Using curl:**
```bash
curl http://localhost:8080/api/products
```

**Using browser:**
Open http://localhost:8080/api/products in browser

Should return JSON with products list.

### Check .env.local

```bash
cat .env.local  # Mac/Linux
type .env.local  # Windows
```

Should output:
```
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

### View backend logs

The backend console output shows:
- Spring Boot startup messages
- Database connection status
- API request logs
- Any errors

Look for:
- "Started OxipureApplication" = Backend ready
- "Hibernate" messages = Database connected
- Any "ERROR" messages

## If Everything Passes

You're ready to test! Go to: http://localhost:3000/signup

## If Something Fails

1. **Note which check failed**
2. **Take a screenshot of the error**
3. **Check the relevant setup file:**
   - Frontend issues → README.md or QUICK_START.md
   - Backend issues → BACKEND_SETUP.md
   - API issues → Check backend console

4. **Common fixes:**
   - Restart both services
   - Check ports are not in use
   - Verify credentials match
   - Check file permissions
   - Try clearing browser cache (Ctrl+Shift+Delete)

## Still Having Issues?

Check the browser console (F12) for exact error messages and share:
- Error message from console
- Error message from backend
- Output of `lsof -i :8080` (or netstat on Windows)
- Contents of `.env.local`
