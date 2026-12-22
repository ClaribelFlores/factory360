/* TÍTULO: Datos de motos, configuración 360 y cuentas demo */
const TOTAL_FRAMES_360 = 12;
const RUTA_VISOR_360_BASE = "visor-360/index.html";
const EMAIL_CONTACTO = "factory360@gmail.com";
const WHATSAPP_NUMERO = "5493884636369";
const STORAGE_KEYS = {
  MOTOS: "factory360_motos_v1",
  SESSION: "factory360_sesion_v1",
  FAVS_BY_ROLE: "factory360_favoritos_v1",
  CONSULTAS: "factory360_consultas_v1"
};

const catalogoMotosBase = [
  {
    id: 1,
    carpetaNumero: 1,
    modelo: "CB300F TWISTER",
    etiqueta: "MODELO 2026",
    marca: "HONDA",
    segmento: "Naked",
    categorias: ["Naked", "Sport"],
    cilindrada: "293.5cc",
    potencia: "24.1 HP",
    peso: "153 kg",
    transmision: "6 velocidades",
    ingenieria: "Monocilíndrico 4T de 293 cc con 4 válvulas, inyección electrónica, radiador de aceite y embrague anti-rebote.",
    descripcion: "Diseño agresivo de postura ágil para ciudad y ruta con respuesta firme en media y alta rpm.",
    fraseLlamativa: "ACTITUD NAKED, RESPUESTA PURA EN CADA CURVA.",
    videoUrl: "assets/videos/twister300.mp4",
    posterHero: "assets/motos/modelotwister.png",
    fraseHero: "ACTITUD NAKED, RESPUESTA PURA EN CADA CURVA.",
    fichaUrl: "assets/motos/modelotwister.png",
    imagenIngenieria: "assets/motos/cb300f.png",
    fallbackImagenIngenieria: "cb300f.png",
    configuracion360: {
      visorUrl: `${RUTA_VISOR_360_BASE}?modelo=1`,
      carpetaBase: "imagenes",
      subcarpeta: "moto1",
      totalFrames: TOTAL_FRAMES_360
    },
    apartadosIngenieria: [
      {
        tipo: "diseno",
        titulo: "Diseño",
        explicacion: "Líneas deportivas con el espíritu de la CB250 Twister.",
        items: [
          {
            subtitulo: "ESTILO AGRESIVO",
            detalle: "Sus líneas deportivas hacen de este modelo un vehículo atractivo en imagen, con el espíritu de su antecesor, la CB250 Twister.",
            imagen: "assets/motos/cbdiseno.png",
            fallbackImagen: "cbdiseno.png"
          }
        ]
      },
      {
        tipo: "tecnologia",
        titulo: "Tecnología",
        explicacion: "Tablero digital moderno y puerto de carga USB-C.",
        items: [
          {
            subtitulo: "TABLERO DIGITAL",
            detalle: "El tablero de instrumentos tiene un diseño atractivo y moderno, destacado vs sus competidores por ser digital, y además brindando una completa información.",
            imagen: "assets/motos/cbtablero.png",
            fallbackImagen: "cbtablero.png"
          },
          {
            subtitulo: "PUERTO USB",
            detalle: "Posee puerto de carga USB-C (5V: 3A), permitiendo la carga de dispositivos electrónicos móviles.",
            imagen: "assets/motos/cbusb.png",
            fallbackImagen: "cbusb.png"
          }
        ]
      },
      {
        tipo: "seguridad",
        titulo: "Seguridad",
        explicacion: "ABS de doble canal y control de tracción HSTC.",
        items: [
          {
            subtitulo: "ABS DE DOBLE CANAL",
            detalle: "Posee sistema de ABS de doble canal. Si alguna de las ruedas se bloquea, el sistema limita o reduce el frenado en esa rueda para evitar el derrape y permitir un mejor control durante el frenado.",
            imagen: "assets/motos/cbabs.png",
            fallbackImagen: "cbabs.png"
          },
          {
            subtitulo: "CONTROL DE TRACCIÓN HSTC",
            detalle: "La unidad ECU calcula el deslizamiento de la rueda trasera en función de los sensores de velocidad de la rueda delantera y la trasera y regula la inyección de combustible para optimizar el par motor y mitigar el patinamiento. Puede desactivarse mediante el usuario.",
            imagen: "assets/motos/cbcontrol.png",
            fallbackImagen: "cbcontrol.png"
          }
        ]
      },
      {
        tipo: "suspension",
        titulo: "Suspensión",
        explicacion: "Horquilla invertida delantera y trasera regulable en 5 posiciones.",
        items: [
          {
            subtitulo: "SUSPENSIÓN DELANTERA CON HORQUILLA INVERTIDA",
            detalle: "Esta característica le brinda un valor extra de calidad, mejora la transmisión de vibraciones al manillar, y la sensación de conducción. Es un diferencial vs el mismo modelo que fuera lanzado en el mercado de Brasil.",
            imagen: "assets/motos/cbdelantera.png",
            fallbackImagen: "cbdelantera.png"
          },
          {
            subtitulo: "SUSPENSIÓN TRASERA DE 5 POSICIONES",
            detalle: "Puede ajustar la precarga del muelle mediante el regulador para adaptarla a la carga o la superficie de la carretera, en condición más blanda o más dura.",
            imagen: "assets/motos/cbtrasera.png",
            fallbackImagen: "cbtrasera.png"
          }
        ]
      },
      {
        tipo: "motor",
        titulo: "Motor",
        explicacion: "Inyección electrónica, 293 cc, 4 válvulas y radiador de aceite.",
        items: [
          {
            subtitulo: "INYECCIÓN ELECTRÓNICA",
            detalle: "Posee un motor a inyección de 293cm3 con 4 válvulas a la cabeza. Además posee radiador de aceite para ayudar a mantener la viscosidad y temperatura del lubricante manteniendo una condición óptima de funcionamiento.",
            imagen: "assets/motos/cbmotor.png",
            fallbackImagen: "cbmotor.png"
          }
        ]
      },
      {
        tipo: "transmision",
        titulo: "Transmisión",
        explicacion: "6 marchas y embrague anti-rebote.",
        items: [
          {
            subtitulo: "6 MARCHAS Y EMBRAGUE ANTI-REBOTE",
            detalle: "Transmisión de 6 marchas para obtener un mejor desempeño. Este modelo está equipado con embrague anti-rebote que reduce los efectos del frenado del motor en un rebaje brusco. Este sistema atenúa situaciones inesperadas de pérdida de maniobrabilidad por un rebaje accidental y/o fatiga al conductor en caminos que requieran frecuentes cambios de marcha.",
            imagen: "assets/motos/cbtransmision.png",
            fallbackImagen: "cbtransmision.png"
          }
        ]
      }
    ],
    precioARS: 7450000,
    precioUSD: 5800,
    imagen: "assets/motos/modelotwister.png",
    fallbackImagen: "modelotwister.png"
  },
  {
    id: 2,
    carpetaNumero: 2,
    modelo: "XR300L Tornado",
    etiqueta: "MODELO 2026",
    marca: "HONDA",
    segmento: "Adventure",
    categorias: ["Adventure", "Trail"],
    cilindrada: "293.5cc",
    potencia: "24.8 HP",
    peso: "149 kg",
    transmision: "6 velocidades",
    ingenieria: "Monocilíndrico 293,5 cc con inyección electrónica, baja fricción y caja de 6 velocidades con embrague asistido anti-rebote.",
    descripcion: "Versatilidad off-road y urbana con despeje elevado, posición de manejo erguida y gran torque.",
    fraseLlamativa: "DOMINÁ EL ASFALTO Y ABRÍ TU PROPIO CAMINO.",
    videoUrl: "assets/videos/tornado.mp4",
    posterHero: "assets/motos/modelotornado.png",
    fraseHero: "DOMINÁ EL ASFALTO Y ABRÍ TU PROPIO CAMINO.",
    fichaUrl: "assets/motos/modelotornado.png",
    imagenIngenieria: "assets/motos/tornado.png",
    fallbackImagenIngenieria: "tornado.png",
    configuracion360: {
      visorUrl: `${RUTA_VISOR_360_BASE}?modelo=2`,
      carpetaBase: "imagenes",
      subcarpeta: "moto2",
      totalFrames: TOTAL_FRAMES_360
    },
    apartadosIngenieria: [
      {
        tipo: "motor",
        titulo: "Motor",
        explicacion: "293,5 cc con inyección electrónica y baja fricción.",
        items: [
          {
            subtitulo: "COMBINACIÓN PERFECTA ENTRE AGILIDAD Y CONFORT",
            detalle: "El nuevo monocilíndrico de 293,5 cc, de mayor rendimiento, ahora está alimentado por inyección electrónica, lo que incrementa también la eficiencia de combustible. La fricción reducida entre sus componentes evita las vibraciones, permitiéndole ser un motor suave en su funcionamiento, con buena entrega a bajo y medio régimen, ideal para el manejo cotidiano pero también para el manejo off-road.",
            imagen: "assets/motos/tornadomotor.png",
            fallbackImagen: "tornadomotor.png"
          }
        ]
      },
      {
        tipo: "transmision",
        titulo: "Transmisión",
        explicacion: "6 velocidades con embrague asistido anti-rebote.",
        items: [
          {
            subtitulo: "RELACIONAMIENTO Y ENGRANAJE PRECISOS",
            detalle: "La transmisión por cadena de 6 velocidades permite explotar al máximo el potencial del nuevo motor. El embrague ahora es asistido e incorpora la función anti-rebote. Además, el tensor de la cadena es más fácil de operar y su ajuste es más preciso.",
            imagen: "assets/motos/tornadotransmision.png",
            fallbackImagen: "tornadotransmision.png"
          }
        ]
      },
      {
        tipo: "suspension",
        titulo: "Suspensión",
        explicacion: "Componentes Showa de 221 mm y Pro-Link en 7 posiciones.",
        items: [
          {
            subtitulo: "CONFORT Y ESTABILIDAD",
            detalle: "Fabricadas con componentes Showa de alta calidad y durabilidad, las horquillas delanteras de 221 mm de recorrido y el monoshock trasero Pro-Link ajustable en 7 posiciones otorgan confort y estabilidad en las más variadas condiciones de conducción.",
            imagen: "assets/motos/tornadosus1.png",
            fallbackImagen: "tornadosus1.png"
          },
          {
            subtitulo: "CONFORT Y ESTABILIDAD",
            detalle: "Fabricadas con componentes Showa de alta calidad y durabilidad, las horquillas delanteras de 221 mm de recorrido y el monoshock trasero Pro-Link ajustable en 7 posiciones otorgan confort y estabilidad en las más variadas condiciones de conducción.",
            imagen: "assets/motos/tornadosus2.png",
            fallbackImagen: "tornadosus2.png"
          }
        ]
      },
      {
        tipo: "frenos",
        titulo: "Frenos",
        explicacion: "Discos Nissin (256 mm / 220 mm) y ABS de doble canal.",
        items: [
          {
            subtitulo: "EFICIENCIA Y SEGURIDAD",
            detalle: "Tanto el disco de freno delantero (256mm) como el disco trasero (220mm) son accionados por pinzas Nissin, que actúan con eficiencia y precisión al momento de frenar. El ABS de doble canal garantiza la máxima seguridad en el frenado, impidiendo el bloqueo de las ruedas.",
            imagen: "assets/motos/tornadofreno1.png",
            fallbackImagen: "tornadofreno1.png"
          },
          {
            subtitulo: "EFICIENCIA Y SEGURIDAD",
            detalle: "Tanto el disco de freno delantero (256mm) como el disco trasero (220mm) son accionados por pinzas Nissin, que actúan con eficiencia y precisión al momento de frenar. El ABS de doble canal garantiza la máxima seguridad en el frenado, impidiendo el bloqueo de las ruedas.",
            imagen: "assets/motos/tornadofreno2.png",
            fallbackImagen: "tornadofreno2.png"
          }
        ]
      },
      {
        tipo: "tecnologia",
        titulo: "Tecnología",
        explicacion: "Iluminación Full LED y tablero 100% digital rediseñado.",
        items: [
          {
            subtitulo: "ILUMINACIÓN FULL LED",
            detalle: "La nueva XR300L Tornado incorpora iluminación Full LED tanto en el sector delantero como en el posterior. Esto no solo garantiza una excelente visibilidad, sino que contribuye a la seguridad, al permitirle al piloto ver y ser visto. Además, el nuevo diseño de las luces y de los carenados que las rodean, sumado a la tecnología LED, refuerzan el look aventurero y sofisticado de la motocicleta.",
            imagen: "assets/motos/tornadoled.png",
            fallbackImagen: "tornadoled.png"
          },
          {
            subtitulo: "TABLERO 100% DIGITAL",
            detalle: "El tablero 100% digital fue completamente rediseñado, ofreciendo no solo una mayor cantidad de información sino mejor visibilidad, facilitando su lectura. Como principales novedades, se destacan el tacómetro, el indicador de marcha, el medidor de combustible y el consumo de combustible promedio o en tiempo real.",
            imagen: "assets/motos/tornadotablero.png",
            fallbackImagen: "tornadotablero.png"
          }
        ]
      },
      {
        tipo: "tanque",
        titulo: "Tanque de combustible",
        explicacion: "13,8 L de capacidad y carenados robustos.",
        items: [
          {
            subtitulo: "TANQUE DE COMBUSTIBLE",
            detalle: "El tanque ofrece una excelente autonomía gracias a sus 13,8L de capacidad. Los carenados que lo rodean realzan el aspecto robusto de la nueva XR300L Tornado.",
            imagen: "assets/motos/tornadotanque.png",
            fallbackImagen: "tornadotanque.png"
          }
        ]
      }
    ],
    precioARS: 8950000,
    precioUSD: 6950,
    imagen: "assets/motos/modelotornado.png",
    fallbackImagen: "modelotornado.png"
  },
  {
    id: 3,
    carpetaNumero: 3,
    modelo: "Wave 110S",
    etiqueta: "MODELO 2026",
    marca: "HONDA",
    segmento: "CUB",
    categorias: ["CUB"],
    cilindrada: "110cc",
    potencia: "8.2 HP",
    peso: "100 kg",
    transmision: "4 velocidades semiautomática",
    ingenieria: "Motor 110 cc refrigerado por aire, transmisión semiautomática de 4 velocidades y arranque eléctrico.",
    descripcion: "Liviana, económica y práctica para el tránsito diario con suavidad de marcha y confiabilidad comprobada.",
    fraseLlamativa: "AGILIDAD DIARIA CON ECONOMÍA QUE NO SE DETIENE.",
    videoUrl: "assets/videos/wave.mp4",
    posterHero: "assets/motos/modelowave.png",
    fraseHero: "AGILIDAD DIARIA CON ECONOMÍA QUE NO SE DETIENE.",
    fichaUrl: "assets/motos/modelowave.png",
    imagenIngenieria: "assets/motos/wave110s.png",
    fallbackImagenIngenieria: "wave110s.png",
    configuracion360: {
      visorUrl: `${RUTA_VISOR_360_BASE}?modelo=3`,
      carpetaBase: "imagenes",
      subcarpeta: "moto3",
      totalFrames: TOTAL_FRAMES_360
    },
    apartadosIngenieria: [
      {
        tipo: "motor",
        titulo: "Motor",
        explicacion: "110 cc refrigerado por aire, suave y económico.",
        items: [
          {
            subtitulo: "EFICIENCIA Y MENOS MANTENIMIENTO",
            detalle: "Su motor 110cc refrigerado por aire te ofrece un andar suave y confortable, sumado a su bajo consumo de combustible.",
            imagen: "assets/motos/wavemotor.png",
            fallbackImagen: "wavemotor.png"
          }
        ]
      },
      {
        tipo: "diseno",
        titulo: "Diseño",
        explicacion: "Líneas aerodinámicas renovadas y modernas.",
        items: [
          {
            subtitulo: "ESTÉTICA RENOVADA",
            detalle: "Renovada por completo, sus líneas aerodinámicas proyectan un estilo más deportivo y moderno.",
            imagen: "assets/motos/wavediseno.png",
            fallbackImagen: "wavediseno.png"
          }
        ]
      },
      {
        tipo: "seguridad",
        titulo: "Seguridad",
        explicacion: "Wave Cast Disc y sistema de frenado combinado CBS.",
        items: [
          {
            subtitulo: "WAVE CAST DISC",
            detalle: "Wave Cast Disc es la versión con freno delantero a disco, que además incorpora llantas de aleación.",
            imagen: "assets/motos/wavedisc.png",
            fallbackImagen: "wavedisc.png"
          },
          {
            subtitulo: "SISTEMA CBS",
            detalle: "Cumpliendo con los estándares de calidad más exigentes, la Wave 110S está fabricada con atención a los detalles y excelentes materiales. Además, incorpora sistema de frenado combinado (CBS), lo que la vuelve más eficiente a la hora de frenar.",
            imagen: "assets/motos/wavesistema.png",
            fallbackImagen: "wavesistema.png"
          }
        ]
      },
      {
        tipo: "transmision",
        titulo: "Transmisión",
        explicacion: "Bajo peso y caja semiautomática de 4 velocidades.",
        items: [
          {
            subtitulo: "FÁCIL DE MANEJAR",
            detalle: "Su bajo peso y su transmisión semi-automática de 4 velocidades la convierten en la opción ideal para moverte por la ciudad todos los días.",
            imagen: "assets/motos/wavetrans.png",
            fallbackImagen: "wavetrans.png"
          }
        ]
      },
      {
        tipo: "tecnologia",
        titulo: "Tecnología",
        explicacion: "Arranque eléctrico sumado al arranque a patada.",
        items: [
          {
            subtitulo: "ARRANQUE ELÉCTRICO",
            detalle: "Además del arranque a patada, incorpora el nuevo arranque eléctrico, una opción más fácil y rápida para encender tu Wave.",
            imagen: "assets/motos/wavetecno.png",
            fallbackImagen: "wavetecno.png"
          }
        ]
      }
    ],
    precioARS: 2450000,
    precioUSD: 1950,
    imagen: "assets/motos/modelowave.png",
    fallbackImagen: "modelowave.png"
  },
  {
    id: 4,
    carpetaNumero: 4,
    modelo: "NC750X",
    etiqueta: "MODELO 2026",
    marca: "HONDA",
    segmento: "Adventure",
    categorias: ["Adventure", "Trail"],
    cilindrada: "745cc",
    potencia: "58.6 HP",
    peso: "214 kg",
    transmision: "6 velocidades",
    ingenieria: "Bicilíndrico paralelo de carrera larga con centro de gravedad bajo y entrega progresiva de potencia.",
    descripcion: "Pensada para viajes largos y uso mixto con estabilidad, comodidad y autonomía sobresaliente.",
    fraseLlamativa: "GRAN CILINDRADA, ESTABILIDAD TOTAL EN CADA VIAJE.",
    videoUrl: "assets/videos/nc750.mp4",
    posterHero: "assets/motos/modelonc.png",
    fraseHero: "GRAN CILINDRADA, ESTABILIDAD TOTAL EN CADA VIAJE.",
    fichaUrl: "assets/motos/modelonc.png",
    imagenIngenieria: "assets/motos/nc750x.png",
    fallbackImagenIngenieria: "nc750x.png",
    configuracion360: {
      visorUrl: `${RUTA_VISOR_360_BASE}?modelo=4`,
      carpetaBase: "imagenes",
      subcarpeta: "moto4",
      totalFrames: TOTAL_FRAMES_360
    },
    apartadosIngenieria: [
      {
        tipo: "diseno",
        titulo: "Diseño",
        explicacion: "Carenado frontal renovado, nuevas llantas y detalles sostenibles.",
        items: [
          {
            subtitulo: "ACTITUD URBANA, ESTILO RENOVADO",
            detalle: "La NC750X se actualiza con un diseño más moderno y funcional. Nuevo carenado frontal, diseño renovado de llantas y detalles premium como las costuras en el asiento realzan su presencia. Además, utiliza materiales sostenibles como el Durabio, reafirmando su compromiso con el medio ambiente.",
            imagen: "assets/motos/ncdiseno.png",
            fallbackImagen: "ncdiseno.png"
          }
        ]
      },
      {
        tipo: "seguridad",
        titulo: "Seguridad",
        explicacion: "HSTC, discos Nissin y ABS de doble canal para máximo control.",
        items: [
          {
            subtitulo: "CONTROL DE TRACCIÓN",
            detalle: "El sistema HSTC (Honda Selectable Torque Control) controla la tracción del neumático trasero en todo momento, garantizando una conducción sin derrapes.",
            imagen: "assets/motos/nccontrol.png",
            fallbackImagen: "nccontrol.png"
          },
          {
            subtitulo: "FRENADO POTENTE Y CONFIABLE",
            detalle: "Doble disco delantero Nissin de 296mm y disco trasero de 240mm: frenado firme en todo tipo de trayecto.",
            imagen: "assets/motos/ncfrenado.png",
            fallbackImagen: "ncfrenado.png"
          },
          {
            subtitulo: "ABS DE DOBLE CANAL",
            detalle: "La nueva NC750X cuenta con ABS de doble canal, que evita bloqueos y mejora el control en frenadas exigentes.",
            imagen: "assets/motos/ncabs.png",
            fallbackImagen: "ncabs.png"
          }
        ]
      },
      {
        tipo: "tecnologia",
        titulo: "Tecnología",
        explicacion: "Iluminación Full LED, pantalla TFT de 5” y 4 modos con TBW.",
        items: [
          {
            subtitulo: "ILUMINACIÓN FULL LED",
            detalle: "Fundamental para los trayectos largos, el sistema de luminación FULL LED otorga mayor iluminación y visibilidad.",
            imagen: "assets/motos/ncled.png",
            fallbackImagen: "ncled.png"
          },
          {
            subtitulo: "TODA LA INFORMACIÓN, AL INSTANTE",
            detalle: "La nueva pantalla TFT de 5” muestra de forma clara los datos del viaje y permite personalizar funciones con solo un botón. Más conectada, más intuitiva.",
            imagen: "assets/motos/ncinfo.png",
            fallbackImagen: "ncinfo.png"
          },
          {
            subtitulo: "MODOS DE CONDUCCIÓN",
            detalle: "Gracias a su acelerador electrónico (TBW - Throttle By Wire), la nueva NC750X ofrece 4 modos de conducción: Standard, Sport, Rain y User, siendo este último totalmente personalizable de acuerdo a las preferencias del piloto.",
            imagen: "assets/motos/ncmodos.png",
            fallbackImagen: "ncmodos.png"
          }
        ]
      },
      {
        tipo: "confort",
        titulo: "Confort",
        explicacion: "Asiento de baja altura, compartimento de 23 L y Pro-Link 120 mm.",
        items: [
          {
            subtitulo: "FACILIDAD DE MANEJO",
            detalle: "La baja altura del asiento brinda mayor control y confianza, especialmente al detenerse.",
            imagen: "assets/motos/ncmanejo.png",
            fallbackImagen: "ncmanejo.png"
          },
          {
            subtitulo: "ESPACIO PRÁCTICO Y FUNCIONAL",
            detalle: "Ubicado en el lugar del tanque tradicional, el compartimento de carga ofrece 23 litros de capacidad útil, ideales para guardar objetos personales, equipamiento o lo necesario para el uso diario y viajes.",
            imagen: "assets/motos/ncespacio.png",
            fallbackImagen: "ncespacio.png"
          },
          {
            subtitulo: "SUSPENSIÓN EQUILIBRADA",
            detalle: "Horquilla delantera y monoshock trasero Pro-Link, ambos con 120mm de recorrido, listos para brindar confort en cualquier terreno.",
            imagen: "assets/motos/ncsus.png",
            fallbackImagen: "ncsus.png"
          }
        ]
      }
    ],
    precioARS: 16800000,
    precioUSD: 13200,
    imagen: "assets/motos/modelonc.png",
    fallbackImagen: "modelonc.png"
  },
  {
    id: 5,
    carpetaNumero: 5,
    modelo: "NAVI",
    etiqueta: "MODELO 2026",
    marca: "HONDA",
    segmento: "Urbana",
    categorias: ["Urbana"],
    cilindrada: "109cc",
    potencia: "7.8 HP",
    peso: "104 kg",
    transmision: "Automática CVT",
    ingenieria: "Motor 109 cc refrigerado por aire con transmisión automática CVT, sin cambios manuales ni embrague.",
    descripcion: "Compacta, intuitiva y ágil para moverse por la ciudad con facilidad de conducción desde el primer kilómetro.",
    fraseLlamativa: "SUBITE, ACELERÁ Y SENTÍ LA CIUDAD A TU RITMO.",
    videoUrl: "assets/videos/navi.mp4",
    posterHero: "assets/motos/modelonavi.png",
    fraseHero: "SUBITE, ACELERÁ Y SENTÍ LA CIUDAD A TU RITMO.",
    fichaUrl: "assets/motos/modelonavi.png",
    imagenIngenieria: "assets/motos/navi.png",
    fallbackImagenIngenieria: "navi.png",
    configuracion360: {
      visorUrl: `${RUTA_VISOR_360_BASE}?modelo=5`,
      carpetaBase: "imagenes",
      subcarpeta: "moto5",
      totalFrames: TOTAL_FRAMES_360
    },
    apartadosIngenieria: [
      {
        tipo: "diseno",
        titulo: "Diseño",
        explicacion: "Propuesta de movilidad única, práctica y divertida.",
        items: [
          {
            subtitulo: "ESTILO ÚNICO",
            detalle: "No es una moto, no es un scooter... ¡es una NAVi! Con un diseño inconfundible, la nueva Honda NAVi llegó para cambiarlo todo, a través de una propuesta de movilidad única, practica y divertida.",
            imagen: "assets/motos/navidiseno.png",
            fallbackImagen: "navidiseno.png"
          }
        ]
      },
      {
        tipo: "motor_transmision",
        titulo: "Motor y Transmisión",
        explicacion: "109 cc refrigerado por aire y transmisión automática CVT.",
        items: [
          {
            subtitulo: "CONFIABLE, ECONÓMICA Y DIVERTIDA",
            detalle: "El motor de la nueva Honda NAVi es de 109 cc, está refrigerado por aire y se asocia a una transmisión automática CVT. ¿El resultado? Un combo mecánico confiable y eficiente. Y una experiencia de manejo divertidísima por la ausencia de cambios y de embrague.",
            imagen: "assets/motos/navimotor.png",
            fallbackImagen: "navimotor.png"
          }
        ]
      },
      {
        tipo: "practicidad",
        titulo: "Practicidad",
        explicacion: "Dimensiones compactas, asiento bajo, baúl y economía.",
        items: [
          {
            subtitulo: "COMPACTA Y LIVIANA",
            detalle: "1808 milímetros de largo, 748 milímetros de ancho, 1039 milímetros de alto y 104 kilos de peso en orden de marcha. Números que hacen de la nueva Honda NAVI una moto fácil de manejar, de maniobrar y de estacionar.",
            imagen: "assets/motos/naviliviana.png",
            fallbackImagen: "naviliviana.png"
          },
          {
            subtitulo: "BAJA ALTURA DEL ASIENTO",
            detalle: "762 milímetros es la altura del asiento, que además es lo suficientemente largo para que cualquier piloto encuentre la posición de manejo que más se ajuste a su tamaño.",
            imagen: "assets/motos/naviasiento.png",
            fallbackImagen: "naviasiento.png"
          },
          {
            subtitulo: "BAÚL PORTAOBJETOS INTEGRADO",
            detalle: "Llevar tus cosas con vos nunca fue tan fácil; la nueva Honda NAVI incluye de serie un baúl portaobjetos integrado.",
            imagen: "assets/motos/navibaul.png",
            fallbackImagen: "navibaul.png"
          },
          {
            subtitulo: "ECONOMÍA DE COMBUSTIBLE",
            detalle: "Gracias al tanque de combustible de 3,5 litros y al trabajo eficiente del motor y de la transmisión, la nueva Honda NAVI ofrece una autonomía más que suficiente para los traslados en la ciudad.",
            imagen: "assets/motos/navieconomia.png",
            fallbackImagen: "navieconomia.png"
          }
        ]
      },
      {
        tipo: "frenos",
        titulo: "Frenos",
        explicacion: "Tambor de 130 mm en ambas ruedas con sistema CBS.",
        items: [
          {
            subtitulo: "CBS-COMBINED BRAKING SYSTEM",
            detalle: "La nueva Honda NAVI equipa frenos a tambor de 130 milímetros en ambas ruedas, que junto al sistema de frenado combinado (CBS), ofrecen una excelente respuesta en las detenciones.",
            imagen: "assets/motos/navifrenos.png",
            fallbackImagen: "navifrenos.png"
          }
        ]
      },
      {
        tipo: "suspension",
        titulo: "Suspensión",
        explicacion: "Horquilla delantera (89 mm) y mono-amortiguador (70 mm).",
        items: [
          {
            subtitulo: "CONFORT CITADINO",
            detalle: "La horquilla telescópica delantera de 89 milímetros de recorrido brinda una suspensión suave y precisa, ideal para absorber las irregularidades del camino y ofrecer una conducción cómoda en entornos urbanos.",
            imagen: "assets/motos/navidelantera.png",
            fallbackImagen: "navidelantera.png"
          },
          {
            subtitulo: "CONFORT CITADINO",
            detalle: "El mono-amortiguador trasero, con 70 milímetros de recorrido, complementa el confort de marcha al suavizar impactos y mantener la estabilidad, haciendo que cada trayecto en la ciudad sea más placentero.",
            imagen: "assets/motos/navitrasera.png",
            fallbackImagen: "navitrasera.png"
          }
        ]
      }
    ],
    precioARS: 2180000,
    precioUSD: 1700,
    imagen: "assets/motos/modelonavi.png",
    fallbackImagen: "modelonavi.png"
  }
];

const cuentasDemo = {
  usuario: { pass: "1234", role: "USUARIO", label: "Usuario" },
  "usuario@factory360.com": { pass: "1234", role: "USUARIO", label: "Usuario" },
  admin: { pass: "admin123", role: "ADMIN", label: "Admin" },
  "admin@factory360.com": { pass: "admin123", role: "ADMIN", label: "Admin" }
};