# YMIT Student Portal: A Comprehensive Technical Guide

---

## 1. Project Overview

### 1.1. Introduction

The YMIT (Yahya Mass IT Training) Student Portal is a modern, feature-rich, and fully responsive web application designed as a high-fidelity prototype. It provides a centralized platform to manage the academic journey with separate, role-based interfaces for students, instructors, and administrators. It features a sleek dark/light theme, a comprehensive dashboard, and leverages **Generative AI** for content creation.

A key feature of this portal is its **dynamic user profile generation and persistence**. The application manages all user accounts, including pre-loaded demo accounts, through a unified `localStorage` system. On sign-up, a new student is assigned a unique ID and a complete, randomized academic profile.

### 1.2. Core Philosophy

*   **Role-Based & Personalized**: Distinct experiences for students, instructors, and administrators.
*   **AI-Driven**: Utilizes Google Gemini API to generate quizzes and assignment content dynamically.
*   **Maintainability**: Organized codebase with strong typing and reusable components.
*   **Performance**: Lean, "buildless" development stack using CDNs.

---

## 2. Key Features (In-Depth)

The portal is divided into three main sections: the Student Portal, the Instructor Panel, and the Admin Panel.

### 2.1. Student Portal Features

*   **Dynamic & Persistent Authentication**:
    *   **Default Student Account**: **ID:** `403472` / **Password:** `demo123`

*   **Interactive Dashboard**:
    *   Real-time progress tracking, upcoming deadlines, and visualized statistics.
    *   **Digital ID Card**: A flip-card style digital ID with QR code and PDF download capability.

*   **Academic Tools**:
    *   **Interactive Quiz Engine**: A distraction-free quiz interface with a visual countdown timer, progress bar, and instant auto-grading.
    *   **Course Management**: View syllabus, progress, and grades.
    *   **Assignments**: Filterable list of tasks with status indicators.

*   **Personalized Settings**:
    *   **Profile Management**: Update personal info and upload profile photos via **file** or **camera**.
    *   **Billing**: View transaction history and simulate payments.

### 2.2. Instructor Panel Features

*   **Instructor Authentication**:
    *   **Default Instructor Account**: **ID:** `102010` / **Password:** `Zubair123`

*   **AI-Powered Content Generation**:
    *   **Quiz Generator**: Create quizzes instantly using **Gemini AI** by specifying a course, topic, and difficulty.
    *   **Assignment Assistant**: Generate creative assignment titles and descriptions using AI.

*   **Comprehensive Management**:
    *   **Quiz Management**: Distribute AI-generated quizzes to all enrolled students and view detailed result analytics (`QuizResultsModal`).
    *   **Assignment Management**: Create, edit, and delete assignments.
    *   **Gradebook**: Interactive grid to view status and input grades/feedback for students.

*   **Advanced Reporting**:
    *   **Student Reports**: View detailed individual progress reports covering courses, assignments, and quiz performance specific to the instructor's classes.
    *   **Class Rosters**: View all students enrolled in specific courses.

### 2.3. Admin Panel Features

*   **Admin Authentication**:
    *   **Default Admin Account**: **ID:** `100100` / **Password:** `admin123`

*   **System Management**:
    *   **User Management**: View, search, edit, or delete any student account.
    *   **Profile Editor**: deeply modify a student's generated academic profile data.

---

## 3. Tech Stack

*   **Frontend**: [React](https://react.dev/) (v18)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **AI**: [Google Gemini API](https://ai.google.dev/) (@google/genai)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Utilities**: `jspdf` (PDF Generation), `qrcode` (QR Code Generation)

---

## 4. Project Structure

```
/
├── index.html              # Main HTML entry point
└── src/
    ├── App.tsx             # Root component & Routing logic
    ├── types.ts            # TypeScript definitions
    ├── data/
    │   └── masterData.ts   # Seed data for courses/assignments
    ├── utils/
    │   └── dataGenerator.ts# Profile generation logic
    ├── components/
    │   ├── auth/           # Login & SignUp with Camera/AI features
    │   ├── admin/          # Admin specific pages & layout
    │   ├── instructor/     # Instructor pages (Quizzes, Assignments, etc.)
    │   ├── pages/          # Student portal pages
    │   ├── modals/         # Reusable modals (PDF ID, Quiz Results, etc.)
    │   └── ui/             # Shared UI components (Logo, Toast, etc.)
```

---

## 5. Getting Started

1.  **Open the Application**: The app loads directly in the browser.
2.  **Login**: Use one of the default accounts listed above (Student, Instructor, or Admin).
3.  **Explore**:
    *   **As an Instructor**: Go to "Manage Quizzes", create a new AI quiz, and distribute it.
    *   **As a Student**: Go to "Quizzes", take the newly created quiz, and see your instant score.
    *   **As an Admin**: Manage the student users.

---

## 6. Data Persistence

The application uses `localStorage` as its database.
*   **`user_accounts`**: Stores login credentials and roles.
*   **`user_profile_{id}`**: Stores the specific academic data (grades, assignments, quizzes) for each student.
*   **`instructor_announcements`**: Stores global announcements.

This allows the application to retain state even after a page refresh, providing a persistent prototype experience.