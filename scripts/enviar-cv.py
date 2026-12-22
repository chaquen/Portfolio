"""Envía por Gmail la hoja de vida generada, como adjunto, al correo de su dueño.

Lee CV_CONTACTO (teléfono|correo|ciudad) y GMAIL_CLAVE_APP (contraseña de aplicación).
El correo es a la vez remitente y destinatario. Lo usa .github/workflows/cv.yml.
"""
import os
import smtplib
import sys
from email.message import EmailMessage
from pathlib import Path

correo = os.environ["CV_CONTACTO"].split("|")[1].strip()
clave = os.environ["GMAIL_CLAVE_APP"].replace(" ", "").strip()
# GitHub oculta este valor en los registros, que son públicos.
print(f"::add-mask::{correo}")

archivos = list((Path(__file__).parent.parent / "cv").glob("*.pdf"))
if len(archivos) != 1:
    sys.exit(f"enviar-cv: se esperaba 1 PDF y hay {len(archivos)}.")
pdf = archivos[0]

mensaje = EmailMessage()
mensaje["From"] = mensaje["To"] = correo
mensaje["Subject"] = f"Hoja de vida nueva: {pdf.stem.rsplit('_', 1)[-1]}"
mensaje.set_content(
    "El portafolio cambió y se generó esta versión de la hoja de vida.\n"
    "Léela antes de enviarla y archívala en Google Drive.\n"
)
mensaje.add_attachment(pdf.read_bytes(), maintype="application", subtype="pdf", filename=pdf.name)

try:
    with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=30) as smtp:
        smtp.login(correo, clave)
        smtp.send_message(mensaje)
except smtplib.SMTPAuthenticationError:
    sys.exit("enviar-cv: Gmail rechazó la contraseña de aplicación. Crea otra y actualiza GMAIL_CLAVE_APP.")
print(f"enviar-cv: {pdf.name} enviado")
