# Theatre App

This repository contains a theatre reservation project with a Node.js backend and an Expo React Native frontend.

## Project Structure

- `Backend/` - Express API server
- `Frontend/` - Expo app using React Native
- `theatre_app.sql` - SQL schema/data for the MySQL/MariaDB database

## Prerequisites

- Node.js 18+ installed
- npm installed
- MySQL or MariaDB server installed and running
- (Optional) Expo CLI installed globally: `npm install -g expo-cli`
- Android Studio / Xcode / Expo Go app for mobile testing

## Backend Setup

1. Open a terminal in `Backend/`
2. Install dependencies:
   ```bash
   cd Backend
   npm install
   ```
3. Create a `.env` file in `Backend/` with your database settings:
   ```env
   DB_HOST=localhost
   DB_USER=your_db_user
   DB_PASSWORD=your_db_password
   DB_NAME=your_db_name
   ```
4. Create the database and tables using the `theatre_app.sql` file.

### Import the database schema

Use your preferred MySQL/MariaDB client or command line. Example:

```bash
mysql -u your_db_user -p your_db_name < ../theatre_app.sql
```

If the database does not yet exist, create it first:

```bash
mysql -u your_db_user -p
CREATE DATABASE your_db_name;
EXIT;
mysql -u your_db_user -p your_db_name < ../theatre_app.sql
```

## Run the Backend

From `Backend/`:

```bash
npm run dev
```

This starts the server on port `5000`.

## Frontend Setup

1. Open a terminal in `Frontend/`
2. Install dependencies:
   ```bash
   cd Frontend
   npm install
   ```

## Run the Frontend

From `Frontend/`:

```bash
npm start
```

Then choose one of the Expo options:

- Open in Expo Go on a physical device
- Run on Android simulator: `npm run android`
- Run on iOS simulator: `npm run ios`
- Open in web browser: `npm run web`

## Notes

- The backend uses `dotenv` and reads DB settings from `Backend/.env`
- The frontend communicates with the backend API; update API host URLs if needed
- If you change the database or API host, restart the backend server

## Troubleshooting

- `Database connection failed:` means check `.env` and database server status
- `npm install` errors usually mean Node/npm version mismatch or missing permissions
- Expo errors can often be resolved by clearing the cache:
  ```bash
  npm start -- --clear
  ```
