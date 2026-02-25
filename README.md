# Propi — Pre-Reservation Form

A professional web application for pre-reserving real estate units, built with **Next.js 14**, **React 18**, and **Tailwind CSS**. This project serves as a technical solution demonstrating advanced form integration, dynamic validation, and an AI-optimized development workflow.

## 🚀 Quick Glance

- **Tech Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS, React Hook Form, Yup.
- **Focus**: High visual fidelity (Figma-to-Code) and robust business logic.

## 🛠️ Installation and Configuration

Follow these steps to run the project locally:

### Prerequisites
- **Node.js**: >= 18.x
- **npm**: >= 9.x

### Steps
1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd nextjs-reservation-form-challenge
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run in development mode:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`.

4. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## 📋 Key Features

- **Figma-Based Implementation**: High-fidelity implementation guided by AI-extracted design tokens.
- **Advanced Validation**: Dynamic validation schemas using `Yup` that adapt based on the selected document type (DUI, NIT, Passport).
- **Input UX**: Intelligent auto-formatting for document and phone numbers.
- **Responsive Design**: Full optimization for mobile and desktop devices.
- **Reusable Components**: Custom UI component library built exclusively with Tailwind (no external UI libraries).

## 🏗️ Project Structure

```text
src/
├── app/               # App Router: routes and layouts
├── components/        # UI, Layout, and Reservation components
├── hooks/             # Business logic (useReservation, etc.)
├── types/             # TypeScript definitions
└── public/            # Static assets
```

## 🧠 Development Process (AI-Driven)

This project stands out for its development methodology, utilizing an AI-assisted workflow for design token extraction and high-fidelity component generation.

For more details on the architecture and AI usage, please refer to:
👉 **[Development Process (doc/PROCESS.md)](./doc/PROCESS.md)**

---
Developed as part of a Frontend Developer technical evaluation.
