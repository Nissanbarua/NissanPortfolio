# Portfolio — Full-Stack Personal Portfolio

A production-ready, world-class personal portfolio web application with a full admin panel.

## Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Frontend  | React (TypeScript), Tailwind CSS, Axios |
| Backend   | Node.js, Express.js (TypeScript)        |
| Database  | MongoDB with Mongoose ODM               |
| Auth      | JWT-based Admin Authentication          |

## Project Structure

```
portfolio/
├── client/          # React Frontend (Vite + TypeScript)
│   └── src/
│       ├── components/
│       │   ├── layout/       # Header, Footer
│       │   ├── sections/     # Introduction, Study, Experience, Projects
│       │   └── admin/        # Admin panel pages + PrivateRoute
│       ├── context/          # AuthContext
│       ├── hooks/            # useAuth
│       ├── services/         # Axios API layer
│       └── types/            # Shared TypeScript interfaces
├── server/          # Express Backend (TypeScript)
│   └── src/
│       ├── config/           # DB connection
│       ├── models/           # Mongoose models
│       ├── controllers/      # Route handlers
│       ├── services/         # Business logic
│       ├── routes/           # Express routers
│       └── middlewares/      # Auth + Error handlers
└── README.md
```

## Prerequisites

- **Node.js** >= 18
- **MongoDB** running locally or a MongoDB Atlas URI

## Setup & Run

### 1. Clone and install

```bash
# Server
cd server
npm install
cp .env.example .env
# Edit .env with your MONGO_URI and JWT_SECRET

# Client
cd ../client
npm install
cp .env.example .env
```

### 2. Start MongoDB

Make sure MongoDB is running on `mongodb://localhost:27017` (or update `MONGO_URI` in `.env`).

### 3. Create Admin User

Start the server first, then register an admin via API:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@example.com", "password": "yourpassword"}'
```

### 4. Run Development Servers

```bash
# Terminal 1 — Server (port 5000)
cd server
npm run dev

# Terminal 2 — Client (port 5173)
cd client
npm run dev
```

### 5. Open in Browser

- **Portfolio**: http://localhost:5173
- **Admin Panel**: http://localhost:5173/admin/login

## API Endpoints

| Method | Endpoint              | Auth     | Description            |
|--------|-----------------------|----------|------------------------|
| GET    | /api/introduction     | Public   | Get introduction data  |
| PUT    | /api/introduction     | Protected| Update introduction    |
| GET    | /api/study            | Public   | List all studies       |
| POST   | /api/study            | Protected| Create study           |
| PUT    | /api/study/:id        | Protected| Update study           |
| DELETE | /api/study/:id        | Protected| Delete study           |
| GET    | /api/experience       | Public   | List all experiences   |
| POST   | /api/experience       | Protected| Create experience      |
| PUT    | /api/experience/:id   | Protected| Update experience      |
| DELETE | /api/experience/:id   | Protected| Delete experience      |
| GET    | /api/projects         | Public   | List all projects      |
| POST   | /api/projects         | Protected| Create project         |
| PUT    | /api/projects/:id     | Protected| Update project         |
| DELETE | /api/projects/:id     | Protected| Delete project         |
| POST   | /api/auth/login       | Public   | Admin login            |
| GET    | /api/header           | Public   | Get header data        |
| PUT    | /api/header           | Protected| Update header          |
| GET    | /api/footer           | Public   | Get footer data        |
| PUT    | /api/footer           | Protected| Update footer          |

## Environment Variables

### Server (`server/.env`)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your_secret_key
NODE_ENV=development
```

### Client (`client/.env`)
```
VITE_API_URL=http://localhost:5000/api
```

## Adding New Sections

1. Create a new Mongoose model in `server/src/models/`
2. Create a service in `server/src/services/`
3. Create a controller in `server/src/controllers/`
4. Create routes in `server/src/routes/` and register in `app.ts`
5. Create a React section component in `client/src/components/sections/`
6. Create an admin panel page in `client/src/components/admin/`
7. Add routes in `client/src/App.tsx`

## License

MIT
