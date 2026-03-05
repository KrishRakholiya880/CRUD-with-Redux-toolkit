# Full-Stack Authentication & State Management System

This project is a decoupled full-stack application designed with a focus on **centralized state management** and **secure server-side validation**. It features a dynamic React frontend and a structured ExpressJS backend.

---

## 🏗 Project Architecture

The repository is divided into two main environments:

### 1. Frontend (`/frontend`)

Built with **React** and **Redux Toolkit (RTK)**, this layer handles the user interface and global state.

- **State Management:** Uses Redux Toolkit Slices to manage authentication status and application data globally.
- **API Interactivity:** Utilizes `createAsyncThunk` for handling asynchronous lifecycle states (Pending, Fulfilled, Rejected).
- **Modular Components:** Functional components designed for reusability and clean UI rendering.

### 2. Backend (`/backend/auth-api`)

Built with **ExpressJS**, this layer acts as the secure API provider.

- **Authentication Logic:** Dedicated routes for handling user identification and secure access.
- **Custom Validations:** Implements manual validation middleware to intercept incoming requests. It checks for data integrity, required fields, and format correctness before reaching the controller logic.
- **Error Handling:** Standardized JSON responses for all API errors to ensure the Frontend can gracefully handle failures.

---

## 🔄 How It Works (The Data Flow)

1.  **Trigger:** A user interacts with the **React** UI (e.g., clicking 'Login').
2.  **Action:** An asynchronous action is dispatched via **Redux Toolkit**.
3.  **Request:** The frontend sends an HTTP request to the **Express** server.
4.  **Validation:** The server runs **Custom Validation** middleware. If the data is invalid, it sends a `400 Bad Request` back immediately.
5.  **Processing:** If valid, the `auth-api` logic processes the request and returns the result.
6.  **Update:** Redux catches the response, updates the global state, and the UI re-renders automatically.

---

## 📂 Folder Structure

```text
root/
├── frontend/                # React application
│   ├── src/
│   │   ├── app/             # Redux Store config
│   │   └── features/        # State slices & Logic
└── backend/
    └── auth-api/            # Express Server
        ├── middleware/      # Custom API Validations
        └── routes/          # Auth & Data Endpoints
```
