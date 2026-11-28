# NexaChat

**Think smarter. Create faster.**

NexaChat is a full-stack AI chatbot web app. Users can register, log in, and chat with Google's Gemini AI. Every conversation is saved, so users can come back to it later.

**Live demo:** _add your Vercel link here_

## Features

- User registration and login (JWT authentication)
- Chat with the Gemini AI model
- Saved conversation history for each user
- Markdown and code-highlighted replies
- Responsive dark theme for desktop and mobile

## Tech Stack

| Part | Technologies |
|------|--------------|
| Frontend | React, Vite, React Router |
| Backend | Node.js, Express |
| Database | MongoDB (Atlas) |
| AI | Google Gemini API |

## Folder Structure

```text
NEXACHAT/
├── Backend/     # Express API (routes, controllers, models, services)
└── Frontend/    # React app (components, pages, context)
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or higher
- A [MongoDB Atlas](https://www.mongodb.com/atlas) connection string
- A free [Gemini API key](https://aistudio.google.com/apikey)

### 1. Set up the backend

```bash
cd Backend
npm install
```

Create a file named `.env` inside `Backend/` (copy from `.env.example`):

```env
PORT=8080
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=any_long_random_text
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
```

Start the server:

```bash
npm run dev
```

The backend runs at `http://localhost:8080`.

### 2. Set up the frontend

Open a new terminal:

```bash
cd Frontend
npm install
```

Create a file named `.env` inside `Frontend/`:

```env
VITE_API_URL=http://localhost:8080
```

Start the app:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints

| Method | Endpoint | Login needed | Description |
|--------|----------|:------------:|-------------|
| GET | `/api/test` | No | Check that the server is running |
| POST | `/api/auth/register` | No | Create a new account |
| POST | `/api/auth/login` | No | Log in and receive a token |
| GET | `/api/auth/me` | Yes | Get the logged-in user |
| POST | `/api/chat` | Yes | Send a message and get an AI reply |
| GET | `/api/thread` | Yes | List all saved chats |
| GET | `/api/thread/:threadId` | Yes | Get the messages of one chat |
| DELETE | `/api/thread/:threadId` | Yes | Delete a chat |

## Deployment

- **Backend:** Render (Root Directory: `Backend`, Start Command: `npm start`)
- **Frontend:** Vercel (Root Directory: `Frontend`)

Set the same environment variables from above on each platform. On Vercel, set `VITE_API_URL` to your Render backend URL.

> **Note:** Never upload your `.env` file to GitHub. It contains private keys.
