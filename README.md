# Assignment 2 - Tasks API with Express

- **Full name:** Rassul Tazhgulov
- **Group:** SE-2533
- **Last digit of student ID:** 0
- **Variant:** 0 - Tasks, `/api/tasks`, filter by `status`

A JSON REST API built with Express 5 in an MVC structure. Records are stored in `data/tasks.json`.

## Install and run

Requires Node.js 22 or newer.

```bash
npm install     # installs Express
npm start       # starts the server on process.env.PORT, or 3000
npm run dev     # the same, restarts when a file changes
```

## Endpoints

| Method | Path | Middleware | Success | Errors |
|---|---|---|---|---|
| GET | `/` | - | 200, API info | |
| GET | `/api/tasks` | - | 200, list, optional `?status=<value>` | |
| GET | `/api/tasks/:id` | - | 200 | 404 |
| POST | `/api/tasks` | validation | 201 + `Location` | 400 |
| PUT | `/api/tasks/:id` | validation | 200 | 400, 404 |
| PATCH | `/api/tasks/:id` | validation (fields sent) | 200 | 400, 404 |
| DELETE | `/api/tasks/:id` | - | 204, empty body | 404 |

An unsupported method on these paths returns 405 with an `Allow` header. Any other path returns 404.

### Task fields

| Field | Rule |
|---|---|
| `title` | required, string, 1-100 characters |
| `description` | string |
| `status` | `todo`, `in-progress` or `done` |
| `dueDate` | existing date, `YYYY-MM-DD` |

`id`, `createdAt` and `updatedAt` are set by the server. Unknown fields are ignored.

### Response format

- One record: `{ "data": { ... } }`
- List: `{ "count": 2, "data": [ ... ] }`
- Error: `{ "error": { "status": 404, "message": "Task not found" } }`
- A validation error also has `details` (every problem found), and a server error has `requestId`.

## Architecture

Every request first passes the application middleware in `src/app.js`: `requestId` gives it an ID, `logger` starts the timer, and `express.json()` parses the body. The router in `src/routes/tasks.routes.js` then matches the method and path; for POST, PUT and PATCH it runs the `validate` middleware, which uses the rules from the model and answers 400 if the body is invalid. Next, the controller reads `req.params`, `req.query` and `req.body`, calls the model, and chooses the status code and JSON response. The model in `src/models/tasks.model.js` is the only layer that works with `data/tasks.json`, and it knows nothing about `req` and `res`. If nothing matched, `notFound` answers 404, and an error thrown in any layer, including async code, goes to `errorHandler`.

## What Express replaced

| By hand in Assignment 1 | Express in Assignment 2 |
|---|---|
| Comparing the method and URL to choose a handler | `express.Router()` and `router.route()` |
| Splitting the path to get the id | `/:id` and `req.params.id` |
| Parsing the query string with `URL` / `searchParams` | `req.query` |
| Collecting body chunks from the stream and calling `JSON.parse` | `express.json()` and `req.body` |
| Setting `Content-Type`, `JSON.stringify` and `res.end()` | `res.status().json()` |
| `try/catch` around async handlers | Express 5 passes a rejected promise to the error handler |

## Testing

Start the server and import `postman/assignment2.postman_collection.json` into Postman. Run the whole collection from top to bottom: the POST request saves the new task's id for the requests after it.

## AI usage statement

Claude (Anthropic) was used to write the code, this README and the Postman collection from the assignment description, and to test the endpoints.
