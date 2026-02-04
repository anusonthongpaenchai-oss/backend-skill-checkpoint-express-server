# Question & Answer API

A backend REST API for managing questions, answers, and votes.
This API can be used for Q&A applications, forums, or learning platforms.

---

## Overview

This project is a backend-only REST API built with Express.js.
It focuses on clear routing structure, simple data flow, and safe database queries.

The API allows users to create questions, add answers, and vote on both questions and answers.
There is no frontend code in this repository.

---

## Tech Stack

**Backend**
- Node.js (ES Modules)
- Express.js

**Database**
- PostgreSQL (hosted on Supabase)

**Infrastructure / Tooling**
- Supabase (managed PostgreSQL database)
- dotenv (environment variables)

---

## Architecture Overview

The backend uses Express.js with separated routers for each main resource.
Each router handles one responsibility, such as questions, answers, or votes.

The server connects to a PostgreSQL database on Supabase using a shared connection pool.
All database queries use parameterized SQL to prevent SQL injection.

There is no ORM used in this project.
All queries are written manually using SQL.

---

## Features

- Create, read, update, and delete questions
- Search questions by title and category (category can be null)
- Create answers for questions
- Delete all answers for a question
- Vote on questions and answers
- Get total vote count for each question or answer

---

## Project Structure

routes/
question/
question.mjs # CRUD operations for questions
questionSearch.mjs # Search questions by title and category
questionVote.mjs # Voting for questions
questionIdAnswer.mjs # Answer routes under questions

answersVoteRouter.mjs # Voting for answers

utils/
db.mjs # PostgreSQL connection pool

app.mjs # Express app setup and route registration


- Routes are grouped by resource for better readability.
- Database access is centralized in `utils/db.mjs`.

---

## Environment Variables

Create a `.env` file in the project root:

DATABASE_URL=your_supabase_postgres_connection_string


No other environment variables are required.

---

## Database Setup (Supabase)

This project uses a PostgreSQL database hosted on Supabase.

You must create the required tables manually before running the API.
This project does not include migration or seed files.

The table structure can be understood by reading the SQL queries
inside the route files.

---

## Setup & Installation

### Prerequisites

- Node.js (ESM support required)
- A Supabase project with PostgreSQL enabled

### Steps

1. Clone the repository

git clone <repo_url>
cd <project_directory>


2. Install dependencies

npm install

3. Set up environment variables

Create a `.env` file with your Supabase database URL:

DATABASE_URL=your_supabase_postgres_connection_string


4. Start the server

node app.mjs


The API will run at: http://localhost:4000

---

## API Endpoints

### Question

- `POST /questions`  
  Create a new question

- `GET /questions/:questionId`  
  Get a question by ID

- `PUT /questions/:questionId`  
  Update title, description, or category

- `DELETE /questions/:questionId`  
  Delete a question

- `GET /questions/search?title=...&category=...`  
  Search questions by title and/or category

---

### Answer

- `POST /questions/:questionId/answers`  
  Create an answer for a question

- `DELETE /questions/:questionId/answers`  
  Delete all answers for a question

---

### Vote

- `GET /questions/:questionId/vote`  
  Get total votes for a question

- `POST /questions/:questionId/vote`  
  Vote on a question  
  Body example: { "vote": 1 }


- `POST /answers/:answerId/vote`  
Vote on an answer

---

## Response Format

- All endpoints return JSON
- 4xx status codes are used for client errors
- 5xx status codes are used for server or database errors

---

## Authentication

- No authentication or authorization is implemented
- All endpoints are public

---

## Engineering Notes

- Each router handles a single responsibility
- Required parameters are checked before database queries
- SQL queries use parameters to prevent SQL injection
- `COALESCE` is used to return `0` instead of `null` for vote totals
- `ILIKE` is used for case-insensitive search

---

## Challenges & Solutions

- **Search with null category**  
The search logic checks for the string `"null"` to allow filtering questions
that have no category.

- **Vote aggregation**  
Vote totals use `COALESCE` so the result is always a number.
This makes frontend handling easier.

---

## Project Scope

This project is designed as a backend-only service.

It does not include:
- Authentication
- Frontend UI
- Automated database migrations
- Deployment scripts

The goal of this project is to practice backend API design
and direct SQL usage with PostgreSQL.

---

## Future Improvements

- Add authentication (JWT)
- Add request validation middleware
- Add rate limiting
- Add automated migrations and seeds
- Add unit and integration tests
- Add Docker support
- Add Swagger / OpenAPI documentation

---

## License

License not specified.
