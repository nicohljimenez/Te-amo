// 1. Corazones pequeños en tonos pastel moviéndose de un lado a otro
const fondoCorazones = document.getElementById("fondoCorazones");
const coloresCorazon = ["#ffafcc", "#ffc8dd", "#cdb4db", "#bde0fe", "#f497b6"];

if (fondoCorazones) {
  for (let i = 0; i < 28; i++) {
    const corazon = document.createElement("span");
    corazon.className = "corazon-flotante";
    corazon.textContent = "♥";
    corazon.style.left = `${Math.random() * 96}%`;
    corazon.style.top = `${Math.random() * 96}%`;
    corazon.style.fontSize = `${12 + Math.random() * 14}px`;
    corazon.style.color = coloresCorazon[i % coloresCorazon.length];
    corazon.style.setProperty("--duracion", `${9 + Math.random() * 10}s`);
    corazon.style.setProperty("--retraso", `${-Math.random() * 10}s`);
    corazon.style.setProperty("--despX", `${(Math.random() > 0.5 ? 1 : -1) * (45 + Math.random() * 75)}px`);
    fondoCorazones.appendChild(corazon);
  }
}

// 2. Tus 15 cuadros: pon en `audio` la ruta exacta dentro de `descripciones/audios/`
const recuerdos = [
  {
    titulo: "Un dia especial para salir juntos",
    imagen: "descripciones/fotos/Imagen1.jpeg",
    descripcion: "La imagen del 7 de velitas, salimos juntos para disfrutar una noche viendo luces",
    audio: "descripciones/audios/3AM - Por Ti __ LETRA.mp3"
  },
  {
    titulo: "Nuestra primera foto juntos",
    imagen: "descripciones/fotos/imagen2.jpeg",
    descripcion: "Fue nuestra primera cita siendo novios y nuestra primera foto juntos",
    audio: "descripciones/audios/Andrey Serrano - Me Gustas Tanto.mp3"
  },
  {
    titulo: "Un atardecer inolvidable",
    imagen: "descripciones/fotos/imagen3.jpeg",
    descripcion: "Luego de nuestra primera cita, tomados de la mano vimos ese hermoso atardecer",
    audio: "descripciones/audios/Bad Bunny ft. Bomba Estéreo - Ojitos Lindos (Letra_Lyrics).mp3"
  },
  {
    titulo: "Miradas complices",
    imagen: "descripciones/fotos/imagen4.jpeg",
    descripcion: "Mi lugar favorito siempre fue mirarte.",
    audio: "descripciones/audios/Café Tacvba - Eres ; [Letra en Español].mp3"
  },
  {
    titulo: "Una linda salida en la noche",
    imagen: "descripciones/fotos/imagen5.jpeg",
    descripcion: "Nuestra primera salida en la noche, visitando la ciudad nocturna",
    audio: "descripciones/audios/Carín León - Desde Que Te Tengo.mp3"
  },
  {
    titulo: "El dia que conoci a mis suegros",
    imagen: "descripciones/fotos/conocia a tus papas.jpeg",
    descripcion: "Estaba muy nerviosa de conocer a las personas que te educaron y que te hicieron ser el gran hombre que eres",
    audio: "descripciones/audios/Emyl Rusev - Mil besos más.mp3"
  },
  {
    titulo: "Una salida al parque",
    imagen: "descripciones/fotos/dos loquitos en el parque.jpeg",
    descripcion: "Una maravillosa tarde en el parque pintando",
    audio: "descripciones/audios/Juanes - Es Por Ti (Letra).mp3"
  },
  {
    titulo: "Primer halloween juntos",
    imagen: "descripciones/fotos/imagen8.jpeg",
    descripcion: "La primera vez que fuimos a pedir dulces juntos, yo cantaba y tu los guardabas. Somos un equipo",
    audio: "descripciones/audios/Luna - Zoé (Letra_Lyrics) (Unplugged).mp3"
  },
  {
    titulo: "Dos loquitos",
    imagen: "descripciones/fotos/imagen9.jpeg",
    descripcion: "Un dia cualquiera que se hace especial con tu compañia",
    audio: "descripciones/audios/Maná - Bendita Tu Luz (feat. Juan Luis Guerra) (letra).mp3"
  },
  {
    titulo: "Complicidad perfecta",
    imagen: "descripciones/fotos/imagen10.jpeg",
    descripcion: "Contigo todo fluye bonito, natural y lleno de cariño.",
    audio: "descripciones/audios/Manuel Medrano - Bajo el agua.mp3"
  },
  {
    titulo: "La colección",
    imagen: "descripciones/fotos/nuestra primera coleccion de muñecos juntos.jpeg",
    descripcion: "La primera colección que armamos",
    audio: "descripciones/audios/Melendi ft. Ha_Ash - Destino o Casualidad (Letra).mp3"
  },
  {
    titulo: "El dia que todo inicio",
    imagen: "descripciones/fotos/el dia que todo inicio.jpeg",
    descripcion: "Un sabado primero de agosto de 2026, al rededor de las 7 de la tarde nuestros caminos se unieron",
    audio: "descripciones/audios/Sebastián Yatra - No hay nadie más  LETRA.mp3"
  },
  {
    titulo: "La primera noche",
    imagen: "descripciones/fotos/imagen13.jpeg",
    descripcion: "La primera vez que me desperte a tu lado",
    audio: "descripciones/audios/Morat - A Dónde Vamos (LETRA).mp3"
  },
  {
    titulo: "Un juego inolvidable",
    imagen: "descripciones/fotos/juegofutbol.jpeg",
    descripcion: "Fuimos a ver un partido de futbol benefico con los jugados veteranos de colombia",
    audio: "descripciones/audios/Morat - Aprender A Quererte (Letra).mp3"
  },
  {
    titulo: "Una competencia",
    imagen: "descripciones/fotos/imagen15.jpeg",
    descripcion: "El día que salimos a jugar y que te gane",
    audio: "descripciones/audios/Peter Manjarrés y Sergio Luis Rodríguez - Tragao De Ti.mp3"
  }
];

// 3. Crear los 15 cuadros y reproducir el audio correspondiente al voltear cada uno
const galeria = document.getElementById("galeria");
const reproductor = new Audio();
const btnDetenerAudio = document.getElementById("btnDetenerAudio");

if (btnDetenerAudio) {
  btnDetenerAudio.addEventListener("click", () => {
    reproductor.pause();
  });
}

if (galeria) {
  recuerdos.forEach((item, index) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-obra";
    tarjeta.innerHTML = `
      <div class="tarjeta-inner">
        <div class="cara cara-frente">
          <span class="numero-obra">Obra #${String(index + 1).padStart(2, "0")}</span>
          <div class="icono-carta">💗</div>
          <h3>${item.titulo}</h3>
          <span class="pista-tocar">Toca para descubrir</span>
        </div>

        <div class="cara cara-atras">
          <div class="marco-foto">
            <img src="${item.imagen}" alt="${item.titulo}" />
          </div>
          <div class="info-revelada">
            <h4>${item.titulo}</h4>
            <p>${item.descripcion}</p>
            ${item.audio ? '<span class="etiqueta-audio" data-estado-audio>♪ Reproduciendo canción...</span>' : ""}
          </div>
        </div>
      </div>
    `;

    const estadoAudio = tarjeta.querySelector("[data-estado-audio]");

    tarjeta.addEventListener("click", () => {
      const estaVolteada = tarjeta.classList.toggle("volteada");
      reproductor.pause();

      if (estaVolteada && item.audio) {
        reproductor.src = encodeURI(item.audio);
        reproductor.currentTime = 0;
        reproductor
          .play()
          .then(() => {
            if (estadoAudio) estadoAudio.textContent = "♪ Sonando su canción...";
          })
          .catch(() => {
            if (estadoAudio) {
              estadoAudio.textContent = "⚠ Revisa el nombre o ruta del archivo de audio";
            }
          });
      }
    });

    galeria.appendChild(tarjeta);
  });
}