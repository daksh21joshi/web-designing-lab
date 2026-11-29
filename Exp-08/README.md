# Experiment 8: REST API for a Book Collection

**Aim:** Build a simple RESTful API using Node.js and Express.js to manage a book collection with CRUD operations.

## Routes
| Method | Route | Operation |
|---|---|---|
| GET | /books | Read all books |
| GET | /books/:id | Read one book |
| POST | /books | Create a book |
| PUT | /books/:id | Update a book |
| DELETE | /books/:id | Delete a book |

## Run locally
1. Install Node.js.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:3000/books`.

Use Postman or Thunder Client to test POST, PUT and DELETE. Data is stored in memory and resets when the server restarts. GitHub Pages hosts static files only, so this API must run on a Node.js server.
