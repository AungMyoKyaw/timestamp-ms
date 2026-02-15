# Timestamp Microservice

A simple API microservice that converts between Unix timestamps and natural language dates.

## Features

- Convert Unix timestamps to natural language dates
- Convert natural language dates to Unix timestamps
- RESTful API with JSON responses
- Health check endpoint

## Installation

```bash
git clone https://github.com/aungmyokyaw/timestamp-ms.git
cd timestamp-ms
npm install
```

## Usage

### Start the server

```bash
npm start
```

The server will start on port 8080 by default, or the port specified in the `PORT` environment variable.

### API Endpoints

#### Convert timestamp

```
GET /api/:time
```

**Parameters:**

- `:time` - Either a Unix timestamp (e.g., `1450137600`) or a natural language date (e.g., `December 15, 2015`)

**Response:**

```json
{
  "unix": 1450137600,
  "natural": "December 15, 2015"
}
```

If the input is invalid:

```json
{
  "unix": null,
  "natural": null
}
```

#### Health Check

```
GET /health
```

**Response:**

```json
{
  "status": "ok"
}
```

## Example Usage

```bash
# Convert Unix timestamp
curl http://localhost:8080/api/1450137600

# Convert natural language date
curl http://localhost:8080/api/December%2015,%202015
```

## Environment Variables

| Variable | Description           | Default |
|----------|-----------------------|---------|
| PORT     | Server port number    | 8080    |

## Deployment

This project includes a `Procfile` for easy deployment to Heroku or similar platforms.

```bash
# Deploy to Heroku
heroku create
git push heroku master
```

## Technologies

- Node.js
- Express.js

## License

MIT
