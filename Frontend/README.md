# First App - Frontend

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111827)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)

A modern React interface for creating, submitting, and viewing image posts. It uses React Router for navigation and Axios to communicate with the Express and MongoDB backend.

## Features

- Create a post with an image and caption
- Submit multipart form data to the backend
- Navigate to the feed after posting
- Fetch and render posts from MongoDB
- Display a fallback state when no posts exist
- Use reusable page components and shared CSS

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| React Router 7 | Client-side routing |
| Axios | HTTP requests to the REST API |
| Vite | Development server and production bundler |
| CSS | Layout and component styling |
| Oxlint | JavaScript and JSX linting |

## Project Structure

```text
Frontend/
├── index.html
├── package.json
├── vite.config.js
├── public/
└── src/
    ├── main.jsx                 # React entry point
    ├── App.jsx                  # Router configuration
    ├── index.css                # Global styles
    ├── App.css                  # Additional component styles
    ├── assets/                  # Images and static assets
    └── pages/
        ├── CreatePost.jsx       # Post creation page
        └── Feed.jsx             # Post feed page
```

## Application Routes

| Route | Page | Description |
|---|---|---|
| `/create-post` | CreatePost | Upload an image and enter a caption |
| `/Feed` | Feed | Fetch and display all posts |

## API Integration

The frontend is configured for a local backend on port `3000`.

| Action | Method | URL |
|---|---|---|
| Create a post | `POST` | `http://localhost:3000/create-post` |
| Fetch posts | `GET` | `http://localhost:3000/posts` |

Post creation uses `FormData`, allowing the image file and caption to be sent together:

```jsx
const formData = new FormData(eventTarget);
axios.post("http://localhost:3000/create-post", formData);
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- The backend running on `http://localhost:3000`

### Installation

```bash
cd Frontend
npm install
```

### Development Server

```bash
npm run dev
```

Open the URL printed by Vite, usually:

```text
http://localhost:5173
```

### Production Build

```bash
npm run build
npm run preview
```

### Lint the Code

```bash
npm run lint
```

## User Flow

```text
Create Post Page
  │
  │ Select image + enter caption
  ▼
Axios POST request
  │
  ▼
Express backend
  │
  │ Navigate to feed
  ▼
Feed Page
  │
  │ Axios GET request
  ▼
Rendered image post cards
```

## Frontend Engineering Highlights

- React 19 functional components and hooks
- Declarative routing with React Router
- Navigation after successful uploads
- Asynchronous API state handling
- Multipart form submission
- Dynamic feed rendering from backend responses
- CSS layouts for post creation and feed views

## Related Documentation

- [Full-stack project README](../README.md)
- [Backend API README](../Backend/README.md)
