# Hashnode — Project Structure

## 1. Overview

The project follows a modular MERN architecture with separate frontend and backend applications.

```text
Hashnode/
│
├── client/                  # React frontend
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── assets/           # Images and other assets
│   │   ├── components/       # Reusable UI components
│   │   │   └── layout/       # Layout components
│   │   ├── context/          # React context providers
│   │   ├── hooks/            # Custom React hooks
│   │   ├── pages/            # Application pages
│   │   ├── services/         # API communication
│   │   ├── App.jsx           # Main application component
│   │   ├── App.css           # Application styles
│   │   ├── index.css         # Global styles
│   │   └── main.jsx          # React entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                  # Node.js and Express backend
│   ├── config/              # Database configuration
│   ├── controllers/         # Request handling logic
│   ├── middleware/          # Authentication and error handling
│   ├── models/              # Mongoose database models
│   ├── routes/              # API route definitions
│   ├── utils/               # Helper functions
│   ├── server.js            # Backend entry point
│   ├── package.json
│   └── .env.example         # Environment variable template
│
├── docs/                    # Project documentation
│   ├── images/              # Documentation screenshots
│   ├── REQUIREMENTS.md
│   ├── API_DOCUMENTATION.md
│   └── PROJECT_STRUCTURE.md
│
├── postman/                 # API testing resources
├── .gitignore
├── LICENSE
└── README.md
```

## 2. Frontend — client/

The frontend is developed using React and Vite.

| Folder/File | Responsibility |
|---|---|
| `components/` | Reusable UI components |
| `context/` | Global application state |
| `hooks/` | Custom React hooks |
| `pages/` | Application screens |
| `services/` | API requests using Axios |
| `App.jsx` | Main application component |
| `main.jsx` | React application entry point |

## 3. Backend — server/

The backend uses Node.js, Express.js, and MongoDB.

| Folder/File | Responsibility |
|---|---|
| `config/` | Database connection |
| `controllers/` | Business logic |
| `middleware/` | Authentication and request processing |
| `models/` | MongoDB schemas |
| `routes/` | REST API endpoints |
| `utils/` | Reusable helper functions |
| `server.js` | Starts the Express server |

## 4. Documentation — docs/

The documentation folder contains:

- `REQUIREMENTS.md` — Functional and non-functional requirements.
- `API_DOCUMENTATION.md` — Backend API reference.
- `PROJECT_STRUCTURE.md` — Repository organization.
- `images/` — Screenshots and other documentation visuals.

## 5. Important Notes

- `node_modules/` contains installed dependencies and should not be committed.
- Environment files containing secrets must never be uploaded.
- `package.json` and `package-lock.json` manage project dependencies.
- The frontend and backend are maintained as separate applications.