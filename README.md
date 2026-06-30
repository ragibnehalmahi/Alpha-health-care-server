# Alpha Health Care System - Backend

The robust backend RESTful API infrastructure for the Alpha Health Care System. It powers the data storage, business logic, secure authentication, role definitions, and payment processing for the patient-doctor appointment workflows.

## 🚀 Functionalities & Completed Features

- **Multi-Role User Management:** Secured workflows customized for `Admin`, `Doctor`, and `Patient`.
- **Authentication & Authorization:** Secure login workflows backed by JWT strategies and Bcrypt for robust password protection.
- **Advanced Scheduling System:** Doctors can freely set their availability via flexible schedules.
- **Comprehensive Appointment Engine:** Patients can seamlessly book available slots from a doctor's schedule.
- **Medical Prescriptions Handling:** Doctors can issue secure digital prescriptions tied directly to appointment records.
- **Specialty Directory:** Dynamic setup of medical specialties which categorizes doctors.
- **Payments Gateway Integration:** Unified payment checkout flow implementing Stripe and SSLCommerz processing.
- **File & Image Uploads:** User profile pictures and document artifacts seamlessly uploaded and managed via Cloudinary & Multer.
- **Email Delivery Service:** Integrated Nodemailer for dispatching timely updates and appointment reminders.
- **Review & Rating System:** Patients can review past appointments yielding feedback loops for the medical ecosystem.

## 💻 Tech Stack

- **Core Runtime:** Node.js
- **Framework:** Express.js
- **Database Architecture:** MongoDB using Mongoose ODM
- **Language:** TypeScript for strict type checking
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs
- **Payment Processing:** Stripe & SSL (for broader geographical coverage)
- **File Uploads:** Multer with Cloudinary integration
- **Email Client:** Nodemailer
- **Validation Engine:** Zod parsing capabilities
- **Scheduled Jobs:** node-cron

## 📂 Getting Started

First, ensure your environment variables (like MongoDB URI, Stripe secret keys, Cloudinary configuration, and JWT secrets) are configured in a `.env` file based on `.env.example` structure.

Start the application in development mode:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

The application will start the development server using `ts-node-dev`.
