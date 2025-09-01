# Influencer Directory Mobile App

## Overview

This is a mobile application for **WiseCode Technologies** to manage influencer data. It allows browsing, searching, and managing influencer details. The app features authentication, role-based access, and CRUD functionality for admin users.

## Features

- **Login**: Admin and Viewer roles.
- **Influencer List**: View, filter, and search influencers.
- **Admin CRUD**: Admins can create, update, and delete influencer data.
- **Pagination**: Influencers are displayed with pagination.
- **Filters**: Filter by platform, country, followers, and category.
- **Search**: Search influencers by name or platform.

## Setup Instructions

### 1. Clone the Repository

Clone the repository using the following command:

```bash
git clone https://github.com/Zaynmiraj/Influencer-directory-mobile-app.git
cd app
```

### 2. Setting Up the App (app/)

This is the React Native mobile application that interacts with the mock API.

1. Navigate to the app folder:

```
cd app/
```

2. Install dependencies:

```
npm install
```

3. If you want to run the app on Android:

```
npm run android
```

4. Alternatively, if you need to prebuild the app before running on Android, use:

```
npx expo prebuild
npx expo run:android
```

### 3. Setting Up the Backend (mock-api/)

This is the Node.js backend that serves as the mock API for the mobile application.

1. Navigate to the mock-api folder:

```
cd mock-api/
```

2. Install dependencies:

```
npm install
```

3. npm run api

```
this command made according your requirement
npm run api
```

## The mock API will be available at http://localhost:3000.

## backend also deployed on server vercel

```
https://wisecode.vercel.app
```

4. API Endpoints

POST /auth/login: Logs in and returns a JWT token.

GET /auth/me: Returns the authenticated user's data.

GET /influencer: Retrieves influencer data with pagination and filters.

POST /influencer: Admin-only endpoint to create an influencer.

PATCH /influencer/:id: Admin-only endpoint to update an influencer.

DELETE /influencer/:id: Admin-only endpoint to delete an influencer.

GET /health: Health check for the server, returns { "status": "ok" }.

5. Test Accounts for Login

Admin: admin@example.com / Admin123!

Viewer: viewer@example.com / Viewer123!

6. Deployment

The mock API is hosted on Render, Railway, or Vercel (or any platform of your choice).

The mobile app will consume the hosted API.

7. Notes

JWT Token: The token is securely stored in expo-secure-store on the mobile app.

The app supports role-based access (Admin and Viewer).

Troubleshooting

If you encounter any issues while running the app or server, please make sure the following:

The API is running at http://localhost:3000 (or your deployed URL).

The app is connected to the correct API URL.

## Credits and Thanks

ZaYn Miraj
Email: zayn.miraj@gmail.com

Website: www.zaynmiraj.com

Thank you for using this project! 🙌
