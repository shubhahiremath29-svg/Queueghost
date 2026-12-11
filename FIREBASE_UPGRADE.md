# Upgrade QueueGhost to shared live queues with Firebase

The current starter stores data in one browser only. To make the queue shared across phones and staff computers, use Firebase Firestore.

## Setup overview
1. Visit https://console.firebase.google.com/ and sign in.
2. Create a project named `QueueGhost`.
3. Add a Web App in Project Overview and copy the Firebase configuration.
4. Open **Build → Firestore Database** and create a database.
5. For a classroom prototype, use Firebase Authentication and Firestore Security Rules before sharing publicly. Do not leave the database in unrestricted test mode.
6. Add the Firebase Web SDK to the project and replace localStorage operations with Firestore reads/writes.
7. Deploy the website using Firebase Hosting.

## Example Firestore data structure

Collection: `queues`

Document ID: a short location/counter ID, e.g. `college-office`

Fields:
- `name`: `"College Office"`
- `createdAt`: server timestamp

Subcollection: `tickets`

Document fields:
- `ticketNumber`: `"QG-001"`
- `service`: `"General enquiry"`
- `status`: `"waiting"` / `"serving"` / `"completed"`
- `createdAt`: server timestamp
- `startedAt`: server timestamp or null
- `completedAt`: server timestamp or null

## Example Firebase web configuration
Create a file named `firebase-config.js` only after you copy your own config from Firebase. Replace the placeholder strings with the values Firebase gives you.

```javascript
// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "PASTE_YOUR_AUTH_DOMAIN",
  projectId: "PASTE_YOUR_PROJECT_ID",
  storageBucket: "PASTE_YOUR_STORAGE_BUCKET",
  messagingSenderId: "PASTE_YOUR_MESSAGING_SENDER_ID",
  appId: "PASTE_YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
```

## Important
This file is a setup template, not a working connection until you enter your own Firebase config and add authenticated staff access and secure Firestore rules. Never publish unrestricted database rules. For a real system, use a trusted server or Cloud Functions to assign ticket numbers and enforce queue order so visitors cannot edit their own ticket status.

## Recommended next features
- Firebase Authentication for staff.
- Firestore real-time listeners for queue updates.
- Server-side ticket numbering and staff-only status changes.
- Per-counter queues.
- A privacy notice and data-retention setting.
- Test on multiple phones before presenting it as live.
