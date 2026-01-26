# Oxipure Water Purification - Spring Boot Backend

A complete REST API backend for the Oxipure Water Purification website built with Spring Boot 3.2 and Java 17.

## Features

- **Authentication & Authorization**
  - JWT-based authentication
  - User registration with email verification
  - Password reset functionality
  - Role-based access control (USER, ADMIN, TECHNICIAN)

- **User Management**
  - Profile management
  - Password change
  - Account deletion

- **Product Management**
  - CRUD operations for products
  - Category filtering
  - Search functionality
  - Price range filtering
  - Featured and bestseller products

- **Order Management**
  - Order creation and tracking
  - Payment status management
  - Order history

- **Service Requests**
  - Create service requests
  - Track service status
  - Technician assignment
  - Service history

- **Contact Inquiries**
  - Contact form submissions
  - Admin management

## Prerequisites

- Java 17 or higher
- Maven 3.8+
- PostgreSQL 14+ (or H2 for development)
- SMTP server for emails (optional)

## Quick Start

### 1. Clone and navigate to the backend directory

\`\`\`bash
cd spring-boot-backend
\`\`\`

### 2. Configure the database

Edit `src/main/resources/application.yml`:

\`\`\`yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/oxipure_db
    username: your_username
    password: your_password
\`\`\`

Or use environment variables:
\`\`\`bash
export DB_USERNAME=your_username
export DB_PASSWORD=your_password
\`\`\`

### 3. Build and run

\`\`\`bash
# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
\`\`\`

The API will be available at `http://localhost:8080`

## API Documentation

Once running, access Swagger UI at:
- http://localhost:8080/swagger-ui.html
- http://localhost:8080/api-docs (OpenAPI JSON)

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/signin` | Sign in |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password` | Reset password |
| GET | `/api/auth/verify-email` | Verify email |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/me` | Get current user |
| PUT | `/api/users/me` | Update profile |
| POST | `/api/users/me/change-password` | Change password |
| DELETE | `/api/users/me` | Delete account |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List all products |
| GET | `/api/products/{id}` | Get product by ID |
| GET | `/api/products/featured` | Get featured products |
| GET | `/api/products/bestsellers` | Get bestsellers |
| GET | `/api/products/search?q=` | Search products |
| GET | `/api/products/category/{category}` | Products by category |

### Contact
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Submit inquiry |

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_USERNAME` | Database username | postgres |
| `DB_PASSWORD` | Database password | postgres |
| `JWT_SECRET` | JWT signing secret | (generated) |
| `MAIL_USERNAME` | SMTP username | - |
| `MAIL_PASSWORD` | SMTP password | - |

## Project Structure

\`\`\`
src/main/java/com/oxipure/
├── OxipureApplication.java      # Main application
├── config/                      # Configuration classes
│   └── SecurityConfig.java
├── controller/                  # REST controllers
│   ├── AuthController.java
│   ├── UserController.java
│   ├── ProductController.java
│   └── ContactController.java
├── dto/                         # Data Transfer Objects
│   ├── auth/
│   ├── ApiResponse.java
│   ├── UserDto.java
│   └── ProductDto.java
├── entity/                      # JPA entities
│   ├── User.java
│   ├── Product.java
│   ├── Order.java
│   └── ServiceRequest.java
├── exception/                   # Exception handling
│   ├── GlobalExceptionHandler.java
│   ├── ResourceNotFoundException.java
│   └── BadRequestException.java
├── repository/                  # JPA repositories
├── security/                    # Security components
│   ├── JwtService.java
│   └── JwtAuthenticationFilter.java
└── service/                     # Business logic
    ├── AuthService.java
    ├── UserService.java
    ├── ProductService.java
    └── EmailService.java
\`\`\`

## Connecting Frontend

Update your frontend `.env`:

\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
\`\`\`

Or for production:
\`\`\`env
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
\`\`\`

## Docker Support

Build and run with Docker:

\`\`\`bash
# Build image
docker build -t oxipure-backend .

# Run container
docker run -p 8080:8080 \
  -e DB_USERNAME=postgres \
  -e DB_PASSWORD=password \
  oxipure-backend
\`\`\`

## License

MIT License - Oxipure Water Purification
