# JobTrack – Smart Job Application Management System

A full-stack MERN application that helps users manage, organize, and track their job and internship applications in one place.

## Project Overview

JobTrack is designed to simplify the job application process. Users can securely register, log in, add job applications, update application statuses, and monitor their progress through an interactive dashboard.

## Key Features

- User registration and secure login.
- JWT-based authentication.
- Add, view, update, and delete job applications.
- Track application statuses:
  - Applied
  - Shortlisted
  - Interview
  - Selected
  - Rejected
- Search applications by company or job role.
- Filter applications by status.
- Dashboard statistics.
- Application status distribution chart.
- Monthly application activity chart.
- Interview date and notes management.
- User-specific application access and authorization.
- Form validation and error handling.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | JSON Web Token (JWT), bcrypt |
| API Testing | Postman |
| Charts | Recharts |
| Icons | Lucide React |

## Project Structure

```text
JobTracker/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── postman/
├── .github/
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd JobTracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in a user |

### Job Applications

All application endpoints require a valid JWT token.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications` | Create an application |
| GET | `/api/applications` | Get user's applications |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Security and Validation

- Password hashing using bcrypt.
- JWT-based authentication middleware.
- Protected application routes.
- User-specific database queries.
- Input validation and error handling.
- Application ownership checks during update and deletion.
- Environment variables for sensitive configuration.

## Testing

API testing was performed using Postman.

Test scenarios include:

- User registration and login.
- Creating and retrieving applications.
- Updating and deleting applications.
- Invalid application ID handling.
- Invalid interview date validation.
- Unauthorized application update and deletion.
- User data isolation between accounts.

## Future Enhancements

- Email notifications for upcoming interviews.
- Calendar integration.
- Resume management.
- Advanced application analytics.
- Export application records to CSV or PDF.

## Author

**Khushi Rani**

MCA – Manipal University Jaipur

GitHub: https://github.com/KhushiRani005

LinkedIn: https://www.linkedin.com/in/khushi-rani-98aa55262/
