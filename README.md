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

## Frontend
    cd client
    npm install
    cp .env.example .env
    npm run dev             # http://localhost:5173

client/.env:

    VITE_API_URL=http://localhost:5000/api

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

The API code and ticket schema are in server/src/server.js.