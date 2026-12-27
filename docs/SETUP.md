# Hashnode — Setup Guide

This guide explains how to install and run the Hashnode project locally.

## 1. Prerequisites

Install the following before starting:

- Node.js and npm
- MongoDB Community Server or a MongoDB Atlas account
- Git
- Visual Studio Code (recommended)

## 2. Clone the Repository

```bash
git clone https://github.com/CoderNishchay/Hashnode.git
cd Hashnode
```

## 3. Backend Setup

Open a terminal in the project root.

Navigate to the backend:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create your local environment file by copying the example:

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

Open `server/.env` and configure:

- `PORT`: Backend port (default: 5000).
- `MONGO_URI`: Your MongoDB connection string.
- `JWT_SECRET`: A strong, private JWT signing secret.
- `NODE_ENV`: Set to `development` locally.

Start the backend:

```bash
npm run dev
```

The backend should start on port 5000 after successfully connecting to MongoDB.

You can check the root endpoint at:

`http://localhost:5000/`

Expected response:

`Hashnode API is running!`

## 4. Frontend Setup

Open a second terminal in the project root.

Navigate to the frontend:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173/`

The current frontend API configuration uses the local backend URL:

`http://localhost:5000/api`

No frontend environment file is required with the current configuration.

## 5. Running Both Applications

Keep both terminal windows running:

| Application | Command | Default URL |
|---|---|---|
| Backend | `npm run dev` (inside server) | `http://localhost:5000` |
| Frontend | `npm run dev` (inside client) | `http://localhost:5173` |

## 6. Production Build

To create a frontend production build:

```bash
cd client
npm run build
```

To preview the build locally:

```bash
npm run preview
```

## 7. Important Security Notes

- Never upload `.env` files.
- Never expose MongoDB credentials or JWT secrets.
- Use a strong JWT secret.
- Keep `.env.example` limited to placeholder values.
- Configure production environment variables separately before deployment.

## 8. Troubleshooting

### MongoDB connection error

- Confirm MongoDB is running if using a local installation.
- Check the `MONGO_URI` value.
- For MongoDB Atlas, check the connection string and network access settings.

### Backend connection error

- Confirm the backend is running on port 5000.
- Check the terminal for server errors.
- Confirm the frontend API URL points to the backend.

### Frontend dependency errors

Run:

```bash
npm install
```

from the `client` directory.

---

For API details, refer to [API_DOCUMENTATION.md](API_DOCUMENTATION.md).