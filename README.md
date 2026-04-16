# Vistra Documents Management System

A simple Documents Management System with a Next.js frontend and an Express + MySQL backend.

## Prerequisites

- Node.js 20+
- pnpm
- MySQL 8

## Setup

### 1. Database

Run the schema file against your MySQL instance:

```bash
mysql -u <your_user> -p < backend/database/schema.sql
```

> If you don't have the `mysql` CLI available, open `backend/database/schema.sql` in any MySQL client (e.g. MySQL Workbench, TablePlus, DBeaver) and execute the contents directly.

### 2. Backend

```bash
cd backend
```

Create a `.env` file with your MySQL credentials:

```
DB_HOST=localhost
DB_USER=<your_user>
DB_PASSWORD=<your_password>
DB_NAME=vistra
PORT=4000
```

Then install dependencies and start the server:

```bash
pnpm install
pnpm dev
```

The API will be running at `http://localhost:4000`.

### 3. Frontend

```bash
cd frontend
pnpm install
pnpm dev
```

Open [http://localhost:3000/documents](http://localhost:3000/documents).

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/items` | List all documents and folders |
| POST | `/items` | Create a file or folder record |
| DELETE | `/items/:id` | Delete an item |

<img width="1240" height="888" alt="image" src="https://github.com/user-attachments/assets/eea74c9b-9f72-42f5-b781-d4e4faf1ca8d" />

