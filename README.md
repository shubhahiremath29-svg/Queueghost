# QueueGhost – Hackathon Starter Project

## What this version does
- Lets a visitor create a queue ticket.
- Lets staff call the next visitor and mark a visit completed.
- Estimates waiting time from the average duration of completed visits.
- Shows a simple analytics dashboard and confidence label.
- Creates QR codes for the page/ticket.
- Saves demo data in the browser using localStorage.

## Important limitation
This starter is a **local prototype**. `localStorage` belongs to one browser on one device. It is not a shared live database. The QR code opens the page; it does not make data from different devices synchronize. For a real multi-device hackathon deployment, connect Firebase Firestore (see `FIREBASE_UPGRADE.md`).

The waiting-time estimate is a simple demonstration estimate, not a guarantee. It uses:
`estimated wait = people ahead × average service duration`.
The default is 4 minutes until the system has completed visits. Prediction confidence is only a simple indicator based on sample count, not a scientifically validated confidence interval.

## Run on Windows / Acer laptop
1. Download and extract `QueueGhost_Hackathon_Project.zip`.
2. Open Visual Studio Code.
3. Choose **File → Open Folder** and select the extracted `QueueGhost_Hackathon_Project` folder.
4. Open Extensions and install **Live Server** by Ritwick Dey.
5. Open `index.html`.
6. Click **Go Live** at the bottom-right, or right-click `index.html` → **Open with Live Server**.
7. Your browser should open the project.

If Live Server is not available, open the folder in File Explorer and double-click `index.html`. Some browser features may work better with Live Server.

## How to test
1. Open the Visitor tab and get a ticket.
2. Open the Staff desk tab.
3. Add demo visitors if you want a longer queue.
4. Click **Call next**.
5. Wait a little, then click **Mark completed**.
6. Open Analytics and observe the completed count and average service time.
7. Create more completed visits to see the confidence label change.

## Project structure
- `index.html` – webpage structure
- `style.css` – design and responsive layout
- `app.js` – queue logic, estimates, QR generation and local storage
- `FIREBASE_UPGRADE.md` – next step for shared multi-device data
- `PROJECT_REPORT.md` – report for submission
- `JUDGES_QA.md` – sample hackathon questions
- `DEMO_SCRIPT.md` – short demonstration plan

## Privacy and responsible use
Do not collect phone numbers, addresses, medical details, payment information, or other sensitive information. Use anonymous ticket numbers. A real deployment should show a clear notice about what data is collected, restrict staff access, use secure database rules, and delete old data according to a stated retention policy.

## External libraries
The QR code is generated using QRCode.js from a CDN, so internet access is needed for the QR image. The page itself is plain HTML, CSS and JavaScript.
