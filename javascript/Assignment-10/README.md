# Assignment 10 – JSON Server + AJAX Solutions

This project contains six independent question folders. Each folder has its own `db.json` with at least five sample records, its own `index.html`, and its own `app.js`. The questions use separate JSON Server ports and never share another question's database.

## Start each question's JSON Server
Open a terminal in the relevant question folder and run:

| Question | Folder | Port | Command |
|---|---|---:|---|
| Q1 | `Q1-Live-Product-Search` | 3001 | `npx json-server --watch db.json --port 3001` |
| Q2 | `Q2-Employee-Status` | 3002 | `npx json-server --watch db.json --port 3002` |
| Q3 | `Q3-Task-Manager` | 3003 | `npx json-server --watch db.json --port 3003` |
| Q4 | `Q4-Multi-API-Dashboard` | 3004 | `npx json-server --watch db.json --port 3004` |
| Q5 | `Q5-College-Timetable` | 3005 | `npx json-server --watch db.json --port 3005` |
| Q6 | `Q6-User-Registration` | 3006 | `npx json-server --watch db.json --port 3006` |

If prompted to install JSON Server, confirm with `y`. These commands use the classic JSON Server CLI syntax (commonly used with JSON Server 0.x). If your installed major version uses a different CLI, check its displayed usage.

## Open the frontend
With that question's server running, open that folder's `index.html` in a browser, or use VS Code Live Server. Keep the JSON Server terminal running while testing.

## Dependencies
- Q1 and Q3 load jQuery from its CDN.
- Q6 loads Axios from its CDN.
- Q2, Q4, and Q5 use browser-native XMLHttpRequest or Fetch as specified.
- Internet access is required for the CDN libraries and remote product images.

## API endpoints
- Q1: `GET http://localhost:3001/products?q=searchText`
- Q2: `GET/PATCH http://localhost:3002/employees`
- Q3: `GET/PATCH http://localhost:3003/tasks`
- Q4: `GET http://localhost:3004/users`, `/orders`, `/products`
- Q5: `GET http://localhost:3005/timetable?day=Monday`
- Q6: `GET http://localhost:3006/users?email=...`, then `POST http://localhost:3006/users`

Each database contains five or more valid records. Q4 has five records in each of its three resources.
