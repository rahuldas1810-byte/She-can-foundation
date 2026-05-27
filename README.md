# She Can Foundation - Internship Task Portal

A premium, modern, high-fidelity contact form website built for the **She Can Foundation Internship Task** using Next.js (App Router) and Tailwind CSS.

This application is designed as a secure, responsive, pure client-side web portal featuring state-of-the-art interactive feedback, real-time input validation, simulated loading states, and dynamic custom toast notifications.

---

## 🚀 Key Features

*   **Header & Brand Identity**: Centered header presenting the *She Can Foundation Internship Task* title with the official brand logo.
*   **Official Brand Logo**: The actual high-resolution **She Can! Foundation** brand logo (`public/logo.jpg`) styled inside a modern, glowing, rounded border card with subtle hover zoom and pulse animations.
*   **Premium Interactive Form Card**: Fully centered glassmorphic card with smooth transitions, input focus outlines, and mobile-friendly grid layouts.
*   **Robust Fields & Real-time Validation**:
    *   **Full Name**: Required, min 2 characters.
    *   **Email Address**: Required, checked via regular expressions for valid standard formats.
    *   **Your Message**: Required, min 10 characters.
    *   *Visual feedback*: Instantly flashes red focus outlines and descriptive error cards under active invalid fields.
*   **Organic Loading UX**: Submit button shows an animated spinner and disables all inputs during processing.
*   **Custom React Toasts**: Sliding, animated green notification banners confirm success on submit.
*   **Success Celebrations Screen**: The form dynamically transitions to a beautiful, check-marked thank-you overlay, allowing users to submit new inquiries seamlessly.

---

## 📂 Project Structure

```
she-can-internship-task/
├── app/
│   ├── layout.tsx               # Root layout loader with Plus Jakarta Sans & SEO settings
│   ├── page.tsx                 # Main brand portal shell, logo, headers, and footer details
│   └── globals.css              # Custom Tailwind v4 themes, animations, & mesh gradients
├── components/
│   ├── ContactForm.tsx          # Dynamic contact form container, client validations, and states
│   └── Toast.tsx                # Zero-dependency React-Tailwind custom notifications
├── public/
│   ├── logo.jpg                 # High-resolution She Can! Foundation logo
│   └── favicon.ico              # Standard favicon asset
├── package.json                 # Core dependencies and npm running scripts
└── tsconfig.json                # Project TypeScript configuration
```

---

## 🛠️ Step-by-Step Local Setup

To run this application locally on your device:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18.0.0 or higher is recommended) along with `npm`.

### 1. Open the Directory
Open your command terminal and navigate to the project directory:
```bash
cd C:\Users\dasra\.gemini\antigravity\scratch\she-can-internship-task
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
Start the Next.js local development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser to view the live portal!

---

## ☁️ Vercel Deployment Instructions

Deploying this pure client-side application is simple and takes less than a minute:

### Method 1: Vercel Dashboard (Recommended)
1. Push your local project to a GitHub, GitLab, or Bitbucket repository.
2. Sign in to your [Vercel Dashboard](https://vercel.com).
3. Click **Add New** -> **Project**.
4. Import your repository and click **Deploy**! Vercel will compile the assets and deploy your portal onto a secure subdomain automatically.

### Method 2: Vercel CLI
1. Install Vercel globally:
   ```bash
   npm install -g vercel
   ```
2. Log in and deploy from the root of the project:
   ```bash
   vercel
   ```
3. Deploy to production:
   ```bash
   vercel --prod
   ```

---

## 🧪 Verification & Testing Guide

*   **Validation Check**: Try submitting the form empty. Confirm that active validation highlights identify the fields needing attention.
*   **Loading UX**: Click "Submit Application" with valid fields. Check that inputs freeze and the button exhibits a spinner.
*   **Toast Alert & Reset**: Verify that a green Toast slides in from the top right and that the form seamlessly resets for new inputs!
