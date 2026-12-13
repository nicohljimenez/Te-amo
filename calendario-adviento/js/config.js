// ===== AQUÍ EDITAS TODO EL CONTENIDO =====
const CONFIG = {
  anio: 2026,                    // año del calendario (diciembre)
  para: "Mi amor",               // nombre de él
  whatsapp: "",                  // tu número con indicativo, ej. "573001234567" (para avisarte cuando canjee un vale). Vacío = sin botón
  // Tamaño de las casillas: b = grande, t = alta, w = ancha (las demás son pequeñas)
  tam: { 1:'b', 3:'t', 6:'w', 10:'b', 11:'w' },

  dias: {
    1:  { t:'web',  titulo:'Bienvenida', icono:'💗', src:'experiencias/dia1/index.html'},
    2:  { t:'web',    titulo:'Nuestro museo', icono:'💗', src:'experiencias/museo/ingreso.index.html' },
    3:  { t:'quiz',   titulo:'¿Cuánto nos conoces?', icono:'🧦', preguntas:[
          { p:'¿Dónde fue nuestra primera cita?', o:['Opción A','Opción B','Opción C'], c:0 },
          { p:'¿Cuál fue la primera canción que te dediqué?', o:['Opción A','Opción B','Opción C'], c:1 },
          { p:'Pregunta 3', o:['A','B','C'], c:2 },
          { p:'Pregunta 4', o:['A','B','C'], c:0 },
          { p:'Pregunta 5', o:['A','B','C'], c:1 },
          { p:'Pregunta 6', o:['A','B','C'], c:2 } ] },
    4:  { t:'vale',   titulo:'Vale por un beso', icono:'💋', desc:'Te doy un vale de uso infinito para darte besos cuando quieras.', uso:'infinito' },
    5:  { t:'web',  titulo:'Bienvenida', icono:'💗', src:'experiencias/dia5/index.html'},
    6:  { t:'web',  titulo:'Bienvenida', icono:'💗', src:'experiencias/dia6/index.html'},
    7:  { t:'puzzle', titulo:'Otro recuerdo', icono:'✉️', img:'assets/img/puzzle07.jpg', filas:3, cols:3, audio:'assets/audio/dia07.mp3' },
    8:  { t:'puzzle', titulo:'Rompecabezas', icono:'🎁', img:'assets/img/puzzle08.jpg', filas:3, cols:3 },
    9:  { t:'web',  titulo:'Bienvenida', icono:'💗', src:'experiencias/ValeSalitre'},
    10: { t:'web',    titulo:'Un pequeño regalo', icono:'💗', src:'experiencias/dia10/index.html' },
    11: { t:'web',  titulo:'Bienvenida', icono:'💗', src:'experiencias/dia11/index.html'},
    12: { t:'web',  titulo:'Bienvenida', icono:'💗', src:'experiencias/dia12/index.html'},
    13: { t:'carta',  titulo:'Otra carta', icono:'🎁', texto:'Mi amor,\n\nEscribe aquí tu carta…\n\nCon amor,\nTu nombre' },
    14: { t:'web',  titulo:'Bienvenida', icono:'💗', src:'experiencias/dia14/index.html'},
    15: { t:'vale',   titulo:'Vale: día de spa', icono:'🧖', desc:'Te invito a una tarde relajante con masaje y mascarillas.', uso:'unico' },
    16: { t:'comparar', titulo:'Antes y ahora', icono:'📷', a:'assets/img/primera.jpg', b:'assets/img/ultima.jpg', fa:'Nuestra primera foto', fb:'Nuestra última foto' },
    17: { t:'vale',   titulo:'Vale: ver una peli juntos', icono:'🎬', desc:'Te invito a ver una película que tú escojas.', uso:'unico' },
    18: { t:'web',  titulo:'Bienvenida', icono:'💗', src:'experiencias/dia18/index.html'},   // o usa: src:'assets/video/cancion.mp4'
    19: { t:'web',  titulo:'Bienvenida', icono:'💗', src:'experiencias/dia19'},
    20: { t:'web',    titulo:'Juego de amor', icono:'🎮', src:'experiencias/juego-de-amor/index.html' },
    21: { t:'web',    titulo:'Te amo en 100 idiomas', icono:'💗', src:'experiencias/te-amo-idiomas/index.html' },
    22: { t:'web',  titulo:'Bienvenida', icono:'💗', src:'experiencias/ValePicnic/index.html'},
    23: { t:'lista',  titulo:'Lo que me gusta de ti', icono:'💞', items:['Tu sonrisa','Tu forma de reír','Escribe aquí más cosas…'] },
    24: { t:'vale',   titulo:'Vale: pedir un deseo juntos', icono:'⭐', desc:'Vamos a pedir un deseo juntos.', uso:'unico', cuentaHasta:'medianoche' }
  }
};
