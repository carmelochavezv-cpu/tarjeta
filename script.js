document.addEventListener('DOMContentLoaded', () => {
    
    // Datos internos de respaldo absoluto en caso de que falle la petición HTTP local
    const datosRespaldo = {
        "nombre": "Carmelo de Jesús Chávez Valiente",
        "profesion": "INGENIERO CIVIL",
        "rutalogo": "img/logocarmelo.png",
        "whatsapp": "+573000000000",
        "correo": "ejemplo@correo.com",
        "telefono": "+573000000000",
        "instagram": "https://instagram.com",
        "servicios": [
            {
                "icono": "🏗️",
                "titulo": "Construcción",
                "descripcion": "Ejecución integral de obras civiles y proyectos estructurales.",
                "detalles": [
                    "Obras residenciales y comerciales estructurales.",
                    "Estructuras metálicas y de concreto reforzado.",
                    "Pavimentación, vías urbanas e infraestructura.",
                    "Remodelaciones, adecuaciones y ampliación de obra."
                ]
            },
            {
                "icono": "🏅",
                "titulo": "Reconocimiento",
                "descripcion": "Validación técnica y regularización de obras existentes.",
                "detalles": [
                    "Levantamientos arquitectónicos y estructurales de precisión.",
                    "Ensayos no destructivos y patología de la edificación.",
                    "Declaratorias de fábrica y trámites de regularización legal.",
                    "Estudios de vulnerabilidad sísmica de estructuras."
                ]
            },
            {
                "icono": "📊",
                "titulo": "Asesoría",
                "descripcion": "Planeación estratégica y optimización de recursos técnicos.",
                "detalles": [
                    "Estudios de factibilidad técnica, económica y de suelos.",
                    "Optimización avanzada de presupuestos de obra.",
                    "Asesoría legal en normatividad sismo resistente vigente.",
                    "Programación, control de tiempos y planeación de recursos."
                ]
            },
            {
                "icono": "🚧",
                "titulo": "INSPECCIÓN Y CONTROL",
                "descripcion": "Interventoría técnica rigurosa y supervisión en obra.",
                "detalles": [
                    "Supervisión técnica independiente (STI) y de calidad.",
                    "Interventoría integral de contratos de obras civiles.",
                    "Auditorías en sitio e informes periódicos de avance.",
                    "Ensayos de materiales, recepción y entrega de obra."
                ]
            }
        ]
    };

    function renderizarTarjeta(datos) {
        const campoNombre = document.getElementById('nombre-usuario');
        const campoProfesion = document.getElementById('profesion-usuario');
        
        if (campoNombre) campoNombre.innerText = datos.nombre;
        if (campoProfesion) campoProfesion.innerText = datos.profesion;

        const elementoLogo = document.querySelector('.logo-container img') || document.getElementById('logo-carmelo');
        if (elementoLogo) {
            elementoLogo.src = datos.rutalogo || 'img/logocarmelo.png';
        }

        const btnWhatsapp = document.getElementById('enlace-whatsapp');
        if (btnWhatsapp && datos.whatsapp) {
            btnWhatsapp.href = `https://wa.me/${datos.whatsapp.replace(/\+/g, '')}`;
        }

        const btnCorreo = document.getElementById('enlace-correo');
        if (btnCorreo && datos.correo) {
            btnCorreo.href = `mailto:${datos.correo}`;
        }

        const btnTelefono = document.getElementById('enlace-telefono');
        if (btnTelefono && datos.telefono) {
            btnTelefono.href = `tel:${datos.telefono}`;
        }

        const btnInstagram = document.getElementById('enlace-instagram');
        if (btnInstagram) {
            btnInstagram.href = datos.instagram || '#';
        }

        const contenedor = document.getElementById('contenedor-servicios');
        if (contenedor) {
            contenedor.innerHTML = '';
            
            if (datos.servicios && Array.isArray(datos.servicios)) {
                datos.servicios.forEach(servicio => {
                    const cajaServicio = document.createElement('div');
                    cajaServicio.classList.add('tarjeta-servicio');

                    let contenidoDescripcion = '';
                    if (servicio.detalles && Array.isArray(servicio.detalles) && servicio.detalles.length > 0) {
                        contenidoDescripcion = `
                            <details class="servicio-desplegable">
                                <summary>
                                    <div class="summary-wrapper">
                                        <p class="servicio-descripcion-texto">${servicio.descripcion || ''}</p>
                                        <span class="flecha-desplegable">▼</span>
                                    </div>
                                </summary>
                                <ul class="lista-desplegable-items">
                                    ${servicio.detalles.map(detalle => `<li>${detalle}</li>`).join('')}
                                </ul>
                            </details>
                        `;
                    } else {
                        contenidoDescripcion = `
                            <p class="servicio-descripcion-texto">${servicio.descripcion || ''}</p>
                        `;
                    }

                    cajaServicio.innerHTML = `
                        <div class="servicio-icono">${servicio.icono || '🏗️'}</div>
                        <div class="servicio-info">
                            <h3 class="servicio-titulo-texto">${servicio.titulo || 'Servicio'}</h3>
                            ${contenidoDescripcion}
                        </div>
                    `;
                    contenedor.appendChild(cajaServicio);
                });
            }
        }
        window.tarjetaCargada = true;
    }

    fetch('tarjeta-datos.json')
        .then(respuesta => {
            if (!respuesta.ok) throw new Error('No se pudo leer el archivo JSON');
            return respuesta.json();
        })
        .then(datos => {
            console.log('Datos cargados de forma dinámica desde JSON.');
            renderizarTarjeta(datos);
        })
        .catch(error => {
            console.warn('Ejecutando auto-respaldo por bloqueo local o de CORS:', error.message);
            renderizarTarjeta(datosRespaldo);
        });
});