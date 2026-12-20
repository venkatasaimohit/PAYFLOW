# PAYFLOW – React Payment Gateway Simulation

## Project Overview

PAYFLOW is a frontend-based payment gateway simulation developed using React, TypeScript and Vite.

The application demonstrates a complete simulated card payment lifecycle, including card validation, card detection, live card preview, payment processing, gateway responses, retry handling and transaction history.

No real payments are processed, and no third-party payment SDK is used.

## Tech Stack

- React.js
- TypeScript
- Vite
- Tailwind CSS
- Zustand
- React Hook Form
- Zod
- React Router
- Lucide React
- Sonner
- Browser localStorage

## Features

1. Responsive premium fintech interface.
2. Real-time payment form validation.
3. Visa, Mastercard and American Express detection.
4. Automatic card number formatting.
5. Expiry date validation.
6. Dynamic CVV validation.
7. Live card preview.
8. INR and USD currency selection.
9. Simulated payment gateway.
10. Five payment lifecycle states.
11. AbortController-based six-second timeout.
12. Maximum three payment attempts.
13. Transaction ID reuse during retries.
14. Persistent transaction history.
15. Transaction details view.
16. Protection against duplicate submissions.

## Gateway Simulation

The mock gateway generates the following outcomes:

- Success: 60%
- Failed: 25%
- Timeout simulation: 15%

Successful and failed requests take approximately two seconds.

Timeout requests are delayed for eight seconds and cancelled by the frontend after six seconds.

## Installation

Clone the repository:

```bash
git clone https://github.com/venkatasaimohit/PAYFLOW
cd payment-gateway
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Create production build:

```bash
npm run build
```

## Architecture

- components/: Reusable UI components.
- pages/: Application pages.
- services/: Mock gateway service.
- store/: Global state management.
- hooks/: Payment lifecycle logic.
- utils/: Validation and formatting utilities.
- types/: TypeScript definitions.

## Data Storage

Transaction metadata is persisted using browser localStorage.

CVV and complete card numbers are not stored.

## Limitations

This project is a payment gateway simulation for demonstration and educational purposes. It does not communicate with real banks or process actual financial transactions.

## Deployment

Live Application: https://payflow-ohaq.vercel.app/

GitHub Repository: https://github.com/venkatasaimohit/PAYFLOW
