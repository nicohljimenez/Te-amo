// ===== AQUÍ EDITAS TODO EL CONTENIDO =====
const CONFIG = {
  anio: 2026,                    // año del calendario (diciembre)
  para: "Mi amor",               // nombre de él
  whatsapp: "",                  // tu número con indicativo, ej. "573001234567" (para avisarte cuando canjee un vale). Vacío = sin botón
  // Tamaño de las casillas: b = grande, t = alta, w = ancha (las demás son pequeñas)
  tam: { 1:'b', 3:'t', 6:'w', 10:'b', 11:'w' },

  dias: {
    1:  { t:'web',  titulo:'Bienvenida', icono:'💋', src:'experiencias/dia1/index.html'},
    2:  { t:'web',    titulo:'Nuestro museo', icono:'💗', src:'experiencias/museo/ingreso.index.html' },
    3:  { t:'web',   titulo:'¿Que tanto nos conocemos?', icono:'💞', src:'experiencias/dia3/index.html'},
    4:  { t:'web',  titulo:'Vale de Besos', icono:'🎟️', src:'experiencias/dia4/index.html'  },
    5:  { t:'web',  titulo:'Rompecabeza', icono:'🧩', src:'experiencias/dia5/index.html'},
    6:  { t:'web',  titulo:'Una carta', icono:'💌', src:'experiencias/dia6/index.html'},
    7:  { t:'web',   titulo:'El día de velitas', icono:'💞', src:'experiencias/dia7/index.html' },
    8:  { t:'web',   titulo:'Mis emociones', icono:'🎁', src:'experiencias/dia8/index.html' },
    9:  { t:'web',  titulo:'Vale divertido', icono:'🎟️', src:'experiencias/ValeSalitre'},
    10: { t:'web',    titulo:'Un pequeño regalo', icono:'💗', src:'experiencias/dia10/index.html' },
    11: { t:'web',  titulo:'Una carta', icono:'💌', src:'experiencias/dia11/index.html'},
    12: { t:'web',  titulo:'Rompecabeza', icono:'🧩', src:'experiencias/dia12/index.html'},
    13: { t:'web',  titulo:'Hilo rojo', icono:'💌', src:'experiencias/dia13/index.html' },
    14: { t:'web',  titulo:'Rompecabeza', icono:'🧩', src:'experiencias/dia14/index.html'},
    15: { t:'web',  titulo:'Vale relajante', icono:'🎟️', src:'experiencias/dia15/index.html' },
    16: { t:'web',  titulo:'Una carta', icono:'💌', src:'experiencias/dia16/index.html' },
    17: { t:'web',  titulo:'Vale cinematografico', icono:'🎟️', src:'experiencias/dia17/index.html' },
    18: { t:'web',  titulo:'Rompecabeza', icono:'🧩', src:'experiencias/dia18/index.html'},   // o usa: src:'assets/video/cancion.mp4'
    19: { t:'web',  titulo:'Una carta', icono:'💌', src:'experiencias/dia19'},
    20: { t:'web',    titulo:'Juego de amor', icono:'🎮', src:'experiencias/juego-de-amor/index.html' },
    21: { t:'web',    titulo:'Te amo en 100 idiomas', icono:'💗', src:'experiencias/te-amo-idiomas/index.html' },
    22: { t:'web',  titulo:'Vale delicioso', icono:'💗', src:'experiencias/ValePicnic/index.html'},
    23: { t:'web',  titulo:'Todo lo que me gusta de ti', icono:'💋', src:'experiencias/dia23/index.html'}, 
    24: { t:'web',  titulo:'Nuestra navidad juntos', icono:'⭐', src:'experiencias/dia24/index.html'}
  }
};
