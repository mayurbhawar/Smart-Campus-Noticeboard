# Smart Campus Noticeboard

Web application for posting, searching, and subscribing to campus announcements.

## Tech Stack

- Backend: Spring Boot 3.2, Spring Security (JWT), H2 Database
- Frontend: React, Tailwind CSS, Vite

## Features

- User registration and login with JWT authentication
- Role-based access control (Admin/Student)
- Create, edit, and delete posts
- Category-based organization
- Full-text search functionality
- Subscribe to categories for notifications
- File attachments support
- Post view tracking

## Project Structure

```
Smart Campus Noticeboard/
├── src/main/java/com/campus/noticeboard/
│   ├── controller/     # REST API endpoints
│   ├── dto/           # Request/Response objects
│   ├── entity/        # JPA entities
│   ├── repository/    # Data access layer
│   ├── security/      # JWT and authentication
│   ├── service/       # Business logic
│   └── config/        # Security configuration
├── src/main/resources/
│   └── application.properties
└── frontend/          # React application
```

## Setup

### Prerequisites

- Java 17 or higher
- Node.js 18 or higher
- Maven 3.8 or higher

### Database

H2 in-memory database is configured by default. No external database installation required.

### Backend

```bash
cd "Smart Campus Noticeboard"
mvn spring-boot:run
```

Backend runs on http://localhost:8080

### Frontend

```bash
cd "Smart Campus Noticeboard/frontend"
npm install
npm run dev
```

Frontend runs on http://localhost:3000

### H2 Console

Access at http://localhost:8080/h2-console

- JDBC URL: jdbc:h2:mem:campus_noticeboard
- Username: sa
- Password: (leave empty)

## API Endpoints

### Authentication

- POST /api/auth/register - Register new user
- POST /api/auth/login - Login and get JWT token

### Posts

- GET /api/posts - List all posts (paginated)
- GET /api/posts/{id} - Get post by ID
- POST /api/posts - Create new post (requires auth)
- PUT /api/posts/{id} - Update post (requires auth)
- DELETE /api/posts/{id} - Delete post (requires auth)
- GET /api/posts/search?keyword={keyword} - Search posts
- GET /api/posts/trending - Get most viewed posts

### Categories

- GET /api/categories - List all categories
- POST /api/categories - Create category (admin only)
- DELETE /api/categories/{id} - Delete category (admin only)

### Subscriptions

- GET /api/subscriptions - Get user subscriptions
- POST /api/subscriptions/{categoryId} - Subscribe to category
- DELETE /api/subscriptions/{categoryId} - Unsubscribe

## Making a User Admin

1. Register a new user through the application
2. Access H2 console
3. Run: UPDATE USERS SET ROLE = 'ADMIN' WHERE USERNAME = 'your_username'

## Configuration

Key settings in application.properties:

- `jwt.secret` - Secret key for JWT signing
- `jwt.expiration` - Token expiration time in milliseconds
- `spring.servlet.multipart.max-file-size` - Maximum upload file size
- `server.port` - Server port number

## Build

```bash
mvn clean package
java -jar target/noticeboard-1.0.0.jar
```

## Development

The backend and frontend can run simultaneously. The frontend proxies API requests to the backend during development.