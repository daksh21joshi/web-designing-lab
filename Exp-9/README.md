# Experiment 9: User Authentication

**Aim:** Implement user authentication using Node.js, Express.js, MongoDB and JWT.

## Routes
- POST `/register`: creates a user and stores a bcrypt password hash.
- POST `/login`: checks the password and returns a JWT.
- GET `/profile`: protected route that requires a valid Bearer token.

## Run locally
1. Install Node.js and MongoDB, or create a MongoDB Atlas database.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Add your MongoDB connection string and a long random JWT secret to `.env`.
5. Run `npm start`.

Never commit your real `.env`, database password or JWT secret to GitHub. This is an educational starting point; production authentication also needs HTTPS, rate limiting, input validation, secure cookie/token handling and account recovery. GitHub Pages cannot run this backend.
