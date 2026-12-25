# Airline Notification Service

Microservice for asynchronous email delivery via **RabbitMQ** and **Nodemailer (Gmail SMTP)**, with a pluggable HTML/plain-text email template registry and MySQL ticket storage.

Part of the Airline microservices ecosystem alongside [AIRLINE-SEARCH-SERVICE](https://github.com/Kanishkverma777/AIRLINE-SEARCH-SERVICE) (`:3000`), [AIRLINE-BOOKING-SERVICE](https://github.com/Kanishkverma777/AIRLINE-BOOKING-SERVICE) (`:4000`), and [AIRLINE-AUTH-SERVICE](https://github.com/Kanishkverma777/AIRLINE-AUTH-SERVICE).

---

## Tech Stack

`Node.js` · `Express 5` · `RabbitMQ (amqplib)` · `Nodemailer (Gmail SMTP)` · `Sequelize 6 ORM` · `MySQL` · `Winston` · `dotenv`

**Layered Architecture:** `Routes → Controllers → Services → Repositories → Models → MySQL`

---

## Architecture & Connections

![Airline Notification Service Architecture & Data Flow](./docs/notification-architecture.svg)

*(Uses asynchronous RabbitMQ Producer–Consumer / Pub–Sub messaging over `notificationQueue`, decoupling Booking from email delivery.)*

---

## Email Templates (`src/templates/`)

Templates are resolved via `renderTemplate(type, data)` in `src/templates/index.js`:

| Template `type` | Status | Notes |
| :--- | :--- | :--- |
| `BOOKING_CONFIRMATION` | Implemented | HTML + plain-text email with status badge, `FROM → TO` route banner, flight number, departure/arrival times, boarding gate, seat labels, and total paid |
| `BOOKING_CANCELLATION` / `WELCOME` / `FLIGHT_REMINDER` | Planned | Drop a new file into `src/templates/` and register it in `src/templates/index.js` |

- Messages without a registered `type` fall back to raw `{ subject, text, html }`.
- All dynamic values are HTML-escaped, with safe fallbacks for optional fields.

### Expected Queue Payload (`BOOKING_CONFIRMATION`)

```json
{
  "type": "BOOKING_CONFIRMATION",
  "recipientEmail": "user@example.com",
  "passengerName": "Jane Doe",
  "bookingId": 42,
  "status": "confirmed",
  "flightNumber": "AI-202",
  "departureAirportId": "DEL",
  "arrivalAirportId": "BLR",
  "departureTime": "2026-12-30T10:30:00Z",
  "arrivalTime": "2026-12-30T13:15:00Z",
  "boardingGate": "A4",
  "seats": [{ "row": 12, "col": "A", "type": "economy" }],
  "noOfSeats": 1,
  "totalCost": 4500,
  "currency": "INR"
}
```

---

## API Endpoints (`/api/v1`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/info` | Service health check |
| `POST` | `/tickets` | Creates a `PENDING` ticket record (`subject`, `content`, `recipientEmail`) in MySQL |

## Database Schema

| Table | Columns |
| :--- | :--- |
| **`Tickets`** | `id` (PK), `subject`, `content`, `recipientEmail`, `status` (`PENDING`, `SUCCESS`, `FAILED`), `createdAt`, `updatedAt` |

---

## Quick Start

```bash
npm install
```

Create `.env` in the project root:

```env
PORT=3002
GMAIL=your-email@gmail.com
GMAIL_PASSWORD=your-gmail-app-password
RABBITMQ_URL=amqp://localhost
QUEUE_NAME=notificationQueue
```

Create `src/config/config.json` (gitignored) with your MySQL credentials (`database: "NOTIFICATIONS"`, `dialect: "mysql"`), then run migrations and start the server:

```bash
cd src && npx sequelize-cli db:migrate
cd .. && npm run dev
```

*(Ensure MySQL and RabbitMQ are running, and `QUEUE_NAME` matches `AIRLINE-BOOKING-SERVICE`.)*
