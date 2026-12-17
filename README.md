# Formulario Seguro UI — Diseño, Frontend y Seguridad
🔗 **Demo en vivo:** [https://malecampana.github.io/formulario-seguro-ui/](https://malecampana.github.io/formulario-seguro-ui/)
Proyecto demostrativo de **Malena Campana** (`@malecampana`) que integra **diseño de interfaz**, **desarrollo frontend** y **buenas prácticas de seguridad** en un componente cotidiano: un formulario de contacto con validación clara, accesibilidad y manejo cuidadoso de entradas.

> **Aviso de demostración:** Este proyecto utiliza datos de ejemplo y simula el envío en el navegador con fines demostrativos. En una aplicación real, la validación en frontend siempre debe complementarse con validación, autenticación/protección anti-abuso y sanitización del lado del servidor.

---

### 🎨 Decisiones de Diseño (UI/UX y Accesibilidad)

* **Claridad y jerarquía visual:** Etiquetas visibles asociadas a cada campo (`<label for="...">`), espaciado cómodo y contraste legible.
* **Estados explícitos:** Mensajes de error claros junto al campo afectado y confirmación visible al completar sin errores.
* **Accesibilidad básica:** Navegación por teclado, foco visible (`:focus-visible`) y atributos `aria-live` para anunciar errores de forma comprensible.

---

### 🛡️ Decisiones de Seguridad en Frontend

* **Validación estricta de formato y longitud:** Se comprueban campos obligatorios, formato de correo y límites de caracteres antes de procesar.
* **Inserción segura en el DOM:** Los mensajes se muestran mediante `textContent` (nunca `innerHTML` con texto ingresado por el usuario) para evitar inyección de HTML/scripts en la vista.
* **Recordatorio de defensa en profundidad:** Se documenta explícitamente que el cliente no es una frontera de confianza por sí solo.

---

### 📁 Archivos del proyecto

* [`index.html`](./index.html): Formulario semántico con etiquetas, ayudas y mensajes accesibles.
* [`styles.css`](./styles.css): Maquetación adaptable a móviles y escritorio con estados visuales claros.
* [`app.js`](./app.js): Reglas de validación, control de errores y demostración segura sin envío de datos reales.

---

### 📬 Contacto

* **GitHub:** [@malecampana](https://github.com/malecampana)
