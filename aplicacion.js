const buscar = document.getElementById('buscar');
const categoria = document.getElementById('categoria');
const tarjetas = document.getElementById('tarjetas');
const ficha = document.getElementById('ficha');

// Cargar las categorías en el selector.
for (const nombre of categorias) {
    const opcion = document.createElement('option');
    opcion.value = nombre;
    opcion.textContent = nombre;
    categoria.appendChild(opcion);
}

function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function mostrarCatalogo() {
    tarjetas.innerHTML = '';
    let total = 0;
    const palabra = normalizar(buscar.value.trim());
    for (const sim of simuladores) {
        const texto = normalizar(sim.nombre + ' ' + sim.descripcion + ' ' + sim.aplicacion + ' ' + sim.categorias.join(' '));
        if (palabra && !texto.includes(palabra)) continue;
        if (categoria.value && !sim.categorias.includes(categoria.value)) continue;
        const tarjeta = document.createElement('article');
        tarjeta.className = 'tarjeta';
        tarjeta.dataset.categoria = categorias.indexOf(sim.categorias[0]);
        // El contenido procede del archivo local catalogo.js.
        tarjeta.innerHTML = `<img src="${sim.imagen}" alt="Captura de ${sim.nombre}"><div class="contenido"><span class="categoria">${sim.categorias.join(' · ')}</span><h3>${sim.nombre}</h3><p>${sim.descripcion}</p><button type="button">Ver ficha</button></div>`;
        tarjeta.querySelector('button').addEventListener('click', function () { mostrarFicha(sim); });
        tarjetas.appendChild(tarjeta);
        total++;
    }
    document.getElementById('cantidad').textContent = total + ' recursos encontrados';
    if (total === 0) tarjetas.textContent = 'No se encontraron recursos. Probá otra búsqueda.';
}

function mostrarFicha(sim) {
    let acceso = '<p>Enlace pendiente de verificación.</p>';
    if (sim.enlace) {
        acceso = `<a class="boton" href="${sim.enlace}" target="_blank" rel="noopener noreferrer">Acceder al simulador ↗</a>`;
    }
    let apoyo = '';
    if (sim.apoyo) apoyo = `<dt>Recursos complementarios</dt><dd><a href="${sim.apoyo}" target="_blank" rel="noopener noreferrer">${sim.tituloApoyo}</a></dd>`;
    if (sim.apoyo2) apoyo += `<dd><a href="${sim.apoyo2}" target="_blank" rel="noopener noreferrer">${sim.tituloApoyo2}</a></dd>`;
    document.getElementById('detalle').innerHTML = `<p class="categoria">${sim.codigo} · ${sim.categorias.join(' · ')}</p><h2 id="nombreFicha">${sim.nombre}</h2><img src="${sim.imagen}" alt="Captura de ${sim.nombre}"><small>${sim.fuente}</small><p>${acceso}</p><dl><dt>Descripción</dt><dd>${sim.descripcion}</dd><dt>Aplicación educativa</dt><dd>${sim.aplicacion}</dd><dt>Requisitos técnicos</dt><dd>${sim.requisitos}</dd><dt>Idioma</dt><dd>${sim.idioma}</dd><dt>Modalidad de acceso</dt><dd>${sim.modalidad}</dd>${apoyo}</dl>`;
    ficha.showModal();
    ficha.querySelector('.contenido-ficha').scrollTop = 0;
}

buscar.addEventListener('input', mostrarCatalogo);
categoria.addEventListener('change', mostrarCatalogo);
document.getElementById('cerrar').addEventListener('click', function () { ficha.close(); });
mostrarCatalogo();

// Cerrar al pulsar el fondo exterior; Escape funciona de forma nativa en dialog.
ficha.addEventListener('click', function (evento) {
    if (evento.target !== ficha) return;
    const limites = ficha.getBoundingClientRect();
    if (evento.clientX < limites.left || evento.clientX > limites.right ||
        evento.clientY < limites.top || evento.clientY > limites.bottom) ficha.close();
});

// Evitar que el encabezado permanente tape el destino de los enlaces.
const encabezado = document.querySelector('header');
function ajustarEncabezado() {
    document.documentElement.style.setProperty('--altura-encabezado', encabezado.offsetHeight + 'px');
}
ajustarEncabezado();
window.addEventListener('resize', ajustarEncabezado);
