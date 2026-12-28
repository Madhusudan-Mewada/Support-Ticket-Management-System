# Support Ticket Management System
MERN app: React (Vite), Express, MongoDB.

## Requirements
Node.js 20+ and MongoDB (local or Atlas).

## Backend
    cd server
    npm install
    cp .env.example .env    # set MONGO_URI
    npm run dev             # http://localhost:5000

Sample tickets are added automatically when the server starts and the tickets collection is empty.

server/.env:

    MONGO_URI=your_mongodb_connection_string
    PORT=5000
    CLIENT_URL=http://localhost:5173

`CLIENT_URL` is the only browser origin allowed to call the API (no trailing slash). If it is not set, all origins are allowed.

## Frontend
    cd client
    npm install
    cp .env.example .env
    npm run dev             # http://localhost:5173

client/.env:

    VITE_API_URL=http://localhost:5000/api

## Project Structure
    server/src/
      server.js        app setup and startup
      config/          database connection
      models/          ticket schema
      routes/          API routes
      controllers/     request handlers
      data/            sample tickets
      utils/           response and error helpers

    client/src/
      SupportDesk.jsx  main screen and state
      components/      table, cards, modal, form, details
      api/             API calls
      constants.js     status and priority options
      utils.js         date formatting

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tickets | Get all tickets |
| POST | /api/tickets | Create a ticket |
| GET | /api/tickets/:id | Get one ticket |
| PUT | /api/tickets/:id | Update a ticket |
| DELETE | /api/tickets/:id | Delete a ticket |

Response format:

    {
      "isSuccess": true,
      "message": "Data fetched successfully",
      "timestamp": "2026-01-01T10:00:00.000Z",
      "error": null,
      "data": { "result": [], "totalRecords": 0 }
    }

`result` is a list for "Get all tickets" and a single ticket for the other endpoints. On failure, `data` is `null`.

| Status | Meaning |
|---|---|
| 200 | Success |
| 201 | Ticket created |
| 400 | Invalid input or ticket ID |
| 404 | Ticket not found |
| 500 | Server error |