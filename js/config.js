/* ──────────────────────────────────────────────
   CONFIGURACIÓN DE LA PÁGINA
   Modifica este archivo para actualizar datos
   de contacto sin tocar el resto del código.
────────────────────────────────────────────── */
const CONFIG = {

  // Número de WhatsApp (solo dígitos, sin + ni espacios)
  whatsapp: "56920173047",

  // Correo donde recibirás notificaciones de cada nuevo cliente.
  // Cuando tengas tu correo definitivo, cámbialo aquí.
  emailNotificacion: "nico.marin@duocuc.cl",

  // URL del Google Apps Script desplegado.
  // Sigue las instrucciones en js/google-apps-script.js para obtenerla.
  googleSheetsURL: "https://script.google.com/macros/s/AKfycby13YG3omg_DNRmOiwpScHHv3FcBjVgJbZkIKS50krmoSRQ0_F8j2lRkmpZmp9Nw2Ja3w/exec",

  // Mensaje de bienvenida al abrir el chat
  mensajeBienvenida: "Hola Constanza! 👋 Me contacto desde tu página web, me gustaría agendar una consulta.",

  // Mensajes por servicio al hacer clic en "Reservar"
  mensajesServicio: {
    "Consulta nutricional":     "Hola! Me interesa agendar una *Consulta nutricional*. ¿Tienes disponibilidad?",
    "Nutrición prenatal":       "Hola! Me interesa el servicio de *Nutrición prenatal*. ¿Tienes disponibilidad?",
    "Salud hormonal femenina":  "Hola! Me interesa el servicio de *Salud hormonal femenina*. ¿Tienes disponibilidad?",
    "Consulta online":          "Hola! Me interesa una *Consulta online*. ¿Tienes disponibilidad?",
    "Plan de alimentación":     "Hola! Me interesa recibir un *Plan de alimentación* personalizado. ¿Tienes disponibilidad?",
    "Nutrición deportiva":      "Hola! Me interesa el servicio de *Nutrición deportiva*. ¿Tienes disponibilidad?",
  },
};
