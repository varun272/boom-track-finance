# BoomTrack Finance (MERN)

## Structure

- `client/` React (Vite) + Tailwind UI
- `server/` Node.js + Express + MongoDB (Mongoose) API

## Prereqs

- Node.js installed
- MongoDB running locally **or** a MongoDB Atlas connection string

## Backend (Express + MongoDB)

1. Configure env:

- Copy `server/.env.example` to `server/.env`
- Set `MONGO_URI` and `JWT_SECRET`

2. Start MongoDB (local):

- Ensure MongoDB is running on `mongodb://127.0.0.1:27017`

3. Run the server:

```bash
cd server
node server.js
```

Health check: `GET /api/health`

### Auth endpoints

- `POST /api/auth/register` `{ email, password }` → `{ user, token }`
- `POST /api/auth/login` `{ email, password }` → `{ user, token }`

### Transaction endpoints (JWT required)

Send header: `Authorization: Bearer <token>`

- `GET /api/transactions`
- `POST /api/transactions`
- `PUT /api/transactions/:id`
- `DELETE /api/transactions/:id`

## Frontend (React + Tailwind)

1. (Optional) Configure API URL:

- Copy `client/.env.example` to `client/.env`
- Set `VITE_API_URL` (default is `http://localhost:5000`)

2. Run client:

```bash
cd client
npm run dev
```

Open `http://localhost:5173`.

## Root helper scripts

From the repo root:

- `npm run client` → runs Vite dev server
- `npm run server` → runs backend (`node server/server.js`)

