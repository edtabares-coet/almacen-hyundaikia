# Contexto del proyecto — Sitio web Almacén HyundaiKia S.A.S

## La necesidad (en una frase)

**Atraer compradores y vender repuestos para carros, principalmente HYUNDAI y KIA.**
Hyundai y Kia son las marcas principales (especialidad y nombre del almacén), pero **también se venden repuestos de otras marcas**: el sitio no debe dar a entender que solo atienden Hyundai/Kia.
Cada decisión del sitio se mide contra esto: ¿trae más búsquedas orgánicas o más conversaciones de WhatsApp que terminan en venta?

## El negocio

- **Razón social:** ALMACEN HYUNDAIKIA S.A.S — NIT 900.690.717-6
- **Desde:** 10 de enero de 2014 (12+ años en el mercado). Microempresa, punto de venta único.
- **Actividad:** comercio de autopartes y accesorios (CIIU G4530).
- **Dirección:** Av. Palacé #38-115, La Candelaria, Medellín (en registros oficiales figura como Carrera 50 #38-115 — es la misma vía; usar **una sola forma** en web, Google Maps y directorios).
- **Contacto:** PBX 604 444 1961 · hyundaikia@outlook.com · Cel/WhatsApp de ventas 313 669 7880 (el 310 830 7228 ya no se usa en el sitio).
- **WhatsApp de ventas (nov-2026):** el cotizador y todos los botones de WhatsApp van a **Mauricio, 313 669 7880**. En Ubicación se listan los asesores: Mauricio 313 669 7880 · Dario 301 129 5735 · Gabriel 314 735 3020 (solo nombres, sin apellidos, por decisión del cliente).
- **Horario:** L–V 8:00–18:00 · Sáb 8:00–14:00
- **Cobertura:** venta en mostrador + domicilios en Medellín y Valle de Aburrá.

## Clientes objetivo

1. **Talleres mecánicos** del Valle de Aburrá (compra recurrente, volumen).
2. **Dueños de Hyundai / Kia** que buscan un repuesto puntual en Google desde el celular.

Ambos terminan la compra por **WhatsApp**: piden referencia, modelo/año (idealmente VIN), y se les confirma disponibilidad y precio.

## Productos

Especialidad en repuestos originales Hyundai y Kia, y venta de repuestos para otras marcas bajo pedido/consulta: motor y sincronización (kits, correas, bujías), suspensión y rodamiento (amortiguadores, bocines, bujes), eléctrico e iluminación (luces, exploradoras, espejos, módulos), baterías.
Modelos con más demanda a priorizar en contenido: Tucson / IX35, Santa Fe, Accent, i10, Staria, Picanto, Rio, Cerato, Sportage, Sorento, Soul.

## Objetivos del sitio

- **Crecimiento orgánico:** aparecer en Google para "repuestos Hyundai Medellín", "repuestos Kia Medellín" y búsquedas por modelo + repuesto (prioridad); en segundo plano, "repuestos para carros Medellín / La Candelaria / Palacé" para captar otras marcas.
- **Otras marcas:** incluir en el sitio un mensaje y CTA tipo "¿Tu carro es de otra marca? Escríbenos y te lo conseguimos" (el buscador de WhatsApp debe permitir "Otra marca").
- **Conversión a WhatsApp:** todo CTA lleva a `wa.me/573136697880` (Mauricio) con mensaje prellenado (marca, modelo/año, repuesto).
- **Medición:** cada clic a WhatsApp debe registrarse como evento en Analytics.

## Competencia

- **Almacén Hyunkia** (almacenhyunkia.com, Cra 43A #19A-87, WhatsApp 314 623 5701): nombre muy parecido — riesgo de confusión; diferenciarse con NIT, dirección en Palacé y "desde 2014". Su SEO es de baja calidad (keyword stuffing, una sola página), pero nombra modelos concretos.
- **C3 Care Car Center:** domina Google con muchos artículos de blog sobre repuestos Hyundai/Kia en Medellín.
- Concesionarios oficiales (Car Hyundai, Kia Medellín) para repuesto de concesionario.

## Estado técnico

- **Producción (26-nov-2026): https://almacenhyundaikia.com.co** — GitHub Pages (repo `edtabares-coet/almacen-hyundaikia`, rama `main`, raíz, archivo `CNAME`). La URL vieja de github.io y `www` redirigen (301) al dominio; HTTPS forzado (Let's Encrypt).
- DNS en Cloudflare (cuenta de Ed), **solo DNS / nube gris** por decisión: con proxy, la renovación del certificado de GitHub puede fallar. Registros: 4 A + 4 AAAA de GitHub Pages, CNAME `www`, TXT de verificación de GitHub (dominio verificado en la cuenta), SPF/DMARC/DKIM nulos (el dominio no envía correo), CAA.
- `_config.yml` excluye del sitio publicado `CLAUDE.md`, `README.md` y `assets/` (el repo sigue siendo público).
- Seguridad en la página: CSP y Referrer-Policy por `<meta>`; correo oculto (se arma al tocar el enlace); SRI en Tesseract.js.
- `index.html` (una página, ~35 KB) + imágenes optimizadas en `img/`; `assets/` guarda las imágenes fuente en alta resolución.
- Hecho (Paso 1, nov-2026): `<head>` real con viewport, título, description, canonical y Open Graph; favicon; `sitemap.xml` y `robots.txt`; botón flotante de WhatsApp; opción "Otra marca" en el buscador; eventos `whatsapp_click` / `phone_click`.
- Pendiente:
  - **Analytics:** el código está listo pero inactivo hasta poner el ID de GA4 en la variable `GA_ID` de `index.html`.
  - Sitio web en la ficha de Google (guía para el dueño en `_privado/guia-ficha-google.md`).
- DNSSEC habilitado en Cloudflare el 26-nov-2026 (dominio comprado en Cloudflare Registrar, que publica el DS solo). Comprobar que el DS aparezca en el registro .com.co y que los resolvers validen (bandera AD).
- Search Console (propiedad de dominio, TXT `google-site-verification`) y Bing Webmaster (CNAME de verificación) configurados el 26-nov-2026, con sitemap enviado e indexación solicitada. No borrar esos registros DNS.
  - Revisión legal de `politica-de-datos.html` (borrador conforme a Ley 1581/2012 y Decreto 1377/2013) y banner de cookies si se activa GA4.
- Lector de tarjeta y política de tratamiento de datos en producción (26-nov-2026); se eliminó la copia `/prueba/`.
  - Convertir imágenes a WebP (no hay herramienta instalada en el equipo).
- Rediseño (nov-2026): página corta orientada a conversión — topbar con dirección/horario, cotizador en el hero, catálogo con cada repuesto como chip que abre WhatsApp prellenado, banda "12+ años · Distribuidores autorizados · Asesoría · Domicilios", CTA "otra marca", mapa, barra fija WhatsApp/Llamar en móvil.
- Escáner de tarjeta de propiedad (nov-2026, `js/tarjeta-ocr.js`): OCR en el navegador con Tesseract.js 5.1.1 (CDN jsdelivr, se carga solo al tocar "Escanear"). Extrae marca, línea, año del modelo, cilindraje, combustible, VIN/chasis y número de motor y llena el cotizador; el cliente revisa y edita antes de enviar.
  - **Privacidad:** la foto nunca sale del dispositivo; no se leen ni envían propietario, cédula ni placa.
  - La licencia de tránsito **no trae transmisión**: solo se detecta si la línea incluye AT/MT; si no, el cliente la elige.
  - El OCR puede confundir caracteres del VIN (8↔S, 0↔O): por eso se pide verificarlo. `HKTarjeta.parse(texto)` permite probar el análisis con texto.
- Decisiones del cliente: no mostrar "1 punto de venta" ni conteos de marcas/categorías.
- Actualización (rama `actualizacion-dic-2026`, preparada 22-dic-2026 a partir de la vista previa `/prueba/` del 27-nov con los ajustes del cliente): colores oficiales de las marcas (Hyundai Blue #002C5F y azul eléctrico #3860BE; Kia Midnight Black #05141F y grises #697279 / #CDD0D2) en lugar del rojo; marca "Almacén / HYUNDAI y KIA"; "originales y homologados"; "Distribución y comercialización de repuestos" en lugar de "Distribuidores autorizados"; mensaje "¿No lo tenemos? Te ayudamos a conseguirlo en todo el país" con nueva pregunta frecuente; crédito "Sitio web desarrollado por CoET S.A.S" en el pie. Se publica al unir la rama a `main`.

## Rediseño (rama `rediseno-dic-2026`, 23-dic-2026, sin publicar)

Pedido de Ed: diseño más natural (que no se vea hecho con IA), mejor SEO y medición de contactos.
- Estilos en `css/sitio.css` (compartido); scripts en `js/sitio.js` (cotizador, enlaces prellenados, correo) y `js/medicion.js` (medición). Sin estilos ni scripts en línea en las páginas nuevas.
- Diseño: fondo azul Hyundai plano en la portada (sin degradados), bordes rectos, sin etiquetas en monoespaciado, sin emojis ni "píldoras"; catálogo como lista de texto; sección "El almacén" con la historia desde 2014. Se quitaron de la página las fotos generadas por IA (tenían letreros deformes): **faltan fotos reales** de la fachada, el mostrador, la estantería y el equipo.
- SEO: páginas `/repuestos-hyundai/` y `/repuestos-kia/` (títulos, descripciones, migas de pan, FAQ con schema), enlazadas desde el inicio y en `sitemap.xml`. Después de publicar, pedir indexación de las dos páginas en Search Console.
- Medición: `js/medicion.js` tiene `GA_ID`, `GTM_ID` y `CLARITY_ID` vacíos. Con un ID aparece un aviso de cookies (modo de consentimiento de Google: sin aceptación no hay cookies). Eventos: `whatsapp_click` (ubicacion, asesor, repuesto, marca, pagina), `phone_click`, `email_click`, `cotizador_envio`; también van al dataLayer para Tag Manager. En GA4, marcar `whatsapp_click` y `phone_click` como eventos clave y registrar `ubicacion` y `asesor` como dimensiones personalizadas.
- La política de datos (sección 10) ya describe las cookies de medición; sigue pendiente su revisión legal.

## Palabras clave de producto (deben verse en el sitio)

- **Motor y sincronización:** partes internas de motor, bujías, kits de sincronización, correas.
- **Suspensión y rodamiento:** componentes de suspensión, amortiguadores, bocinas.
- **Eléctrico e iluminación:** partes eléctricas, luces principales, exploradoras, espejos.
- **Baterías:** baterías de arranque, bornes y terminales, instalación en tienda.

## Ficha de Google (Google Business Profile)

- Nombre en Maps: "HYUNDAIKIA SAS" · categoría "Tienda de repuestos para automóviles" · 4,5 ★ (33 reseñas, oct-2026).
- Enlace estable: https://www.google.com/maps?cid=13270207349620666020 (usado en el sitio y en el schema).
- **No está reclamada** (aparece "Reclamar esta empresa"): el dueño debe reclamarla con su cuenta de Google.
- Su sitio web apunta a `tarjetainfo.com` (tercero) y su teléfono es el PBX; cambiar a la URL del sitio y agregar WhatsApp.
- Horario coincide con el sitio. Si cambia la calificación, actualizar el chip "4,5 en Google" del hero.

## Hoja de ruta

1. **Base técnica:** `<head>` real, viewport, botón flotante WhatsApp, Analytics con evento de clic, imágenes como archivos WebP, sitemap/robots.
2. **SEO local:** Perfil de Empresa en Google (categoría, fotos, horario, reseñas de talleres), dominio propio, directorios con NAP idéntico.
3. **Contenido:** una página por modelo y por categoría de repuesto, cada una con CTA de WhatsApp prellenado; FAQ con schema.
4. **WhatsApp Business:** catálogo, respuestas rápidas, pedir VIN para cotizar.

## Convenciones

- Idioma del sitio y de la documentación: español (Colombia).
- Mantener el sitio estático y sin dependencias de build (solo Google Fonts, y Tesseract.js bajo demanda para el escáner).
- No publicar en el repo información financiera, de socios ni el informe comercial de la empresa (el repo es público).
- Cambios en ramas; `main` es lo que publica GitHub Pages.
