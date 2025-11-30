# Peer Review & Collaboration Platform

A React-based platform where students can collaborate on projects, review peers' work, and provide feedback. Teachers can manage activities and monitor progress.

## Features

- **User Roles**: Student and Teacher (Admin).
- **Authentication**: Login and Register (simulated).
- **Student Features**:
  - Dashboard with stats.
  - Project Submission.
  - Peer Review system with star ratings.
  - View received feedback.
- **Teacher Features**:
  - Dashboard with overview.
  - Approve/Reject submissions.
- **UI/UX**: Responsive design using Tailwind CSS.

## Tech Stack

- React (Vite)
- React Router DOM
- Tailwind CSS
- Context API (State Management)
- Lucide React (Icons)

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to `http://localhost:5173`

## Dummy Credentials

- **Student**: Any email (e.g., `student@example.com`)
- **Teacher**: Select "Teacher" role on login page.

## Project Structure

- `src/components`: Reusable UI components and Layouts.
- `src/context`: Auth and Data contexts.
- `src/pages`: Page components organized by feature.
- `src/services`: Mock API service.
