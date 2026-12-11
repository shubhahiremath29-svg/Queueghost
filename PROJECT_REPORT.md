# QueueGhost – Project Report

## 1. Title
QueueGhost: A Privacy-Friendly Queue Waiting-Time Prediction System

## 2. Problem statement
People often visit service counters without knowing how long they may have to wait. This makes it difficult to plan time and can cause crowding near counters. Many small offices do not have an affordable queue information system.

## 3. Proposed solution
QueueGhost provides digital queue tickets and estimates waiting time using queue position and the average service duration calculated from completed visits. Visitors can view their ticket status, while staff can call and complete tickets through a simple dashboard.

## 4. Objectives
- Reduce uncertainty about waiting time.
- Make queue progress visible.
- Provide a low-cost browser-based prototype.
- Avoid collecting unnecessary personal information.
- Make the system adaptable to college offices, clinics, banks and canteens.

## 5. Technology
HTML, CSS, JavaScript, browser localStorage, QRCode.js. Firebase Firestore is proposed for the multi-device version.

## 6. Method
1. Visitor joins the queue and receives a ticket number.
2. The ticket is added to the waiting list.
3. Staff calls the next ticket.
4. Staff marks the ticket completed.
5. The system records the service duration.
6. Average service duration is calculated from recent completed visits.
7. Estimated waiting time is calculated from the number of people ahead.

## 7. Formula
Estimated waiting time = Number of people ahead × Average service duration.

For the first demonstration, the system uses a four-minute starter estimate until it has completed service records. This is a simple prototype heuristic and is not a validated prediction model.

## 8. Privacy
The prototype uses ticket numbers and optional nicknames. It does not require phone numbers or personal identity details. The local version stores data only in the current browser. A public version needs authentication, secure database rules, a privacy notice and a data-retention policy.

## 9. Limitations
- Local demo data is not shared between devices.
- Estimates may be inaccurate if service durations vary significantly.
- The QR code opens the page; shared check-in requires hosting and a shared database.
- A small number of completed visits gives a weak estimate.

## 10. Future scope
- Shared live queues using Firebase.
- Separate queues for multiple counters.
- Better prediction using recent service times and queue conditions.
- Accessible display with local-language support.
- Optional display screens for public waiting areas.
