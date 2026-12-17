// Catálogo de recursos y datos de acceso.
const categorias = [
  "Electricidad y electrónica",
  "Mecánica y mecanismos",
  "Neumática e hidráulica",
  "Robótica y automatización",
  "Energía",
  "Materiales y estructuras",
  "Diseño y fabricación digital"
];
const simuladores = [
  {
    "codigo": "SIM04",
    "nombre": "Mecanismos",
    "categorias": [
      "Mecánica y mecanismos"
    ],
    "imagen": "imagenes/sim04.webp",
    "descripcion": "Recurso interactivo para explorar mecanismos de transmisión y transformación del movimiento, como poleas, engranajes y palancas.",
    "aplicacion": "Identificar mecanismos, comprender su funcionamiento y relacionarlos con aplicaciones tecnológicas cotidianas.",
    "requisitos": "Navegador web y conexión a Internet.",
    "idioma": "Español",
    "modalidad": "Gratuito, sin registro.",
    "apoyo": "https://mecanismos.tecnoloxia.com/es/poleas-y-polipastos/",
    "enlace": "https://mecanismos.tecnoloxia.com/es/",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": "Poleas y polipastos: explicaciones y ejercicios"
  },
  {
    "codigo": "SIM02",
    "nombre": "PhET – Construcción de circuitos",
    "categorias": [
      "Electricidad y electrónica"
    ],
    "imagen": "imagenes/sim02.webp",
    "descripcion": "Laboratorio virtual para construir circuitos eléctricos con baterías, cables, interruptores y otros componentes.",
    "aplicacion": "Comparar circuitos abiertos y cerrados y explorar conexiones en serie y en paralelo.",
    "requisitos": "Navegador web y conexión a Internet.",
    "idioma": "Español",
    "modalidad": "Gratuito, sin registro.",
    "apoyo": "https://phet.colorado.edu/es/activities",
    "enlace": "https://phet.colorado.edu/es/simulations/circuit-construction-kit-dc",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": "Actividades educativas PhET"
  },
  {
    "codigo": "SIM05",
    "nombre": "Motion Link Lab",
    "categorias": [
      "Mecánica y mecanismos"
    ],
    "imagen": "imagenes/sim05.webp",
    "descripcion": "Simulador del movimiento de mecanismos articulados, como el sistema biela-manivela.",
    "aplicacion": "Observar cómo las dimensiones de los eslabones influyen en el movimiento y su transformación.",
    "requisitos": "Navegador web y conexión a Internet.",
    "idioma": "Español",
    "modalidad": "Gratuito, sin registro.",
    "apoyo": "https://mecanismos.tecnoloxia.com/es/",
    "enlace": "https://motionlinklab.com/es/",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": "Mecanismos: explicaciones y ejemplos"
  },
  {
    "codigo": "SIM06",
    "nombre": "PhET – Equilibrio",
    "categorias": [
      "Mecánica y mecanismos"
    ],
    "imagen": "imagenes/sim06.webp",
    "descripcion": "Simulación de una palanca con objetos de distintas masas situados a diferentes distancias del apoyo.",
    "aplicacion": "Relacionar masa, distancia y equilibrio mediante experiencias de comparación.",
    "requisitos": "Navegador web y conexión a Internet.",
    "idioma": "Español",
    "modalidad": "Gratuito, sin registro.",
    "apoyo": "https://phet.colorado.edu/es/activities",
    "enlace": "https://phet.colorado.edu/es/simulations/balancing-act",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": "Actividades educativas PhET"
  },
  {
    "codigo": "SIM09",
    "nombre": "Microsoft MakeCode para Micro:bit",
    "categorias": [
      "Robótica y automatización"
    ],
    "imagen": "imagenes/sim09.webp",
    "descripcion": "Entorno de programación por bloques con representación virtual de una placa micro:bit.",
    "aplicacion": "Crear secuencias de instrucciones y explorar la relación entre entradas, procesamiento y salidas.",
    "requisitos": "Navegador web y conexión a Internet.",
    "idioma": "Mayoritariamente en español; algunos textos en inglés.",
    "modalidad": "Gratuito, sin registro.",
    "apoyo": "https://microbit.org/es-es/projects/make-it-code-it/",
    "enlace": "https://makecode.microbit.org/?lang=es",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": "Proyectos educativos micro:bit en español"
  },
  {
    "codigo": "SIM01",
    "nombre": "PhET – Ley de Ohm",
    "categorias": [
      "Electricidad y electrónica"
    ],
    "imagen": "imagenes/sim01.webp",
    "descripcion": "Simulación interactiva de la relación entre tensión eléctrica, resistencia e intensidad de corriente.",
    "aplicacion": "Modificar variables y observar cómo se relacionan las magnitudes de la ley de Ohm.",
    "requisitos": "Navegador web y conexión a Internet.",
    "idioma": "Español",
    "modalidad": "Gratuito, sin registro.",
    "apoyo": "https://phet.colorado.edu/es/activities",
    "enlace": "https://phet.colorado.edu/es/simulations/ohms-law",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": "Actividades educativas PhET"
  },
  {
    "codigo": "SIM14",
    "nombre": "STRATA",
    "categorias": [
      "Diseño y fabricación digital"
    ],
    "imagen": "imagenes/sim14.webp",
    "descripcion": "Representación visual del proceso de fabricación de una pieza mediante impresión 3D por capas.",
    "aplicacion": "Reconocer el principio de fabricación aditiva y observar la construcción progresiva de una pieza.",
    "requisitos": "Navegador web y conexión a Internet.",
    "idioma": "Español",
    "modalidad": "Gratuito, sin registro.",
    "apoyo": "",
    "enlace": "https://tecnopasion.es/herramientas/simulador-impresion-3d/",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": ""
  },
  {
    "codigo": "SIM11",
    "nombre": "PhET – Formas y cambios de energía",
    "categorias": [
      "Energía"
    ],
    "imagen": "imagenes/sim11.webp",
    "descripcion": "Simulación de transferencias y transformaciones de energía en distintos sistemas.",
    "aplicacion": "Identificar formas de energía y reconocer sus transformaciones en situaciones tecnológicas.",
    "requisitos": "Navegador web y conexión a Internet.",
    "idioma": "Español",
    "modalidad": "Gratuito, sin registro.",
    "apoyo": "https://phet.colorado.edu/es/activities",
    "enlace": "https://phet.colorado.edu/es/simulations/energy-forms-and-changes",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": "Actividades educativas PhET"
  },
  {
    "codigo": "SIM03",
    "nombre": "Tinkercad Circuits",
    "categorias": [
      "Electricidad y electrónica",
      "Robótica y automatización"
    ],
    "imagen": "imagenes/sim03.webp",
    "descripcion": "Entorno virtual para diseñar circuitos electrónicos y simular componentes y placas programables.",
    "aplicacion": "Construir circuitos sencillos y explorar la programación y el control de componentes.",
    "requisitos": "Navegador web; cuenta o acceso mediante clase.",
    "idioma": "Página pública en español; editor pendiente de comprobar.",
    "modalidad": "Gratuito; el editor requiere iniciar sesión.",
    "apoyo": "https://www.tinkercad.com/learn/circuits?collectionId=OSZ5W2BL1",
    "enlace": "https://www.tinkercad.com/circuits",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": "Tutoriales de circuitos (en inglés)"
  },
  {
    "codigo": "SIM08",
    "nombre": "PhET – Bajo presión",
    "categorias": [
      "Neumática e hidráulica"
    ],
    "imagen": "imagenes/sim08.webp",
    "descripcion": "Simulación de la presión en líquidos mediante recipientes y un instrumento de medición virtual.",
    "aplicacion": "Explorar la relación entre profundidad, características del líquido y presión.",
    "requisitos": "Navegador web y conexión a Internet.",
    "idioma": "Español",
    "modalidad": "Gratuito, sin registro.",
    "apoyo": "https://phet.colorado.edu/es/activities",
    "enlace": "https://phet.colorado.edu/es/simulations/under-pressure",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": "Actividades educativas PhET"
  },
  {
    "codigo": "SIM07",
    "nombre": "Picuino – Simulador neumático",
    "categorias": [
      "Neumática e hidráulica"
    ],
    "imagen": "imagenes/sim07.webp",
    "descripcion": "Editor y simulador de circuitos neumáticos con válvulas, cilindros y otros componentes.",
    "aplicacion": "Reconocer componentes neumáticos y explorar el accionamiento de mecanismos mediante aire comprimido.",
    "requisitos": "Navegador web y conexión a Internet.",
    "idioma": "Español",
    "modalidad": "Gratuito, sin registro.",
    "apoyo": "https://www.picuino.com/es/mecan-neumatic-index.html",
    "enlace": "https://www.picuino.com/neumatic/index.html?loadFile=single-22.txt",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": "Neumática: contenidos y actividades"
  },
  {
    "codigo": "SIM12",
    "nombre": "PhET – Ley de Faraday",
    "categorias": [
      "Energía"
    ],
    "imagen": "imagenes/sim12.webp",
    "descripcion": "Simulación de la inducción electromagnética mediante el movimiento de un imán respecto de una bobina.",
    "aplicacion": "Relacionar el movimiento del imán con la generación de electricidad.",
    "requisitos": "Navegador web y conexión a Internet.",
    "idioma": "Español",
    "modalidad": "Gratuito, sin registro.",
    "apoyo": "https://phet.colorado.edu/es/activities",
    "enlace": "https://phet.colorado.edu/es/simulations/faradays-law",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": "Actividades educativas PhET"
  },
  {
    "codigo": "SIM10",
    "nombre": "Mokxi",
    "categorias": [
      "Robótica y automatización",
      "Electricidad y electrónica"
    ],
    "imagen": "imagenes/sim10.webp",
    "descripcion": "Simulador de Arduino con componentes electrónicos virtuales y ejecución de programas.",
    "aplicacion": "Explorar la relación entre programación y respuesta de componentes, con orientación docente.",
    "requisitos": "Navegador web y conexión a Internet.",
    "idioma": "Mayoritariamente en español; algunos textos en inglés.",
    "modalidad": "Gratuito, sin registro.",
    "apoyo": "",
    "enlace": "https://mokxi.com/es/arduino-simulator",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": ""
  },
  {
    "codigo": "SIM15",
    "nombre": "Tinkercad Sim Lab",
    "categorias": [
      "Diseño y fabricación digital"
    ],
    "imagen": "imagenes/sim15.webp",
    "descripcion": "Entorno de simulación que permite experimentar con el comportamiento físico de objetos diseñados en tres dimensiones, considerando la gravedad, el movimiento, las colisiones y las propiedades de los materiales.",
    "aplicacion": "Diseñar objetos tridimensionales, comprobar su comportamiento físico y experimentar con diferentes soluciones tecnológicas.",
    "requisitos": "Navegador web y conexión a Internet.",
    "idioma": "Español",
    "modalidad": "Gratuito, requiere iniciar sesión.",
    "apoyo": "https://youtu.be/bgu9F604wz4",
    "enlace": "https://www.tinkercad.com/",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": "Cómo utilizar el modo Sim Lab – Ceibal STEAM"
  },
  {
    "codigo": "SIM13",
    "nombre": "Laboratorio de estructuras",
    "categorias": [
      "Materiales y estructuras"
    ],
    "imagen": "imagenes/sim13.webp",
    "descripcion": "Simulador interactivo que permite construir estructuras mediante barras, aplicar cargas y observar su estabilidad y los esfuerzos de tracción y compresión.",
    "aplicacion": "Experimentar con diferentes configuraciones estructurales, reconocer los esfuerzos que actúan sobre sus componentes y comprender la importancia de la triangulación.",
    "requisitos": "Navegador web y conexión a Internet.",
    "idioma": "Español",
    "modalidad": "Gratuito, sin registro.",
    "apoyo": "https://soytecnoteacher.com/simuladores/estructuras/",
    "enlace": "https://soytecnoteacher.com/wp-content/uploads/unidades/estructuras/simulador-estructuras.html?modo=triangulacion",
    "fuente": "Captura del recurso original, diciembre de 2026.",
    "tituloApoyo": "Laboratorio de estructuras – SoyTecnoTeacher"
  }
];
