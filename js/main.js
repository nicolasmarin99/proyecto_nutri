// Inicializar animaciones
AOS.init({ once: true, offset: 80 });

// Sombra navbar al hacer scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

/* ── Helpers WhatsApp ───────────────────────────────────── */
function abrirWhatsApp(mensaje) {
  const texto = encodeURIComponent(mensaje || CONFIG.mensajeBienvenida);
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${texto}`, '_blank');
}

/* ── Botón "Quiero empezar ahora" del banner CTA → WhatsApp */
document.querySelectorAll('.btn-white').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    abrirWhatsApp(CONFIG.mensajeBienvenida);
  });
});

/* ── Botones .btn-primary que dicen "Agenda" → scroll al formulario */
document.querySelectorAll('.btn-primary, .nav-cta').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
  });
});

/* ── Botones "Reservar" de cada servicio ────────────────── */
document.querySelectorAll('.service-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const titulo = link.closest('.service-card').querySelector('.service-title').textContent.trim();
    const mensaje = CONFIG.mensajesServicio[titulo] || CONFIG.mensajeBienvenida;
    abrirWhatsApp(mensaje);
  });
});

/* ── Formulario → Google Sheets + WhatsApp ──────────────── */
document.querySelector('.form-submit').addEventListener('click', function(e) {
  e.preventDefault();

  const form     = this.closest('.contact-form');
  const nombre   = form.querySelector('input[type="text"]').value.trim();
  const correo   = form.querySelector('input[type="email"]').value.trim();
  const tel      = form.querySelector('input[type="tel"]').value.trim();
  const servicio = form.querySelector('select').value;
  const objetivo = form.querySelector('textarea').value.trim();

  if (!nombre) {
    mostrarError(this, 'Por favor ingresa tu nombre');
    return;
  }

  const datos = { nombre, correo, telefono: tel, servicio, objetivo, emailNotificacion: CONFIG.emailNotificacion };

  this.textContent = 'Enviando...';
  this.disabled = true;

  // 1. Guardar en Google Sheets (si la URL está configurada)
  const guardarEnSheets = CONFIG.googleSheetsURL
    ? fetch(CONFIG.googleSheetsURL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      })
    : Promise.resolve();

  // 2. Abrir WhatsApp con los datos del cliente
  const msgWsp =
    `Hola Constanza! 👋 Te escribo desde tu página web.\n\n` +
    `*Nombre:* ${nombre}\n` +
    `*Correo:* ${correo || '—'}\n` +
    `*Teléfono:* ${tel || '—'}\n` +
    `*Servicio:* ${servicio || '—'}\n` +
    `*Objetivo:* ${objetivo || '—'}`;

  guardarEnSheets
    .then(() => {
      this.textContent = '✓ ¡Enviado con éxito!';
      this.style.background = 'linear-gradient(135deg, #43a047, #2e7d32)';
      abrirWhatsApp(msgWsp);
      form.reset();
    })
    .catch(() => {
      // Si Sheets falla igual abrimos WhatsApp para no perder el contacto
      abrirWhatsApp(msgWsp);
    })
    .finally(() => {
      setTimeout(() => {
        this.textContent = 'Enviar solicitud →';
        this.style.background = '';
        this.disabled = false;
      }, 3000);
    });
});

/* ── Botón flotante de WhatsApp ─────────────────────────── */
const waFloat = document.querySelector('.whatsapp-float');
if (waFloat) {
  waFloat.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensajeBienvenida)}`;
}

/* ── Helper feedback de error ───────────────────────────── */
function mostrarError(btn, msg) {
  btn.textContent = msg;
  btn.style.background = 'linear-gradient(135deg, #e53935, #b71c1c)';
  setTimeout(() => {
    btn.textContent = 'Enviar solicitud →';
    btn.style.background = '';
  }, 2500);
}
