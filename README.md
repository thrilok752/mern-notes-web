# Notes App – MERN Stack

A full-stack Notes Application built using the MERN stack. Users can create, read, update, and delete notes through a clean React frontend with a Node.js + Express backend and MongoDB database.

---

# Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS
- DaisyUI
- Axios

## Backend

- Node.js
- Express.js
- Mongoose
- MongoDB
- Upstash Redis
- Upstash Ratelimit

---

# Features

- Create Notes
- Fetch All Notes
- Fetch Single Note
- Update Notes
- Delete Notes
- Rate Limiting Middleware
- Responsive UI
- REST API Architecture
- MongoDB Database Integration

---

# Folder Structure

```text id="m7x2q4"
project/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   │
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── App.jsx
│   │
│   ├── public/
│   └── package.json
```

---

# Installation

## Clone Repository

```bash id="v1k8m5"
git clone <your-repo-url>
```

---

# Backend Setup

```bash id="y4q9n1"
cd backend
npm install
```

Create `.env` file:

```env id="t6v3m8"
MONGO_URI=your_mongodb_uri

UPSTASH_REDIS_REST_URL=your_upstash_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_token
```

Run backend:

```bash id="q8m1x5"
npm run dev
```

---

# Frontend Setup

```bash id="w3v7q2"
cd frontend
npm install
npm run dev
```

---

# API Endpoints

| Method | Endpoint            | Description    |
| ------ | ------------------- | -------------- |
| GET    | `/app/notes`        | Get all notes  |
| GET    | `/app/notes/:id`    | Get note by id |
| POST   | `/app/notes/create` | Create note    |
| PUT    | `/app/notes/:id`    | Update note    |
| DELETE | `/app/notes/:id`    | Delete note    |

---

# Environment Variables

| Variable                   | Description               |
| -------------------------- | ------------------------- |
| `MONGO_URI`                | MongoDB connection string |
| `UPSTASH_REDIS_REST_URL`   | Upstash Redis URL         |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis Token       |
