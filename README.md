# UniVoice 

**UniVoice** is a student-led university complaint and suggestions platform designed to streamline communication between students and university department staff. It enables students to submit complaints directly to relevant academic departments, track resolution statuses in real time, and receive automated notifications upon review and resolution.

---

##  Key Features

- **Role-Based Authentication:** Separate secure login flows for **Students** and **Department Staff / Admins**, with credential verification and account management.
- **Department-Routed Complaint Submission:** Students submit structured complaints (`title`, `description`, `department`, `attachments`) that are automatically routed to the appropriate department queue.
- **Complaint Lifecycle & Status Tracking:** End-to-end tracking across distinct workflow states (`SUBMITTED` → `UNDER_REVIEW` → `RESOLVED`).
- **Staff Review & Resolution Workflow:** Department staff can inspect pending complaints, update review statuses, and attach official resolution details.
- **Real-Time Notifications:** Automated notification generation (`isRead`, `sentAt`) triggered whenever a complaint is updated or resolved.

---

##  Tech Stack

- **Frontend:** React.js, Vite, Tailwind CSS, React Router (`react-router-dom`), FontAwesome
- **Backend & Database:** RESTful API & Relational Database (Users, Departments, Complaints, Resolutions, Notifications)
- **System Modeling & Design:** ERD, Data Flow Diagrams (Context & Level 1), UML Sequence & Activity Diagrams, Critical Path Method (CPM)

---

##  System Workflow

1. **Account Provisioning & Login:** College administration provisions accounts (or first-time users register), and users authenticate via credential validation.
2. **Complaint Submission:** A student submits a complaint; the system saves it with status `SUBMITTED` and routes it to the target department.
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
Relational database schema centered around role inheritance (`User` ISA `Student` / `DepartmentStaff`) and departmental complaint routing:
- **`User`:** `userId` (PK), `name`, `email`, `passwordHash`
- **`Student`:** `studentId` (PK, FK → `User`), belongs to a `Department`
- **`DepartmentStaff`:** `staffId` (PK, FK → `User`), works in a `Department`
- **`Department`:** `departmentId` (PK), `name`
- **`Complaint`:** `complaintId` (PK), `title`, `description`, `status`, `createdAt`
- **`Resolution`:** `resolutionId` (PK), `details`, `resolvedAt`
- **`Notification`:** `notificationId` (PK), `message`, `sentAt`, `isRead`

![Entity-Relationship Diagram](./IMAGE/UniVoice_ERD_Admin.drawio.png)

---

### 4. Sequence Diagram
Step-by-step interaction timeline between Student, UniVoice System, Database, and Department Staff.

![Sequence Diagram](./IMAGE/UniVoice_Activity_Diagram.drawio.png)

---

### 5. Activity Diagram
Cross-functional swimlane workflow covering College Administration, Student, System, and Admin.

![Activity Diagram](./IMAGE/UniVoice_Activity_Diagram.drawio.png)

---

## Project Management & Schedule

### Gantt Chart
Task allocation and timeline across team members.

![Gantt Chart](./IMAGE/GanntChart.png)

### Critical Path Method (CPM)
54-day delivery schedule along the critical path: `Requirement → System Analysis → UI/UX → Backend → Testing → Documentation`.

![Critical Path Method](./IMAGE/criticalpath.png)

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm** or **yarn**

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/norhanKhaled112/UniVoice.git](https://github.com/norhanKhaled112/UniVoice.git)
   cd UniVoice
