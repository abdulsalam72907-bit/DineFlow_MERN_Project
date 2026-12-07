g# DineFlow — MERN Stack

Restaurant ordering and menu management.

## Folder order
- `client/` — React + Vite user interface
- `server/` — Express API, MongoDB model and routes

## Run step by step
1. Install Node.js LTS and MongoDB (local or Atlas).
2. Open terminal inside `server` and run `npm install`.
3. Copy `.env.example` to `.env` and check your MongoDB connection string.
4. Run `npm run dev` in the server terminal.
5. Open a second terminal inside `client` and run `npm install`.
6. Run `npm run dev` and open the localhost link shown by Vite.

## API endpoints
- `GET /api/health`
- `GET /api/menu`
- `POST /api/menu`
- `DELETE /api/menu/:id`

## To make it CV-ready
Customize the design, add authentication and authorization, validate all input, write tests, add screenshots, and deploy both client and server. This starter is intentionally split into small files so you can read and extend it in sequence.
