# First App - Backend API

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![ImageKit](https://img.shields.io/badge/ImageKit-4A90E2?style=for-the-badge&logo=imagekit&logoColor=white)

A focused REST API for a full-stack image post application. It securely accepts image uploads, delivers media through ImageKit, persists post information in MongoDB, and exposes the data to the React frontend.

## Features

- Create image posts with captions
- Handle multipart image uploads using Multer
- Store uploaded media with ImageKit
- Save image URLs and captions in MongoDB
- Fetch all posts for the frontend feed
- Enable cross-origin frontend communication with CORS
- Load environment secrets with dotenv

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express 5 | HTTP server and REST API framework |
| MongoDB | Persistent database |
| Mongoose | MongoDB object modeling |
| Multer | Multipart file upload handling |
| ImageKit | Cloud image storage and delivery |
| CORS | Browser cross-origin support |
| dotenv | Environment variable management |

## Project Structure

```text
Backend/
├── server.js                    # Application entry point
├── package.json                 # Dependencies and scripts
├── .env                         # Private environment variables
└── src/
    ├── app.js                   # Express middleware and API routes
    ├── db/
    │   └── db.js                # MongoDB connection
    ├── models/
    │   └── note.model.js        # Post Mongoose schema
    └── services/
        └── storage.service.js   # ImageKit upload integration
```

## API Endpoints

### Create a Post

```http
POST /create-post
Content-Type: multipart/form-data
```

| Field | Type | Required | Description |
|---|---|---:|---|
| `image` | File | Yes | Image file to upload |
| `caption` | Text | Yes | Caption associated with the image |

Example success response:

```json
{
  "message": "Post created successfully!",
  "post": {
    "_id": "mongodb-document-id",
    "image": "https://ik.imagekit.io/example/uploaded-image.jpg",
    "caption": "A beautiful moment"
  }
}
```

### Get All Posts

```http
GET /posts
```

Example success response:

```json
{
  "message": "All posts are fetched successfully..!",
  "posts": [
    {
      "_id": "mongodb-document-id",
      "image": "https://ik.imagekit.io/example/uploaded-image.jpg",
      "caption": "A beautiful moment"
    }
  ]
}
```

## Environment Variables

Create a `.env` file inside the `Backend` folder:

```env
MONGO_URI=your_mongodb_connection_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

> Never commit `.env`, database credentials, or private API keys to Git.

## Getting Started

### Prerequisites

- Node.js 18 or newer
- A MongoDB database
- An ImageKit account
- npm

### Installation

```bash
cd Backend
npm install
```

### Run the Server

```bash
node server.js
```

The API runs at:

```text
http://localhost:3000
```

## Data Flow

```text
Client
  │ multipart image + caption
  ▼
Express /create-post route
  │ memory buffer
  ▼
ImageKit upload service
  │ public image URL
  ▼
Mongoose post model
  │
  ▼
MongoDB
```

## Engineering Highlights

- Clean separation of application setup, database connection, data models, and storage services
- Buffered multipart uploads that avoid temporary server file storage
- Externalized image hosting for improved application scalability
- RESTful endpoint design for frontend integration
- Environment-based credential and configuration management

## Related Documentation

- [Full-stack project README](../README.md)
- [Frontend application README](../Frontend/README.md)