# Redux Practice Fullstack Project

A fullstack practice project using React, Redux Toolkit, Vite, Tailwind CSS, and a mock backend powered by json-server.

## Project Structure

```
.
├── backend/
│   ├── db.json
│   └── package.json
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── ...
├── .gitignore
├── README.md
└── contribution.md
```

## Backend

- Located in the [`backend`](backend/) folder.
- Uses [`json-server`](https://github.com/typicode/json-server) to provide a REST API.
- Data is stored in [`db.json`](backend/db.json).

### Start Backend

```sh
cd backend
npm install
npx json-server --watch db.json --port 3000
```

API will be available at [http://localhost:3000](http://localhost:3000).

## Frontend

- Located in the [`frontend`](frontend/) folder.
- Built with React, Redux Toolkit, Vite, and Tailwind CSS.

### Start Frontend

```sh
cd frontend
npm install
npm run dev
```

App will be available at [http://localhost:5173](http://localhost:5173) (default Vite port).

## Features

- Product listing, cart, and user authentication pages.
- State management with Redux Toolkit.
- API requests handled with Axios.
- Form handling with react-hook-form.
- Routing with React Router.

## Contribution

See [contribution.md](contribution.md) for guidelines.

---

**Note:**  
- The backend is for development/testing only and does not persist data between restarts.
- Make sure the backend is running before starting the frontend for API calls to work.