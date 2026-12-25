# Product CRUD API

Express.js API using in-memory storage (data resets on restart).

## Run
    npm install
    npm start

Server: http://localhost:3000

## Endpoints
| Method | URL | Action |
|---|---|---|
| POST | /products | Create product |
| GET | /products | Get all products |
| GET | /products/:id | Get product by ID |
| PUT | /products/:id | Update product (any subset of fields) |
| DELETE | /products/:id | Delete product |

Body: `{ "name": "Laptop", "price": 999, "description": "Optional" }`

## Example
    curl -X POST http://localhost:3000/products -H "Content-Type: application/json" -d '{"name":"Laptop","price":999}'
