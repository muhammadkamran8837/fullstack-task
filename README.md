Library Information System
A full-stack Library Information System built with Next.js 16, React 19, TypeScript, and SQLite. Users can browse and search a book catalog, view book details, and manage their profile.
Features

Book Catalog: Browse a collection of 10 books with search functionality
Search: Filter books by title, author, description, or tags (debounced input)
Book Details: View complete information for each book
User Profile: Edit and persist profile data (name, email, favorite genres)
Validation: Client-side and server-side form validation

How to Run Locally
Prerequisites

Node.js 18+
npm

Installation
# Clone the repository
git clone <repo-url>
cd full-stack-task

# Install dependencies
npm install

# Start development server
npm run dev

Open http://localhost:3000 in your browser.

npm run build
npm start

Database
SQLite database (library.db) is auto-created on first API call. No manual setup required.


Architecture & Tech Choices
Tech Stack

Framework: Next.js 16 (App Router)
Frontend: React 19, TypeScript
Styling: Tailwind CSS 4
Database: SQLite (better-sqlite3)
Backend: Next.js API Routes

Why These Technologies?

Next.js 16 (App Router): Modern React patterns, server components, built-in API routes - keeps everything in one project
SQLite: Zero-config, file-based database. Perfect for small apps - no external DB server needed
TypeScript: Type safety across frontend and backend, better IDE support
Tailwind CSS: Rapid styling without writing custom CSS files


Future Improvements
High Priority

 Add Tests: Unit tests for API routes, integration tests for search, E2E tests with Playwright/Cypress
 Authentication: Implement user auth with NextAuth.js or similar
 Error Boundaries: Better error handling with React error boundaries
 Loading States: Skeleton loaders for improved UX

Medium Priority

 Book CRUD: Move books to the database, add create/update/delete functionality
 Full-Text Search: Implement SQLite FTS5 for better search performance
 Pagination: Add pagination for large book catalogs
 Form UX: Confirmation dialogs, better validation feedback, unsaved changes warning
