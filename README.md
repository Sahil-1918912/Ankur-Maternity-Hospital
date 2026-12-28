# Ankur Maternity Hospital

Public website for Ankur Maternity Hospital, Jalgaon. 

## View it locally

    python3 -m http.server 8000

Then open http://localhost:8000.

## Update hospital details

Phone, map link and appointment email are in the `hospital` object at the top of `script.js`. An empty value shows as a dashed "needed" box on the page. Address, consulting hours, doctor profiles and registration numbers are in `index.html`. If the hours change, also check the Sunday rule in `script.js`.

Browsers keep old copies of files. After editing `script.js` or `styles.css`, raise the `?v=` number in `index.html`. When replacing a photo, give the file a new name and update its `src`.

## Appointment requests

The form opens the patient's own email app with the request filled in, addressed to the hospital. The site sends and stores nothing itself.
