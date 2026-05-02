/*
  ════════════════════════════════════════════════════════════
  INSTRUCCIONES — Pegar este código en Google Apps Script
  ════════════════════════════════════════════════════════════

  1. Ve a https://sheets.google.com y crea una hoja nueva.
     Ponle el nombre que quieras (ej: "Clientes Constanza").

  2. En el menú superior ve a:
       Extensiones → Apps Script

  3. Borra todo el código que aparece y pega este archivo completo.

  4. Haz clic en "Guardar" (ícono de diskette o Ctrl+S).

  5. Haz clic en "Implementar" → "Nueva implementación".
       - Tipo: Aplicación web
       - Ejecutar como: Yo (tu cuenta Google)
       - Quién tiene acceso: Cualquier usuario
     Haz clic en "Implementar" y copia la URL que aparece.

  6. Pega esa URL en js/config.js, en el campo googleSheetsURL.

  ── Para cambiar el correo de notificación ───────────────
  Solo actualiza el campo emailNotificacion en js/config.js.
  No necesitas tocar este archivo ni redesplegar.
  ════════════════════════════════════════════════════════════
*/

function doPost(e) {
  try {
    const datos = JSON.parse(e.postData.contents);
    const hoja  = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Crear encabezados si la hoja está vacía
    if (hoja.getLastRow() === 0) {
      hoja.appendRow([
        "Fecha y hora",
        "Nombre",
        "Correo",
        "Teléfono",
        "Servicio",
        "Objetivo / Mensaje",
        "Origen"
      ]);
      hoja.getRange(1, 1, 1, 7).setFontWeight("bold").setBackground("#f8bbd0");
    }

    // Guardar fila con los datos del cliente
    hoja.appendRow([
      new Date().toLocaleString("es-CL"),
      datos.nombre   || "—",
      datos.correo   || "—",
      datos.telefono || "—",
      datos.servicio || "—",
      datos.objetivo || "—",
      "Web"
    ]);

    // Enviar notificación por email si viene un destinatario
    if (datos.emailNotificacion) {
      const asunto = `📋 Nueva consulta de ${datos.nombre || "cliente"}`;
      const cuerpo =
        `Hola Constanza,\n\n` +
        `Tienes una nueva solicitud desde tu página web:\n\n` +
        `• Nombre:    ${datos.nombre   || "—"}\n` +
        `• Correo:    ${datos.correo   || "—"}\n` +
        `• Teléfono:  ${datos.telefono || "—"}\n` +
        `• Servicio:  ${datos.servicio || "—"}\n` +
        `• Objetivo:  ${datos.objetivo || "—"}\n\n` +
        `Los datos ya fueron guardados en tu hoja de Google Sheets.\n\n` +
        `— Página web Constanza Villagrán`;

      MailApp.sendEmail(datos.emailNotificacion, asunto, cuerpo);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ resultado: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ resultado: "error", detalle: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Respuesta de prueba para verificar que el script está activo
function doGet() {
  return ContentService.createTextOutput("✅ Script activo y funcionando.");
}
