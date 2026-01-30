# 🚀 START HERE - Fix Your "Failed to Fetch" Error

## The Problem
When you click "Create Account", you get a **"Failed to fetch"** error.

## The Solution (3 Steps)

### Step 1: Start the Backend ✅
```bash
cd spring-boot-backend
mvn spring-boot:run
```

**Wait for this message:**
```
Started OxipureApplication in X.XXX seconds
```

**Verify it works:**
Open in browser: http://localhost:8080/api/products

You should see JSON data, NOT an error.

### Step 2: Start the Frontend ✅
```bash
npm run dev
```

**Wait for this message:**
```
ready - started server on 0.0.0.0:3000
```

### Step 3: Test Sign Up ✅
1. Open: http://localhost:3000/signup
2. Fill in the form:
   - First Name: John
   - Last Name: Doe
   - Email: john@test.com
   - Phone: 9876543210
   - Password: Test@123
   - Confirm Password: Test@123
   - Check "I agree to terms"
3. Click "Create Account"

**Expected result:** You should be redirected to your profile! 🎉

---

## Still Getting Error?

### Error: "Cannot connect to backend"
```
❌ This means the backend is NOT running
```

**Fix:**
1. Make sure you ran: `cd spring-boot-backend && mvn spring-boot:run`
2. Wait for "Started OxipureApplication" message
3. Check port 8080 is listening:
   ```bash
   # Mac/Linux
   lsof -i :8080
   
   # Windows
   netstat -ano | findstr :8080
   ```
4. Refresh browser and try again

---

### Error: "Validation Error"
```
❌ This means form validation failed
```

**Fix:**
- Check all fields are filled
- Email must be unique (not already registered)
- Password must be 6+ characters
- Phone must be valid
- Check "I agree to terms"

---

### Error: Something Else?

**Check these 3 things:**

1. **Backend running?**
   ```bash
   curl http://localhost:8080/api/products
   ```
   Should return JSON, not error

2. **Frontend running?**
   ```
   Open: http://localhost:3000
   Should load home page
   ```

3. **Browser console clear?**
   ```
   Press F12 → Console tab
   Look for red errors
   ```

---

## Need More Help?

### Quick Setup Help
👉 Read: [QUICK_START.md](./QUICK_START.md)

### Verify Your Setup
👉 Read: [VERIFY_SETUP.md](./VERIFY_SETUP.md)

### Understand How It Works
👉 Read: [API_FLOW.md](./API_FLOW.md)

### All Documentation
👉 Read: [DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)

---

## Checklist

Before trying again, make sure you have:

- [ ] Backend running (`mvn spring-boot:run` in `spring-boot-backend/`)
- [ ] Frontend running (`npm run dev` in project root)
- [ ] Both showing "ready" messages in their terminals
- [ ] `.env.local` file exists in project root
- [ ] `.env.local` contains: `NEXT_PUBLIC_API_URL=http://localhost:8080/api`
- [ ] MySQL database created: `CREATE DATABASE oxipure_db;`
- [ ] Backend configuration file has correct database credentials

---

## Port Check (If Something Isn't Working)

### Linux/Mac
```bash
# Check frontend
lsof -i :3000

# Check backend  
lsof -i :8080

# Check MySQL
lsof -i :3306
```

### Windows
```bash
# Check all three ports
netstat -ano | findstr "3000\|8080\|3306"
```

All three should show processes listening. If not, start the service.

---

## Typical Setup (First Time)

### Terminal 1 - Backend
```bash
cd spring-boot-backend
mvn spring-boot:run
# Wait for "Started OxipureApplication"
# Leave running
```

### Terminal 2 - Frontend
```bash
npm run dev
# Wait for "ready - started server"
# Leave running
```

### Browser
```
Open: http://localhost:3000/signup
Fill form and test!
```

---

## Architecture

```
Browser (localhost:3000)
    ↓ (HTTP requests)
    ↓
Frontend (Next.js)
    ↓ (Uses NEXT_PUBLIC_API_URL)
    ↓
Backend (localhost:8080)
    ↓ (Database queries)
    ↓
MySQL Database
```

The `.env.local` file tells frontend where the backend is!

---

## Success = You See This

**After clicking "Create Account":**
```
✅ Redirected to: http://localhost:3000/profile
✅ Your name appears at top
✅ Your email appears in form
✅ No errors in browser console (F12)
```

---

## Failure = You See This

**Error popup:**
```
Cannot connect to backend at http://localhost:8080/api.
Make sure the backend server is running at http://localhost:8080/api
```

**Next step:** Follow "Still Getting Error?" section above

---

## Pro Tips

💡 **Always have 2 terminals open:**
- One for backend
- One for frontend
- Check both for error messages

💡 **Use browser DevTools:**
- Press F12
- Click "Console" tab
- Look for red error messages
- Copy-paste error and search online

💡 **Restart both if stuck:**
- Stop backend (Ctrl+C)
- Stop frontend (Ctrl+C)
- Start backend first
- Start frontend second
- Wait 5 seconds for both to be ready

💡 **Port conflicts?**
```bash
# Kill process on port 8080
lsof -ti:8080 | xargs kill -9
```

---

## Questions?

| Question | Answer |
|----------|--------|
| Where do I start? | This file! (You're reading it) |
| How do I setup? | [QUICK_START.md](./QUICK_START.md) |
| How do I debug? | [VERIFY_SETUP.md](./VERIFY_SETUP.md) |
| How does it work? | [API_FLOW.md](./API_FLOW.md) |
| What was fixed? | [SETUP_SUMMARY.md](./SETUP_SUMMARY.md) |

---

## One More Thing

**If nothing works after all this:**

1. Take a screenshot of the error
2. Check backend console for errors
3. Check frontend console (F12) for errors
4. Copy exact error message
5. Review [DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md) for relevant docs

**The error message usually tells you what's wrong!**

---

🎯 **You've got this! Follow the 3 steps above and you'll get your signup working.** 🚀
