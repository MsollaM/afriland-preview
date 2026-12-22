// Reveal-on-scroll; WhatsApp enquiry (working build) or explanatory notes (preview build).
{
  const S = window.SITE;
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.15 });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add('in'));

  const toast = document.getElementById('toast');
  let timer;
  const note = (msg) => { toast.textContent = msg; toast.classList.add('show'); clearTimeout(timer); timer = setTimeout(() => toast.classList.remove('show'), 4200); };
  if (S.preview) document.querySelectorAll('[data-demo]').forEach((a) => a.addEventListener('click', (ev) => {
    ev.preventDefault(); note('On the live site, this button opens a WhatsApp chat with ' + S.num + ', with a message already typed.');
  }));

  const form = document.getElementById('enquiry');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (S.preview) { note('On the live site, this sends the traveller\u2019s name, dates, group size and budget to ' + S.short + '\u2019s WhatsApp in one message.'); return; }
    const f = form.elements;
    const msg = 'Hello ' + S.short + ', I would like to plan a trip.\nName: ' + f.name.value + '\nDates: ' + (f.dates.value || 'flexible') +
      '\nTravellers: ' + f.people.value + '\nTrip: ' + f.type.value + '\nBudget: ' + f.budget.value + (f.notes.value ? '\nNotes: ' + f.notes.value : '');
    window.open('https://wa.me/' + S.wa + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
}
