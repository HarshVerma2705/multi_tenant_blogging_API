#  Multi-Tenant Blogging Platform API

A RESTful API built with **Node.js, Express, and MongoDB** implementing a secure **multi-tenant architecture**.

Each tenant has isolated users and posts, enforced using **JWT authentication** and **Role-Based Access Control (RBAC)**.

---

##  Overview

- Multi-tenant data isolation using `tenant_id`
- JWT-based authentication
- Role-based authorization (`ADMIN`, `MEMBER`)
- Blog post CRUD operations
- Soft delete (Admin only)
- Pagination support
- Password hashing with bcrypt

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT
- bcrypt
- dotenv

---

##  Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas)

### Installation

```bash
git clone https://github.com/HarshVerma2705/multi_tenant_blogging_API
cd multi_tenant_blogging_API
npm install
```

Create a `.env` file using the provided `.env.example`.

### Run Server

```bash
npm run dev
# or
npm start
```

Server runs at:

```
http://localhost:3000
```

---

##  API Endpoints

Base URL:

```
http://localhost:3000/api
```

### Tenant

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/tenants` | Create tenant (creates ADMIN) |
| GET | `/tenants` | List tenants |

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/login` | Login & receive JWT |
| GET | `/auth/me` | Get current user |
| POST | `/auth/register` | Register user (ADMIN only) |

### Posts

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/posts` | Create post |
| GET | `/posts` | Get posts (paginated) |
| GET | `/posts/:id` | Get single post |
| PUT | `/posts/:id` | Update post |
| DELETE | `/posts/:id` | Soft delete (ADMIN only) |

All protected routes require:

```
Authorization: Bearer <token>
```

---

##  Postman Collection

The repository includes:

- Postman Collection
- Postman Environment Template

Import both files into Postman to test all endpoints with ready-made requests.

---

##  RBAC Summary

| Action | MEMBER | ADMIN |
|--------|--------|--------|
| Create Post | ✅ | ✅ |
| Update Own Post | ✅ | ✅ |
| Delete Post | ❌ | ✅ |
| Register User | ❌ | ✅ |


