// Fill these in. Anything left empty shows as a dashed box on the page.
const hospital = {
  phone: '0257-2227335',
  phoneLink: 'tel:+912572227335',
  map: 'https://maps.app.goo.gl/JpPoB9mwDVEi7yqMA',
  email: 'drsudhirnarkhede@gmail.com',
  telegram: '@ANKURMH2227335',
  telegramLink: 'https://t.me/ANKURMH2227335'
};

for (const el of document.querySelectorAll('[data-text]')) {
  const value = hospital[el.dataset.text];
  if (value) { el.textContent = value; continue; }
  const need = document.createElement('span');
  need.className = 'need';
  need.textContent = el.textContent + ' needed';
  el.replaceChildren(need);
}
const links = { phone: hospital.phoneLink, map: hospital.map, telegram: hospital.telegramLink };
for (const a of document.querySelectorAll('[data-link]')) {
  if (links[a.dataset.link]) a.href = links[a.dataset.link];
}

// Fine contour lines behind the hero.
let d = '';
for (let k = 0; k < 15; k++) {
  const base = 46 + k * 25;
  for (let i = 0; i <= 120; i++) {
    const t = i / 120 * 2 * Math.PI;
    const rad = base * (1 + .13 * Math.sin(2 * t + k * .13) + .06 * Math.sin(3 * t - k * .2));
    d += (i ? 'L' : 'M') + (400 + rad * Math.cos(t)).toFixed(1) + ' ' + (330 + rad * .86 * Math.sin(t)).toFixed(1);
  }
  d += 'Z';
}
document.getElementById('lines').setAttribute('d', d);

const $ = id => document.getElementById(id);
const now = new Date();
const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
$('date').min = today;

$('form').addEventListener('submit', e => {
  e.preventDefault();
  const digits = $('phone').value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
  const problems = [
    ['name', !$('name').value.trim(), 'Enter the patient’s name.'],
    ['phone', !/^[6-9]\d{9}$/.test(digits), 'Enter a 10-digit mobile number.'],
    ['date', !$('date').value || $('date').value < today, 'Choose today or a later date.'],
    ['time', $('time').value === 'Evening' && new Date($('date').value + 'T00:00').getDay() === 0,
      'Sunday consulting is 10 AM to 12 PM only. Choose morning or another day.']
  ];
  for (const [id, bad] of problems) $(id).setAttribute('aria-invalid', bad);
  const first = problems.find(p => p[1]);
  $('err').textContent = problems.filter(p => p[1]).map(p => p[2]).join(' ');
  $('done').hidden = true;
  if (first) { $(first[0]).focus(); return; }
  // The page itself sends nothing. On a computer the request opens in Gmail; on a phone, in the email app.
  const request = `Patient: ${$('name').value.trim()}\nMobile: ${digits}\nDoctor: ${$('doctor').value}\n` +
    `Preferred date: ${$('date').value.split('-').reverse().join('-')}\nPreferred time: ${$('time').value}`;
  const subject = encodeURIComponent('Appointment request: ' + $('name').value.trim());
  const body = encodeURIComponent(request.replace(/\n/g, '\r\n'));
  $('gmail').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(hospital.email)}&su=${subject}&body=${body}`;
  $('mail').href = `mailto:${hospital.email}?subject=${subject}&body=${body}`;
  $('request').textContent = request;
  $('done').hidden = false;
  const onPhone = navigator.userAgentData?.mobile ?? /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  $(onPhone ? 'mail' : 'gmail').click();
});
