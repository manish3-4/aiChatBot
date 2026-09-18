# MERN-GPT

An intelligent AI chatbot built with the MERN stack and TypeScript. MERN-GPT provides an interface inspired by ChatGPT, stores conversations in MongoDB, and uses OpenAI to generate automated responses.

The application is designed to reduce repetitive manual support work while keeping user authentication and conversation data protected.

## Features

- AI-powered conversational chat using OpenAI
- User registration and authentication
- JWT-based authentication with HTTP-only cookies
- Password hashing with bcrypt
- Persistent chat history stored in MongoDB
- Retrieve and delete saved conversations
- React and Material UI frontend
- TypeScript across the frontend and backend
- Express API with separated routes, controllers, models, and utilities
- CORS and cookie-based request handling

## Technology Stack

### Frontend

- React 19
- TypeScript
- Vite
- React Router
- Material UI and Emotion
- Axios
- React Hot Toast

### Backend

- Node.js
- Express
- TypeScript
- MongoDB with Mongoose
- OpenAI API
- JSON Web Tokens
- bcrypt
- dotenv
- cookie-parser

## Project Structure

```text
aiChatBot/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   └── package.json
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── helpers/
    │   └── pages/
    └── package.json
```

## Prerequisites

- Node.js 18 or later
- npm
- A MongoDB database, local or hosted
- An OpenAI API key

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/manish3-4/aiChatBot.git
cd aiChatBot
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
COOKIE_SECRET=your_cookie_secret
OPENAI_API_KEY=your_openai_api_key
```

Keep this file private and never commit real credentials to source control.

### 3. Configure and run the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server runs at `http://localhost:5173` by default.

### 4. Run the backend

From the `backend` directory:

```bash
npm run dev
```

The API runs at `http://localhost:5000` by default and is mounted under `/api/v1`.

## Available Scripts

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build the frontend |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

### Backend

| Command | Description |
| --- | --- |
| `npm run dev` | Compile TypeScript in watch mode and run the server with Nodemon |
| `npm start` | Start the backend development process |
| `npm run build` | Start the compiled backend |

## API Routes

Backend routes are mounted below `/api/v1`:

- `/api/v1/user` — user authentication and account operations
- `/api/v1/chats` — chat and conversation operations

Refer to the route and controller files in `backend/src` for the currently supported methods and request payloads.

## Security

The backend uses several security mechanisms, including JWT tokens, HTTP-only and signed cookies, password encryption, environment-based secrets, request validation, and middleware chains. Do not expose API keys or authentication secrets in frontend code.

## Contributing

Contributions are welcome. To contribute:

1. Fork the repository.
2. Create a feature branch.
3. Make and test your changes.
4. Open a pull request with a clear description of the changes.

## License

No project license is currently specified. Contact the repository owner before redistributing or using this project commercially.
