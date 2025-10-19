document.addEventListener('DOMContentLoaded', ()=> {
  const nameEl = document.getElementById('name');
  const lugarEl = document.getElementById('lugar');
  const fechaEl = document.getElementById('fecha');
  nameEl.textContent = PROJECT.name;
  lugarEl.textContent = PROJECT.lugar;
  fechaEl.textContent = PROJECT.fecha;

  const carousel = document.getElementById('carousel');
  let index = 0;
  const imgs = PROJECT.images;

  function renderImage(i){
    carousel.innerHTML = '';
    const img = document.createElement('img');
    img.src = imgs[i];
    img.alt = `Decoración ${i+1}`;
    carousel.appendChild(img);
  }
  renderImage(index);

  document.getElementById('prev').addEventListener('click', ()=> {
    index = (index - 1 + imgs.length) % imgs.length;
    renderImage(index);
  });
  document.getElementById('next').addEventListener('click', ()=> {
    index = (index + 1) % imgs.length;
    renderImage(index);
  });

  document.getElementById('toggleTheme').addEventListener('click', ()=> {
    document.body.classList.toggle('theme-dark');
  });

  const form = document.getElementById('rsvpForm');
  const respuesta = document.getElementById('respuesta');
  const confirmList = document.getElementById('confirmList');

  function loadConfirmaciones(){
    const data = JSON.parse(localStorage.getItem('confirmaciones_delfina') || '[]');
    confirmList.innerHTML = '';
    data.forEach((c) => {
      const li = document.createElement('li');
      li.textContent = `${c.nombre} — ${c.asiste} — ${c.telefono || 'sin teléfono'}`;
      confirmList.appendChild(li);
    });
  }
  loadConfirmaciones();

  form.addEventListener('submit', (e)=> {
    e.preventDefault();
    const nombre = document.getElementById('inputNombre').value.trim();
    const telefono = document.getElementById('inputTelefono').value.trim();
    const asiste = document.getElementById('inputAsiste').value;
    const mensaje = document.getElementById('inputMensaje').value.trim();

    if(!nombre){ alert('Por favor ingresá tu nombre.'); return; }

    const nueva = {nombre, telefono, asiste, mensaje, fecha: new Date().toISOString()};
    const existentes = JSON.parse(localStorage.getItem('confirmaciones_delfina') || '[]');
    existentes.push(nueva);
    localStorage.setItem('confirmaciones_delfina', JSON.stringify(existentes));

    respuesta.style.display = 'block';
    respuesta.textContent = `¡Gracias ${nombre}! Tu respuesta fue guardada: "${asiste}".`;
    form.reset();
    loadConfirmaciones();
  });

  document.querySelector('.card-preview h1').addEventListener('click', ()=>{
    alert('¡Feliz 15, Delfina! 🎉');
  });
});
