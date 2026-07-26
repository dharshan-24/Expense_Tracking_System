<div align="center">

# 💰 Enterprise Expense Tracking System

### Full Stack Expense & Claim Management Platform

<p align="center">

<img src="https://img.shields.io/badge/Django-5.x-092E20?style=for-the-badge&logo=django&logoColor=white"/>

<img src="https://img.shields.io/badge/Django_REST_Framework-API-red?style=for-the-badge"/>

<img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black"/>

<img src="https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white"/>

<img src="https://img.shields.io/badge/PostgreSQL-16-336791?style=for-the-badge&logo=postgresql&logoColor=white"/>

<img src="https://img.shields.io/badge/JWT-Authentication-success?style=for-the-badge"/>

<img src="https://img.shields.io/badge/RBAC-Role_Based_Access_Control-orange?style=for-the-badge"/>

<img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge"/>

</p>

---

### 🚀 Enterprise-grade Expense & Claim Management System

*A modern full-stack application built with Django REST Framework and React.js for managing expenses, claims, approvals, vendors, departments, organizations, and role-based access control.*

</div>

---

# 📖 Project Overview

The **Enterprise Expense Tracking System** is a modern full-stack web application designed to streamline expense management and multi-level claim approval workflows within an organization.

It enables organizations to efficiently manage employees, departments, vendors, expenses, and reimbursement claims while enforcing secure Role-Based Access Control (RBAC).

The application automatically generates a claim whenever an expense is created and routes it through a configurable approval workflow based on the user's role.

---

## 🎯 Project Objectives

- Automate expense submission and tracking
- Automatically create reimbursement claims
- Multi-level approval workflow
- Role-Based Access Control (RBAC)
- Secure JWT Authentication
- Organization-wise data isolation
- Vendor Management
- Department Management
- User Management
- Dashboard & Reporting
- RESTful API Architecture

# ✨ Key Features

The Enterprise Expense Tracking System provides a complete solution for managing organizational expenses, claims, approvals, and administrative operations.

## 🔥 Core Features

- 🔐 Secure JWT Authentication & Authorization
- 👥 Role-Based Access Control (RBAC)
- 🏢 Multi-Organization Support
- 👤 User & Employee Management
- 🏬 Department Management
- 👨‍💼 Department Head Assignment
- 📂 Department Access Control for Managers
- 🚚 Vendor Management
- 💰 Expense Management
- 📋 Automatic Claim Creation from Expenses
- ✅ Multi-Level Claim Approval Workflow
- 🔄 Soft Delete & Restore
- 🔍 Search, Filter & Pagination
- 📊 Dashboard Analytics
- 📎 File Attachment Support
- 🛡️ Organization-wise Data Isolation
- ⚡ RESTful API Architecture
- 📱 Responsive React Dashboard
- 🗄️ PostgreSQL Database Integration

---

# 🛠️ Technology Stack

<table>
<tr>
<td align="center" width="170">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" width="60"/>

### Python

Backend Programming Language

</td>

<td align="center" width="170">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" width="60"/>

### Django

Web Framework

</td>

<td align="center" width="170">

<img src="https://www.django-rest-framework.org/img/logo.png" width="70"/>

### Django REST Framework

REST API Development

</td>

<td align="center" width="170">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="60"/>

### React.js

Frontend Framework

</td>

</tr>

<tr>

<td align="center">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" width="60"/>

### Vite

Frontend Build Tool

</td>

<td align="center">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" width="60"/>

### PostgreSQL

Database

</td>

<td align="center">

<img src="https://jwt.io/img/pic_logo.svg" width="60"/>

### JWT

Authentication

</td>

<td align="center">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" width="60"/>

### Git

Version Control

</td>

</tr>

<tr>

<td align="center">

<img src="https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg" width="60"/>

### Postman

API Testing

</td>

<td align="center">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" width="60"/>

### GitHub

Source Control

</td>

<td align="center">

<img src="https://tailwindcss.com/favicons/apple-touch-icon.png" width="60"/>

### Tailwind CSS

UI Styling

</td>

<td align="center">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="60"/>

### JavaScript

Frontend Language

</td>

</tr>

</table>

---

# ⚙️ Backend Technologies

| Technology | Purpose |
|------------|---------|
| Python | Core Programming Language |
| Django | Web Application Framework |
| Django REST Framework | RESTful API Development |
| JWT Authentication | Secure User Authentication |
| PostgreSQL | Relational Database |
| ORM | Database Operations |
| REST APIs | Client-Server Communication |
| Custom Middleware | Authentication & Request Processing |
| Role-Based Access Control | Authorization |
| Transaction Management | Data Consistency |

---

# 🎨 Frontend Technologies

| Technology | Purpose |
|------------|---------|
| React.js | User Interface Development |
| Vite | Fast Frontend Build Tool |
| JavaScript (ES6+) | Application Logic |
| HTML5 | Page Structure |
| CSS3 | Styling |
| Tailwind CSS | Responsive UI Design |
| Axios | API Communication |
| React Router | Navigation |
| Context API | State Management |

---

# 📦 Major Dependencies

## Backend

```txt
Django
djangorestframework
djangorestframework-simplejwt
psycopg2-binary
Pillow
python-dotenv
django-cors-headers
```

## Frontend

```txt
react
react-dom
react-router-dom
axios
vite
tailwindcss
```

---

# 📌 Highlights

✅ Enterprise-grade Architecture

✅ RESTful APIs

✅ JWT Authentication

✅ Multi-Level Approval Workflow

✅ Automatic Claim Generation

✅ Role-Based Access Control (RBAC)

✅ Department Head Management

✅ Manager Department Access

✅ PostgreSQL Database

✅ Fully Responsive React Dashboard

✅ Scalable Project Structure

✅ Production-Ready Backend APIs

---

# 🏗️ System Architecture

The application follows a modern **three-tier architecture**, separating responsibilities across the frontend, backend, and database layers.

```text
                        +----------------------+
                        |      React.js UI     |
                        |   (Vite + Tailwind)  |
                        +----------+-----------+
                                   |
                             REST API (HTTPS)
                                   |
                        +----------v-----------+
                        | Django REST Framework|
                        | JWT Authentication   |
                        | RBAC Authorization   |
                        +----------+-----------+
                                   |
                           Django ORM
                                   |
                        +----------v-----------+
                        |    PostgreSQL DB     |
                        +----------------------+
```

### Architecture Layers

### 🎨 Presentation Layer

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router

Responsible for:

- User Interface
- Dashboard
- Forms
- Authentication
- API Communication

---

### ⚙️ Business Layer

Built using **Django REST Framework**.

Responsible for:

- Business Logic
- JWT Authentication
- Role-Based Authorization
- API Validation
- Expense Processing
- Claim Workflow
- Department Access Control

---

### 🗄️ Data Layer

Database:

- PostgreSQL

Responsible for:

- Organizations
- Users
- Departments
- Vendors
- Expenses
- Claims
- Roles

---

# 📂 Project Structure

```text
Expense_Tracking_System/
│
├── expense-tracker-backend/
│   │
│   ├── claims/
│   ├── Department/
│   ├── Expanses/
│   ├── Expanses_Track/
│   ├── myapp/
│   ├── Organization/
│   ├── Roles/
│   ├── User/
│   ├── vendors/
│   │
│   ├── media/
│   ├── manage.py
│   ├── requirements.txt
│   └── .env
│
├── expense-tracker-ui/
│   │
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── routes/
│   │   └── assets/
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── README.md
└── .gitignore
```

---

# 🗄️ Database Modules

The system is organized into multiple modules.

| Module | Description |
|---------|-------------|
| 🏢 Organization | Multi-organization support |
| 👤 Users | Employee & User Management |
| 🔐 Roles | RBAC Permissions |
| 🏬 Departments | Department Management |
| 👨‍💼 Department Head | Department Head Assignment |
| 🚚 Vendors | Vendor Management |
| 💰 Expenses | Expense Submission |
| 📋 Claims | Automatic Claim Management |

---

# 🔄 Expense & Claim Workflow

```text
Employee / Manager / Admin
           │
           ▼
Create Expense
           │
           ▼
Expense Saved
           │
           ▼
Claim Automatically Created
           │
           ▼
Approval Stage Assigned
           │
           ▼
Manager Approval
           │
           ▼
Admin Approval
           │
           ▼
Super Admin Approval
           │
           ▼
Claim Completed
```

---

# 👥 Role-Based Access Control (RBAC)

The system implements Role-Based Access Control to ensure users only access authorized resources.

| Role | Permissions |
|------|-------------|
| 👨‍💼 Employee | Create & manage own expenses, View own claims |
| 👨‍💼 Manager | Department approval, Manage assigned departments |
| 🛡️ Admin | Organization-wide approval and management |
| ⭐ Super Admin | Full system access and final approval |

---

# 🔐 Approval Workflow

```text
Employee
    │
    ▼
Manager Approval
    │
    ▼
Admin Approval
    │
    ▼
Super Admin Approval
    │
    ▼
Completed
```

---

# 📌 Core Business Workflow

```text
User Login
      │
      ▼
JWT Authentication
      │
      ▼
Create Expense
      │
      ▼
Expense Validation
      │
      ▼
Expense Stored
      │
      ▼
Claim Created Automatically
      │
      ▼
Approval Workflow Starts
      │
      ▼
Manager
      │
      ▼
Admin
      │
      ▼
Super Admin
      │
      ▼
Claim Approved
```

---

# 📊 Module Relationships

```text
Organization
      │
      ├──────── Users
      │             │
      │             ├──────── Roles
      │             │
      │             └──────── Departments
      │
      ├──────── Vendors
      │
      ├──────── Expenses
      │             │
      │             ▼
      │         Claims
      │
      └──────── Dashboard
```

---

# 🎯 Design Principles

✔ Modular Architecture

✔ Separation of Concerns

✔ RESTful API Design

✔ JWT Authentication

✔ Role-Based Authorization

✔ Automatic Claim Generation

✔ Multi-Level Approval Workflow

✔ PostgreSQL Relational Design

✔ Enterprise Project Structure

✔ Scalable & Maintainable Codebase

---

# ⚙️ Installation Guide

Follow the steps below to set up the project locally.

## 📋 Prerequisites

Ensure the following software is installed on your system.

| Software | Version |
|----------|---------|
| Python | 3.12+ |
| Node.js | 18+ |
| PostgreSQL | 15+ |
| Git | Latest |
| VS Code | Recommended |

---

# 📥 Clone Repository

```bash
git clone https://github.com/Nandhangit/Expense_Tracking_System.git

cd Expense_Tracking_System
```

---

# 🚀 Backend Setup

Navigate to the backend folder.

```bash
cd expense-tracker-backend
```

---

## Create Virtual Environment

Windows

```bash
python -m venv .venv
```

Activate

```bash
.venv\Scripts\activate
```

Linux / macOS

```bash
python3 -m venv .venv

source .venv/bin/activate
```

---

## Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
SECRET_KEY=your_secret_key

DEBUG=True

DB_NAME=expense_tracker

DB_USER=postgres

DB_PASSWORD=your_password

DB_HOST=localhost

DB_PORT=5432

ACCESS_TOKEN_LIFETIME=60

REFRESH_TOKEN_LIFETIME=1
```

---

## Apply Database Migrations

```bash
python manage.py makemigrations

python manage.py migrate
```

---

## Create Super User

```bash
python manage.py createsuperuser
```

---

## Run Backend Server

```bash
python manage.py runserver
```

Backend URL

```
http://127.0.0.1:8000/
```

---

# 💻 Frontend Setup

Navigate to frontend.

```bash
cd ../expense-tracker-ui
```

---

## Install Packages

```bash
npm install
```

---

## Configure Environment

Create

```
.env
```

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

---

## Run React Application

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173/
```

---

# 🔐 Authentication

The project uses **JWT (JSON Web Token)** authentication.

Authentication Flow

```text
Login
   │
   ▼
Generate Access Token
   │
   ▼
Store Token
   │
   ▼
Attach Authorization Header
   │
   ▼
Access Protected APIs
```

Authorization Header

```http
Authorization: Bearer <access_token>
```

---

# 📡 Backend API Modules

The backend is organized into modular REST APIs.

| Module | Description |
|---------|-------------|
| Authentication | Login & JWT Authentication |
| Organization | Organization Management |
| Roles | Role Management |
| Users | User Management |
| Departments | Department Management |
| Vendors | Vendor Management |
| Expenses | Expense CRUD Operations |
| Claims | Automatic Claim Management |
| Approval | Multi-Level Approval Workflow |

---

# 📚 REST API Endpoints

## Authentication

| Method | Endpoint |
|----------|----------|
| POST | `/api/login/` |

---

## Organizations

| Method | Endpoint |
|----------|----------|
| GET | `/api/organizations/` |
| POST | `/api/organizations/` |
| GET | `/api/organizations/{id}/` |
| PUT | `/api/organizations/{id}/` |
| DELETE | `/api/organizations/{id}/` |

---

## Roles

| Method | Endpoint |
|----------|----------|
| GET | `/api/roles/` |
| POST | `/api/roles/` |
| PUT | `/api/roles/{id}/` |
| DELETE | `/api/roles/{id}/` |

---

## Users

| Method | Endpoint |
|----------|----------|
| GET | `/api/users/{organization_id}/` |
| POST | `/api/users/{organization_id}/` |
| GET | `/api/users/{organization_id}/{user_id}/` |
| PUT | `/api/users/{organization_id}/{user_id}/` |
| DELETE | `/api/users/{organization_id}/{user_id}/` |

---

## Departments

| Method | Endpoint |
|----------|----------|
| GET | `/api/departments/{organization_id}/` |
| POST | `/api/departments/{organization_id}/` |
| PUT | `/api/departments/{organization_id}/{department_id}/` |
| DELETE | `/api/departments/{organization_id}/{department_id}/` |

---

## Vendors

| Method | Endpoint |
|----------|----------|
| GET | `/api/vendors/{organization_id}/` |
| POST | `/api/vendors/{organization_id}/` |
| PUT | `/api/vendors/{organization_id}/{vendor_id}/` |
| DELETE | `/api/vendors/{organization_id}/{vendor_id}/` |

---

## Expenses

| Method | Endpoint |
|----------|----------|
| GET | `/api/expenses/{organization_id}/` |
| POST | `/api/expenses/{organization_id}/` |
| GET | `/api/expenses/{organization_id}/{expense_id}/` |
| PUT | `/api/expenses/{organization_id}/{expense_id}/` |
| DELETE | `/api/expenses/{organization_id}/{expense_id}/` |

---

## Claims

| Method | Endpoint |
|----------|----------|
| GET | `/api/claims/{organization_id}/` |
| GET | `/api/claims/{organization_id}/{claim_id}/` |
| PATCH | `/api/claims/{organization_id}/{claim_id}/approve/` |
| PATCH | `/api/claims/{organization_id}/{claim_id}/reject/` |
| PATCH | `/api/claims/{organization_id}/{claim_id}/restore/` |

> **Note:** Claims are **automatically created** when a new expense is submitted. There is no separate API for creating claims.

---

# 🧪 API Testing with Postman

Use **Postman** to test all REST APIs.

### Suggested Testing Order

1. Login
2. Organization
3. Roles
4. Users
5. Departments
6. Vendors
7. Expenses
8. Automatic Claim Creation
9. Claim Approval Workflow
10. Search, Filter & Pagination
11. Soft Delete & Restore

---

## Example Login Request

```http
POST /api/login/
```

Request Body

```json
{
    "email": "admin@example.com",
    "password": "your_password"
}
```

Response

```json
{
    "access": "<JWT_ACCESS_TOKEN>",
    "refresh": "<JWT_REFRESH_TOKEN>"
}
```

---

# 📦 Production Deployment Checklist

Before deploying to production, ensure that:

- ✅ `DEBUG=False`
- ✅ Strong `SECRET_KEY`
- ✅ PostgreSQL configured
- ✅ Environment variables secured
- ✅ HTTPS enabled
- ✅ Static files collected
- ✅ Media storage configured
- ✅ CORS settings reviewed
- ✅ Allowed hosts configured
- ✅ Database backups scheduled

---

# 🚀 Future Enhancements

The following improvements are planned for future versions.

- 📈 Interactive Dashboard & Analytics
- 📧 Email Notifications
- 📱 Mobile Responsive Enhancements
- 🔔 Real-Time Notifications
- 📊 Report Generation (PDF & Excel)
- ☁ Cloud Storage Integration
- 🏦 Finance Module Integration
- 💳 Payment Gateway Integration
- 📱 Mobile Application (Flutter)
- 🌐 Multi-Language Support
- 🤖 AI-Based Expense Categorization
- 📎 OCR Receipt Scanner
- 🔍 Advanced Search & Filters
- 📅 Calendar View
- 📈 Expense Prediction using Machine Learning

---

# 🧪 Testing

The project has been manually tested using:

- ✅ Postman API Testing
- ✅ JWT Authentication Testing
- ✅ CRUD Operations
- ✅ Search Functionality
- ✅ Filtering
- ✅ Pagination
- ✅ File Upload Validation
- ✅ Role-Based Access Control (RBAC)
- ✅ Multi-Level Approval Workflow
- ✅ Department Access Validation
- ✅ Automatic Claim Generation
- ✅ Organization Data Isolation

---

# 🔒 Security Features

- JWT Authentication
- Role-Based Authorization
- Organization-wise Data Isolation
- Secure Password Authentication
- Input Validation
- Serializer Validation
- File Upload Validation
- SQL Injection Protection (Django ORM)
- CSRF Protection
- XSS Protection
- Permission-Based APIs

---

# ⚡ Performance Features

- Optimized Database Queries
- `select_related()` Usage
- `prefetch_related()` Usage
- Database Indexing
- Pagination
- Search Optimization
- Soft Delete Implementation
- Efficient Serializer Validation
- Transaction Management
- Clean REST API Design

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository.

2. Create a feature branch.

```bash
git checkout -b feature/new-feature
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push to your branch.

```bash
git push origin feature/new-feature
```

5. Open a Pull Request.

---

# 🐛 Report Issues

If you encounter any bugs or have suggestions, please create an Issue in this repository.

We appreciate your feedback and contributions.

---

# 📄 License

This project is licensed under the **MIT License**.

Feel free to use this project for learning and portfolio purposes.

---

# 👨‍💻 Author

## Nandhan S

**Python Full Stack Developer**

### 📍 Chennai, Tamil Nadu, India

---

### 📧 Email

snandhan825@gmail.com
---

### 💼 LinkedIn

https://linkedin.com/in/nandhans

---

### 💻 GitHub

https://github.com/Nandhangit

---

### 🌐 Portfolio

https://nandhan-portfolio.vercel.app/

---

# ⭐ Support

If you found this project helpful,

please consider giving it a ⭐ on GitHub.

It helps others discover the project and motivates future improvements.

---

# 🙏 Acknowledgements

Special thanks to:

- Django Community
- Django REST Framework
- React Community
- PostgreSQL
- Vite
- Open Source Contributors

---

<div align="center">

## ⭐ Thank You for Visiting ⭐

**Enterprise Expense Tracking System**

Built with ❤️ using Django REST Framework, React.js, and PostgreSQL.

© 2026 Nandhan S. All Rights Reserved.

</div>
<div align="center">

# 💰 Enterprise Expense Tracking System

### Full Stack Expense & Claim Management Platform

<p align="center">

<img src="https://img.shields.io/badge/Django-5.x-092E20?style=for-the-badge&logo=django&logoColor=white"/>

<img src="https://img.shields.io/badge/Django_REST_Framework-API-red?style=for-the-badge"/>

<img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black"/>

<img src="https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white"/>

<img src="https://img.shields.io/badge/PostgreSQL-16-336791?style=for-the-badge&logo=postgresql&logoColor=white"/>

<img src="https://img.shields.io/badge/JWT-Authentication-success?style=for-the-badge"/>

<img src="https://img.shields.io/badge/RBAC-Role_Based_Access_Control-orange?style=for-the-badge"/>

<img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge"/>

</p>

---

### 🚀 Enterprise-grade Expense & Claim Management System

*A modern full-stack application built with Django REST Framework and React.js for managing expenses, claims, approvals, vendors, departments, organizations, and role-based access control.*

</div>

---

# 📖 Project Overview

The **Enterprise Expense Tracking System** is a modern full-stack web application designed to streamline expense management and multi-level claim approval workflows within an organization.

It enables organizations to efficiently manage employees, departments, vendors, expenses, and reimbursement claims while enforcing secure Role-Based Access Control (RBAC).

The application automatically generates a claim whenever an expense is created and routes it through a configurable approval workflow based on the user's role.

---

## 🎯 Project Objectives

- Automate expense submission and tracking
- Automatically create reimbursement claims
- Multi-level approval workflow
- Role-Based Access Control (RBAC)
- Secure JWT Authentication
- Organization-wise data isolation
- Vendor Management
- Department Management
- User Management
- Dashboard & Reporting
- RESTful API Architecture

# ✨ Key Features

The Enterprise Expense Tracking System provides a complete solution for managing organizational expenses, claims, approvals, and administrative operations.

## 🔥 Core Features

- 🔐 Secure JWT Authentication & Authorization
- 👥 Role-Based Access Control (RBAC)
- 🏢 Multi-Organization Support
- 👤 User & Employee Management
- 🏬 Department Management
- 👨‍💼 Department Head Assignment
- 📂 Department Access Control for Managers
- 🚚 Vendor Management
- 💰 Expense Management
- 📋 Automatic Claim Creation from Expenses
- ✅ Multi-Level Claim Approval Workflow
- 🔄 Soft Delete & Restore
- 🔍 Search, Filter & Pagination
- 📊 Dashboard Analytics
- 📎 File Attachment Support
- 🛡️ Organization-wise Data Isolation
- ⚡ RESTful API Architecture
- 📱 Responsive React Dashboard
- 🗄️ PostgreSQL Database Integration

---

# 🛠️ Technology Stack

<table>
<tr>
<td align="center" width="170">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" width="60"/>

### Python

Backend Programming Language

</td>

<td align="center" width="170">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" width="60"/>

### Django

Web Framework

</td>

<td align="center" width="170">

<img src="https://www.django-rest-framework.org/img/logo.png" width="70"/>

### Django REST Framework

REST API Development

</td>

<td align="center" width="170">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="60"/>

### React.js

Frontend Framework

</td>

</tr>

<tr>

<td align="center">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" width="60"/>

### Vite

Frontend Build Tool

</td>

<td align="center">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" width="60"/>

### PostgreSQL

Database

</td>

<td align="center">

<img src="https://jwt.io/img/pic_logo.svg" width="60"/>

### JWT

Authentication

</td>

<td align="center">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" width="60"/>

### Git

Version Control

</td>

</tr>

<tr>

<td align="center">

<img src="https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg" width="60"/>

### Postman

API Testing

</td>

<td align="center">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" width="60"/>

### GitHub

Source Control

</td>

<td align="center">

<img src="https://tailwindcss.com/favicons/apple-touch-icon.png" width="60"/>

### Tailwind CSS

UI Styling

</td>

<td align="center">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="60"/>

### JavaScript

Frontend Language

</td>

</tr>

</table>

---

# ⚙️ Backend Technologies

| Technology | Purpose |
|------------|---------|
| Python | Core Programming Language |
| Django | Web Application Framework |
| Django REST Framework | RESTful API Development |
| JWT Authentication | Secure User Authentication |
| PostgreSQL | Relational Database |
| ORM | Database Operations |
| REST APIs | Client-Server Communication |
| Custom Middleware | Authentication & Request Processing |
| Role-Based Access Control | Authorization |
| Transaction Management | Data Consistency |

---

# 🎨 Frontend Technologies

| Technology | Purpose |
|------------|---------|
| React.js | User Interface Development |
| Vite | Fast Frontend Build Tool |
| JavaScript (ES6+) | Application Logic |
| HTML5 | Page Structure |
| CSS3 | Styling |
| Tailwind CSS | Responsive UI Design |
| Axios | API Communication |
| React Router | Navigation |
| Context API | State Management |

---

# 📦 Major Dependencies

## Backend

```txt
Django
djangorestframework
djangorestframework-simplejwt
psycopg2-binary
Pillow
python-dotenv
django-cors-headers
```

## Frontend

```txt
react
react-dom
react-router-dom
axios
vite
tailwindcss
```

---

# 📌 Highlights

✅ Enterprise-grade Architecture

✅ RESTful APIs

✅ JWT Authentication

✅ Multi-Level Approval Workflow

✅ Automatic Claim Generation

✅ Role-Based Access Control (RBAC)

✅ Department Head Management

✅ Manager Department Access

✅ PostgreSQL Database

✅ Fully Responsive React Dashboard

✅ Scalable Project Structure

✅ Production-Ready Backend APIs

---

# 🏗️ System Architecture

The application follows a modern **three-tier architecture**, separating responsibilities across the frontend, backend, and database layers.

```text
                        +----------------------+
                        |      React.js UI     |
                        |   (Vite + Tailwind)  |
                        +----------+-----------+
                                   |
                             REST API (HTTPS)
                                   |
                        +----------v-----------+
                        | Django REST Framework|
                        | JWT Authentication   |
                        | RBAC Authorization   |
                        +----------+-----------+
                                   |
                           Django ORM
                                   |
                        +----------v-----------+
                        |    PostgreSQL DB     |
                        +----------------------+
```

### Architecture Layers

### 🎨 Presentation Layer

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router

Responsible for:

- User Interface
- Dashboard
- Forms
- Authentication
- API Communication

---

### ⚙️ Business Layer

Built using **Django REST Framework**.

Responsible for:

- Business Logic
- JWT Authentication
- Role-Based Authorization
- API Validation
- Expense Processing
- Claim Workflow
- Department Access Control

---

### 🗄️ Data Layer

Database:

- PostgreSQL

Responsible for:

- Organizations
- Users
- Departments
- Vendors
- Expenses
- Claims
- Roles

---

# 📂 Project Structure

```text
Expense_Tracking_System/
│
├── expense-tracker-backend/
│   │
│   ├── claims/
│   ├── Department/
│   ├── Expanses/
│   ├── Expanses_Track/
│   ├── myapp/
│   ├── Organization/
│   ├── Roles/
│   ├── User/
│   ├── vendors/
│   │
│   ├── media/
│   ├── manage.py
│   ├── requirements.txt
│   └── .env
│
├── expense-tracker-ui/
│   │
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── routes/
│   │   └── assets/
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── README.md
└── .gitignore
```

---

# 🗄️ Database Modules

The system is organized into multiple modules.

| Module | Description |
|---------|-------------|
| 🏢 Organization | Multi-organization support |
| 👤 Users | Employee & User Management |
| 🔐 Roles | RBAC Permissions |
| 🏬 Departments | Department Management |
| 👨‍💼 Department Head | Department Head Assignment |
| 🚚 Vendors | Vendor Management |
| 💰 Expenses | Expense Submission |
| 📋 Claims | Automatic Claim Management |

---

# 🔄 Expense & Claim Workflow

```text
Employee / Manager / Admin
           │
           ▼
Create Expense
           │
           ▼
Expense Saved
           │
           ▼
Claim Automatically Created
           │
           ▼
Approval Stage Assigned
           │
           ▼
Manager Approval
           │
           ▼
Admin Approval
           │
           ▼
Super Admin Approval
           │
           ▼
Claim Completed
```

---

# 👥 Role-Based Access Control (RBAC)

The system implements Role-Based Access Control to ensure users only access authorized resources.

| Role | Permissions |
|------|-------------|
| 👨‍💼 Employee | Create & manage own expenses, View own claims |
| 👨‍💼 Manager | Department approval, Manage assigned departments |
| 🛡️ Admin | Organization-wide approval and management |
| ⭐ Super Admin | Full system access and final approval |

---

# 🔐 Approval Workflow

```text
Employee
    │
    ▼
Manager Approval
    │
    ▼
Admin Approval
    │
    ▼
Super Admin Approval
    │
    ▼
Completed
```

---

# 📌 Core Business Workflow

```text
User Login
      │
      ▼
JWT Authentication
      │
      ▼
Create Expense
      │
      ▼
Expense Validation
      │
      ▼
Expense Stored
      │
      ▼
Claim Created Automatically
      │
      ▼
Approval Workflow Starts
      │
      ▼
Manager
      │
      ▼
Admin
      │
      ▼
Super Admin
      │
      ▼
Claim Approved
```

---

# 📊 Module Relationships

```text
Organization
      │
      ├──────── Users
      │             │
      │             ├──────── Roles
      │             │
      │             └──────── Departments
      │
      ├──────── Vendors
      │
      ├──────── Expenses
      │             │
      │             ▼
      │         Claims
      │
      └──────── Dashboard
```

---

# 🎯 Design Principles

✔ Modular Architecture

✔ Separation of Concerns

✔ RESTful API Design

✔ JWT Authentication

✔ Role-Based Authorization

✔ Automatic Claim Generation

✔ Multi-Level Approval Workflow

✔ PostgreSQL Relational Design

✔ Enterprise Project Structure

✔ Scalable & Maintainable Codebase

---

# ⚙️ Installation Guide

Follow the steps below to set up the project locally.

## 📋 Prerequisites

Ensure the following software is installed on your system.

| Software | Version |
|----------|---------|
| Python | 3.12+ |
| Node.js | 18+ |
| PostgreSQL | 15+ |
| Git | Latest |
| VS Code | Recommended |

---

# 📥 Clone Repository

```bash
git clone https://github.com/Nandhangit/Expense_Tracking_System.git

cd Expense_Tracking_System
```

---

# 🚀 Backend Setup

Navigate to the backend folder.

```bash
cd expense-tracker-backend
```

---

## Create Virtual Environment

Windows

```bash
python -m venv .venv
```

Activate

```bash
.venv\Scripts\activate
```

Linux / macOS

```bash
python3 -m venv .venv

source .venv/bin/activate
```

---

## Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
SECRET_KEY=your_secret_key

DEBUG=True

DB_NAME=expense_tracker

DB_USER=postgres

DB_PASSWORD=your_password

DB_HOST=localhost

DB_PORT=5432

ACCESS_TOKEN_LIFETIME=60

REFRESH_TOKEN_LIFETIME=1
```

---

## Apply Database Migrations

```bash
python manage.py makemigrations

python manage.py migrate
```

---

## Create Super User

```bash
python manage.py createsuperuser
```

---

## Run Backend Server

```bash
python manage.py runserver
```

Backend URL

```
http://127.0.0.1:8000/
```

---

# 💻 Frontend Setup

Navigate to frontend.

```bash
cd ../expense-tracker-ui
```

---

## Install Packages

```bash
npm install
```

---

## Configure Environment

Create

```
.env
```

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

---

## Run React Application

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173/
```

---

# 🔐 Authentication

The project uses **JWT (JSON Web Token)** authentication.

Authentication Flow

```text
Login
   │
   ▼
Generate Access Token
   │
   ▼
Store Token
   │
   ▼
Attach Authorization Header
   │
   ▼
Access Protected APIs
```

Authorization Header

```http
Authorization: Bearer <access_token>
```

---

# 📡 Backend API Modules

The backend is organized into modular REST APIs.

| Module | Description |
|---------|-------------|
| Authentication | Login & JWT Authentication |
| Organization | Organization Management |
| Roles | Role Management |
| Users | User Management |
| Departments | Department Management |
| Vendors | Vendor Management |
| Expenses | Expense CRUD Operations |
| Claims | Automatic Claim Management |
| Approval | Multi-Level Approval Workflow |

---

# 📚 REST API Endpoints

## Authentication

| Method | Endpoint |
|----------|----------|
| POST | `/api/login/` |

---

## Organizations

| Method | Endpoint |
|----------|----------|
| GET | `/api/organizations/` |
| POST | `/api/organizations/` |
| GET | `/api/organizations/{id}/` |
| PUT | `/api/organizations/{id}/` |
| DELETE | `/api/organizations/{id}/` |

---

## Roles

| Method | Endpoint |
|----------|----------|
| GET | `/api/roles/` |
| POST | `/api/roles/` |
| PUT | `/api/roles/{id}/` |
| DELETE | `/api/roles/{id}/` |

---

## Users

| Method | Endpoint |
|----------|----------|
| GET | `/api/users/{organization_id}/` |
| POST | `/api/users/{organization_id}/` |
| GET | `/api/users/{organization_id}/{user_id}/` |
| PUT | `/api/users/{organization_id}/{user_id}/` |
| DELETE | `/api/users/{organization_id}/{user_id}/` |

---

## Departments

| Method | Endpoint |
|----------|----------|
| GET | `/api/departments/{organization_id}/` |
| POST | `/api/departments/{organization_id}/` |
| PUT | `/api/departments/{organization_id}/{department_id}/` |
| DELETE | `/api/departments/{organization_id}/{department_id}/` |

---

## Vendors

| Method | Endpoint |
|----------|----------|
| GET | `/api/vendors/{organization_id}/` |
| POST | `/api/vendors/{organization_id}/` |
| PUT | `/api/vendors/{organization_id}/{vendor_id}/` |
| DELETE | `/api/vendors/{organization_id}/{vendor_id}/` |

---

## Expenses

| Method | Endpoint |
|----------|----------|
| GET | `/api/expenses/{organization_id}/` |
| POST | `/api/expenses/{organization_id}/` |
| GET | `/api/expenses/{organization_id}/{expense_id}/` |
| PUT | `/api/expenses/{organization_id}/{expense_id}/` |
| DELETE | `/api/expenses/{organization_id}/{expense_id}/` |

---

## Claims

| Method | Endpoint |
|----------|----------|
| GET | `/api/claims/{organization_id}/` |
| GET | `/api/claims/{organization_id}/{claim_id}/` |
| PATCH | `/api/claims/{organization_id}/{claim_id}/approve/` |
| PATCH | `/api/claims/{organization_id}/{claim_id}/reject/` |
| PATCH | `/api/claims/{organization_id}/{claim_id}/restore/` |

> **Note:** Claims are **automatically created** when a new expense is submitted. There is no separate API for creating claims.

---

# 🧪 API Testing with Postman

Use **Postman** to test all REST APIs.

### Suggested Testing Order

1. Login
2. Organization
3. Roles
4. Users
5. Departments
6. Vendors
7. Expenses
8. Automatic Claim Creation
9. Claim Approval Workflow
10. Search, Filter & Pagination
11. Soft Delete & Restore

---

## Example Login Request

```http
POST /api/login/
```

Request Body

```json
{
    "email": "admin@example.com",
    "password": "your_password"
}
```

Response

```json
{
    "access": "<JWT_ACCESS_TOKEN>",
    "refresh": "<JWT_REFRESH_TOKEN>"
}
```

---

# 📦 Production Deployment Checklist

Before deploying to production, ensure that:

- ✅ `DEBUG=False`
- ✅ Strong `SECRET_KEY`
- ✅ PostgreSQL configured
- ✅ Environment variables secured
- ✅ HTTPS enabled
- ✅ Static files collected
- ✅ Media storage configured
- ✅ CORS settings reviewed
- ✅ Allowed hosts configured
- ✅ Database backups scheduled

---

# 🚀 Future Enhancements

The following improvements are planned for future versions.

- 📈 Interactive Dashboard & Analytics
- 📧 Email Notifications
- 📱 Mobile Responsive Enhancements
- 🔔 Real-Time Notifications
- 📊 Report Generation (PDF & Excel)
- ☁ Cloud Storage Integration
- 🏦 Finance Module Integration
- 💳 Payment Gateway Integration
- 📱 Mobile Application (Flutter)
- 🌐 Multi-Language Support
- 🤖 AI-Based Expense Categorization
- 📎 OCR Receipt Scanner
- 🔍 Advanced Search & Filters
- 📅 Calendar View
- 📈 Expense Prediction using Machine Learning

---

# 🧪 Testing

The project has been manually tested using:

- ✅ Postman API Testing
- ✅ JWT Authentication Testing
- ✅ CRUD Operations
- ✅ Search Functionality
- ✅ Filtering
- ✅ Pagination
- ✅ File Upload Validation
- ✅ Role-Based Access Control (RBAC)
- ✅ Multi-Level Approval Workflow
- ✅ Department Access Validation
- ✅ Automatic Claim Generation
- ✅ Organization Data Isolation

---

# 🔒 Security Features

- JWT Authentication
- Role-Based Authorization
- Organization-wise Data Isolation
- Secure Password Authentication
- Input Validation
- Serializer Validation
- File Upload Validation
- SQL Injection Protection (Django ORM)
- CSRF Protection
- XSS Protection
- Permission-Based APIs

---

# ⚡ Performance Features

- Optimized Database Queries
- `select_related()` Usage
- `prefetch_related()` Usage
- Database Indexing
- Pagination
- Search Optimization
- Soft Delete Implementation
- Efficient Serializer Validation
- Transaction Management
- Clean REST API Design

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository.

2. Create a feature branch.

```bash
git checkout -b feature/new-feature
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push to your branch.

```bash
git push origin feature/new-feature
```

5. Open a Pull Request.

---

# 🐛 Report Issues

If you encounter any bugs or have suggestions, please create an Issue in this repository.

We appreciate your feedback and contributions.

---

# 📄 License

This project is licensed under the **MIT License**.

Feel free to use this project for learning and portfolio purposes.

---

# 👨‍💻 Author

## Nandhan S

**Python Full Stack Developer**

### 📍 Chennai, Tamil Nadu, India

---

### 📧 Email

snandhan825@gmail.com
---

### 💼 LinkedIn

https://linkedin.com/in/nandhans

---

### 💻 GitHub

https://github.com/Nandhangit

---

### 🌐 Portfolio

https://nandhan-portfolio.vercel.app/

---

# ⭐ Support

If you found this project helpful,

please consider giving it a ⭐ on GitHub.

It helps others discover the project and motivates future improvements.

---

# 🙏 Acknowledgements

Special thanks to:

- Django Community
- Django REST Framework
- React Community
- PostgreSQL
- Vite
- Open Source Contributors

---

<div align="center">

## ⭐ Thank You for Visiting ⭐

**Enterprise Expense Tracking System**

Built with ❤️ using Django REST Framework, React.js, and PostgreSQL.

© 2026 Nandhan S. All Rights Reserved.

</div>
