# AmarTaka - Personal Finance Management REST API

#### [Swagger API Docs]()

## Overview

**AmarTaka** is a **full-featured personal finance management platform** designed to help individuals take control of their money. From tracking income, expenses, and transfers to managing multiple accounts, analyzing spending patterns, and tracking zakat & donations.

## Features

##### 💰 Dashboard

- Real-time financial overview with balance, income, and expense cards
- Account summary with current balances
- Recent transactions feed

##### 📊 Transaction Management

- Add/edit/delete income, expense, and transfer transactions
- Automatic account balance updates
- Category-based organization
- Date tracking and detailed notes

##### 🏦 Account Management

- Multiple account types (Bank, Mobile Wallet, etc.)
- Track balances and transaction history per account
- Add/remove accounts with initial amounts

##### 📈 Analysis & Reports

- Monthly summaries and trends
- Category-wise spending breakdown
- Account performance analysis
- Visual percentage breakdowns

##### 🕌 Zakat & Donations

- Separate tracking for religious obligations and charitable giving
- Annual summaries and detailed records
- Date and purpose tracking

##### ⚙️ Settings & Preferences

- User profile management
- Multi-language support (English/Bangla)
- Currency customization (symbol, position, decimal places)
- Personalized preferences

## 🧩 Database Schema (MongoDB Mongoose)

The project uses the following key collections:

- `users`
- `accountTypes`
- `accounts`
- `categories`
- `transactions`
- `zakat_donations`

## ![Database](./ERD.png)

## Technology Stack

- **Programming Language:** TypeScript
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcrypt
- **Validation:** Zod
- **Security:** Helmet, CORS, Rate Limiting
- **File Uploads:** Multer + Cloudinary
- **Email Service:** Nodemailer
- **API Docs:** Swagger (swagger-jsdoc + swagger-ui-express)

## Project Setup Instructions

1. Clone the repository:

   ```bash
   git clone https://github.com/Sabbir2809/amar-taka-backend.git
   cd amar-taka-backend
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```
3. Setup environment variables in `.env`.

   ```bash
   NODE_ENVIRONMENT=
   PORT=
   API_BASE_URL=
   CORS_ORIGIN=

   # database
   DATABASE_URL=

   # password
   BCRYPT_SALT_ROUNDS=

   # JWT
   JWT_ACCESS_SECRET_KEY=
   JWT_REFRESH_SECRET_KEY=

   # SMTP
   SMTP_USER=
   SMTP_PASSWORD=

   # Cloudinary configuration
   CLOUDINARY_CLOUD_NAME=
   CLOUDINARY_API_KEY=
   CLOUDINARY_API_SECRET=
   ```

4. Run the development server:
   ```bash
   yarn dev
   ```
5. **Start the server:** Open [http://localhost:5000](http://localhost:5000) in your browser to access the application.

6. **View API Documentation:** Open [http://localhost:5000/api-docs](http://localhost:5000/api-docs) in your browser to explore and test all API endpoints via Swagger UI.
