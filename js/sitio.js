/* Comportamiento común de las páginas: enlaces de WhatsApp prellenados, correo oculto y cotizador. */
(function(){
  var WA = 'https://wa.me/573136697880?text=';

  /* Cada repuesto o modelo del catálogo abre WhatsApp con el mensaje ya escrito. */
  document.querySelectorAll('a[data-item]').forEach(function(a){
    a.href = WA + encodeURIComponent('Hola, quiero cotizar ' + a.dataset.item + '. Marca, modelo y año de mi carro: ');
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* El correo no aparece completo en el HTML (evita spam de robots): se arma al tocar el enlace. */
  document.querySelectorAll('.js-correo').forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      if (window.hkTrack) hkTrack('email_click', {});
      window.location.href = 'mailto:' + a.dataset.u + '@' + a.dataset.d + '?subject=' + encodeURIComponent('Cotización de repuesto');
    });
  });

  /* Cotizador: arma el mensaje con los datos del carro y abre WhatsApp. */
  var form = document.getElementById('finderForm');
  if (!form) return;
  var marcaSel = document.getElementById('finderMarca');
  var modeloIn = document.getElementById('finderModelo');
  marcaSel.addEventListener('change', function(){
    modeloIn.placeholder = marcaSel.value === 'Otra marca' ? 'Ej: Mazda 3' : 'Ej: Tucson';
  });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var valor = function(id){ return document.getElementById(id).value.trim(); };
    var marca = marcaSel.value, modelo = modeloIn.value.trim(), repuesto = valor('finderRepuesto');
    var caja = valor('finderCaja'), anio = valor('finderAnio');
    var vin = valor('finderVin').toUpperCase(), motor = valor('finderMotor').toUpperCase();
    var cc = valor('finderCilindraje'), combustible = valor('finderCombustible');

    var lines = ['Hola, quiero cotizar un repuesto:', '• Marca: ' + marca];
    if (modelo) lines.push('• Línea: ' + modelo);
    if (anio) lines.push('• Año del modelo: ' + anio);
    if (caja) lines.push('• Transmisión: ' + caja);
    if (cc) lines.push('• Cilindraje: ' + cc + ' cc');
    if (combustible) lines.push('• Combustible: ' + combustible);
    if (vin) lines.push('• VIN/Chasis: ' + vin);
    if (motor) lines.push('• Número de motor: ' + motor);
    if (repuesto) lines.push('• Repuesto: ' + repuesto);

    if (window.hkTrack){
      var escaneo = form.dataset.scanned === '1' ? 'si' : 'no';
      hkTrack('cotizador_envio', { marca: marca, repuesto: repuesto, escaneo: escaneo });
      hkTrack('whatsapp_click', { ubicacion: 'cotizador', asesor: 'Mauricio', marca: marca, repuesto: repuesto });
    }
    window.open(WA + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
})();
