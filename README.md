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

## How it is built

The site is plain HTML, CSS and JavaScript. It has no framework, no packages to install and no build step, so any static web host can serve it. Fonts load from Google Fonts.

| Path | What it holds |
|---|---|
| `index.html` | All page content, including doctor profiles, address and hours |
| `styles.css` | Colours, type and layout |
| `script.js` | Contact details and the appointment form |
| `turn.js` | The building that turns when dragged |
| `images/` | Doctor photos and the building pictures |
| `docs/` | Images used in this readme |

### Run it locally

```sh
git clone https://github.com/Sahil-1918912/Ankur-Maternity-Hospital.git
cd Ankur-Maternity-Hospital
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Updating the site

**Contact details.** Phone, map link, appointment email and Telegram account are in the `hospital` object at the top of `script.js`. A detail left empty shows as a dashed "needed" box on the page.

**Address, hours and doctor profiles.** These are in `index.html`. If the Sunday hours change, also update the Sunday rule in `script.js`.

**Telegram QR code.** The code is drawn in `index.html`. If the Telegram username changes, replace the drawing as well as the link.

**Photos.** Give a replacement photo a new file name and update its `src` in `index.html`.

**Styles and scripts.** Browsers keep old copies of files. After editing `styles.css`, `script.js` or `turn.js`, raise that file's `?v=` number in `index.html`.

**Building pictures.** `turn.js` swaps 25 ready-made pictures from `images/building-turn/`, in 1400 px for large screens and 720 px for phones. Each step turns the building by 3 degrees, and number 16 is the opening view.

## Privacy

The site has no server, database or analytics. Appointment details stay in the visitor's browser until they send the email themselves.

The hospital's name, logo and photographs belong to Ankur Maternity Hospital.
