# Knowledge Sharing Platform - Frontend

This repository contains the React-based frontend for the AI-powered Knowledge Sharing Platform.

## 1. Approach

### Architecture Overview
The frontend is built with **React** as a modern SPA:
- **Context API**: Manages global Authentication state.
- **React Router**: Seamless navigation between workspace and discovery pages.
- **Axios**: Centralized API abstraction for backend communication.

### Folder Structure
```text
frontend/
├── src/
│   ├── api/        # Backend communication
│   ├── components/ # Reusable UI (Navbar, Spinner)
│   ├── context/    # Global state (Auth)
│   ├── pages/      # View logic (Dashboard, Edit, Create)
│   └── index.css   # Modern CSS & Design Tokens
```

### Key Design Decisions
- **Interactive AI**: Embedded AI "Summarize" and "Improve" actions directly within the content creation/editing flow.
- **Author Control**: Implemented UI-level guards so users can only edit or delete their own content.
- **Optimistic UI**: Use of loading states and clear feedback to handle asynchronous AI and API operations.

## 2. AI Usage (Mandatory)

### Tools Used
- **Antigravity (AI Assistant)**: Used for UI/UX ideas, component design, and state management flow.

### Where AI Helped:
- **Code Generation**: Adaptive logic for the `EditArticle` page based on existing creation logic.
- **UI Ideas**: Designing a clean, premium "workspace" feel with modern typography.
- **API Integration**: Mapping complex backend data models to lightweight React state.

### Manual Review & Corrections:
- **State Handling**: Fixed dependency arrays in hooks to prevent infinite loops.
- **Form Validation**: Manually implemented client-side validation for required fields.

## 3. Setup Instructions

### Prerequisites
- Node.js (v16+)
- Backend API running

### Environment Variables
Create a `.env` file:
```text
REACT_APP_API_URL=http://localhost:5000/api
```

### Setup
1. `npm install`
2. `npm start`
