# Notes REST API

A production-oriented RESTful API for creating, retrieving, updating, and deleting notes, built using **Node.js, TypeScript, Express.js, and MongoDB**.

The project demonstrates backend development fundamentals, REST API design, database integration, automated testing, containerization, and continuous integration using GitHub Actions.

[![Node.js](https://img.shields.io/badge/Node.js-22-green)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-5-black)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-green)](https://www.mongodb.com/)
[![Docker](https://img.shields.io/badge/Container-Docker-blue)](https://www.docker.com/)
[![Tests](https://img.shields.io/badge/Testing-Jest%20%7C%20Supertest-red)](https://jestjs.io/)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [Docker Setup](#docker-setup)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Continuous Integration](#continuous-integration)
- [Error Handling](#error-handling)
- [Future Enhancements](#future-enhancements)
- [Author](#author)

---

## Overview

Notes REST API is a backend application that provides HTTP endpoints to manage notes.

Each note contains:
- A title (required)
- Content (optional)
- Creation timestamp
- Last updated timestamp

The application follows a modular architecture, separating routes, controllers, models, middleware, and TypeScript interfaces.

MongoDB is used for persistent storage, while Mongoose handles database models and operations.

---

## Features

- Complete CRUD operations for notes.
- RESTful API architecture.
- Type-safe development using TypeScript.
- MongoDB integration using Mongoose.
- Input validation and meaningful error responses.
- Centralized error-handling middleware.
- Request body parsing using Express middleware.
- Automated tests using Jest and Supertest.
- Isolated database testing using MongoDB Memory Server.
- Docker-based application deployment.
- Docker Compose orchestration for API and MongoDB.
- GitHub Actions continuous integration.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| TypeScript | Type-safe application development |
| Express.js | REST API framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modelling |
| Jest | Testing framework |
| Supertest | HTTP endpoint testing |
| MongoDB Memory Server | Isolated database testing |
| Docker | Application containerization |
| Docker Compose | Multi-container orchestration |
| GitHub Actions | Continuous integration |

---

## Project Structure

```text
notes-api/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── src/
│   ├── controllers/
│   │   └── note.controller.ts
│   │
│   ├── middleware/
│   │   └── error.middleware.ts
│   │
│   ├── models/
│   │   └── note.model.ts
│   │
│   ├── routes/
│   │   └── note.routes.ts
│   │
│   ├── types/
│   │   └── note.types.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── tests/
│   └── note.test.ts
│
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── jest.config.js
├── package.json
├── package-lock.json
├── tsconfig.json
└── tsconfig.test.json
```

---

## Getting Started

### Prerequisites

Install the following before running the application locally:

- Node.js 22 or compatible supported version
- npm
- MongoDB running locally, or a MongoDB connection URI

For Docker-based execution, install Docker Desktop with Docker Compose.

### 1. Clone the repository

```bash
git clone https://github.com/saksham0208ag/notes-api.git
```

Navigate to the project directory:

```bash
cd notes-api
```

### 2. Install dependencies

```bash
npm install
```

For reproducible dependency installation, you can also use:

```bash
npm ci
```

### 3. Configure environment variables

Create a `.env` file in the project root.

Copy the example configuration:

```bash
cp .env.example .env
```

On Windows PowerShell, you can use:

```powershell
Copy-Item .env.example .env
```

Configure your MongoDB connection string in `.env`.

### 4. Start the application

Development mode:

```bash
npm run dev
```

Production build:

```bash
npm run build
npm start
```

The API runs on:

```text
http://localhost:5000
```

Health-check endpoint:

```text
GET http://localhost:5000/health
```

---

## Environment Variables

| Variable | Description | Example |
|---|---|---|
| PORT | Application port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/notesdb |

Example `.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/notesdb
```

Never commit your actual `.env` file or database credentials to GitHub.

---

## Docker Setup

The application supports Docker Compose, which runs the Notes API and MongoDB as separate containers.

### Start the application

```bash
docker compose up -d --build
```

This command:

1. Builds the Notes API Docker image.
2. Starts the MongoDB container.
3. Waits for MongoDB to pass its health check.
4. Starts the Notes API container.
5. Creates persistent storage for MongoDB data.

### Check running containers

```bash
docker compose ps
```

### View application logs

```bash
docker compose logs -f api
```

### Stop containers

```bash
docker compose down
```

### Stop containers and remove database volume

```bash
docker compose down -v
```

**Note:** The last command permanently deletes the MongoDB data stored in the Compose volume.

The API is available at:

```text
http://localhost:5000
```

---

## API Documentation

Base URL:

```text
http://localhost:5000
```

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API health |
| POST | `/notes` | Create a new note |
| GET | `/notes` | Retrieve all notes |
| GET | `/notes/:id` | Retrieve a note by ID |
| PUT | `/notes/:id` | Update an existing note |
| DELETE | `/notes/:id` | Delete a note |

### 1. Health Check

**GET** `/health`

Checks whether the API is running.

### 2. Create a Note

**POST** `/notes`

Request body:

```json
{
  "title": "Learning Node.js",
  "content": "Building my first Notes REST API"
}
```

### 3. Get All Notes

**GET** `/notes`

Returns all notes, sorted by creation date in descending order.

### 4. Get Note by ID

**GET** `/notes/:id`

Example:

```text
GET /notes/64f123456789abcdef123456
```

### 5. Update a Note

**PUT** `/notes/:id`

Request body:

```json
{
  "title": "Learning TypeScript",
  "content": "Updated notes about TypeScript"
}
```

Partial updates are supported.

### 6. Delete a Note

**DELETE** `/notes/:id`

Deletes the specified note.

### Response Format

Successful responses use a consistent JSON structure containing a success indicator and a message or requested data.

Example:

```json
{
  "success": true,
  "message": "Note created successfully",
  "data": {
    "_id": "64f123456789abcdef123456",
    "title": "Learning Node.js",
    "content": "Building my first Notes REST API"
  }
}
```

The actual response also includes timestamp fields.

---

## Testing

The project uses Jest and Supertest for automated API testing.

MongoDB Memory Server provides an isolated database environment for tests without requiring a separate MongoDB installation.

### Run all tests

```bash
npm test
```

### Run tests in watch mode

```bash
npm run test:watch
```

### Test Coverage

The automated test suite covers:

- Note creation.
- Missing title validation.
- Empty title validation.
- Retrieving all notes.
- Retrieving a note by ID.
- Invalid ID handling.
- Non-existent note handling.
- Updating a note.
- Empty update validation.
- Deleting a note.

---

## Continuous Integration

GitHub Actions is configured to automatically validate code changes pushed to the `main` branch and pull requests targeting `main`.

The CI workflow performs:

1. Repository checkout.
2. Node.js environment setup.
3. Dependency installation using `npm ci`.
4. TypeScript validation.
5. Automated test execution.
6. Production build verification.

Workflow configuration:

```text
.github/workflows/ci.yml
```

View workflow runs:

[GitHub Actions – Notes API](https://github.com/saksham0208ag/notes-api/actions)

---

## Error Handling

The application includes centralized error handling and validation for common API scenarios, including:

- Missing required fields.
- Invalid note IDs.
- Notes that do not exist.
- Invalid update requests.
- Malformed JSON requests.
- Unexpected server errors.

HTTP status codes are used to communicate the outcome of API requests.

---

## Future Enhancements

Potential improvements for future versions include:

- JWT-based authentication and authorization.
- User-specific notes.
- Pagination and filtering.
- Search functionality.
- Swagger / OpenAPI documentation.
- Rate limiting and additional security middleware.
- API deployment to a cloud platform.

---

## Author

**Saksham Agarwal**

GitHub: [@saksham0208ag](https://github.com/saksham0208ag)

Project Repository: [Notes REST API](https://github.com/saksham0208ag/notes-api)

---

If you found this project useful, consider giving the repository a ⭐ on GitHub.
