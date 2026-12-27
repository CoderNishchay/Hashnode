# Hashnode — Developer-First Blogging Platform

A full-stack blogging and publishing platform built with the **MERN stack**, designed for developers to write, publish, and explore technical articles.

<p align="center">
  <strong>MongoDB · Express.js · React.js · Node.js</strong>
</p>

---

## About the Project

Hashnode is an individual full-stack capstone project focused on creating a developer-friendly blogging experience.

The platform aims to help developers share programming knowledge, publish tutorials, and discover technical content through a simple and organized interface.

The project is being developed using MongoDB, Express.js, React.js, and Node.js.

## Features

### Implemented

- User registration and login.
- JWT-based authentication.
- Secure password hashing with bcryptjs.
- Protected routes.
- User session validation.
- Create, read, update, and delete blog posts through the backend API.
- Draft and published post status.
- Public feed for published articles.
- Search posts by title.
- Post ownership authorization.

### Planned

- Markdown editor and live preview.
- Code syntax highlighting.
- Technology tag browsing.
- Public user profiles.
- Personal dashboard for managing posts.
- Profile editing.
- Responsive UI improvements.

*Features are being developed incrementally. The lists above distinguish existing functionality from planned work.*

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios |
| Routing | React Router |
| Markdown | react-markdown |
| Code Highlighting | react-syntax-highlighter |
| Development Tools | Git, GitHub, Postman |

## Project Structure

```text
Hashnode/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── pages/
│       └── services/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env.example
│   └── server.js
│
├── docs/
│   ├── images/
│   ├── REQUIREMENTS.md
│   ├── API_DOCUMENTATION.md
│   ├── PROJECT_STRUCTURE.md
│   └── SETUP.md
│
├── postman/
├── .gitignore
├── LICENSE
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB local installation or MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/CoderNishchay/Hashnode.git
cd Hashnode
```

### 2. Configure and start the backend

```bash
cd server
npm install
Copy-Item .env.example .env
```

Configure your MongoDB connection string and JWT secret in `server/.env`.

Start the backend:

```bash
npm run dev
```

### 3. Configure and start the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the frontend URL shown by Vite, usually `http://localhost:5173`.

For detailed instructions, see [Setup Guide](docs/SETUP.md).

## API Documentation

The backend provides REST APIs for authentication and post management.

| Module | Base Endpoint |
|---|---|
| Authentication | `/api/auth` |
| Blog Posts | `/api/posts` |

For available endpoints and example requests, see [API Documentation](docs/API_DOCUMENTATION.md).

## Project Requirements

See [Project Requirements](docs/REQUIREMENTS.md) for functional requirements, non-functional requirements, application routes, and future enhancements.

## Documentation

- [Setup Guide](docs/SETUP.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Project Requirements](docs/REQUIREMENTS.md)
- [Project Structure](docs/PROJECT_STRUCTURE.md)

## Development Status

<code>Under Development</code>

This project is being developed incrementally as an individual full-stack capstone project.

## Author

**Nishchay Sakure**

- GitHub: [@CoderNishchay](https://github.com/CoderNishchay)

---

If you find this project interesting, feel free to explore the repository and follow its development.