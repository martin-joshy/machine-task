# Expense Tracker Backend

FastAPI backend for the Expense Tracker application.

## Requirements

- Python 3.12+
- [uv](https://docs.astral.sh/uv/) package manager
- PostgreSQL

## Setup

1. **Install uv** (if not already installed):

   ```bash
   curl -LsSf https://astral.sh/uv/install.sh | sh
   ```

2. **Install dependencies**:

   ```bash
   uv sync
   ```

3. **Set up PostgreSQL**:

   Ensure PostgreSQL is running and create the database:

   ```bash
   createdb expense_tracker
   ```

   The default connection string is:

   ```
   postgresql://postgres@localhost/expense_tracker
   ```

   To use a different database URL, edit `database.py`.

4. **(Optional) Seed sample data**:

   ```bash
   uv run python seed_data.py
   ```

## Running the Server

```bash
uv run fastapi dev main.py
```

The API will be available at `http://localhost:8000`.

Interactive API docs: `http://localhost:8000/docs`

## API Endpoints

| Method | Endpoint                     | Description            |
| ------ | ---------------------------- | ---------------------- |
| GET    | `/api/expenses`              | List expenses (paginated, filterable) |
| POST   | `/api/expenses`              | Create a new expense   |
| PUT    | `/api/expenses/{expense_id}` | Update an expense      |
| DELETE | `/api/expenses/{expense_id}` | Delete an expense      |
| GET    | `/api/expenses/summary`      | Get monthly summary    |
