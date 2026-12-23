/* Medición del sitio: Google Analytics 4, Google Tag Manager y Microsoft Clarity.
   ------------------------------------------------------------------------------
   Para activar, pegar los identificadores aquí (dejar en '' lo que no se use):
     GA_ID      → Google Analytics 4, "ID de medición" (G-XXXXXXXXXX)
     GTM_ID     → Google Tag Manager, "ID del contenedor" (GTM-XXXXXXX)
     CLARITY_ID → Microsoft Clarity, "ID del proyecto" (mapas de calor y grabaciones)
   Sin ningún ID no se carga nada externo y no aparece el aviso de cookies.

   Eventos que envía (marcar whatsapp_click y phone_click como "eventos clave" en GA4):
     whatsapp_click  · ubicacion (botón o sección), asesor, repuesto, marca, pagina
     phone_click     · numero, ubicacion, pagina
     email_click     · pagina
     cotizador_envio · marca, repuesto, escaneo (si usó el lector de tarjeta)
   Cada evento va también al dataLayer ({event: nombre, ...}) para usarlo desde Tag Manager. */
(function(){
  var GA_ID = '';
  var GTM_ID = '';
  var CLARITY_ID = '';

  var CLAVE = 'hk_consentimiento';   // 'si' | 'no'
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  var hayMedicion = !!(GA_ID || GTM_ID || CLARITY_ID);
  var decision = null;
  try { decision = localStorage.getItem(CLAVE); } catch(e){}

  /* Modo de consentimiento de Google: sin aceptación no se guardan cookies;
     GA4 recibe solo señales anónimas (sin cookies) que luego modela. */
  gtag('consent', 'default', {
    ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied',
    analytics_storage: decision === 'si' ? 'granted' : 'denied',
    wait_for_update: 500
  });

  function cargar(src){ var s=document.createElement('script'); s.async=true; s.src=src; document.head.appendChild(s); }

  if (GA_ID){
    cargar('https://www.googletagmanager.com/gtag/js?id=' + GA_ID);
    gtag('js', new Date());
    gtag('config', GA_ID);
  }
  if (GTM_ID){
    dataLayer.push({'gtm.start': new Date().getTime(), event:'gtm.js'});
    cargar('https://www.googletagmanager.com/gtm.js?id=' + GTM_ID);
  }
  function cargarClarity(){
    if (!CLARITY_ID || window.clarity) return;
    window.clarity = function(){ (window.clarity.q = window.clarity.q || []).push(arguments); };
    cargar('https://www.clarity.ms/tag/' + CLARITY_ID);
  }
  if (decision === 'si') cargarClarity();

  function decidir(valor){
    try { localStorage.setItem(CLAVE, valor); } catch(e){}
    if (valor === 'si'){
      gtag('consent', 'update', { analytics_storage:'granted' });
      cargarClarity();
    }
    var aviso = document.getElementById('avisoCookies');
    if (aviso) aviso.remove();
  }

  function mostrarAviso(){
    if (!hayMedicion || decision) return;
    var base = document.documentElement.getAttribute('data-base') || '';
    var d = document.createElement('div');
    d.className = 'cookie-note'; d.id = 'avisoCookies'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','Aviso de cookies');
    d.innerHTML = '<p>Usamos cookies de medición para saber qué partes del sitio sirven y mejorar la atención. No vendemos tus datos. <a href="' + base + 'politica-de-datos.html">Más información</a></p>' +
      '<div class="actions"><button type="button" class="btn btn-blue btn-sm" data-c="si">Aceptar</button><button type="button" class="btn btn-line btn-sm" data-c="no">Solo las necesarias</button></div>';
    d.addEventListener('click', function(e){ var b = e.target.closest('button[data-c]'); if (b) decidir(b.dataset.c); });
    document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mostrarAviso); else mostrarAviso();

  /* Registro de eventos: GA4 (gtag) + dataLayer (Tag Manager). */
  window.hkTrack = function(nombre, datos){
    datos = datos || {};
    datos.pagina = datos.pagina || location.pathname;
    if (GA_ID) gtag('event', nombre, datos);
    var o = { event: nombre }; for (var k in datos) o[k] = datos[k];
    dataLayer.push(o);
  };

  var ASESORES = { '573136697880':'Mauricio', '573011295735':'Dario', '573147353020':'Gabriel' };

  /* Todo clic a WhatsApp, teléfono o correo cuenta como contacto. */
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var zona = a.closest('section,header,footer,.mobile-bar,.topbar');
    var ubicacion = a.dataset.wa || (zona && (zona.id || zona.className.split(' ')[0])) || 'pagina';
    var m = href.match(/wa\.me\/(\d+)/);
    if (m){
      hkTrack('whatsapp_click', { ubicacion: ubicacion, asesor: ASESORES[m[1]] || m[1], repuesto: a.dataset.item || '' });
    } else if (href.indexOf('tel:') === 0){
      hkTrack('phone_click', { numero: href.slice(4), ubicacion: ubicacion });
    }
  });
})();
