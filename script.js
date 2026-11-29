const boton = document.getElementById('saludo');
if (boton) {
  boton.addEventListener('click', () => {
    document.getElementById('mensaje').textContent = '¡Gracias por visitar el catálogo!';
  });
}
