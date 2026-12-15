# Google Business Profile — Checklist de optimización

Guía reutilizable para optimizar el perfil de Google de cualquier negocio (empezando por juanra software).

## Cómo ordena Google los perfiles en el mapa

Google usa 3 factores. Todo lo de esta lista mejora alguno de ellos:

| Factor | Qué significa | Se mejora con |
|---|---|---|
| **Relevancia** | Qué tan bien coincide el perfil con lo que buscan | Categorías, servicios, descripción, web |
| **Distancia** | Qué tan cerca está el negocio de quien busca | No se controla; solo definir bien la ubicación o el área de servicio |
| **Prominencia** | Qué tan conocido y confiable parece el negocio | Reseñas, fotos, actividad, menciones en otros sitios |

---

## 1. Requisitos básicos (sin esto, nada más sirve)

- [ ] **Perfil verificado.** Sin verificar, Google casi no lo muestra.
- [ ] **Nombre real del negocio, sin palabras clave.** Ejemplo: `juanra software`, no `juanra software | diseño paginas web`. Agregar keywords va contra las normas y es causa común de suspensión; además, un competidor puede reportarlo.
- [ ] **Mismo nombre, teléfono y dirección/zona (NAP)** en perfil, web, JSON-LD, WhatsApp y redes. Google compara los datos; si no coinciden, desconfía.
- [ ] **Categoría principal** correcta. Es el factor de relevancia que más pesa.
- [ ] **Tipo de negocio** definido:
  - Con local físico → dirección visible.
  - Sin local físico → ocultar la dirección y definir el **área de servicio** (ciudad y distritos).
- [ ] **Horario** real, igual que en la web. "Abierto ahora" ayuda en las búsquedas.

## 2. Relevancia (que Google entienda qué hace el negocio)

- [ ] **Categorías secundarias:** todas las que apliquen de verdad.
- [ ] **Servicios:** uno por servicio, con descripción de hasta **300 caracteres** que incluya qué incluye, plazo y ciudad.
  - Precio: "A partir de" si hay un mínimo claro; "Sin precio" si depende del proyecto.
- [ ] **Productos:** con foto, precio "desde" y botón a WhatsApp o "Más info".
- [ ] **Descripción:** hasta **750 caracteres**, con qué hace, para quién, dónde y una llamada a la acción. Aquí sí van palabras clave, de forma natural.
- [ ] **Medición:** revisar el panel **Rendimiento** del perfil cada mes. Opcional: Google Analytics 4 si el cliente quiere ver qué hacen las visitas en la web (sin Analytics el UTM no se registra, pero no molesta).
- [ ] **Sitio web con UTM** para medirlo en Analytics (es el mismo campo "Sitio web", solo se agrega la etiqueta al final):
  `https://dominio.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`
- [ ] **Botón de reserva o cotización:** enlace `wa.me` con mensaje predefinido:
  `https://wa.me/51XXXXXXXXX?text=Hola%2C%20te%20encontr%C3%A9%20en%20Google%20y%20quiero%20cotizar`
  Si Google lo rechaza, usar la URL de la web con UTM.
- [ ] **Atributos:** atención online, presupuesto gratuito, citas online, etc. (los que apliquen).
- [ ] **Fecha de apertura** real.
- [ ] **Redes sociales** vinculadas.

## 3. Prominencia (que Google confíe)

### Reseñas (el factor que más pesa en el mapa)
- [ ] Meta: **10 reseñas el primer mes**, luego **2–4 por mes**.
- [ ] Pedirlas con el enlace de **"Solicitar opiniones"** y un **QR** impreso o digital.
- [ ] Pedir que mencionen el servicio y la ciudad. Ejemplo: "me hizo la web de mi restaurante en Lima".
- [ ] **Responder todas en menos de 48 h**, mencionando el servicio y el distrito de forma natural.
- [ ] Nunca comprarlas ni escribirlas uno mismo: Google las elimina y puede suspender el perfil.

Mensaje para WhatsApp:
```
¡Hola [nombre]! Gracias por confiar en mí para tu [página web / menú / sistema] 🙌
¿Me ayudarías con una reseña en Google? Me toma 1 minuto y me ayuda muchísimo:
[link de reseña]
Si puedes, cuenta qué te hice y cómo te fue. ¡Gracias!
```

### Fotos
- [ ] **Logo** cuadrado (720×720) y **portada** (1080×608).
- [ ] **10–20 fotos al inicio:** trabajos, local o equipo, y el dueño trabajando.
- [ ] Luego **2–4 fotos por mes**.
- [ ] Nombrar los archivos antes de subir: `pagina-web-restaurante-lima.jpg`.

### Actividad
- [ ] **1 publicación por semana**, siempre con foto y botón. Ideas:
  - Trabajo o proyecto entregado
  - Oferta o promoción
  - Consejo útil
  - Antes y después

### Menciones en otros sitios
- [ ] Mismo nombre y teléfono en **Facebook, Instagram, TikTok, Bing Places y Apple Business Connect**.

## 4. Conexión con la web

- [ ] **JSON-LD** en la web con los mismos datos del perfil:
  - Tipo `LocalBusiness` o su subtipo.
  - `name`, `telephone`, `address` y `areaServed`.
  - `openingHoursSpecification` y `hasMap` (enlace `cid` del perfil).
  - Sin local físico: **no** poner `geo` ni `streetAddress`.
- [ ] **Título y H1** de la web con la búsqueda principal y la ciudad. Ejemplo: "Diseño de páginas web en Lima".
- [ ] **Enlace al perfil de Google** en el footer de la web.
- [ ] **Google Search Console:** verificar el dominio, enviar `sitemap-index.xml` y solicitar la indexación de la portada.

## 5. Hábito mensual (≈15 min/semana)

- [ ] **Cada semana:** 1 publicación y 1–2 fotos.
- [ ] **Tras cada venta o entrega:** pedir la reseña.
- [ ] **Siempre:** responder reseñas en menos de 48 h.
- [ ] **Fin de mes:** revisar **Rendimiento** (búsquedas, llamadas, clics a web y WhatsApp) y ajustar servicios y publicaciones.

---

## Proceso para clientes

1. **Auditar** con esta checklist. Casi siempre fallan el nombre, el teléfono o las reseñas.
2. **Corregir lo básico** y cargar servicios, fotos y descripción. Es un trabajo único y se cobra como "optimización de perfil".
3. **Entregar el sistema de reseñas:** enlace, QR y mensaje de WhatsApp listo.
4. **Conectar el perfil con su web:** mismos datos y JSON-LD.
5. **Opcional, como servicio mensual:** publicaciones semanales y respuestas a reseñas.

---

## Estado: juanra software

| Punto | Estado |
|---|---|
| Verificado | ✅ |
| Nombre sin keywords | ✅ `juanra software` |
| Teléfono web y JSON-LD | ✅ +51 956 402 456; verificar que coincida con el perfil |
| Categoría principal | ✅ Diseñador web |
| Categorías secundarias | ✅ Compañía de software |
| Servicios con descripción | ✅ Páginas web (desde S/ 500), software y apps (desde S/ 1,200) |
| Productos | 🟡 Pendiente (textos en `google-business-profile.md`, sección 4) |
| Horario | ✅ |
| Área de servicio | ✅ Lima |
| Botón de cotización / reservas (wa.me) | ✅ |
| Sitio web con UTM | ✅ |
| Medición | ✅ Panel Rendimiento del perfil (sin Analytics) |
| Reseñas | 🔴 0 |
| Fotos | 🟡 Solo portada |
| Publicaciones | 🟡 Pendiente |
| JSON-LD en la web | ✅ |
| Título/H1 con keywords | ✅ |
| Search Console + sitemap | ✅ Sitemap enviado |
