# Experiment 12: Full-Stack MERN Application

**Aim:** Deploy a full-stack MERN application (MongoDB, Express, React, Node.js) on a cloud platform.

## Project structure
- `server/server.js`: Express API and MongoDB CRUD routes.
- `client/index.html`, `client/style.css`, `client/app.js`: beginner-friendly browser frontend.
- `package.json`: Node.js dependencies and start command.
- `.env.example`: sample environment variable names (no real secrets).

## Run locally
1. Install Node.js and MongoDB.
2. Copy `.env.example` to `.env` and set your MongoDB connection string.
3. Run `npm install` in this folder.
4. Run `npm start`.
5. Serve the `client` folder using a local static server and set `API_URL` in `client/app.js` to your backend address if needed.

## Cloud deployment overview
Deploy the Node.js API to a cloud app service and create a MongoDB Atlas database. Deploy the client folder to a static host such as Netlify or an AWS static website host. Update `API_URL` to the deployed API URL and configure CORS for the frontend domain. Set secrets in the hosting dashboard, never in source code.

GitHub Pages can publish the static frontend, but it cannot run the Express server or MongoDB database.
