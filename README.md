# HelpingHands Backend

The backend API for HelpingHands, a community-driven volunteering and social development platform.

It handles authentication, event management, event participation, profile image uploads, and database operations.

## Technologies Used

- Node.js
- Express.js
- TypeScript
- MongoDB
- MongoDB Node.js Driver
- Better Auth
- JWT
- Multer
- ImgBB API

## Features

1. **Authentication:** User registration, login, sessions, and JWT verification.
2. **Event Management:** Create, retrieve, update, and delete community events.
3. **Event Participation:** Authenticated users can join events and retrieve their joined events.
4. **User Authorization:** Protected routes and event ownership verification.
5. **Image Upload:** Validated profile image uploads using ImgBB.
6. **Database Integration:** MongoDB Atlas for persistent application data.

## Installation

Clone the repository:

    git clone https://github.com/affanbhu/HelpingHands-server.git

Navigate to the project:

    cd HelpingHands-server

Install dependencies:

    npm install

## Environment Variables

Create a `.env` file in the project root:

    PORT=5001
    DB_NAME=helpinghands
    MONGODB_URI=your_mongodb_connection_string
    BETTER_AUTH_SECRET=your_secure_auth_secret
    BETTER_AUTH_URL=http://localhost:5001
    IMGBB_API_KEY=your_imgbb_api_key

Replace the example values with your own credentials. Never commit your `.env` file.

## Run the Development Server

    npm run dev

The backend runs at:

    http://localhost:5001

## TypeScript Check

    npx tsc --noEmit

## Production Build

    npm run build

## API

The API is organized around authentication, events, event participation, and image uploads.

Main API prefixes:

- `/api/auth`
- `/api/events`
- `/api/uploads`

## Frontend Repository

https://github.com/affanbhu/HelpingHands-client

## Developer

**Affan Bhuiyan**

GitHub: https://github.com/affanbhu
