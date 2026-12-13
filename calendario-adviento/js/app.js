const $ = s => document.querySelector(s);
const ST = { get(k,d){ try{ return JSON.parse(localStorage.getItem('adv_'+k)) ?? d }catch(e){ return d } },
             set(k,v){ try{ localStorage.setItem('adv_'+k, JSON.stringify(v)) }catch(e){} } };
const prueba = +new URLSearchParams(location.search).get('dia') || 0;   // ?dia=24 para probar todo
const MES = 11;                                                         // diciembre (0 = enero)
const abre = d => prueba ? d <= prueba : new Date() >= new Date(CONFIG.anio, MES, d);
let vivos = [], timers = [];

function el(tag, cls, html){ const e = document.createElement(tag); if(cls) e.className = cls; if(html != null) e.innerHTML = html; return e; }
function aviso(t){ const a = $('#aviso'); a.textContent = t; a.classList.add('on'); setTimeout(() => a.classList.remove('on'), 2600); }
function lluvia(emo='💗'){ for(let i=0;i<18;i++){ const s = el('span','lluvia',emo); s.style.left = Math.random()*95+'vw'; s.style.animationDelay = Math.random()*.8+'s'; document.body.append(s); setTimeout(()=>s.remove(),3500); } }

// ---------- Calendario ----------
function pintar(){
  const g = $('#grid'); g.innerHTML = '';
  const vistos = ST.get('vistos', []); let libres = 0;
  $('#titulo').textContent = `Para ti, ${CONFIG.para}`;
  for(let d=1; d<=24; d++){
    const c = CONFIG.dias[d], ok = abre(d); if(ok) libres++;
    const b = el('button', `tile ${CONFIG.tam[d]||''} ${ok?'':'lock'} ${vistos.includes(d)?'ok':''}`,
      `<span class="ic">${ok ? c.icono : '🔒'}</span><span class="num">${d}</span><span class="pill">${!ok ? d+' dic' : vistos.includes(d) ? 'Listo' : 'Abrir'}</span>`);
    b.onclick = () => { if(!abre(d)){ b.classList.add('sacude'); setTimeout(()=>b.classList.remove('sacude'),400); aviso(`Todavía no 😉 Se abre el ${d} de diciembre`); } else abrir(d); };
    g.append(b);
  }
  $('#resumen').textContent = `Hay ${libres} sorpresa${libres===1?'':'s'} disponible${libres===1?'':'s'}. Una nueva cada día.`;
}

function abrir(d){
  const c = CONFIG.dias[d], cuerpo = $('#mcuerpo');
  $('#mtitulo').textContent = `${d} · ${c.titulo}`;
  cuerpo.innerHTML = ''; cuerpo.className = c.t === 'web' ? 'full' : '';
  VISTAS[c.t](c, d, cuerpo);
  $('#modal').hidden = false; document.body.style.overflow = 'hidden';
  const v = ST.get('vistos', []); if(!v.includes(d)){ v.push(d); ST.set('vistos', v); }
}
function cerrar(){
  vivos.forEach(a => a.pause()); vivos = []; timers.forEach(clearInterval); timers = [];
  $('#mcuerpo').innerHTML = ''; $('#modal').hidden = true; document.body.style.overflow = ''; pintar();
}
$('#cerrar').onclick = cerrar;
document.addEventListener('keydown', e => { if(e.key==='Escape' && !$('#modal').hidden) cerrar(); });

// ---------- Reproductor de audio ----------
function player(src, etiqueta='Dale play', auto=false){
  const w = el('div','pl',`<button class="pb" aria-label="Reproducir">▶</button><div class="pt"><b>${etiqueta}</b><input type="range" min="0" max="100" value="0" aria-label="Progreso"></div>`);
  const a = new Audio(src), b = w.querySelector('button'), r = w.querySelector('input'); vivos.push(a);
  b.onclick = () => a.paused ? a.play() : a.pause();
  a.onplay = () => b.textContent = '❚❚'; a.onpause = () => b.textContent = '▶';
  a.ontimeupdate = () => r.value = (a.currentTime / a.duration * 100) || 0;
  r.oninput = () => a.currentTime = r.value / 100 * a.duration;
  a.onerror = () => etiqueta && (w.querySelector('b').textContent = 'No encuentro el audio: ' + src);
  if(auto) a.play().catch(()=>{});
  return w;
}

// ---------- Tipos de casilla ----------
const VISTAS = {
  audio(c,d,box){ box.append(el('p','txt',c.texto||''), player(c.src,'Audio · '+c.titulo)); },

  web(c,d,box){ box.append(Object.assign(el('iframe'),{src:c.src,allow:'autoplay; fullscreen'})); },

  carta(c,d,box){ if(c.musica) box.append(player(c.musica,'Música de fondo',true)); box.append(el('div','carta',c.texto)); },

  lista(c,d,box){ const u = el('ul','lista'); c.items.forEach(i => u.append(el('li','',i))); box.append(u); },

  links(c,d,box){ c.links.forEach(l => box.append(Object.assign(el('a','lnk','▶ '+l.n),{href:l.u,target:'_blank',rel:'noopener'}))); },

  video(c,d,box){
    box.append(el('p','txt',c.texto||''));
    box.append(c.youtube ? Object.assign(el('iframe','vid'),{src:`https://www.youtube-nocookie.com/embed/${c.youtube}?rel=0`,allow:'autoplay; encrypted-media; fullscreen',allowFullscreen:true})
                         : Object.assign(el('video'),{src:c.src,controls:true,playsInline:true}));
  },

  comparar(c,d,box){
    const w = el('div','cmp',`<img src="${c.b}" alt="${c.fb}"><img class="top" src="${c.a}" alt="${c.fa}"><input type="range" min="0" max="100" value="100" aria-label="Deslizar">`);
    const top = w.querySelector('.top'), r = w.querySelector('input'), tag = el('p','txt',`<span class="tag">${c.fa}</span>`);
    r.oninput = () => { top.style.clipPath = `inset(0 ${100-r.value}% 0 0)`; tag.innerHTML = `<span class="tag">${r.value > 50 ? c.fa : c.fb}</span>`; };
    box.append(el('p','txt','Desliza hacia la izquierda ←'), w, tag);
  },

  vale(c,d,box){
    const k = 'vale'+d, veces = () => ST.get(k, 0), unico = c.uso === 'unico';
    const card = el('div','vale',`<div class="ic">${c.icono}</div><h3>${c.titulo}</h3><p class="txt">${c.desc}</p><p class="cuenta" hidden></p><p class="txt" id="est"></p>`);
    const btn = el('button','btn','Canjear'), est = card.querySelector('#est'), cu = card.querySelector('.cuenta');
    const estado = () => { est.textContent = unico ? (veces() ? `Canjeado el ${veces()} ✓` : 'Válido por 1 solo uso') : `Uso infinito · canjeado ${veces()} ${veces()===1?'vez':'veces'}`; btn.disabled = unico && !!veces() || cerrado(); };
    let cerrado = () => false;
    if(c.cuentaHasta){                                    // día 24: cuenta regresiva hasta la medianoche
      const fin = prueba ? Date.now() + 15000 : new Date(CONFIG.anio, MES, d + 1).getTime();   // 00:00 del 25 dic
      cerrado = () => Date.now() < fin; cu.hidden = false;
      const t = () => { const s = Math.max(0, Math.floor((fin - Date.now())/1000)); cu.textContent = s ? [s/3600|0, s/60%60|0, s%60].map(n => String(n).padStart(2,'0')).join(':') : '¡Es medianoche! ✨'; estado(); };
      t(); timers.push(setInterval(t, 1000));
    } else estado();
    btn.onclick = () => {
      if(unico){ if(veces()) return; ST.set(k, new Date().toLocaleString('es-CO')); } else ST.set(k, veces()+1);
      lluvia(c.icono); estado(); aviso('¡Vale canjeado! 💗');
      if(CONFIG.whatsapp) box.append(Object.assign(el('a','lnk','Avisarle a mi amor por WhatsApp 💬'),{href:`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('Canjeé el vale: '+c.titulo+' 💗')}`,target:'_blank'}));
    };
    box.append(card, btn);
  },

  quiz(c,d,box){
    let i = 0, ok = 0;
    const paso = () => {
      box.innerHTML = '';
      if(i >= c.preguntas.length){
        const gana = ok === c.preguntas.length;
        box.append(el('div','vale',`<div class="ic">${gana?'😘':'🥲'}</div><h3>${gana?'¡Ganaste un beso!':'Sin besos esta vez'}</h3><p class="txt">Acertaste ${ok} de ${c.preguntas.length}.</p>`));
        const b = el('button','btn','Intentar de nuevo'); b.onclick = () => { i = ok = 0; paso(); }; box.append(b);
        if(gana) lluvia('💋'); return;
      }
      const q = c.preguntas[i]; box.append(el('p','txt',`<b>Pregunta ${i+1} de ${c.preguntas.length}</b>`), el('h2','',q.p));
      q.o.forEach((t,n) => { const b = el('button','opt',t); b.onclick = () => {
        box.querySelectorAll('.opt').forEach((x,m) => { x.disabled = true; if(m === q.c) x.classList.add('si'); });
        if(n === q.c) ok++; else b.classList.add('no');
        const s = el('button','btn', i+1 === c.preguntas.length ? 'Ver resultado' : 'Siguiente'); s.onclick = () => { i++; paso(); }; box.append(el('p','txt', n===q.c ? '¡Correcto! 💗' : 'Esta era la correcta 👆'), s); };
        box.append(b); });
    };
    paso();
  },

  puzzle(c,d,box){
    const F = c.filas, C = c.cols, N = F*C; let orden, sel = null;
    if(c.audio) box.append(player(c.audio,'Escucha mientras armas el rompecabezas'));
    const msg = el('p','txt','Toca dos piezas para cambiarlas de lugar.'), tab = el('div','tab');
    const img = new Image(); img.src = c.img;
    img.onerror = () => msg.textContent = 'No encuentro la imagen: ' + c.img;
    img.onload = () => { tab.style.aspectRatio = img.width/img.height; tab.style.maxHeight = '65vh'; tab.style.width = `min(100%, calc(65vh * ${img.width/img.height}))`; barajar(); };
    tab.style.gridTemplate = `repeat(${F},1fr) / repeat(${C},1fr)`;
    const barajar = () => { do { orden = [...Array(N).keys()].sort(()=>Math.random()-.5) } while(orden.every((v,i)=>v===i)); sel = null; dibujar(); };
    function dibujar(){
      tab.innerHTML = '';
      orden.forEach((v,pos) => {
        const p = el('div','pz'+(sel===pos?' sel':'')), x = v % C, y = v / C | 0;
        p.style.backgroundImage = `url("${c.img}")`; p.style.backgroundSize = `${C*100}% ${F*100}%`;
        p.style.backgroundPosition = `${C>1 ? x/(C-1)*100 : 0}% ${F>1 ? y/(F-1)*100 : 0}%`;
        p.onclick = () => { if(sel === null) sel = pos; else { [orden[sel], orden[pos]] = [orden[pos], orden[sel]]; sel = null; } dibujar(); if(orden.every((q,i)=>q===i)) ganar(); };
        tab.append(p);
      });
    }
    function ganar(){ tab.querySelectorAll('.pz').forEach(p => { p.style.borderRadius = 0; p.onclick = null; }); tab.style.gap = 0; msg.textContent = '¡Lo lograste! 💗'; lluvia('💗'); }
    const re = el('button','btn','Mezclar de nuevo'); re.onclick = () => { tab.style.gap = ''; msg.textContent = 'Toca dos piezas para cambiarlas de lugar.'; barajar(); };
    box.append(msg, tab, re);
  }
};

pintar();
