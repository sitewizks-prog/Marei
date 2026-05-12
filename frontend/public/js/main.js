// Marei Esthetic — interactions, reveals, tilt, forms
(function(){
  // Loader
  window.addEventListener('load', () => {
    setTimeout(() => {
      const l = document.getElementById('loader');
      if(l) l.classList.add('hidden');
    }, 650);
  });

  // Nav scrolled state
  const nav = document.getElementById('nav');
  function onScroll(){
    if(!nav) return;
    if(window.scrollY > 30) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  // Mobile nav toggle
  const toggle = document.getElementById('navToggle');
  if(toggle){
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  reveals.forEach(r => io.observe(r));

  // 3D tilt cards (mousemove)
  const tilts = document.querySelectorAll('.tilt');
  tilts.forEach(el => {
    let raf;
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rx = (y - 0.5) * -8;
      const ry = (x - 0.5) * 10;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
      });
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
  });

  // Smooth scroll for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if(id.length > 1){
        const target = document.querySelector(id);
        if(target){
          e.preventDefault();
          window.scrollTo({top: target.offsetTop - 80, behavior:'smooth'});
        }
      }
    });
  });

  // ----- Appointment form -----
  const apptForm = document.getElementById('apptForm');
  const apptWa = document.getElementById('apptWhatsappBtn');
  const apptNote = document.getElementById('apptNote');
  const PHONE_WA = '38344200757'; // +383 44 200 757
  const EMAIL = 'info@mareiesthetic.com';

  function buildApptMessage(){
    const v = (id) => (document.getElementById(id)?.value || '').trim();
    return {
      name: v('fName'),
      phone: v('fPhone'),
      email: v('fEmail'),
      service: v('fService'),
      date: v('fDate'),
      time: v('fTime'),
      staff: v('fStaff'),
      notes: v('fNotes')
    };
  }
  function validateAppt(d){
    if(!d.name || !d.phone || !d.service || !d.date || !d.time){
      return 'Please fill name, phone, service, date and time.';
    }
    return null;
  }
  function formatApptText(d){
    return [
      `Hello Marei Esthetic — I'd like to book an appointment.`,
      ``,
      `Name: ${d.name}`,
      `Phone: ${d.phone}`,
      d.email ? `Email: ${d.email}` : null,
      `Service: ${d.service}`,
      `Date: ${d.date}`,
      `Time: ${d.time}`,
      d.staff ? `Specialist: ${d.staff}` : null,
      d.notes ? `Notes: ${d.notes}` : null,
      ``,
      `Thank you!`
    ].filter(Boolean).join('\n');
  }
  if(apptWa){
    apptWa.addEventListener('click', () => {
      const d = buildApptMessage();
      const err = validateAppt(d);
      if(err){ apptNote.textContent = err; return; }
      const txt = encodeURIComponent(formatApptText(d));
      window.open(`https://wa.me/${PHONE_WA}?text=${txt}`, '_blank');
      apptNote.textContent = 'Opening WhatsApp…';
    });
  }
  if(apptForm){
    apptForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = buildApptMessage();
      const err = validateAppt(d);
      if(err){ apptNote.textContent = err; return; }
      const subject = encodeURIComponent(`Appointment Request — ${d.service} (${d.date} ${d.time})`);
      const body = encodeURIComponent(formatApptText(d));
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      apptNote.textContent = 'Opening your email client…';
    });
  }

  // ----- Contact form -----
  const cForm = document.getElementById('contactForm');
  const cWa = document.getElementById('contactWhatsappBtn');
  const cNote = document.getElementById('contactNote');
  function buildContactMsg(){
    const v = (id) => (document.getElementById(id)?.value || '').trim();
    return { name:v('cName'), email:v('cEmail'), subject:v('cSubject'), message:v('cMessage') };
  }
  function formatContactText(d){
    return [
      `Hello Marei Esthetic,`,``,
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      `Subject: ${d.subject}`,``,
      `Message:`,
      d.message,``,
      `Thank you!`
    ].join('\n');
  }
  if(cForm){
    cForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = buildContactMsg();
      if(!d.name || !d.email || !d.subject || !d.message){ cNote.textContent='Please fill in all fields.'; return; }
      const subject = encodeURIComponent(d.subject);
      const body = encodeURIComponent(formatContactText(d));
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      cNote.textContent = 'Opening your email client…';
    });
  }
  if(cWa){
    cWa.addEventListener('click', () => {
      const d = buildContactMsg();
      if(!d.name || !d.message){ cNote.textContent='Please add at least your name and message.'; return; }
      const txt = encodeURIComponent(formatContactText(d));
      window.open(`https://wa.me/${PHONE_WA}?text=${txt}`, '_blank');
      cNote.textContent = 'Opening WhatsApp…';
    });
  }

  // Date input minimum = today (for appointment)
  const dateInput = document.getElementById('fDate');
  if(dateInput){
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth()+1).padStart(2,'0');
    const dd = String(today.getDate()).padStart(2,'0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }
})();
