# First App - Full-Stack Image Post Platform

![Full-Stack](https://img.shields.io/badge/Full--Stack-Application-7C3AED?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111827)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

## Overview

**First App** is a complete MERN-style image post application demonstrating end-to-end full-stack development. It combines a modern React frontend, a RESTful Express backend, MongoDB persistence, and ImageKit cloud media storage.

The application delivers a practical workflow: create a post with an image and caption, submit it through a React interface, process and store the upload in a Node.js API, save the post metadata in MongoDB, and retrieve it instantly in a dynamic feed.

## Application Flow

```text
┌──────────────────────────────────────────────────────────┐
│                    React + Vite Frontend                  │
│  Create Post Page  ───────────────►  Post Feed Page       │
│         │                                  ▲              │
└─────────┼──────────────────────────────────┼──────────────┘
          │ Axios POST /create-post          │ Axios GET /posts
          ▼                                  │
┌──────────────────────────────────────────────────────────┐
│                     Express Backend                       │
│  Multer  →  ImageKit  →  Mongoose  →  MongoDB             │
└──────────────────────────────────────────────────────────┘
```

## Key Features

- Modern React user interface
- Image and caption post creation
- Multipart file upload support
- Cloud-based image storage
- MongoDB post persistence
- REST API communication with Axios
- Client-side routing with React Router
- Responsive post feed
- Independent frontend and backend architecture
- Clear separation of UI, API, database, and media concerns

## Technology Expertise

| Area | Technologies and Skills |
|---|---|
| Frontend | React 19, JSX, React Router, Axios, Vite, responsive CSS |
| Backend | Node.js, Express 5, REST API design, asynchronous JavaScript |
| Database | MongoDB, Mongoose schemas and CRUD operations |
| Cloud Media | ImageKit SDK and multipart image processing |
| File Handling | Multer memory storage and FormData uploads |
| Integration | CORS, environment configuration, frontend-backend communication |
| Tooling | npm, Vite, Oxlint |

## Repository Structure

```text
First_app/
├── Frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── CreatePost.jsx
│   │   │   └── Feed.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── Backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── db/db.js
│   │   ├── models/note.model.js
│   │   └── services/storage.service.js
│   ├── server.js
│   └── package.json
└── README.md
```

## Frontend

The React frontend provides the complete user experience:

- `/create-post` accepts an image and caption
- `FormData` sends the image as a multipart request
- Axios communicates with the backend
- `/Feed` retrieves all posts and renders them as cards
- React Router manages navigation without full page reloads
- Vite provides hot development builds and optimized production builds

See the [Frontend README](Frontend/README.md) for setup and route details.

## Backend

The Express backend connects the browser, database, and media platform:

- Receives uploads through in-memory Multer storage
- Sends image buffers to ImageKit
- Stores image URLs and captions with Mongoose
- Connects to MongoDB using `MONGO_URI`
- Exposes `/create-post` and `/posts` endpoints
- Uses CORS to allow communication with the React application

See the [Backend API README](Backend/README.md) for endpoints and configuration.

## Environment Setup

Create `Backend/.env` and configure:

```env
MONGO_URI=your_mongodb_connection_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Keep credentials private and never commit real environment values to source control.

## Run the Project Locally

### 1. Start the Backend

```bash
cd Backend
npm install
node server.js
```

The API will run at `http://localhost:3000`.

### 2. Start the Frontend

Open a second terminal:

```bash
cd Frontend
npm install
npm run dev
```

Vite will print the local frontend URL, normally `http://localhost:5173`.

### 3. Use the Application

1. Open the frontend URL.
2. Navigate to `/create-post`.
3. Select an image and enter a caption.
4. Submit the post.
5. Open `/Feed` to view all posts.

## API Summary

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/create-post` | Upload an image and create a post |
| `GET` | `/posts` | Retrieve all posts |

## Full-Stack Engineering Value

This project demonstrates the ability to connect every major layer of a modern web application:

- Build reusable React interfaces
- Manage browser routing and navigation
- Construct and consume REST APIs
- Accept and process user file uploads
- Integrate third-party media infrastructure
- Model application data with Mongoose
- Configure MongoDB connections
- Manage environment variables and secrets
- Separate frontend, backend, database, and cloud storage responsibilities

## Future Enhancements

- Add authentication and per-user post ownership
- Add image validation and upload limits
- Support delete, edit, and like actions
- Add pagination and loading states
- Centralize API configuration with environment variables
- Improve responsive design and accessibility
- Add automated backend and frontend tests
- Deploy the frontend and backend to production platforms


