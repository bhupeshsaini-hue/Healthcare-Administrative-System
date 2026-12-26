# MediCare+ — Healthcare Administrative System

![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%26%20Firestore-FFCA28?logo=firebase&logoColor=black)
![React Router](https://img.shields.io/badge/React%20Router-7.18-CA4245?logo=reactrouter&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white)

A full-stack healthcare management and appointment booking web application built with **React**, **Vite**, **Firebase Authentication**, and **Cloud Firestore**. MediCare+ connects **patients**, **doctors**, and **hospital administrators** through three dedicated role-based portals with specialization-based appointment routing, profile management, and live schedule tracking.

> **Live Demo:** [https://hospital-nu-self.vercel.app](https://hospital-nu-self.vercel.app)  
> **Source Code:** [https://github.com/bhupeshsaini-hue/Healthcare-Administrative-System](https://github.com/bhupeshsaini-hue/Healthcare-Administrative-System)

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Application Routes](#application-routes)
- [Project Structure](#project-structure)
- [Getting Started Locally](#getting-started-locally)
- [Firebase Configuration](#firebase-configuration)
- [Deployment](#deployment)
- [Engineering Notes & Future Roadmap](#engineering-notes--future-roadmap)
- [Author](#author)

---

## Overview

MediCare+ streamlines outpatient hospital workflows end-to-end:

- **Patients** can explore specialists and departments, book appointments by medical specialization, and track their booking history.
- **Doctors** have a dedicated portal (`/doctorpanellogin` → `/doctorpanel`) where incoming appointments are automatically filtered by their specialization and assigned doctor name, along with profile management and CSV export.
- **Administrators** can manage doctors, medical services, users, roles, and a categorized appointments roster separating diagnostic/service bookings from specialist consultations.

All doctor, service, user, and appointment records are managed dynamically through **Firebase Firestore**, with resilient client-side local sync and signature-based deduplication to prevent duplicate bookings and keep views synchronized across tabs.

---

## Key Features

### Patient Portal
- **Responsive Healthcare UI:** Glassmorphism-inspired design built for desktop, tablet, and mobile screens with a responsive navigation drawer.
- **Doctors Directory & Profiles:** Browse specialists fetched dynamically from Firestore, search by name or specialization, and view detailed profiles (experience, education, achievements, treated patient count).
- **Medical Services Catalog:** Dynamic department and diagnostic service listings including *Cardiology, Neurology, Pediatrics, Orthopedics, Dermatology, General Checkup, X-Ray & Radiology, Laboratory Tests,* and *ENT*.
- **Smart Appointment Booking:**
  - Selecting a specialization automatically filters and pre-assigns matching specialist doctors.
  - Supports **Instant Confirm & Book** as well as a **UPI QR Payment modal** with countdown timer.
  - Prevents double submissions with content-signature deduplication (`patientName + phone + date + time + specialization`).
- **Authentication & Account Management:** Firebase Email/Password sign-up & sign-in, Google OAuth sign-in, password reset (`/forgot-password`), protected profile page (`/profile`), and personal appointment history (`/my-appointments`).
- **Contact & Location:** Contact form and embedded Google Maps location view.

### Doctor Portal (`/doctorpanellogin` & `/doctorpanel`)
- **Dedicated Portal Access:** Standalone login and registration flow for doctors (with quick specialist switcher for testing different departments).
- **Specialization-Based Routing:** Automatically shows appointments matching the logged-in doctor's specialization or direct assignment.
- **Schedule Views & Filters:** Switch between *Specialization Appointments*, *Today's Schedule*, *General Checkups*, and *All Hospital Appointments*, with real-time refresh on updates.
- **Appointment Actions:** Mark appointments as `Completed`, `Cancelled`, or remove entries.
- **Profile & Credentials Editor:** Upload/update profile photo, department, specialization, experience, education, achievements, consultation timings, and treated patient count directly to Firestore.
- **CSV Export:** One-click download of the doctor's filtered appointment schedule as a UTF-8 CSV report.

### Admin Dashboard (`/admin`)
- **Protected Admin Layout:** Role-guarded via `AdminRoute` and synced through `AuthContext` + Firestore user roles.
- **Dashboard Metrics:** Live counts for total users, admins, doctors, services, appointments, and recent activity.
- **Doctors & Services CRUD:** Add, edit, and delete doctor profiles and hospital services.
- **Categorized Appointments Roster (`/admin/appointments`):**
  - **Service Appointments:** Dedicated tab grouping *X-Ray & Radiology*, *General Checkup*, *ENT*, and *Laboratory Tests*.
  - **Doctor Consultations:** Clinical specialist consultations separated cleanly.
  - **All Appointments:** Unified searchable view with status updates (`Done`, `Cancel`, `Delete`) and real-time sync.
- **User & Role Management:** Manage registered accounts and administrative access.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, React Router DOM 7 |
| **Styling** | Custom CSS3 (CSS Variables, Flexbox, Grid, Glassmorphism, Responsive Drawer) |
| **Authentication** | Firebase Auth (Email/Password, Google Sign-In, Password Reset) |
| **Database** | Cloud Firestore (with resilient `localStorage` fallback & cross-tab event sync) |
| **Optional Utilities** | Express 5 & Firebase Admin SDK (`server/` legacy/optional backend for Stripe/uploads) |
| **Linting & Build** | Oxlint, Vite Production Bundler |
| **Hosting** | Vercel (SPA rewrite routing via `vercel.json`) |

---

## Architecture

```mermaid
flowchart LR
    P[Patient Portal] --> FS[firestoreService.js]
    D[Doctor Panel] --> FS
    A[Admin Dashboard] --> FS
    P --> FA[Firebase Authentication]
    D --> FA
    A --> FA
    FS --> DB[(Cloud Firestore)]
    FS --> LS[(Local Cache & Cross-Tab Sync)]
    FA --> DB
```

### Data Collections in Firestore
- `doctors` — Doctor profiles, specializations, credentials, timings, images, and active status.
- `services` — Medical departments and diagnostic services.
- `appointments` — Patient bookings containing specialization, assigned doctor, date, time, contact info, payment status, and appointment status.
- `users` — Synced Firebase Auth user profiles and role assignments (`user` / `admin`).

> **Deduplication Strategy:** `firestoreService.js` enforces uniqueness on doctor names, service titles, and appointment signatures to prevent duplicate records across seeding, rapid clicks, and local/cloud merges.

---

## Application Routes

### Public & Patient Routes
| Path | Component | Access | Description |
| :--- | :--- | :--- | :--- |
| `/` | `Home` | Public | Landing page with hero section, featured doctors & CTA |
| `/doctors` | `Doctors` | Public | Searchable directory of specialists with profile modal |
| `/doctors/:id` | `DoctorProfile` | Public | Individual doctor profile view |
| `/services` | `Services` | Public | Hospital departments & diagnostic services |
| `/appointments` | `Appointments` | Public | Specialization-aware appointment booking & QR flow |
| `/contact` | `Contact` | Public | Contact info, form, and embedded map |
| `/login` | `Login` | Public | Patient & admin sign-in / sign-up (Email & Google) |
| `/forgot-password` | `ForgotPassword` | Public | Firebase password reset flow |
| `/profile` | `Profile` | Protected | Logged-in user profile management |
| `/my-appointments` | `MyAppointments` | Protected | Patient's personal booking history |

### Doctor Portal Routes
| Path | Component | Description |
| :--- | :--- | :--- |
| `/doctorpanellogin` | `DoctorLogin` | Dedicated doctor authentication & quick specialist entry |
| `/doctorpanel` | `DoctorPanel` | Schedule dashboard, profile/photo form, status controls & CSV export |

### Admin Routes (`/admin`, Protected by `AdminRoute`)
| Path | Component | Description |
| :--- | :--- | :--- |
| `/admin` | `Dashboard` | KPI summary & recent bookings/users |
| `/admin/doctors` | `ManageDoctors` | Doctor list with edit/delete actions |
| `/admin/doctors/add` | `AddDoctor` | Create new doctor profile |
| `/admin/doctors/edit/:id` | `EditDoctor` | Update existing doctor profile |
| `/admin/services` | `ManageServices` | Service list with edit/delete actions |
| `/admin/services/add` | `AddService` | Create new department/service |
| `/admin/services/edit/:id` | `EditService` | Update existing service |
| `/admin/appointments` | `AdminAppointments` | Categorized Service vs Doctor appointments roster |
| `/admin/users` | `AdminUsers` | View registered users |
| `/admin/admins` | `AdminManagement` | Manage administrator roles |
| `/admin/login-history` | `AdminLoginHistory` | Login audit view *(requires legacy backend)* |
| `/admin/payments` | `AdminPayments` | Payment records view *(requires legacy backend)* |
| `/admin/reports` | `AdminReports` | Bulk CSV export *(requires legacy backend)* |

---

## Project Structure

```text
hospital/
├── public/                     # Static assets (logo, hero image, QR code, icons)
├── src/
│   ├── components/             # Shared UI & route guards (Navbar, AdminNavbar, Footer, GlassCard, ProtectedRoute, AdminRoute)
│   ├── context/                # AuthContext (Firebase Auth + Firestore role sync)
│   ├── data/                   # mockData.js (re-exports Firestore CRUD helpers)
│   ├── pages/
│   │   ├── admin/              # Admin dashboard, CRUD pages, categorized appointments
│   │   ├── doctor/             # DoctorLogin & DoctorPanel
│   │   ├── Appointments.jsx    # Booking form + UPI QR modal
│   │   ├── Doctors.jsx         # Searchable doctors directory
│   │   ├── DoctorProfile.jsx   # Doctor detail page
│   │   ├── Services.jsx        # Hospital services page
│   │   ├── MyAppointments.jsx  # Patient appointment history
│   │   ├── Home.jsx            # Landing page
│   │   ├── Login.jsx           # Auth page (Email + Google)
│   │   ├── ForgotPassword.jsx  # Password reset page
│   │   ├── Profile.jsx         # User profile page
│   │   └── Contact.jsx         # Contact & map page
│   ├── services/
│   │   └── firestoreService.js # Firestore CRUD, auto-seeding, deduplication & local sync
│   ├── styles/                 # Global CSS, variables, component styles
│   ├── App.jsx                 # Route definitions & layouts
│   ├── firebase.js             # Firebase app, Auth & Firestore initialization
│   └── main.jsx                # React entry point
├── server/                     # Optional/legacy Express backend (Stripe & upload routes)
├── vercel.json                 # Vercel SPA fallback rewrite configuration
├── vite.config.js              # Vite configuration
└── package.json                # Dependencies & npm scripts
```

---

## Getting Started Locally

### Prerequisites
- **Node.js** `v18+` (recommended `v20+`)
- **npm** `v9+`
- A **Firebase project** with Authentication (Email/Password & Google) and Cloud Firestore enabled

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/bhupeshsaini-hue/Healthcare-Administrative-System.git
   cd Healthcare-Administrative-System
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Build for production**
   ```bash
   npm run build
   ```
   The optimized bundle is generated inside `dist/`.

*(Optional)* To run the legacy Express helper server under `server/`:
```bash
cd server && npm install && npm start
```

---

## Firebase Configuration

1. Update `src/firebase.js` with your own Firebase project configuration (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).
2. In **Firebase Console → Authentication → Sign-in method**, enable **Email/Password** and **Google**.
3. In **Firebase Console → Authentication → Settings → Authorized domains**, add `localhost` and your deployed domain (e.g., `hospital-nu-self.vercel.app`).
4. In **Firebase Console → Firestore Database → Rules**, configure rules matching your environment. For production, enforce authenticated role-based access rather than open read/write rules.

On first load against an empty database, `firestoreService.js` automatically seeds the initial 12 unique doctors (covering Cardiology, Neurology, Pediatrics, Orthopedics, General Surgery, Dermatology, Ophthalmology, Gynecology, General Checkup, X-Ray & Radiology, Laboratory Tests, and ENT) and 9 medical services without duplicates.

---

## Deployment

This project is deployed on **Vercel** with SPA routing configured in `vercel.json`:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

To deploy updates manually using the Vercel CLI:
```bash
npx vercel --prod
```

---

## Engineering Notes & Future Roadmap

To keep documentation transparent for reviewers and contributors:

- **Legacy Admin Endpoints:** `/admin/login-history`, `/admin/payments`, and `/admin/reports` (plus one upload URL fallback in `EditDoctor.jsx`) still reference `http://localhost:5000`; migrating these to Cloud Firestore queries and client-side CSV generation will remove the last local backend dependency.
- **Role-Based Security Hardening:** Move Doctor Portal access from session-based quick switching to strict Firebase Auth custom claims / Firestore security rules before production hospital use.
- **Payment Verification:** Replace the client-side UPI QR confirmation flow with a verified payment gateway webhook (e.g., Razorpay / Stripe).
- **Performance Optimization:** Compress high-resolution static images in `public/assets/doctors/` and add route-level code splitting (`React.lazy` + `Suspense`) to reduce bundle size.

---

## Author

**Bhupesh Saini**  
GitHub: [@bhupeshsaini-hue](https://github.com/bhupeshsaini-hue)  
Live App: [hospital-nu-self.vercel.app](https://hospital-nu-self.vercel.app)

---

*Built as a portfolio project demonstrating modern React architecture, role-based portals, Firebase integration, and cloud deployment.*
