# Ankur Maternity Hospital

Public website for Ankur Maternity Hospital, Jalgaon. Plain HTML, CSS and JavaScript with no build step.

## View it locally

    python3 -m http.server 8000

Then open http://localhost:8000.

## Update hospital details

Phone, map link, appointment email, consulting hours and registration numbers are in the `hospital` object at the top of `script.js`. An empty value shows as a dashed "needed" box on the page. Doctor profiles are in `index.html`.

## Appointment requests

The form opens the patient's own email app with the request filled in, addressed to the hospital. The site sends and stores nothing itself.

## Before going live

- Fill in the remaining dashed boxes, then delete the draft notice at the top of `index.html`.
