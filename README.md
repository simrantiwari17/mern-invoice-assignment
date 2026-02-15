# Invoice Details Module - MERN Stack

A full-stack Invoice Management application built with the MERN stack (MongoDB, Express.js, React.js, Node.js). Manage invoices, line items, payments, and archive/restore functionality with a professional dark-themed UI.

## Project Structure


assignment/
├── backend/           # Node.js + Express API
│   ├── models/        # Mongoose models (Invoice, InvoiceLine, Payment)
│   ├── routes/        # API routes
│   ├── server.js      # Express server entry
│   └── .env           # Environment variables (MongoDB URI, PORT)
├── frontend/          # React SPA
│   ├── src/
│   │   ├── App.js
│   │   ├── Home.js          # Invoice list page
│   │   ├── InvoiceDetails.js # Invoice detail + payments
│   │   ├── api.js           # Axios API client
│   │   └── ...
│   └── public/
└── README.md


## Features

- Home Page**: List all invoices with status badges, totals, and quick links
- Invoice Details**: View line items, totals, payment history
- Add Payment**: Modal to add payments (overpayment blocked, totals update automatically)
- Archive / Restore**: Archive paid or old invoices; restore from archived view
- Status Badges**: DRAFT, PAID, PENDING, SENT, OVERDUE
- Professional UI**: Dark theme, tables, totals section, payment modal

## Prerequisites

- Node.js (v16+)
- MongoDB Atlas account (or local MongoDB)
- npm

## Setup

### 1. Backend

bash
cd backend
npm install


Create a `.env` file in the `backend` folder:


MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
PORT=5000


### 2. Frontend

bash
cd frontend
npm install


The frontend uses a proxy to `http://localhost:5000` for API requests during development.

## Running the Application

### Backend (Terminal 1)

bash
cd backend
npm run dev


Runs the Express server with nodemon on port 5000 (or the value in `PORT`).

### Frontend (Terminal 2)

bash
cd frontend
npm start


Runs the React dev server (typically on port 3000). Open [http://localhost:3000](http://localhost:3000).

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/invoices` | List all invoices (non-archived). `?archived=true` for archived |
| GET | `/api/invoices/:id` | Get single invoice with line items and payments |
| POST | `/api/invoices/:id/payments` | Add payment (body: `{ amount: number }`) |
| PATCH | `/api/invoices/:id/archive` | Archive invoice |
| PATCH | `/api/invoices/:id/restore` | Restore archived invoice |

## Payment Logic

- Amount must be greater than 0
- Overpayment is blocked (cannot pay more than balance due)
- Totals and status are recalculated from line items and payments
- Status changes to PAID when balance due is 0

## Tech Stack

- **Backend**: Node.js, Express, Mongoose, CORS, dotenv
- **Frontend**: React 19, React Router v7, Axios
- **Database**: MongoDB Atlas

## License

ISC
