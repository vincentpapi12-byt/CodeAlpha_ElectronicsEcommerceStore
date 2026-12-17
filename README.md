# Product Management System

A full-stack web application that allows users to manage products through a simple and user-friendly interface.

Users can add, view, edit, delete, and filter products based on price and stock availability.

The application stores product information in a MongoDB database and uses a Node.js and Express backend to handle requests.


## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv

## Features

- Add new products.
- View all products.
- Edit existing products.
- Delete products.
- Filter products by maximum price.
- Filter products by stock availability.
- Validate product information.
- Store product data in MongoDB Atlas.
- Responsive user interface.


## Installation and Setup

1. Clone the repository.
2. Navigate into the project folder.
3. Install the dependencies:

   npm install

4. Create a `.env` file in the project root.
5. Add your MongoDB connection string:

   MONGODB_URI=your_mongodb_connection_string

6. Start the server:

   node server.js

7. Open your browser and visit:

   http://localhost:3000


## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /products | Get all products |
| GET | /products/:id | Get a product by ID |
| POST | /products | Add a new product |
| PUT | /products/:id | Replace a product |
| PATCH | /products/:id | Update specific product fields |
| DELETE | /products/:id | Delete a product |


## Project Status

Completed as part of the CodeAlpha Full Stack Development Internship.

The application supports full CRUD operations, product filtering, and MongoDB database integration.