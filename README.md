<h1><img src="docs/logo.png" width="72" height="72" align="center" alt="Ankur Hospital logo">&nbsp; Ankur Maternity Hospital</h1>

The public website of Ankur Maternity Hospital in Jalgaon, Maharashtra, a private hospital for obstetric, gynaecological and dental care. Patients can use it to read about the doctors, call reception, get directions and request an appointment.

![Home page of the website, with an illustration of the hospital building and buttons to request an appointment, call reception and get directions](docs/home-page.webp)

## What patients can do

- **Request an appointment** with either doctor. The form opens an email with the details filled in, ready to send to the hospital.
- **Call reception or get directions** in one tap, from the top of the page or the bar at the bottom of a phone screen.
- **Message the hospital on Telegram**, with a button or a QR code.
- **Read about the doctors**, including their qualifications, registration numbers and the care they provide.
- **Look around the building** by dragging the illustration on the home page.

## The hospital

| Detail | Information |
|---|---|
| **Doctors** | Dr. Sudhir Narkhede, M.B.B.S., M.D., obstetrician and gynaecologist<br>Dr. Nayana Narkhede, B.D.S., dentist |
| **Address** | Plot no. 2, Prabhat Colony, Jalgaon, Maharashtra ([map](https://maps.app.goo.gl/JpPoB9mwDVEi7yqMA)) |
| **Reception** | 0257-2227335 |
| **Telegram** | [@ANKURMH2227335](https://t.me/ANKURMH2227335) |
| **Consulting hours** | Monday to Saturday, 10 AM to 1 PM and 5 PM to 7 PM<br>Sunday, 10 AM to 12 PM |

In an emergency, call reception. If no one answers, call 112.

### Run it locally

```sh
git clone https://github.com/Sahil-1918912/Ankur-Maternity-Hospital.git
cd Ankur-Maternity-Hospital
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Privacy

The site has no server or database. Cloudflare Web Analytics counts visits to the page. Appointment details stay in the visitor's browser until they send the email themselves.

The hospital's name, logo and photographs belong to Ankur Maternity Hospital.
