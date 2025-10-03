# E-Commerce Platform

A full-stack e-commerce application with React frontend and Spring Boot backend, featuring user authentication, product management, shopping cart, and order processing.

## Features

**User Features:**
- User registration and authentication
- Product browsing with search and filtering
- Shopping cart management
- Order placement and tracking
- User profile and address management

**Admin Features:**
- Product and category management
- Order management and status updates
- User management
- Image upload with Cloudinary integration

## Tech Stack

**Frontend:**
- React 18.3.1 with Redux Toolkit
- Ant Design UI components
- SCSS for styling
- React Router for navigation

**Backend:**
- Spring Boot 3.4.4 with Spring Security
- JWT authentication
- MySQL database with JPA/Hibernate
- MapStruct for object mapping
- Redis for caching
- Cloudinary for image storage
- GHN API for shipping

## Quick Start

**Frontend:**
```bash
cd ec-web
npm install
npm start
```

**Backend:**
```bash
cd ec-web-BE/e-commerce-web
mvn clean install
mvn spring-boot:run
```

## Requirements

- Node.js 18+
- Java 17+
- MySQL
- Redis

The application will run on `http://localhost:3000` (frontend) and `http://localhost:8080/shop-api` (backend).
