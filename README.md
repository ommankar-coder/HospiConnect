# HospiConnect 🏥
### Real-Time Hospital Bed & OPD Queue Management System

HospiConnect is a modern, full-stack hospital management solution designed to reduce patient waiting times and optimize hospital operations. Built with a premium, responsive UI using **React, Tailwind CSS v4, and Shadcn UI**.

---

## 🚀 Key Features

### 1. 📂 Integrated Dashboard Suite
*   **Admin Dashboard**: High-level overview of hospital performance, total occupancy, and real-time alerts.
*   **Staff Dashboard**: Central command for Ward Staff and Receptionists to manage admissions and OPD tokens.
*   **Doctor Portal**: A dedicated space for doctors to review, accept, or reject incoming patient appointment requests.
*   **Patient Portal**: An immersive "Live HUD" for patients to track their token status, wait time, and ward availability.

### 2. ⚡ Real-Time Operations
*   **Live Queue Sync**: Instant updates when a doctor calls a patient; the patient dashboard transitions to "Serving Now."
*   **Bed Management**: Track bed status (Available, Occupied, Cleaning) with one-click updates.
*   **Smart Triage**: Real-time calculation of "Patients Ahead" and estimated waiting times.

### 3. 📅 Appointment Lifecycle
*   **Doctor Discovery**: Browse doctors by city, specialty, and rating.
*   **Request-to-Token Flow**: Patients send requests; doctors approve/reject; tokens are generated automatically upon approval.
*   **History Tracking**: Keep a secure log of all past consultations.

---

## 🛠️ Technology Stack

*   **Frontend**: React 19 (Vite)
*   **Styling**: Tailwind CSS v3.4 + PostCSS 8
*   **UI Components**: Shadcn UI (Radix Primitives)
*   **Icons**: Lucide React
*   **State Management**: React Context API
*   **Animations**: Framer Motion & CSS Keyframes
*   **Notifications**: React Hot Toast

---

## 📸 Dashboard Previews

> [!TIP]
> **Admin Terminal**: Use to oversee hospital-wide load and bottlenecks.
> **Patient HUD**: Use to stay updated on your token without standing in lines.

---

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/ommankar-coder/HospiConnect.git
   cd HospiConnect
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run in Development Mode**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

---

## 🔒 User Roles (Demo Access)

*   **Admin**: Full access to all modules.
*   **Staff**: Access to Bed Management & Queue Desk.
*   **Patient**: Access to Booking and Live Token Tracking.

---

## 📜 Roadmap
- [x] Dedicated Doctor Approval Portal
- [x] Responsive Sidebar Navigation
- [x] Real-time State Synchronization
- [ ] Integration with Socket.io for Multi-server Sync
- [ ] PDF Token Generation
- [ ] Blood Bank and Pharmacy Module Integration

---

## ⚖️ License
Distributed under the MIT License. See `LICENSE` for more information.

---
**Crafted with ❤️ by [HospiConnect Team]**
