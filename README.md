# ClinicApp - React Native CLI

Full-stack clinic management app with a React Native client and a small Node.js
API for authentication, patients, and appointments.

## Features
- Auth (Login / Role: Doctor, Receptionist, Patient)
- Dashboard with stats
- Patients CRUD + search
- Appointments - calendar, status (upcoming, completed, cancelled)
- Doctors list & availability
- Billing / Invoices stub
- Offline-ready with MMKV store + Zustand
- Firebase Authentication, Firestore, Storage, and Cloud Messaging integration

## Stack
React Native 0.75.4 (CLI), React Navigation 6, Zustand, MMKV, Vector Icons, TypeScript

## Quick Start
```bash
Node.js 22.11 or newer
npm install

# Terminal 1: start the local API
npm run api

# Terminal 2: start Metro
npm start

# Terminal 3: install iOS pods and run the app
cd ios && pod install && cd ..
npm run ios
```

For Android, start an emulator or connect a device, then run `npm run android`.
Before a production build, follow the Firebase setup below and add the required
native Firebase configuration files.

## Demo

The 60-second demo shows the core clinic workflow with local test data:

1. Open ClinicApp and sign in with `demo@clinicapp.com` / `Clinic@123`.
2. Review the dashboard metrics and today's appointment schedule.
3. Open **Patients**, search for a test patient, and view patient details.
4. Open **Appointments** and show upcoming and completed visits.
5. Use **Billing** or **Profile** to demonstrate the remaining app areas.

ClinicApp demo: [demo.mp4](docs/demo/demo.mp4)

### Screenshots

The test account and mock data require no external database setup.

![ClinicApp login](docs/screenshots/login.png)

![ClinicApp dashboard](docs/screenshots/dashboard.png)

![ClinicApp patients](docs/screenshots/patients.png)

## Test Data

Use the demo account above and these built-in records:

- **Patients:** Aarav Sharma (Hypertension), Neha Gupta (Diabetes Type 2),
  Rahul Mehta (Asthma)
- **Doctors:** Dr. Priya Singh (Cardiologist), Dr. Ankit Verma
  (Dermatologist), Dr. Sneha Patel (General Physician)
- **Appointments:** Aarav Sharma at 10:30 AM, Neha Gupta at 11:15 AM,
  and Rahul Mehta at 9:00 AM

### Run the API

The API uses the JSON file at `server/data.json` as a local development
database, so no database service is required to get started:

```bash
npm run api
```

It listens on `http://localhost:4000`. The mobile app uses `localhost` on iOS
and `10.0.2.2` on the Android emulator. For a physical device, update
`API_BASE_URL` in `src/utils/api.ts` to the computer's LAN IP address.

Available endpoints:

- `GET /health`
- `POST /api/auth/login`
- `GET /api/patients?q=...`
- `POST /api/patients`
- `GET /api/appointments`
- `POST /api/appointments`

The demo account is `demo@clinicapp.com` / `Clinic@123`. Replace the local
JSON store with a real database and hash passwords before production use.

## Folder Structure
/src
  /navigation
  /screens (Auth, Dashboard, Patients, Appointments, Doctors, Billing, Profile)
  /components
  /store (zustand)
  /theme
  /utils
  /types

Customize API base in /src/utils/api.ts

## Firebase setup

The Firebase service helpers live in `src/services/firebase.ts`. Add the native
configuration files from your Firebase project before running a native build:

1. Register Android package `com.clinicapp` and place the downloaded
   `google-services.json` at `android/app/google-services.json`.
2. Register the iOS bundle identifier and add `GoogleService-Info.plist` to the
   `ios/clinicapp` Xcode target.
3. Enable Email/Password Authentication, Cloud Firestore, Cloud Storage, and
   Cloud Messaging in the Firebase console.
4. Run `cd ios && pod install && cd ..`, then rebuild the app.

The app intentionally does not include Firebase credentials. Do not commit
service-account keys or other private credentials. Use the exported helpers for
authentication, document writes/listeners, file uploads, and notification token
registration.
