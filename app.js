const btnMenu = document.getElementById('btn-menu');
const mobileDrawer = document.getElementById('mobile-drawer');

btnMenu.addEventListener('click', () => {
  mobileDrawer.classList.toggle('open');
});

const listaEventosEl = document.getElementById('lista-eventos');
let eventos = [];

async function cargarEventos() {
  const guardados = localStorage.getItem('la_esquina_eventos_v3');
  if (guardados) {
    eventos = JSON.parse(guardados);
    renderizarEventos();
  } else {
    try {
      const respuesta = await fetch('eventos.json');
      eventos = await respuesta.json();
      localStorage.setItem('la_esquina_eventos_v3', JSON.stringify(eventos));
      renderizarEventos();
    } catch (error) {
      console.error('Error cargando eventos.json:', error);
    }
  }
}

function renderizarEventos() {
  listaEventosEl.innerHTML = '';

  eventos.forEach((ev) => {
    const card = document.createElement('article');
    card.className = 'event-card-visual';
    card.style.cursor = 'pointer';
    card.onclick = () => location.href = `evento.html?id=${ev.id}`;

    card.innerHTML = `
      <div class="event-img-wrapper">
        <img src="${ev.imagen}" alt="${ev.titulo}" />
      </div>

      <div class="event-info-bar">
        <h3>${ev.titulo}</h3>
        <div class="event-location-row">
          <span class="material-symbols-outlined">location_on</span>
          <span>${ev.lugar} | ${ev.fecha}, ${ev.hora}</span>
        </div>
      </div>
    `;

    listaEventosEl.appendChild(card);
  });
}

cargarEventos();

// footer
const formAlerta = document.getElementById('form-alerta');
const alertaFeedback = document.getElementById('alerta-feedback');

if (formAlerta) {
  formAlerta.addEventListener('submit', (e) => {
    e.preventDefault();
    alertaFeedback.classList.remove('hidden');
    formAlerta.reset();
    setTimeout(() => {
      alertaFeedback.classList.add('hidden');
    }, 4000);
  });
}