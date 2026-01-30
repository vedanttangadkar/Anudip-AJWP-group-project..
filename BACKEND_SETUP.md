# Backend Setup Guide

## Prerequisites
- Java 17+ installed
- Maven installed
- MySQL database running

## Steps to Run Backend

### 1. Navigate to Backend Directory
```bash
cd spring-boot-backend
```

### 2. Configure Database
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/oxipure_db
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
```

### 3. Create Database
```bash
# In MySQL console
CREATE DATABASE oxipure_db;
```

### 4. Build & Run Backend
```bash
# Option 1: Using Maven
mvn clean install
mvn spring-boot:run

# Option 2: Using JAR
mvn clean package
java -jar target/oxipure-*.jar
```

### 5. Verify Backend is Running
- Open: http://localhost:8080
- Should see "Oxipure API" or similar response
- Check API endpoints at: http://localhost:8080/api/products

## Frontend Configuration

### 1. Create `.env.local` file
Copy from `.env.local.example`:
```bash
cp .env.local.example .env.local
```

### 2. Set Backend URL
Edit `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

### 3. Run Frontend
```bash
npm run dev
```

Frontend will be available at: http://localhost:3000

## Backend CORS Configuration

If you get CORS errors, the backend needs to allow requests from frontend.

Edit `spring-boot-backend/src/main/java/com/oxipure/config/CorsConfig.java` (or create it):

```java
package com.oxipure.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:3000", "http://localhost:3001")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
    }
}
```

## Troubleshooting

### "Failed to fetch" Error
1. Check backend is running: `netstat -an | grep 8080`
2. Check `.env.local` has correct `NEXT_PUBLIC_API_URL`
3. Check browser console for exact error message
4. Verify CORS configuration if cross-origin issue

### Port Already in Use
```bash
# Kill process on port 8080
lsof -ti:8080 | xargs kill -9
```

### Database Connection Error
1. Verify MySQL is running
2. Check credentials in `application.properties`
3. Verify database exists

## API Endpoints Reference

- Sign Up: `POST /api/auth/signup`
- Sign In: `POST /api/auth/signin`
- Get User: `GET /api/users/me` (requires token)
- Update Profile: `PUT /api/users/me` (requires token)
- Get Products: `GET /api/products?page=0&size=12`
- Search Products: `GET /api/products/search?q=query`
