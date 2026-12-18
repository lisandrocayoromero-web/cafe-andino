// Validación de formularios y mensaje de envío (demostrativo)
document.querySelectorAll('.formulario').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add('was-validated');
      return;
    }
    var modal = form.closest('.modal');
    if (modal) { bootstrap.Modal.getInstance(modal).hide(); }
    form.reset();
    form.classList.remove('was-validated');
    var aviso = document.createElement('div');
    aviso.className = 'alert alert-success alert-envio shadow';
    aviso.textContent = '¡Gracias! Recibimos tu solicitud y te contactaremos pronto.';
    document.body.appendChild(aviso);
    setTimeout(function () { aviso.remove(); }, 4000);
  });
});
