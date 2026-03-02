# Dental Clinic Management System (DCMS) API

A robust, production-ready backend for managing a dental clinic. Built with Node.js, Express, TypeScript, PostgreSQL, and Prisma ORM.

## Features

- **Role-Based Access Control (RBAC)**: secure access for Admin, Dentist, and Receptionist roles.
- **Patient Management**: Full CRUD for patient records and medical history.
- **Appointment Scheduling**: Conflict detection to prevent double-booking.
- **Treatment & Prescriptions**: Track treatments and issue prescriptions.
- **Billing & Payments**: Generate invoices and process partial payments.
- **Reporting**: Financial insights and procedure statistics.

## Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL Database

### Installation

1.  **Clone the repository**

    ```bash
    git clone <repository-url>
    cd dental-clinic
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Configure Environment**
    Create a `.env` file in the root directory:

    ```env
    PORT=3000
    DATABASE_URL="postgresql://user:password@localhost:5432/dental_clinic"
    JWT_SECRET="your_super_secret_key"
    NODE_ENV="development"
    ```

4.  **Database Setup**

    ```bash
    # Generate Prisma Client
    npx prisma generate

    # Push schema to database
    npx prisma db push

    # Seed initial data (Admin, Dentist, Receptionist accounts)
    npx prisma db seed
    ```

5.  **Run the Application**

    ```bash
    # Development
    npm run dev

    # Production Build
    npm run build
    npm start
    ```

## API Documentation

### Authentication

| Method | Endpoint             | Description           | Access                                 |
| :----- | :------------------- | :-------------------- | :------------------------------------- |
| `POST` | `/api/auth/register` | Register a new user   | Public (or Admin-only based on config) |
| `POST` | `/api/auth/login`    | Login and receive JWT | Public                                 |

### Patients

| Method   | Endpoint            | Description                        | Access                       |
| :------- | :------------------ | :--------------------------------- | :--------------------------- |
| `POST`   | `/api/patients`     | Create a new patient               | Admin, Receptionist          |
| `GET`    | `/api/patients`     | Get all patients (with pagination) | Admin, Dentist, Receptionist |
| `GET`    | `/api/patients/:id` | Get patient details                | Admin, Dentist, Receptionist |
| `PUT`    | `/api/patients/:id` | Update patient info                | Admin, Receptionist          |
| `DELETE` | `/api/patients/:id` | Soft delete a patient              | Admin                        |

### Appointments

| Method  | Endpoint                       | Description                                | Access                       |
| :------ | :----------------------------- | :----------------------------------------- | :--------------------------- |
| `POST`  | `/api/appointments`            | Schedule an appointment                    | Admin, Receptionist          |
| `GET`   | `/api/appointments`            | Get appointments (filter by date, doctor)  | Admin, Dentist, Receptionist |
| `PATCH` | `/api/appointments/:id/status` | Update status (SCHEDULED, COMPLETED, etc.) | Admin, Dentist, Receptionist |

### Treatments

| Method | Endpoint                             | Description                  | Access                       |
| :----- | :----------------------------------- | :--------------------------- | :--------------------------- |
| `POST` | `/api/treatments`                    | Record a treatment           | Admin, Dentist               |
| `GET`  | `/api/treatments/patient/:patientId` | Get treatments for a patient | Admin, Dentist, Receptionist |
| `GET`  | `/api/treatments/:id`                | Get details of a treatment   | Admin, Dentist, Receptionist |

### Prescriptions

| Method | Endpoint                                    | Description                       | Access                       |
| :----- | :------------------------------------------ | :-------------------------------- | :--------------------------- |
| `POST` | `/api/prescriptions`                        | Issue a prescription              | Admin, Dentist               |
| `GET`  | `/api/prescriptions/treatment/:treatmentId` | Get prescriptions for a treatment | Admin, Dentist, Receptionist |

### Billing

| Method | Endpoint                                  | Description                            | Access              |
| :----- | :---------------------------------------- | :------------------------------------- | :------------------ |
| `POST` | `/api/billing/invoice`                    | Generate an invoice for an appointment | Admin, Receptionist |
| `POST` | `/api/billing/invoice/:invoiceId/payment` | Process a payment                      | Admin, Receptionist |
| `GET`  | `/api/billing/invoice/pending`            | Get all pending invoices               | Admin, Receptionist |
| `GET`  | `/api/billing/invoice/:id`                | Get invoice details                    | Admin, Receptionist |

### Reporting

| Method | Endpoint                      | Description                   | Access |
| :----- | :---------------------------- | :---------------------------- | :----- |
| `GET`  | `/api/reports/income/daily`   | Get daily income stats        | Admin  |
| `GET`  | `/api/reports/income/monthly` | Get monthly income stats      | Admin  |
| `GET`  | `/api/reports/outstanding`    | Get total outstanding balance | Admin  |
| `GET`  | `/api/reports/procedures/top` | Get most common procedures    | Admin  |

## Project Structure

```
src/
├── config/         # Environment configurations
├── core/           # Core utilities (ApiResponse, ApiError, asyncHandler)
├── middleware/     # Global middleware (e.g., Error Handling)
├── modules/        # Feature-based modules
│   ├── auth/       # Authentication (Login, Register, Middleware)
│   ├── patients/   # Patient management
│   ├── appointments/ # Appointment scheduling
│   ├── treatments/ # Treatment records
│   ├── billing/    # Invoicing and Payments
│   ├── prescriptions/ # Prescription management
│   └── reporting/  # Admin reports
├── app.ts          # Express app setup
└── server.ts       # Server entry point
```

## Security

- Helmet: Adds security headers.
- CORS: Configured for cross-origin requests.
- Argon2/Bcrypt: Password hashing.
- JWT: Stateless authentication.
- Input Validation: Ensuring data integrity (Recommended: add Zod schemas).
