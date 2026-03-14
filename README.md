# MovieHub Forum 🎬

A full-stack movie discussion platform built for the CVWO 2026 Assignment. This application allows users to create posts about movies, comment on discussions, and manage their own content.

## 🤖 AI Usage Declaration

| Tool | Purpose of Usage |
| :--- | :--- |
| **Gemini** | **Backend Logic:** Assisted in implementing GORM preloading to fix the "Guest" user display issue and handled relational data between Users and Posts. |
| **Gemini** | **Debugging:** Helped resolve Go compilation errors regarding exported functions (capitalization of handlers) and package-level scope. |
| **Gemini** | **Git & Deployment:** Guided the resolution of "embedded git repository" conflicts and configured `.gitignore` to prevent `node_modules` from stalling the upload. |
| **Gemini** | **Frontend State:** Assisted in building React TypeScript components for conditional rendering of Edit/Delete buttons. |

## 🚀 Features
* **User System:** Simple login to track post authorship.
* **Full CRUD:** Create, Read, Update, and Delete functionality for movie reviews.
* **Nested Comments:** Users can reply to posts with real-time updates.
* **Dashboard:** A "Your Posts" section for easy management of personal content.

## 🛠️ Tech Stack
* **Frontend:** React (TypeScript)
* **Backend:** Go (Gin Gonic)
* **Database:** SQLite with GORM

## ⚙️ How to Run Locally

### 1. Backend
```bash
cd movie-forum-backend
go run .