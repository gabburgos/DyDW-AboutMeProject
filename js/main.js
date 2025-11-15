/* js/main.js
   Maneja:
   - Tema persistente (localStorage)
   - Resaltar link activo
   - Validaciones del formulario de contacto
   - Mensaje "Mensaje enviado"
   - Accesibilidad mínima
*/

$(function(){

  /* ===== Tema persistente ===== */
  const THEME_KEY = 'gabriela_theme';
  function applyTheme(t){
    if(t === 'dark') $('html').addClass('dark');
    else $('html').removeClass('dark');
  }
  // aplicar guardado
  let saved = localStorage.getItem(THEME_KEY) || 'light';
  applyTheme(saved);

  // toggle
  $('.theme-toggle').on('click', function(){
    saved = (saved === 'light') ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, saved);
    applyTheme(saved);
    // actualizar aria-pressed
    $(this).attr('aria-pressed', saved === 'dark');
  });

  /* ===== Resaltar nav según ruta ===== */
  (function highlightNav(){
    const path = location.pathname.split('/').pop() || 'index.html';
    $('.nav a').each(function(){
      const href = $(this).attr('href');
      if(href === path || (href === 'index.html' && path === '')) {
        $(this).addClass('active');
      } else {
        $(this).removeClass('active');
      }
    });
  })();

  /* ===== Formulario de contacto ===== */
  $('#contact-form').on('submit', function(e){
    e.preventDefault();

    // obtener valores
    const name = $.trim($('#c-name').val() || '');
    const email = $.trim($('#c-email').val() || '');
    const phone = $.trim($('#c-phone').val() || '');
    const message = $.trim($('#c-message').val() || '');

    // validaciones básicas
    const errors = [];
    if(name.length < 2) errors.push('Ingresá tu nombre (mín. 2 caracteres).');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRe.test(email)) errors.push('Ingresá un email válido.');
    if(message.length < 10) errors.push('El mensaje debe tener al menos 10 caracteres.');

    if(errors.length){
      // mostrar alert accesible (simple)
      alert(errors.join('\\n'));
      return;
    }

    // simular envío (en producción, aquí iría la llamada AJAX)
    $('#form-success').stop(true,true).fadeIn(200);

    setTimeout(function(){
      $('#form-success').fadeOut(400);
      $('#contact-form')[0].reset();
    }, 2400);
  });

  /* ===== Accesibilidad: focus visible para teclas ===== */
  $(window).on('keydown', function(e){
    if(e.key === 'Tab') $('html').addClass('show-focus');
  });

});
