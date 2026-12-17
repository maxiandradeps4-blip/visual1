'use strict';
const tasks = {
  presentation: {name:'Presentación', desc:'Organiza una exposición en láminas editables.', formats:['16:9','4:3'], outputs:['PPTX editable','PDF'], material:'Ten a mano el contenido o la presentación original y el orden de las láminas.', rules:'Usa jerarquías claras y una retícula adecuada al contenido. Para una portada corporativa aprobada, usa fondo negro, logo autorizado en negativo y una flecha de marca. Mantén las láminas interiores legibles.'},
  word: {name:'Documento', desc:'Prepara un informe o documento institucional.', formats:['A4 vertical','Carta vertical','A4 horizontal'], outputs:['DOCX editable','PDF'], material:'Prepara el texto, las tablas, las fuentes y la estructura del documento.', rules:'Usa estilos de título, párrafos y tablas nativas de Word. Ajusta márgenes y paginación para facilitar la lectura.'},
  chart: {name:'Gráfico de datos', desc:'Convierte una tabla en una visualización clara.', formats:['Horizontal','Cuadrado','Vertical'], outputs:['SVG editable','PPTX editable','PNG'], material:'Adjunta una tabla con categorías, valores, unidades, períodos y fuente. Indica qué pregunta quieres responder.', rules:'Elige el gráfico según la pregunta. Conserva cada valor, unidad y fuente. Etiqueta directamente cuando sea posible y evita efectos que distorsionen las proporciones.'},
  diagram: {name:'Diagrama', desc:'Explica etapas, actores y relaciones.', formats:['Horizontal','Vertical','Cuadrado'], outputs:['PPTX editable','SVG editable','PNG'], material:'Prepara las etapas, los actores y las relaciones o adjunta el proceso original.', rules:'Representa solo las relaciones documentadas. Usa textos y formas editables cuando el formato lo permita. Verifica el sentido de cada conexión.'},
  collage: {name:'Collage editorial', desc:'Comunica una idea con imágenes y recortes.', formats:['Horizontal','Vertical','Cuadrado'], outputs:['PNG transparente','PNG'], material:'Describe la idea, el destino de la imagen y las referencias autorizadas disponibles.', rules:'Usa recortes fotográficos limpios, principalmente en blanco y negro, con acentos coral y cian cuando aporten sentido. Verifica derechos y procedencia. Identifica las imágenes sintéticas como conceptuales.'},
  divider: {name:'Portadilla', desc:'Abre una sección con un título claro.', formats:['16:9','4:3'], outputs:['PPTX editable','SVG editable','PNG'], material:'Escribe el título exacto y el contexto de la sección.', rules:'Usa un título legible, espacio suficiente y una flecha de marca cuando corresponda al formato aprobado.'}
};
const chartTypes = [
  {id:'bars', question:'Comparar categorías', name:'Barras', help:'Compara magnitudes entre grupos. En barras convencionales, parte de cero y muestra las unidades.', avoid:'Evita cortar el eje o añadir volumen 3D.', values:'A = 40, B = 60, C = 80'},
  {id:'lines', question:'Ver cambios en el tiempo', name:'Líneas', help:'Muestra la evolución de una serie con fechas e intervalos coherentes.', avoid:'Evita inventar puntos o suavizar cambios relevantes.', values:'Períodos 1, 2 y 3 = 40, 60 y 80'},
  {id:'donut', question:'Entender partes de un total', name:'Anillo', help:'Muestra pocas categorías de un mismo total. Comprueba que las partes suman el 100 %.', avoid:'Evita usarlo para series temporales o demasiadas categorías.', values:'A = 40 %, B = 35 %, C = 25 %'},
  {id:'scatter', question:'Explorar una relación', name:'Dispersión', help:'Representa dos variables numéricas por observación. Identifica los dos ejes.', avoid:'Una asociación por sí sola no demuestra causalidad.', values:'Pares ficticios (1, 2), (2, 4), (3, 3), (4, 6)'},
  {id:'table', question:'Consultar valores exactos', name:'Tabla', help:'Organiza valores precisos en filas y columnas. Alinea números y conserva los encabezados.', avoid:'Evita eliminar celdas para ganar espacio.', values:'A = 40, B = 60, C = 80'},
  {id:'flow', question:'Explicar un proceso', name:'Diagrama', help:'Ordena etapas y relaciones verificadas. Usa flechas cuando indiquen una conexión real.', avoid:'Evita conectar elementos solo por decoración.', values:'Secuencia ficticia Inicio, Revisión, Cierre'}
];
const resources = [
  {type:'ppt',name:'Plantillas de presentación',file:'downloads/feedback-plantillas-editables-v1.2.pptx',tag:'PPTX · v1.2',desc:'Ocho láminas editables para adaptar. Revisa el contenido antes de usarlo.'},
  {type:'word',name:'Plantilla institucional',file:'downloads/feedback-documento-institucional-2026.docx',tag:'DOCX · 2026',desc:'Documento A4 para completar con tus propios textos.'},
  {type:'word',name:'Informe de ejemplo',file:'downloads/Feedback_Informe_Institucional_Skill_2026.docx',tag:'DOCX · Ejemplo',desc:'Rediseño demostrativo con datos ficticios.'},
  {type:'svg',name:'Recursos vectoriales',file:'downloads/feedback-recursos-vectoriales-v1.2.zip',tag:'ZIP / SVG · v1.2',desc:'Elementos de marca editables. Comprueba la autorización de uso.'},
  {type:'guide',name:'Instrucciones principales',file:'guia-skill-v2.1.txt',tag:'Markdown · v2.1',desc:'Guía de la versión 2.1. El ZIP incluye las referencias complementarias.'},
  {type:'guide',name:'Uso y licencias',file:'uso-y-licencias.md',tag:'Markdown',desc:'Condiciones de marca, tipografías y recursos.'}
];
const commonChecks = ['Comparé textos, cifras, fechas y fuentes con el original cuando corresponde.','Revisé legibilidad, contraste, márgenes y ausencia de traslapes.','Verifiqué permisos de imágenes, marcas y tipografías.','Abrí el archivo final y comprobé su formato.'];
const specificChecks = {
  presentation:['Los textos y las formas solicitadas se pueden editar.','La portada y las láminas interiores siguen las reglas aplicables.','El orden y la cantidad de láminas coinciden con lo solicitado.'],
  word:['Los títulos usan estilos y las tablas se pueden editar.','Revisé saltos de página, encabezados y pies.'],
  chart:['Las categorías, unidades, valores y fuentes coinciden con la tabla original.','La escala representa correctamente los datos y el tipo responde a la pregunta.'],
  diagram:['Cada conexión y su sentido coinciden con el proceso original.','Las etiquetas y formas solicitadas se pueden editar.'],
  collage:['El fondo tiene transparencia real si fue solicitada.','Comprobé recortes y procedencia sobre fondos claros y oscuros.','Las imágenes sintéticas están identificadas cuando corresponde.'],
  divider:['El título coincide literalmente con el solicitado.','La composición se lee a tamaño de presentación.']
};
const $ = id => document.getElementById(id);
const task = $('task'), format = $('format'), output = $('output');
let selectedChart = 0;
let chartHint = '';
let suggestedGoal = '';
let lastGenerated = '';
let reviewMarks = {};
function addOptions(el, values) {
  el.replaceChildren(...values.map(v => { const o = document.createElement('option'); o.value=v; o.textContent=v; return o; }));
}
function element(tag, text, cls) {
  const el=document.createElement(tag); if(text) el.textContent=text; if(cls) el.className=cls; return el;
}
function setTask(key, move) {
  if(!tasks[key]) return;
  task.value=key;
  chartHint='';
  addOptions(format,tasks[key].formats); addOptions(output,tasks[key].outputs);
  $('materials').textContent=tasks[key].material;
  generate();
  if(move) { location.hash='crear'; task.focus({preventScroll:true}); }
}
function sentence(value) { return /[.!?…]$/.test(value) ? value : value+'.'; }
function generate() {
  const key=task.value, data=tasks[key];
  if(!data) return;
  const mode=document.querySelector('input[name="mode"]:checked').value;
  const audience=$('audience').value.trim(), goal=$('goal').value.trim();
  const lines=[
    'Aplica Feedback Design Skill al siguiente encargo.',
    'Pieza: '+data.name+'. Formato: '+format.value+'. Entrega: '+output.value+'.',
    mode==='redesign' ? 'Rediseña el material que adjunto. Conserva literalmente textos, cifras, fechas, fuentes, orden y cantidad de páginas o láminas. Pide autorización si es necesario cambiar el contenido.' : 'Crea una pieza nueva con el contenido que proporcione. Si falta información, indícala y usa marcadores explícitos en la maqueta.',
    'Objetivo: '+sentence(goal||'[completar objetivo]'),
    'Audiencia: '+sentence(audience||'[completar audiencia]'),
    data.rules,
    chartHint ? 'Tipo sugerido según la pregunta: '+chartHint+'. Confirma que corresponda a los datos reales.' : '',
    'Usa Baskerville MT Std y Akzidenz-Grotesk Pro si están disponibles con licencia. Informa las sustituciones. Usa los recursos de marca autorizados.',
    $('faces').checked ? 'Evita rostros protagonistas cuando corresponda.' : '',
    output.value.includes('editable') ? 'Mantén textos y formas nativos editables cuando el formato lo permita. Si la herramienta no puede hacerlo, indícalo.' : 'Indica los límites de la exportación solicitada.',
    'Antes de entregar, coteja el contenido con el original cuando exista, revisa legibilidad y comprueba el archivo final.'
  ].filter(Boolean);
  lastGenerated=lines.join('\n\n');
  $('result').value=lastGenerated;
  $('fidelity').textContent=mode==='redesign' ? 'El rediseño conserva el contenido original. Adjunta el archivo en tu asistente.' : 'Para crear desde cero, aporta contenido y fuentes cuando sean necesarios.';
  $('copy-status').textContent='';
}
function showManual(value) {
  const dialog=$('copy-dialog');
  $('manual-copy').value=value;
  if(typeof dialog.showModal==='function') { dialog.showModal(); $('manual-copy').focus(); $('manual-copy').select(); }
  else { window.prompt('Copia el texto',value); }
}
async function copy(value, status) {
  try {
    if(!navigator.clipboard || !window.isSecureContext) throw new Error('clipboard');
    await navigator.clipboard.writeText(value);
    status.textContent='Texto copiado.';
  } catch(e) {
    status.textContent='Copia manual disponible.';
    showManual(value);
  }
}
function taskArtwork(key) {
  const ink='#111111', coral='#F04D51', cyan='#0BB0D2', paper='#ffffff';
  const art={
    presentation:`<rect x="25" y="17" width="138" height="78" fill="${ink}"/><path d="M124 21l35 35-35 35-12-12 23-23-23-23z" fill="${coral}"/><path d="M38 39h38m-38 7h28m-28 28h49" stroke="${paper}" stroke-width="2"/><rect x="72" y="92" width="119" height="9" fill="${cyan}"/>`,
    word:`<path d="M69 10h80l18 18v78H69z" fill="${paper}" stroke="${ink}" stroke-width="2"/><path d="M149 10v18h18" fill="${coral}" stroke="${ink}" stroke-width="2"/><path d="M82 35h49m-49 12h69m-69 9h69m-69 9h54m-54 12h69m-69 9h40" stroke="${ink}" stroke-width="2"/><rect x="55" y="22" width="6" height="64" fill="${cyan}"/>`,
    chart:`<path d="M34 96h151M34 96V18" stroke="${ink}" stroke-width="2"/><rect x="51" y="65" width="24" height="31" fill="${ink}"/><rect x="95" y="43" width="24" height="53" fill="${cyan}"/><rect x="139" y="21" width="24" height="75" fill="${coral}"/>`,
    diagram:`<path d="M60 57h39m23 0h34" stroke="${ink}" stroke-width="2"/><path d="M90 52l8 5-8 5m57-10 8 5-8 5" fill="none" stroke="${ink}" stroke-width="2"/><circle cx="45" cy="57" r="15" fill="${cyan}"/><rect x="99" y="42" width="24" height="30" fill="${ink}"/><path d="M158 42h22l13 15-13 15h-22z" fill="${coral}"/>`,
    collage:`<circle cx="70" cy="51" r="30" fill="${cyan}"/><rect x="95" y="19" width="69" height="51" fill="${coral}"/><path d="M42 81l39-25 27 12 25-28 49 42z" fill="${ink}"/><path d="M48 87l41-20 38 11 34-21" fill="none" stroke="${paper}" stroke-width="2"/><circle cx="89" cy="67" r="3" fill="${paper}"/>`,
    divider:`<rect x="27" y="16" width="158" height="80" fill="${ink}"/><path d="M137 20l39 36-37 36-14-14 23-22-25-23z" fill="${coral}"/><path d="M40 43h51m-51 8h38" stroke="${paper}" stroke-width="2"/><path d="M40 79h20" stroke="${cyan}" stroke-width="3"/>`
  };
  return '<svg viewBox="0 0 212 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+art[key]+'</svg>';
}
function renderTasks() {
  addOptions(task,Object.keys(tasks).map(k=>k));
  [...task.options].forEach(o=>o.textContent=tasks[o.value].name);
  Object.entries(tasks).forEach(([key,t],i)=>{
    const b=element('button','', 'task-card');b.type='button';
    const art=element('span','','task-art');art.setAttribute('aria-hidden','true');art.innerHTML=taskArtwork(key);
    b.append(art,element('span',String(i+1).padStart(2,'0')+' / Tarea','number'),element('strong',t.name),element('span',t.desc));
    b.addEventListener('click',()=>setTask(key,true));$('task-grid').append(b);
  });
  setTask('presentation',false);
}
function svgFor(id) {
  const axis='<path d="M30 12 V120 H290" fill="none" stroke="#52565a" stroke-width="2"/>';
  const body={
    bars:axis+'<g fill="#303438"><rect x="55" y="76" width="45" height="44"/><rect x="130" y="54" width="45" height="66"/></g><rect x="205" y="32" width="45" height="88" fill="#F04D51"/>',
    lines:axis+'<polyline points="55,92 145,65 245,37" fill="none" stroke="#0BB0D2" stroke-width="4"/><g fill="#F04D51"><circle cx="55" cy="92" r="5"/><circle cx="145" cy="65" r="5"/><circle cx="245" cy="37" r="5"/></g>',
    donut:'<circle cx="150" cy="72" r="46" fill="none" stroke="#303438" stroke-width="25"/><circle cx="150" cy="72" r="46" fill="none" stroke="#F04D51" stroke-width="25" stroke-dasharray="115.6 289" transform="rotate(-90 150 72)"/><circle cx="150" cy="72" r="46" fill="none" stroke="#0BB0D2" stroke-width="25" stroke-dasharray="101.2 289" stroke-dashoffset="-115.6" transform="rotate(-90 150 72)"/>',
    scatter:axis+'<g fill="#0BB0D2"><circle cx="55" cy="99" r="6"/><circle cx="115" cy="70" r="6"/><circle cx="175" cy="85" r="6"/><circle cx="245" cy="35" r="6"/></g>',
    table:'<rect x="48" y="15" width="204" height="110" fill="#fff" stroke="#52565a"/><rect x="48" y="15" width="204" height="27" fill="#d8dadd"/><path d="M48 42H252 M48 70H252 M48 98H252 M145 15V125" stroke="#52565a" fill="none"/><g font-family="Arial" font-size="12" fill="#111"><text x="60" y="61">A</text><text x="160" y="61">40</text><text x="60" y="89">B</text><text x="160" y="89">60</text><text x="60" y="117">C</text><text x="160" y="117">80</text></g>',
    flow:'<g fill="#fff" stroke="#52565a"><rect x="8" y="48" width="77" height="42"/><rect x="111" y="48" width="77" height="42"/><rect x="214" y="48" width="77" height="42"/></g><path d="M85 69H108 M102 63L108 69L102 75 M188 69H211 M205 63L211 69L205 75" stroke="#F04D51" stroke-width="3"/><g font-family="Arial" font-size="11" fill="#111" text-anchor="middle"><text x="46" y="73">Inicio</text><text x="149" y="73">Revisión</text><text x="252" y="73">Cierre</text></g>'
  };
  return '<svg viewBox="0 0 300 140" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+body[id]+'</svg>';
}
function showChart(i) {
  selectedChart=i;const c=chartTypes[i];
  [...$('chart-choices').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  $('chart-visual').innerHTML=svgFor(c.id);
  $('chart-visual').setAttribute('aria-label','Ejemplo ficticio de '+c.name+'. '+c.values);
  $('chart-name').textContent=c.name;
  $('chart-help').textContent=c.help+' Ejemplo ficticio: '+c.values+'.';
  $('chart-avoid').textContent=c.avoid;
}
function renderCharts() {
  chartTypes.forEach((c,i)=>{const b=element('button',c.question);b.type='button';b.addEventListener('click',()=>showChart(i));$('chart-choices').append(b);});
  showChart(0);
  $('use-chart').addEventListener('click',()=>{
    setTask(chartTypes[selectedChart].id==='flow'?'diagram':'chart',false);
    chartHint=chartTypes[selectedChart].name;
    if(!$('goal').value.trim() || $('goal').value===suggestedGoal) {
      suggestedGoal='Preparar una visualización para '+chartTypes[selectedChart].question.toLowerCase()+'.';
      $('goal').value=suggestedGoal;
    }
    generate();location.hash='crear';task.focus({preventScroll:true});
  });
}
const installs={
  chatgpt:{title:'ChatGPT · paquete v2.1.0',steps:['Comprueba que tu cuenta tenga Skills habilitado. En la barra lateral abre Plugins y luego Skills.','En Añadir, elige subir desde tu equipo y selecciona el ZIP. Revisa el resultado de la instalación.','Prueba con un archivo pequeño y una instrucción de rediseño.'],file:'downloads/feedback-design-skill-v2.1.0.zip',official:'https://help.openai.com/en/articles/20001066-skills-in-chatgpt'},
  claude:{title:'Claude · paquete disponible v1.2.0',steps:['Comprueba que la ejecución de código y las skills estén habilitadas en tu cuenta.','Abre tus skills y usa Añadir para subir el ZIP según las opciones disponibles.','Revisa que la skill figure instalada y prueba con un archivo pequeño. Esta versión tiene un alcance anterior al paquete 2.1.0.'],file:'downloads/feedback-design-skill-claude-v1.2.0.zip',official:'https://support.claude.com/en/articles/12512198-how-to-create-custom-skills'},
  manual:{title:'Usar instrucciones manualmente',steps:['Descarga el paquete y revisa sus instrucciones y referencias.','En un asistente compatible, adjunta las instrucciones que admita y pega el texto del constructor.','Adjunta el material de origen y revisa la salida. Este método no instala una skill.'],file:'guia-skill-v2.1.txt'}
};
function downloadLink(file,label) {
  const a=element('a',label,'btn primary');a.href=file;a.setAttribute('download','');return a;
}
function renderInstall() {
  const v=installs[$('platform').value], box=$('install-content');
  box.replaceChildren(element('h3',v.title));
  const ol=element('ol');v.steps.forEach(s=>ol.append(element('li',s)));box.append(ol);
  const actions=element('div','','actions');actions.append(downloadLink(v.file,'Descargar '+($('platform').value==='manual'?'guía':'ZIP')));
  if(v.official){const a=element('a','Ayuda oficial');a.href=v.official;a.target='_blank';a.rel='noopener noreferrer';actions.append(a);}
  box.append(actions);
}
function renderResources() {
  const type=$('filter').value, box=$('resource-grid');box.replaceChildren();
  resources.filter(r=>type==='all'||r.type===type).forEach(r=>{
    const card=element('article','','resource-card');
    const preview=element('div','','resource-preview preview-'+r.type);preview.setAttribute('aria-hidden','true');
    preview.append(element('span','','preview-sheet'),element('span','','preview-sheet second'));
    card.append(preview);
    card.append(element('p',r.tag,'eyebrow'),element('h3',r.name),element('p',r.desc));
    const a=element('a','Descargar '+r.name);a.href=r.file;a.setAttribute('download','');card.append(a);box.append(card);
  });
}
function reviewList(key){return [...commonChecks,...specificChecks[key]];}
function renderReview() {
  const key=$('review-type').value, box=$('checklist');box.replaceChildren();
  if(!reviewMarks[key]) reviewMarks[key]=[];
  reviewList(key).forEach((s,i)=>{
    const label=element('label'), input=element('input');input.type='checkbox';input.checked=!!reviewMarks[key][i];
    input.addEventListener('change',()=>{reviewMarks[key][i]=input.checked;updateProgress();});
    label.append(input,document.createTextNode(s));box.append(label);
  });
  $('review-status').textContent='';updateProgress();
}
function updateProgress(){
  const key=$('review-type').value, total=reviewList(key).length;
  const count=(reviewMarks[key]||[]).filter(Boolean).length;
  $('progress').textContent=count+' de '+total+' comprobaciones marcadas';
}
function init() {
  renderTasks();renderCharts();
  task.addEventListener('change',()=>setTask(task.value,false));
  $('builder').addEventListener('submit',e=>e.preventDefault());
  $('builder').addEventListener('input',e=>{if(e.target!==task)generate();});
  format.addEventListener('change',generate);output.addEventListener('change',generate);
  $('regenerate').addEventListener('click',()=>{generate();$('copy-status').textContent='Texto regenerado desde las opciones actuales.';});
  $('copy').addEventListener('click',()=>copy($('result').value,$('copy-status')));
  $('close-dialog').addEventListener('click',()=>$('copy-dialog').close());
  $('platform').addEventListener('change',renderInstall);renderInstall();
  $('filter').addEventListener('change',renderResources);renderResources();
  $('background').addEventListener('change',()=>{
    const colors={white:'#fff',gray:'#aaa',black:'#111'};
    $('transparent-preview').style.background=colors[$('background').value];
  });
  addOptions($('review-type'),Object.keys(tasks));
  [...$('review-type').options].forEach(o=>o.textContent=tasks[o.value].name);
  $('review-type').addEventListener('change',renderReview);renderReview();
  $('reset-review').addEventListener('click',()=>{reviewMarks[$('review-type').value]=[];renderReview();});
  $('copy-review').addEventListener('click',()=>{
    const key=$('review-type').value;
    const value=['Revisión manual Feedback · '+tasks[key].name,...reviewList(key).map((v,i)=>(reviewMarks[key][i]?'[x] ':'[ ] ')+v)].join('\n');
    copy(value,$('review-status'));
  });
  const toggle=document.querySelector('.menu-toggle'), nav=$('nav');
  function close(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();toggle.focus();}});
  document.addEventListener('pointerdown',e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))close();});
}
init();
