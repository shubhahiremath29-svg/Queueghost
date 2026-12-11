# QueueGhost – Likely Hackathon Judge Questions

**1. What problem are you solving?**  
Visitors often do not know how long a service queue will take. QueueGhost gives them a ticket and an estimated waiting time.

**2. How is the waiting time calculated?**  
The prototype multiplies the number of people ahead by the average duration of recently completed services.

**3. Is the prediction always correct?**  
No. It is an estimate. Service times can change, so the interface shows a confidence label based on how much sample data is available.

**4. What makes it privacy-friendly?**  
The basic workflow uses ticket numbers and optional nicknames. It does not need face recognition or personal contact details.

**5. Does it work across multiple phones now?**  
The starter version is a local demonstration. Shared multi-device operation is the next stage using Firebase Firestore.

**6. Where can it be used?**  
College offices, libraries, canteens, clinics, banks and public service counters.

**7. What happens if nobody has been served yet?**  
The prototype uses a clearly labelled four-minute starter estimate.

**8. What is the main limitation?**  
The estimate is less reliable when service times vary or when there are very few completed visits.

**9. How could it be improved?**  
Use shared real-time data, separate counters, more historical observations, and a better-tested prediction method.

**10. Why not use cameras?**  
The project can manage a queue with ticket events instead of identifying or tracking people. This reduces unnecessary collection of personal data.
