# UniVoice

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://univoice-app.vercel.app/)
[![University Project](https://img.shields.io/badge/Type-University_Project-blue?style=for-the-badge&logo=academia)](https://github.com/norhanKhaled112/UniVoice)

**UniVoice** is a student-led **university project**—a campus complaint and suggestions platform designed to streamline communication between students and university department staff. It enables students to submit complaints directly to relevant academic departments, track resolution statuses in real time, and receive automated notifications upon review and resolution.

🔗 **Live Demo:** [https://univoice-app.vercel.app/](https://univoice-app.vercel.app/)

---

## Key Features

- **Role-Based Authentication:** Separate secure login flows for **Students** and **Department Staff / Admins** powered by Supabase Auth, with credential verification and role-based routing.
- **Department-Routed Complaint Submission:** Students submit structured complaints (`title`, `description`, `department`, `attachments`) that are automatically routed to the appropriate department queue, with file attachments stored in Supabase Storage.
- **Complaint Lifecycle & Status Tracking:** End-to-end tracking across distinct workflow states (`SUBMITTED` → `UNDER_REVIEW` → `RESOLVED`).
- **Staff Review & Resolution Workflow:** Department staff can inspect pending complaints, update review statuses, view uploaded attachments via secure signed URLs, and attach official resolution details.
- **Real-Time Notifications:** Automated notification generation (`isRead`, `sentAt`) triggered whenever a complaint is updated or resolved.

---

## 🛠️ Tech Stack

### Frontend
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![FontAwesome](https://img.shields.io/badge/Font_Awesome-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white)

### Backend, Database & Deployment
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

### System Modeling & Design
![Draw.io](https://img.shields.io/badge/Draw.io-F08705?style=for-the-badge&logo=diagramsdotnet&logoColor=white)

- **Frontend:** React.js, Vite, Tailwind CSS, React Router (`react-router-dom`), FontAwesome
- **Backend & Database:** Supabase (`@supabase/supabase-js`) — PostgreSQL Database, Supabase Auth, Supabase Storage (`attachments` bucket), and Row-Level Security (RLS)
- **Deployment:** Vercel
- **System Modeling & Design:** ERD, Data Flow Diagrams (Context & Level 1), UML Sequence & Activity Diagrams, Critical Path Method (CPM)

---

## 👥 Team

| Name | Role |
| :--- | :--- |
| **Norhan Khaled** | Frontend Development |
| **Kholoud Rashed** | Backend & Database Integration |
| **Malak Mohammed** | System Analysis & Design |

---

## System Workflow

1. **Account Provisioning & Login:** College administration provisions accounts in Supabase Auth, and users authenticate via credential validation with role-based access control.
2. **Complaint Submission:** A student submits a complaint (and optional attachment uploaded to Supabase Storage); the system saves it in PostgreSQL with status `SUBMITTED` and routes it to the target department.
3. **Review & Resolution:** Department staff review the complaint (`UNDER_REVIEW`), write resolution details, and mark it `RESOLVED`.
4. **Student Notification:** Updating the complaint status triggers a notification record delivered to the student's dashboard.

---

## 📊 System Architecture & Diagrams

### 1. Context Diagram (DFD Level 0)
High-level data exchange between `Student`, `UniVoice System`, and `Department Staff`.

![Context Diagram](./IMAGE/context.png)

---

### 2. Data Flow Diagram (DFD Level 1)
Detailed breakdown across processes `1.0 Manage Accounts and Login`, `2.0 Submit Complaint`, `3.0 Resolve Complaint and Update Status`, and `4.0 Send Notification` with data stores `D1 Users`, `D2 Complaints`, and `D3 Notifications`.

![DFD Level 1](./IMAGE/UniVoice_DFD_Level1_v2.drawio.png)

---

### 3. Entity-Relationship Diagram (ERD)
Relational database schema backed by Supabase PostgreSQL, centered around role inheritance (`User` ISA `Student` / `DepartmentStaff`) and departmental complaint routing:
- **`User`:** `userId` (PK), `name
