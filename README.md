# Ankur Maternity Hospital

Public website for Ankur Maternity Hospital, Jalgaon. 

## View it locally

    python3 -m http.server 8000

Then open http://localhost:8000.

## Update hospital details

Phone, map link, appointment email and Telegram account are in the `hospital` object at the top of `script.js`. An empty value shows as a dashed "needed" box on the page. Address, consulting hours, doctor profiles and registration numbers are in `index.html`. If the hours change, also check the Sunday rule in `script.js`.

Browsers keep old copies of files. After editing `script.js` or `styles.css`, raise the `?v=` number in `index.html`. When replacing a photo, give the file a new name and update its `src`.

The building in the banner turns when dragged. `turn.js` swaps 25 ready-made pictures from `images/building-turn/` (1400 px for large screens, 720 px for phones); number 16 is the opening view and each step is 3 degrees.

## Appointment requests

The form opens an email with the request filled in, addressed to the hospital: Gmail in a new tab on a computer, the email app on a phone. Buttons below the form offer the other ways if nothing opens. The site sends and stores nothing itself.

## Telegram

The Telegram buttons open a chat with the hospital account. The QR code in `index.html` is a drawing of the same link, so if the username changes, replace the QR code as well as the `hospital` object.
