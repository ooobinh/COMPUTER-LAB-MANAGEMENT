# Computer Lab Management

This project is split into:

- `frontend/`: Next.js app for Admin and Student users.
- `backend/`: Spring Boot REST API skeleton.

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Or from the repository root:

```bash
npm run dev
```

## Run Backend

Install JDK 17+ and Maven, then run:

```bash
mvn -f backend/pom.xml spring-boot:run
```

Or from the repository root:

```bash
npm run springboot
```

The backend runs at `http://localhost:8080`.

## Demo Accounts

- Admin: `admin@labmanager.local` / `password123`
- Student: `student@labmanager.local` / `student123`

## Student Features

- Login/logout
- View lab rooms
- View room and computer status
- Book a lab room
- Cancel a scheduled booking
- View booking history
- Report computer incidents

## Backend API

- `POST /api/auth/login`
- `GET /api/rooms`
- `GET /api/rooms/{id}`
- `GET /api/rooms/{id}/computers`
- `GET /api/bookings?studentId=student-001`
- `POST /api/bookings`
- `PATCH /api/bookings/{id}/cancel?studentId=student-001`
- `GET /api/incidents?reportedBy=Student User`
- `POST /api/incidents`
