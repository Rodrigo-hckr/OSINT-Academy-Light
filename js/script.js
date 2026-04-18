// ══════════════════════════════════════════════════════════════
// DATOS ESTÁTICOS
// ══════════════════════════════════════════════════════════════
// Usuarios predefinidos para autenticación
const USERS = [
  {email:'admin@osint.dev',   password:'Admin123!',  username:'admin_root',  role:'admin',   xp:5000},
  {email:'student@osint.dev', password:'Student1!',  username:'analyst_01',  role:'student', xp:340},
  {email:'guest@osint.dev',   password:'Guest123!',  username:'guest_user',  role:'guest',   xp:0},
]

// Módulos de aprendizaje disponibles
const MODULES = [
  {id:'m1',slug:'google-dorks',   title:'Google Dorks & búsqueda avanzada',  desc:'Operadores avanzados para indexar información pública.',  diff:'beginner',     xp:100, order:1},
  {id:'m2',slug:'redes-sociales', title:'OSINT en redes sociales',            desc:'Recolección de datos de perfiles y análisis de metadatos.',diff:'intermediate', xp:150, order:2},
  {id:'m3',slug:'shodan-censys',  title:'Shodan & Censys recon',              desc:'Búsqueda de dispositivos expuestos, puertos y certificados.',diff:'intermediate',xp:200, order:3},
  {id:'m4',slug:'dns-dominios',   title:'DNS & enumeración de dominios',      desc:'Amass, Subfinder y técnicas de enumeración pasiva.',       diff:'advanced',     xp:250, order:4},
  {id:'m5',slug:'metadatos',      title:'Análisis de metadatos',              desc:'ExifTool, PDFs y Office. Extracción con Python.',          diff:'advanced',     xp:300, order:5},
]

// Preguntas de los quizzes por módulo
const QUESTIONS = {
  m1:[ // Módulo 1: Google Dorks
    {tag:'RECOLECCIÓN PASIVA',text:'¿Cuál técnica se considera OSINT pasivo y minimiza el riesgo de detección?',code:null,xp:15,
     opts:[
       {t:'Enviar solicitudes directas al servidor del objetivo para obtener banners',c:false,e:'Incorrecto. Contactar el servidor es OSINT activo y genera registros en sus logs.'},
       {t:'Consultar bases de datos públicas de registros DNS sin interactuar con el objetivo',c:true,e:'Correcto. El OSINT pasivo consulta fuentes externas sin generar tráfico hacia el objetivo, evitando alertar sus sistemas de detección.'},
       {t:'Realizar escaneos de puertos con Nmap sobre el rango IP del objetivo',c:false,e:'Incorrecto. Nmap genera tráfico directo — es técnica activa.'},
       {t:'Intentar conexión SSH para verificar la versión del servicio',c:false,e:'Incorrecto. Conectarse a SSH es activo y puede constituir acceso no autorizado.'},
     ]},
    {tag:'OPERADORES AVANZADOS',text:'¿Qué dork busca PDFs con "confidential" en un dominio específico?',code:null,xp:15,
     opts:[
       {t:'inurl:confidential filetype:pdf site:ejemplo.com',c:false,e:'Casi. inurl: busca en la URL, no garantiza que "confidential" esté en el contenido.'},
       {t:'site:ejemplo.com filetype:pdf "confidential"',c:true,e:'Correcto. site: limita el dominio, filetype: el tipo de archivo y las comillas garantizan búsqueda exacta en el contenido.'},
       {t:'domain:ejemplo.com type:pdf contains:confidential',c:false,e:'Incorrecto. Los operadores domain: y contains: no son válidos en Google.'},
       {t:'ext:pdf host:ejemplo.com keyword:confidential',c:false,e:'Incorrecto. ext: y host: no son operadores de Google.'},
     ]},
    {tag:'PYTHON SEGURO',text:'¿Qué vulnerabilidad presenta este código?',
     code:'import subprocess\n\ndef lookup(domain):\n    result = subprocess.run(\n        f"whois {domain}",\n        shell=True\n    )\n    return result.stdout',
     xp:20,
     opts:[
       {t:'Usa subprocess innecesariamente para algo que se puede hacer con requests',c:false,e:'Incorrecto. El problema no es usar subprocess, sino cómo se usa.'},
       {t:'Inyección de comandos (Command Injection) por shell=True con input sin sanitizar',c:true,e:'Correcto. Si domain="google.com; rm -rf /", el comando se ejecutará completo. Solución: ["whois", domain] con shell=False.'},
       {t:'El módulo subprocess está deprecado en Python 3.11+',c:false,e:'Incorrecto. subprocess está vigente y es la forma recomendada.'},
       {t:'La función no tiene manejo de excepciones',c:false,e:'Válido pero no es la vulnerabilidad principal de seguridad.'},
     ]},
  ],
  m2:[ // Módulo 2: Redes sociales
    {tag:'OPSEC & ANONIMATO',text:'¿Cuál es la práctica de OPSEC más crítica en una investigación OSINT?',code:null,xp:15,
     opts:[
       {t:'Usar siempre el mismo alias en todas las plataformas para coherencia',c:false,e:'Incorrecto. Un alias único permite correlacionar todas tus acciones fácilmente.'},
       {t:'Documentar cada acción para el informe final',c:false,e:'Buena práctica pero no es la medida de OPSEC más crítica.'},
       {t:'Separar completamente la infraestructura de tu identidad real (sock puppets, VMs, VPN)',c:true,e:'Correcto. La separación de infraestructura es el pilar del OPSEC. VMs, identidades sintéticas y VPN evitan vincular la investigación con tu identidad real.'},
       {t:'Realizar investigaciones solo en horario laboral',c:false,e:'Incorrecto. El horario no es relevante para el OPSEC técnico.'},
     ]},
    {tag:'RECONOCIMIENTO',text:'¿Qué herramienta Python es mejor para analizar metadatos EXIF de imágenes?',code:null,xp:15,
     opts:[
       {t:'hashlib — genera hashes para identificar imágenes duplicadas',c:false,e:'Incorrecto. hashlib genera hashes pero no extrae metadatos EXIF.'},
       {t:'PIL/Pillow con ._getexif() o la librería exifread',c:true,e:'Correcto. Pillow y exifread son estándar para EXIF. Pueden revelar GPS, modelo de cámara y timestamps.'},
       {t:'struct — para parsear bytes en formato binario',c:false,e:'Incorrecto. struct puede leer bytes pero no interpreta el formato EXIF.'},
       {t:'os.stat() — obtiene metadatos del sistema de archivos',c:false,e:'Incorrecto. os.stat() da metadatos del SO, no EXIF embebido en la imagen.'},
     ]},
  ],
  m3:[ // Módulo 3: Shodan & Censys
    {tag:'SHODAN',text:'¿Qué operador de Shodan muestra dispositivos con el puerto 22 abierto en España?',code:null,xp:15,
     opts:[
       {t:'port:22 country:ES',c:true,e:'Correcto. Shodan usa port: para filtrar por puerto y country: para el código ISO del país.'},
       {t:'ssh country=spain',c:false,e:'Incorrecto. Shodan no usa el nombre completo del país ni el operador =.'},
       {t:'open:22 region:ES',c:false,e:'Incorrecto. Los operadores open: y region: no existen en Shodan.'},
       {t:'service:ssh location:spain',c:false,e:'Incorrecto. Aunque service: existe, location: no es un operador válido de Shodan.'},
     ]},
  ],
  m4:[ // Módulo 4: DNS & dominios
    {tag:'DNS ENUM',text:'¿Qué tipo de registro DNS almacena la dirección IPv6 de un dominio?',code:null,xp:15,
     opts:[
       {t:'A record',c:false,e:'Incorrecto. El registro A almacena direcciones IPv4.'},
       {t:'AAAA record',c:true,e:'Correcto. El registro AAAA (quad-A) almacena direcciones IPv6 de 128 bits.'},
       {t:'MX record',c:false,e:'Incorrecto. MX indica el servidor de correo del dominio.'},
       {t:'CNAME record',c:false,e:'Incorrecto. CNAME es un alias que apunta a otro dominio.'},
     ]},
  ],
  m5:[ // Módulo 5: Metadatos
    {tag:'METADATOS',text:'¿Qué comando de ExifTool elimina TODOS los metadatos de una imagen antes de publicarla?',code:null,xp:20,
     opts:[
       {t:'exiftool -delete imagen.jpg',c:false,e:'Incorrecto. -delete no es un parámetro válido de ExifTool.'},
       {t:'exiftool -all= imagen.jpg',c:true,e:'Correcto. exiftool -all= elimina todos los metadatos. El = sin valor borra el campo. Esencial antes de publicar imágenes en investigaciones.'},
       {t:'exiftool --clean imagen.jpg',c:false,e:'Incorrecto. --clean no existe en ExifTool.'},
       {t:'exiftool -strip imagen.jpg',c:false,e:'Incorrecto. -strip no es un parámetro de ExifTool.'},
     ]},
  ],
}

// ══════════════════════════════════════════════════════════════
// ESTADO DE LA APLICACIÓN
// ══════════════════════════════════════════════════════════════
// Objeto que mantiene el estado global de la aplicación
let state = {
  user: null, // Usuario autenticado
  xp: 0, // XP total del usuario
  progress: {m1:0,m2:0,m3:0,m4:0,m5:0}, // Progreso de módulos (0-100)
  scores: {}, // Puntajes de quizzes
  // Quiz actual
  currentModule: null, // Módulo en quiz
  questions: [], // Preguntas del quiz actual
  qIndex: 0, // Índice de pregunta actual
  answered: false, // Si se respondió la pregunta actual
  timeLeft: 90, // Tiempo restante en segundos
  timerRef: null, // Referencia al temporizador
  sessionXP: 0, // XP ganado en la sesión actual
  totalAnswered: 0, // Total de preguntas respondidas
  totalCorrect: 0, // Total de respuestas correctas
  // Lab
  termHistory: [], // Historial de comandos en terminal
  termHistIdx: -1, // Índice en historial
  objectives: {dork:false,whois:false,dns:false,shodan:false,meta:false}, // Objetivos completados en lab
}

// ══════════════════════════════════════════════════════════════
// AUTENTICACIÓN
// ══════════════════════════════════════════════════════════════
// Función para autocompletar campos de demo
function fillDemo(e,p){
  document.getElementById('inp-email').value=e
  document.getElementById('inp-pass').value=p
}

// Función principal de login
function doLogin(){
  const email = document.getElementById('inp-email').value.trim().toLowerCase()
  const pass  = document.getElementById('inp-pass').value
  const errEl = document.getElementById('login-error')
  errEl.classList.add('hidden')

  const user = USERS.find(u=>u.email===email && u.password===pass)
  if(!user){
    errEl.textContent='Credenciales incorrectas. Usa las cuentas de demo.'
    errEl.classList.remove('hidden')
    return
  }
  state.user = user
  state.xp   = user.xp

  document.getElementById('screen-login').classList.remove('active')
  document.getElementById('screen-app').classList.add('active')
  initApp()
}

// Evento para login con Enter
document.getElementById('inp-pass').addEventListener('keydown', e=>{
  if(e.key==='Enter') doLogin()
})

// Función de logout
function doLogout(){
  state = {user:null,xp:0,progress:{m1:0,m2:0,m3:0,m4:0,m5:0},scores:{},currentModule:null,questions:[],qIndex:0,answered:false,timeLeft:90,timerRef:null,sessionXP:0,totalAnswered:0,totalCorrect:0,termHistory:[],termHistIdx:-1,objectives:{dork:false,whois:false,dns:false,shodan:false,meta:false}}
  document.getElementById('screen-app').classList.remove('active')
  document.getElementById('screen-login').classList.add('active')
  document.getElementById('inp-email').value=''
  document.getElementById('inp-pass').value=''
}

// ══════════════════════════════════════════════════════════════
// INICIALIZACIÓN DE LA APP
// ══════════════════════════════════════════════════════════════
// Función principal de inicialización después del login
function initApp(){
  updateSidebar()
  renderDashboard()
  renderQuizSelect()
  initLab()
  showView('dashboard')
}

// Función para calcular el rango basado en XP
function getRank(xp){
  if(xp>=4000) return 'MASTER'
  if(xp>=2000) return 'EXPERT'
  if(xp>=1000) return 'SENIOR'
  if(xp>=300)  return 'ANALYST'
  return 'RECRUIT'
}

// Actualizar la información en la sidebar
function updateSidebar(){
  const u = state.user
  document.getElementById('sb-av').textContent   = u.username[0].toUpperCase()
  document.getElementById('sb-name').textContent = u.username
  const rank = getRank(state.xp)
  document.getElementById('sb-rank').textContent = rank
  const pct = Math.min(100, Math.floor((state.xp % 500) / 5))
  document.getElementById('xp-fill').style.width = pct+'%'
  document.getElementById('xp-label').textContent = state.xp+' XP'
}

// Cambiar vista activa
function showView(id){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'))
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'))
  document.getElementById('view-'+id).classList.add('active')
  const navId = id==='quiz-select'||id==='quiz' ? 'nav-quiz' : 'nav-'+id
  const navEl = document.getElementById(navId)
  if(navEl) navEl.classList.add('active')
  if(id==='ranking') renderRanking()
}

// ══════════════════════════════════════════════════════════════
// DASHBOARD
// ══════════════════════════════════════════════════════════════
// Renderizar el dashboard principal
function renderDashboard(){
  const u = state.user
  const rank = getRank(state.xp)
  document.getElementById('dash-title').textContent = 'Bienvenido, '+u.username
  document.getElementById('dash-sub').textContent   = '// osint_recon_framework :: '+rank
  document.getElementById('d-xp').textContent    = state.xp
  document.getElementById('d-rank').textContent  = rank
  const done = Object.values(state.progress).filter(v=>v>=100).length
  document.getElementById('d-mods').textContent  = done+'/'+MODULES.length
  const attempts = state.totalAnswered
  document.getElementById('d-score').textContent = attempts>0 ? Math.round((state.totalCorrect/attempts)*100)+'%' : '—'

  const grid = document.getElementById('modules-grid')
  grid.innerHTML = MODULES.map(m=>moduleCard(m,true)).join('')
}

// Generar HTML para una tarjeta de módulo
function moduleCard(m, withActions){
  const pct = state.progress[m.id]||0
  const status = pct>=100?'done':pct>0?'prog':'avail'
  const label  = {done:'COMPLETADO',prog:'EN CURSO',avail:'DISPONIBLE'}[status]
  const cls    = {done:'badge-done',prog:'badge-prog',avail:'badge-avail'}[status]
  const actions = withActions ? `<div class="mod-actions">
    <button class="btn-quiz" onclick="startQuiz('${m.id}')">Quiz</button>
    <button class="btn-lab"  onclick="showView('lab')">Lab</button>
  </div>` : ''
  return `<div class="mod-card">
    <div class="mod-head"><span class="mod-slug">${m.slug}</span><span class="mod-badge ${cls}">${label}</span></div>
    <div class="mod-name">${m.title}</div>
    <div class="mod-desc">${m.desc}</div>
    <div class="mod-foot"><span class="mod-diff">// ${m.diff}</span><span class="mod-xp">+${m.xp} XP</span></div>
    <div class="prog-bar"><div class="prog-fill" style="width:${pct}%"></div></div>
    ${actions}
  </div>`
}

// Renderizar la selección de quiz
function renderQuizSelect(){
  document.getElementById('quiz-select-grid').innerHTML =
    MODULES.map(m=>`<div class="mod-card" onclick="startQuiz('${m.id}')">
      <div class="mod-head"><span class="mod-slug">${m.slug}</span><span class="mod-badge badge-avail">INICIAR</span></div>
      <div class="mod-name">${m.title}</div>
      <div class="mod-desc">${m.desc}</div>
      <div class="mod-foot"><span class="mod-diff">// ${m.diff}</span><span class="mod-xp">+${m.xp} XP</span></div>
    </div>`).join('')
}

// ══════════════════════════════════════════════════════════════
// QUIZ
// ══════════════════════════════════════════════════════════════
// Iniciar un quiz para un módulo
function startQuiz(moduleId){
  const qs = QUESTIONS[moduleId]
  if(!qs||!qs.length){ alert('Módulo sin preguntas aún.'); return }
  state.currentModule = moduleId
  state.questions     = [...qs]
  state.qIndex        = 0
  state.sessionXP     = 0
  state.answered      = false
  showView('quiz')
  loadQuestion()
}

// Cargar la pregunta actual
function loadQuestion(){
  if(state.qIndex>=state.questions.length){ showResults(); return }
  const q = state.questions[state.qIndex]
  state.answered = false
  clearInterval(state.timerRef)
  state.timeLeft = 90
  updateTimer()

  document.getElementById('q-counter').textContent = 'Pregunta '+(state.qIndex+1)+'/'+state.questions.length
  document.getElementById('q-pfill').style.width   = ((state.qIndex+1)/state.questions.length*100)+'%'
  document.getElementById('q-tag').textContent     = q.tag
  document.getElementById('q-text').textContent    = q.text
  document.getElementById('q-xp-gained').textContent = ''
  document.getElementById('btn-next').disabled     = true

  const codeEl = document.getElementById('q-code')
  if(q.code){ codeEl.textContent=q.code; codeEl.classList.remove('hidden') }
  else       { codeEl.classList.add('hidden') }

  const fb = document.getElementById('q-fb')
  fb.className='feedback hidden'; fb.innerHTML=''

  const letters=['A','B','C','D']
  document.getElementById('q-opts').innerHTML = q.opts.map((o,i)=>`
    <button class="opt" onclick="selectOpt(${i})" id="opt-${i}">
      <span class="opt-letter">${letters[i]}</span>
      <span class="opt-text">${o.t}</span>
    </button>`).join('')

  state.timerRef = setInterval(()=>{
    state.timeLeft--
    updateTimer()
    if(state.timeLeft<=0){ clearInterval(state.timerRef); autoFail() }
  },1000)
}

// Actualizar el temporizador
function updateTimer(){
  const m=String(Math.floor(state.timeLeft/60)).padStart(2,'0')
  const s=String(state.timeLeft%60).padStart(2,'0')
  const el=document.getElementById('q-timer')
  el.textContent=m+':'+s
  el.className='quiz-timer'+(state.timeLeft<=15?' warn':'')
}

// Seleccionar una opción
function selectOpt(idx){
  if(state.answered) return
  clearInterval(state.timerRef)
  state.answered=true
  const q=state.questions[state.qIndex]
  const correct=q.opts[idx].c
  state.totalAnswered++
  if(correct) state.totalCorrect++

  q.opts.forEach((_,i)=>{
    const el=document.getElementById('opt-'+i)
    el.disabled=true
    if(q.opts[i].c)  el.classList.add('correct')
    else if(i===idx) el.classList.add('wrong')
  })

  const fb=document.getElementById('q-fb')
  if(correct){
    const xp=Math.max(5,Math.floor(state.timeLeft/3)+q.xp)
    state.xp+=xp; state.sessionXP+=xp
    updateSidebar()
    document.getElementById('q-xp-gained').textContent='+'+xp+' XP'
    fb.className='feedback ok'
    fb.innerHTML='<strong>Correcto</strong><p>'+q.opts[idx].e+'</p>'
  } else {
    fb.className='feedback err'
    fb.innerHTML='<strong>Incorrecto</strong><p>'+q.opts.find(o=>o.c).e+'</p>'
  }
  fb.classList.remove('hidden')
  document.getElementById('btn-next').disabled=false
}

// Fallo automático por tiempo
function autoFail(){
  if(state.answered) return
  state.answered=true; state.totalAnswered++
  const q=state.questions[state.qIndex]
  q.opts.forEach((_,i)=>{ const el=document.getElementById('opt-'+i); el.disabled=true; if(q.opts[i].c) el.classList.add('correct') })
  const fb=document.getElementById('q-fb')
  fb.className='feedback err'
  fb.innerHTML='<strong>Tiempo agotado</strong><p>'+q.opts.find(o=>o.c).e+'</p>'
  fb.classList.remove('hidden')
  document.getElementById('btn-next').disabled=false
}

// Pasar a la siguiente pregunta
function nextQ(){
  state.qIndex++
  if(state.qIndex>=state.questions.length){ showResults(); return }
  loadQuestion()
}

// Mostrar resultados del quiz
function showResults(){
  clearInterval(state.timerRef)
  const mid=state.currentModule
  state.progress[mid]=100
  renderDashboard()
  const qw=document.querySelector('.quiz-wrap')
  qw.innerHTML=`<div class="finished">
    <div class="finished-icon">◈</div>
    <h2 style="font-size:20px;font-weight:700">Quiz completado</h2>
    <div class="finished-xp">+${state.sessionXP} XP ganados</div>
    <p style="font-size:12px;font-family:var(--mono);color:var(--txt2)">Módulo marcado como completado</p>
    <button class="btn-next" onclick="backToDash()" style="margin-top:.5rem">Volver al dashboard</button>
  </div>`
}

// Volver al dashboard desde resultados
function backToDash(){
  document.querySelector('.quiz-wrap').innerHTML=`
    <div class="quiz-head"><span class="quiz-counter" id="q-counter">Pregunta 1/5</span><span class="quiz-timer" id="q-timer">01:30</span></div>
    <div class="quiz-pbar"><div class="quiz-pfill" id="q-pfill" style="width:20%"></div></div>
    <div class="q-card"><div class="q-tag" id="q-tag">CATEGORÍA</div><div class="q-text" id="q-text"></div><pre class="q-code hidden" id="q-code"></pre><div class="options" id="q-opts"></div><div class="feedback hidden" id="q-fb"></div></div>
    <div class="quiz-actions"><span class="xp-gained" id="q-xp-gained"></span><button class="btn-next" id="btn-next" onclick="nextQ()" disabled>Siguiente →</button></div>`
  showView('dashboard')
}

// ══════════════════════════════════════════════════════════════
// LAB TERMINAL
// ══════════════════════════════════════════════════════════════
const WELCOME_LINES=[
  {c:'ok',  t:'OSINT Academy Lab v2.4.1 — Light Edition'},
  {c:'info',t:'Entorno seguro y aislado — sin tráfico real'},
  {c:'out', t:'────────────────────────────────────────────'},
  {c:'hi',  t:'Comandos: help | dork | whois | dns | shodan | meta | nmap | clear'},
  {c:'out', t:''},
]

function initLab(){
  const body=document.getElementById('term-body')
  body.innerHTML=''
  WELCOME_LINES.forEach(l=>addLine(l.c,l.t))
}

function addLine(cls,text){
  const body=document.getElementById('term-body')
  const d=document.createElement('div')
  d.className='tl '+cls
  d.textContent=text
  body.appendChild(d)
  body.scrollTop=body.scrollHeight
}

function termKey(e){
  const inp=document.getElementById('term-inp')
  if(e.key==='Enter'){
    const cmd=inp.value.trim()
    inp.value=''
    if(!cmd) return
    state.termHistory.unshift(cmd)
    state.termHistIdx=-1
    runTermCmd(cmd)
  } else if(e.key==='ArrowUp'){
    e.preventDefault()
    const idx=Math.min(state.termHistIdx+1,state.termHistory.length-1)
    state.termHistIdx=idx
    inp.value=state.termHistory[idx]||''
  } else if(e.key==='ArrowDown'){
    e.preventDefault()
    const idx=Math.max(state.termHistIdx-1,-1)
    state.termHistIdx=idx
    inp.value=idx===-1?'':state.termHistory[idx]
  }
}

const SANDBOX={
  help:()=>[
    {c:'ok',t:'Comandos disponibles:'},
    {c:'hi',t:'  help              — esta ayuda'},
    {c:'hi',t:'  dork <query>      — construir y analizar Google dork'},
    {c:'hi',t:'  whois <dominio>   — whois lookup simulado'},
    {c:'hi',t:'  dns <dominio>     — enumeración DNS simulada'},
    {c:'hi',t:'  shodan <ip>       — consulta Shodan (sin tráfico real)'},
    {c:'hi',t:'  meta <archivo>    — extracción de metadatos EXIF'},
    {c:'hi',t:'  nmap <ip>         — escaneo de puertos (simulado)'},
    {c:'hi',t:'  clear             — limpiar terminal'},
    {c:'out',t:''},
    {c:'out',t:'Todos los comandos son simulaciones seguras.'},
  ],
  dork:(args)=>{
    markObj('dork')
    const q=args.join(' ')||'site:ejemplo.com filetype:pdf "confidential"'
    const lines=[{c:'info',t:'[DORK BUILDER] query: '+q},{c:'out',t:'─── Análisis de operadores ─────────────'}]
    if(q.includes('site:'))     lines.push({c:'ok',t:'  ✓ site:      limita a dominio específico'})
    if(q.includes('filetype:')) lines.push({c:'ok',t:'  ✓ filetype:  filtra por extensión'})
    if(q.includes('"'))         lines.push({c:'ok',t:'  ✓ "..."      búsqueda exacta de frase'})
    if(q.includes('inurl:'))    lines.push({c:'ok',t:'  ✓ inurl:     término debe estar en la URL'})
    if(q.includes('intitle:'))  lines.push({c:'ok',t:'  ✓ intitle:   término en el título'})
    lines.push({c:'out',t:'─── OPSEC ──────────────────────────────'})
    lines.push({c:'out',t:'  Úsalo solo en dominios autorizados.'})
    return lines
  },
  whois:(args)=>{
    markObj('whois')
    const d=args[0]||'ejemplo.com'
    return[
      {c:'info',t:'[WHOIS] '+d},
      {c:'out', t:'─────────────────────────────────────────'},
      {c:'out', t:'  Registrar:  GoDaddy LLC'},
      {c:'out', t:'  Created:    2019-03-15'},
      {c:'out', t:'  Expires:    2027-03-15'},
      {c:'out', t:'  NS1:        ns1.example-dns.com'},
      {c:'out', t:'  NS2:        ns2.example-dns.com'},
      {c:'ok',  t:'  Registrant: REDACTED (GDPR)'},
      {c:'out', t:'─────────────────────────────────────────'},
      {c:'hi',  t:'  pip install python-whois'},
      {c:'hi',  t:"  import whois; w=whois.whois('"+d+"')"},
    ]
  },
  dns:(args)=>{
    markObj('dns')
    const d=args[0]||'ejemplo.com'
    return[
      {c:'info',t:'[DNS ENUM] '+d},
      {c:'out', t:'─────────────────────────────────────────'},
      {c:'out', t:'  A      → 93.184.216.34'},
      {c:'out', t:'  AAAA   → 2606:2800:220:1:248:1893:25c8:1946'},
      {c:'out', t:'  MX     → 10 mail.'+d},
      {c:'out', t:'  TXT    → "v=spf1 include:_spf.google.com ~all"'},
      {c:'out', t:'  NS     → ns1.example-dns.com'},
      {c:'out', t:'─────────────────────────────────────────'},
      {c:'hi',  t:'  pip install dnspython'},
      {c:'hi',  t:"  import dns.resolver; dns.resolver.resolve('"+d+"','A')"},
    ]
  },
  shodan:(args)=>{
    markObj('shodan')
    const ip=args[0]||'93.184.216.34'
    return[
      {c:'info',t:'[SHODAN SIM] '+ip},
      {c:'out', t:'─────────────────────────────────────────'},
      {c:'out', t:'  org:     Example Corp Inc.'},
      {c:'out', t:'  country: US / AS15169'},
      {c:'out', t:'  ports:   22, 80, 443'},
      {c:'out', t:'  443/https  TLS 1.3  cert CN='+ip},
      {c:'out', t:'  22/ssh     OpenSSH 9.2p1 Ubuntu'},
      {c:'out', t:'  CVEs:    0 críticas (datos sintéticos)'},
      {c:'out', t:'─────────────────────────────────────────'},
      {c:'hi',  t:'  pip install shodan'},
      {c:'hi',  t:"  import shodan; api=shodan.Shodan('KEY')"},
      {c:'hi',  t:"  api.host('"+ip+"')"},
    ]
  },
  meta:(args)=>{
    markObj('meta')
    const f=args[0]||'imagen.jpg'
    return[
      {c:'info',t:'[METADATA] '+f},
      {c:'out', t:'─────────────────────────────────────────'},
      {c:'out', t:'  Make:     Apple'},
      {c:'out', t:'  Model:    iPhone 15 Pro'},
      {c:'out', t:'  DateTime: 2024-11-20 14:32:07'},
      {c:'err', t:'  GPS Lat:  19.4326° N  ← ALERTA'},
      {c:'err', t:'  GPS Lon:  99.1332° W'},
      {c:'out', t:'─────────────────────────────────────────'},
      {c:'err', t:'  RIESGO: Esta imagen expone ubicación GPS.'},
      {c:'ok',  t:'  Sanitizar: exiftool -all= '+f},
      {c:'hi',  t:'  pip install exifread Pillow'},
    ]
  },
  nmap:(args)=>{
    const ip=args[0]||'192.168.1.1'
    return[
      {c:'info',t:'[NMAP SIM] '+ip+' (sin tráfico real)'},
      {c:'out', t:'─────────────────────────────────────────'},
      {c:'out', t:'  PORT     STATE  SERVICE  VERSION'},
      {c:'out', t:'  22/tcp   open   ssh      OpenSSH 9.2'},
      {c:'out', t:'  80/tcp   open   http     nginx 1.24'},
      {c:'out', t:'  443/tcp  open   https    nginx 1.24'},
      {c:'out', t:'  3306/tcp closed mysql'},
      {c:'out', t:'─────────────────────────────────────────'},
      {c:'err', t:'  OPSEC: Nmap deja rastro en logs del target.'},
      {c:'hi',  t:'  pip install python-nmap'},
    ]
  },
  clear:()=>{ document.getElementById('term-body').innerHTML=''; return [] },
}

function markObj(key){
  state.objectives[key]=true
  const el=document.getElementById('obj-'+key)
  if(el){ el.classList.add('done'); el.textContent='✓' }
  state.xp+=5; updateSidebar()
}

function runTermCmd(raw){
  const parts=raw.split(/\s+/)
  const cmd=parts[0].toLowerCase().replace(/[^a-z]/g,'')
  const args=parts.slice(1).map(a=>a.replace(/[;&|`$<>'"\\()]/g,'').slice(0,128))

  addLine('prompt','analyst@osint-lab:~$ '+raw)

  const handler=SANDBOX[cmd]
  if(handler){
    const lines=handler(args)
    lines.forEach(l=>addLine(l.c,l.t))
  } else {
    addLine('err',"Comando no reconocido: '"+cmd+"'. Escribe 'help'.")
  }
  addLine('out','')
}

// ══════════════════════════════════════════════════════════════
// RANKING
// ══════════════════════════════════════════════════════════════
// Renderizar la tabla de ranking
function renderRanking(){
  const rows=USERS.map(u=>({
    username: u.username,
    role: u.role,
    xp: u.email===state.user.email ? state.xp : u.xp,
    isMe: u.email===state.user.email,
  })).sort((a,b)=>b.xp-a.xp)

  const rankColors=['r1','r2','r3']
  document.getElementById('rank-tbody').innerHTML=rows.map((r,i)=>`
    <tr class="${r.isMe?'me':''}">
      <td><span class="rk ${rankColors[i]||''}">${String(i+1).padStart(2,'0')}</span></td>
      <td style="font-size:12px;color:${r.isMe?'var(--acc)':'var(--txt)'};font-weight:${r.isMe?600:400}">${r.username}${r.isMe?' ← tú':''}</td>
      <td style="font-size:10px;font-family:var(--mono);color:var(--txt3)">${r.role.toUpperCase()}</td>
      <td><span class="rxp">${r.xp.toLocaleString()}</span></td>
    </tr>`).join('')
}