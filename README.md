# CA Monk – Blog Application Walkthrough

## Overview
The CA Monk Blog Application is a modern, responsive blog platform built using **React (Vite)**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, and **TanStack Query**.
The application focuses on clean UI, proper server-state management, and seamless integration with a simulated backend using JSON Server.

## Features
### 1. Blog Listing (Home View)
- Displays a list of blog cards fetched from the backend.
- Each card shows:
  - Category
  - Title
  - Short description
- Data is fetched using a **TanStack Query** `useQuery` hook.
- Includes:
  - Loading skeletons while fetching data.
  - Error state handling.
  - Empty state UI when no blogs are available.

### 2. Blog Detail View
- Displays the full content of a selected blog.
- Includes:
  - Cover image
  - Blog title
  - Categories
  - Date
  - Full blog content (plain text)
- Data is fetched using an ID-based **TanStack Query** hook.
- Optimized caching ensures smooth navigation between blogs.

### 3. Create Blog
- A **Create Blog** button opens a modal-based form.
- Form inputs include:
  - Title
  - Categories (comma-separated)
  - Description
  - Content
  - Cover image URL
- On submission:
  - A new blog is created using `POST /blogs`.
  - Blog list automatically refreshes using query invalidation.
- Includes loading state during submission.

## Technical Highlights
- **Frontend**: React + TypeScript (Vite)
- **Server State Management**: TanStack Query
  - Data fetching
  - Caching
  - Query invalidation
  - Loading and error handling
- **UI & Styling**: Tailwind CSS + shadcn/ui
- **Backend**: JSON Server (mock REST API)
- **Architecture**: Clean modular structure with separate API, hooks, and components.

## Installation

### Prerequisites
- Node.js (v18 or higher)
- Git
- React.js knowledge
- Familiarity with TanStack Query, Tailwind CSS, and shadcn/ui.

### Setup Instructions
1. **Fork the repository**
   - Click Fork on GitHub to create a copy in your account.

2. **Clone your forked repository**:
   ```bash
   git clone <your-forked-repo-url>
   cd camonk-interview
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```
   *Install required libraries for the assignment, ie, TanStack Query, Tailwind CSS, and shadcn/ui*

4. **Start the JSON Server (Backend API)**
   ```bash
   npm run server
   ```
   The API will run on http://localhost:3001

5. **Start the Development Server (in a new terminal)**
   ```bash
   npm run dev
   ```
   The app will run on http://localhost:5173

## Verification Checklist
✅ All APIs working correctly
✅ Blogs fetched and displayed using TanStack Query
✅ Blog detail view works as expected
✅ Blog creation updates the list automatically
✅ Responsive UI
✅ Proper loading and error states
✅ Clean and readable code
