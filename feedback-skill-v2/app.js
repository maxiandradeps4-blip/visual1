'use strict';
const tasks = {
  presentation: {name:'Presentación', desc:'Estructura una exposición con portada, desarrollo y cierre.', formats:['16:9','4:3'], outputs:['PPTX editable','PDF'], material:'Ten a mano el contenido o la presentación original y el orden de las láminas.', rules:'Usa jerarquías claras y una retícula adecuada al contenido. Para una portada corporativa aprobada, usa fondo negro, logo autorizado en negativo y una flecha de marca. Mantén las láminas interiores legibles.'},
  word: {name:'Documento', desc:'Organiza informes con títulos, párrafos y tablas editables.', formats:['A4 vertical','Carta vertical','A4 horizontal'], outputs:['DOCX editable','PDF'], material:'Prepara el texto, las tablas, las fuentes y la estructura del documento.', rules:'Usa estilos de título, párrafos y tablas nativas de Word. Ajusta márgenes y paginación para facilitar la lectura.'},
  chart: {name:'Gráfico de datos', desc:'Compara valores, tendencias o proporciones con datos fieles.', formats:['Horizontal','Cuadrado','Vertical'], outputs:['SVG editable','PPTX editable','PNG'], material:'Adjunta una tabla con categorías, valores, unidades, períodos y fuente. Indica qué pregunta quieres responder.', rules:'Elige el gráfico según la pregunta. Conserva cada valor, unidad y fuente. Etiqueta directamente cuando sea posible y evita efectos que distorsionen las proporciones.'},
  diagram: {name:'Diagrama', desc:'Representa procesos, decisiones y relaciones verificadas.', formats:['Horizontal','Vertical','Cuadrado'], outputs:['PPTX editable','SVG editable','PNG'], material:'Prepara las etapas, los actores y las relaciones o adjunta el proceso original.', rules:'Representa solo las relaciones documentadas. Usa textos y formas editables cuando el formato lo permita. Verifica el sentido de cada conexión.'},
  collage: {name:'Collage editorial', desc:'Construye una idea visual con recortes y transparencia.', formats:['Horizontal','Vertical','Cuadrado'], outputs:['PNG transparente','PNG'], material:'Describe la idea, el destino de la imagen y las referencias autorizadas disponibles.', rules:'Usa recortes fotográficos limpios, principalmente en blanco y negro, con acentos coral y cian cuando aporten sentido. Verifica derechos y procedencia. Identifica las imágenes sintéticas como conceptuales.'},
  divider: {name:'Portadilla', desc:'Presenta una sección con título y gráfica de marca.', formats:['16:9','4:3'], outputs:['PPTX editable','SVG editable','PNG'], material:'Escribe el título exacto y el contexto de la sección.', rules:'Usa un título legible, espacio suficiente y una flecha de marca cuando corresponda al formato aprobado.'},
  web: {name:'Sitio o interfaz', desc:'Diseña pantallas adaptables con navegación y estados claros.', formats:['Web adaptable','Escritorio','Móvil'], outputs:['HTML/CSS/JS editable','Especificación PDF'], material:'Define audiencia, contenido, acciones y dispositivos esperados.', rules:'Usa HTML semántico, foco visible y contraste suficiente. Verifica reflujo móvil, estados vacíos y errores. Entrega código y explica cómo abrirlo si se solicita.'},
  social: {name:'Pieza para redes', desc:'Adapta una idea a formatos de publicación legibles en móvil.', formats:['Cuadrado 1:1','Vertical 4:5','Vertical 9:16','Horizontal 16:9'], outputs:['PNG','PDF','SVG editable'], material:'Indica canal, texto literal, dimensiones y recursos autorizados.', rules:'Respeta la zona segura del canal y adapta la composición a la proporción elegida. Conserva textos y créditos. Si se solicita SVG, separa texto y formas cuando sea posible.'}
};
const profiles = {
  presentation:{input:'Contenido, orden de láminas y audiencia.', delivery:'PPTX editable o PDF según elección.', check:'Cantidad, orden, legibilidad y edición.', example:'Presentación ficticia de 6 láminas sobre avances de un proyecto.', goal:'Explicar avances de un proyecto en 6 láminas', audience:'Equipo de proyecto', focus:[['Institucional','Prioriza una exposición institucional clara.'],['Ejecutiva','Destaca decisiones y hallazgos ya presentes en la fuente.'],['Técnica','Da espacio a detalles, tablas y fuentes.']]},
  word:{input:'Texto completo, tablas y fuentes.',delivery:'DOCX con estilos y tablas nativas o PDF.',check:'Paginación, texto literal y tablas completas.',example:'Informe ficticio de avance con tres secciones y una tabla.',goal:'Preparar un informe de avance con tres secciones y una tabla',audience:'Equipo de coordinación',focus:[['Informe','Organiza secciones y referencias.'],['Ficha','Prioriza lectura breve y campos claros.'],['Acta','Conserva acuerdos, responsables y fechas proporcionadas.']]},
  chart:{input:'Tabla, pregunta, unidades, período y fuente.',delivery:'SVG o PPTX editable, o PNG.',check:'Valores, escala, etiquetas y fuente.',example:'Comparación ficticia de tres categorías con valores 40, 60 y 80.',goal:'Comparar tres categorías con valores ficticios 40, 60 y 80',audience:'Equipo de análisis',focus:[['Comparación','Compara categorías con una escala fiel.'],['Evolución','Usa períodos reales y conserva los intervalos.'],['Distribución','Comprueba que las partes pertenezcan al mismo total.'],['Relación','Conserva pares numéricos y evita inferir causalidad.'],['Valores exactos','Conserva filas, columnas y unidades.']]},
  diagram:{input:'Etapas, actores y relaciones documentadas.',delivery:'PPTX o SVG editable, o PNG.',check:'Sentido de conexiones y etiquetas.',example:'Proceso ficticio de recepción, revisión y cierre de solicitudes.',goal:'Explicar el proceso de recepción, revisión y cierre',audience:'Equipo de operaciones',focus:[['Proceso','Ordena etapas y decisiones.'],['Jerarquía','Representa niveles y dependencias verificadas.'],['Relaciones','Muestra vínculos documentados y etiqueta su sentido.']]},
  collage:{input:'Idea, destino, proporción e imágenes autorizadas.',delivery:'PNG con transparencia real si se solicita.',check:'Alfa, recortes, procedencia y concepto.',example:'Collage conceptual ficticio sobre planificación con manos y planos.',goal:'Crear un collage conceptual sobre planificación',audience:'Equipo de comunicación',focus:[['Conceptual','Usa recortes coherentes con una idea central.'],['Territorial','Verifica referentes locales y procedencia.'],['Institucional','Prioriza sobriedad y recursos autorizados.']]},
  divider:{input:'Título literal, sección y formato.',delivery:'Una lámina o vector según elección.',check:'Título, contraste y zona segura.',example:'Portadilla ficticia para la sección Planificación.',goal:'Preparar una portadilla titulada Planificación',audience:'Equipo de proyecto',focus:[['Interior','Usa fondo blanco y flecha cuando aporte.'],['Corporativa','Usa portada negra, logo autorizado y flecha aprobada.']]},
  web:{input:'Objetivo, audiencia, contenido y acciones.',delivery:'Código HTML/CSS/JS o especificación PDF.',check:'Teclado, móvil, contraste y estados.',example:'Interfaz ficticia para consultar recursos de un equipo.',goal:'Diseñar una web para consultar recursos del equipo',audience:'Equipo interno',focus:[['Sitio informativo','Organiza contenido y navegación.'],['Panel','Prioriza consultas y estados de datos.'],['Formulario','Define validación y mensajes de error accesibles.']]},
  social:{input:'Canal, texto literal, tamaño e imágenes autorizadas.',delivery:'PNG, PDF o SVG según elección.',check:'Zona segura, créditos y lectura en móvil.',example:'Pieza ficticia vertical para anunciar una jornada interna.',goal:'Preparar una pieza vertical para anunciar una jornada interna',audience:'Comunidad interna',focus:[['Anuncio','Destaca la información principal proporcionada.'],['Serie','Mantén una jerarquía consistente entre piezas.'],['Información','Organiza datos y fuentes para lectura móvil.']]}
};
function renderProfile(key) {
  const p=profiles[key];
  $('product-input').textContent=p.input;
  $('product-delivery').textContent=p.delivery;
  $('product-check').textContent=p.check;
  $('product-example').textContent=p.example+' Audiencia de ejemplo: '+p.audience+'.';
  $('example-status').textContent='';
  addOptions($('focus'),p.focus.map(x=>x[0]));
}
function fillExample() {
  const p=profiles[task.value];
  const pristine=!$('goal').value.trim()&&!$('audience').value.trim()&&!$('constraints').value.trim();
  if(!$('goal').value.trim()) $('goal').value=p.goal;
  if(!$('audience').value.trim()) $('audience').value=p.audience;
  if(pristine) document.querySelector('input[name="mode"][value="new"]').checked=true;
  generate();
  $('example-status').textContent='Se completaron los campos vacíos. Revisa los datos ficticios antes de copiar.';
}
const chartTypes = [
  {id:'bars', question:'Comparar categorías', name:'Barras', help:'Compara magnitudes entre grupos. En barras convencionales, parte de cero y muestra las unidades.', avoid:'Evita cortar el eje o añadir volumen 3D.', values:'A = 40, B = 60, C = 80'},
  {id:'lines', question:'Ver cambios en el tiempo', name:'Líneas', help:'Muestra la evolución de una serie con fechas e intervalos coherentes.', avoid:'Evita inventar puntos o suavizar cambios relevantes.', values:'Períodos 1, 2 y 3 = 40, 60 y 80'},
  {id:'donut', question:'Entender partes de un total', name:'Anillo', help:'Muestra pocas categorías de un mismo total. Comprueba que las partes suman el 100 %.', avoid:'Evita usarlo para series temporales o demasiadas categorías.', values:'A = 40 %, B = 35 %, C = 25 %'},
  {id:'scatter', question:'Explorar una relación', name:'Dispersión', help:'Representa dos variables numéricas por observación. Identifica los dos ejes.', avoid:'Una asociación por sí sola no demuestra causalidad.', values:'Pares ficticios (1, 2), (2, 4), (3, 3), (4, 6)'},
  {id:'table', question:'Consultar valores exactos', name:'Tabla', help:'Organiza valores precisos en filas y columnas. Alinea números y conserva los encabezados.', avoid:'Evita eliminar celdas para ganar espacio.', values:'A = 40, B = 60, C = 80'},
  {id:'flow', question:'Explicar un proceso', name:'Diagrama', help:'Ordena etapas y relaciones verificadas. Usa flechas cuando indiquen una conexión real.', avoid:'Evita conectar elementos solo por decoración.', values:'Secuencia ficticia Inicio, Revisión, Cierre'}
];
const resources = [
  {type:'kit',name:'Kit de productos',file:'downloads/kit-productos-feedback-v2.2.zip',tag:'ZIP · v2.2',desc:'Ocho fichas editables y tres plantillas SVG para preparar encargos.'},
  {type:'guide',name:'Feedback Design Skill',file:'downloads/feedback-design-skill-v2.2.0.zip',tag:'ZIP · v2.2',desc:'Instrucciones y referencias por producto. Consulta la instalación según plataforma.'},
  {type:'ppt',name:'Plantillas PowerPoint',file:'downloads/Feedback_Plantillas_Editables_v2.0.pptx',tag:'PPTX · v2.0',desc:'12 láminas editables con portada, textos, comparación, tabla, gráficos, proceso y collage. Tipografías Feedback con licencia.'},
  {type:'ppt',name:'Plantilla de PowerPoint',file:'downloads/Feedback_Plantillas_Editables_v2.0.potx',tag:'POTX · v2.0',desc:'Abre una presentación nueva desde la plantilla Feedback. Requiere las tipografías corporativas para reproducirlas fielmente.'},
  {type:'ppt',name:'Plantillas compatibles',file:'downloads/Feedback_Plantillas_Editables_v2.0_Compatible.pptx',tag:'PPTX · v2.0',desc:'Las mismas 12 láminas con Georgia y Arial para equipos sin las fuentes corporativas.'},
  {type:'ppt',name:'Plantillas anteriores',file:'downloads/feedback-plantillas-editables-v1.2.pptx',tag:'PPTX · v1.2',desc:'Versión anterior de ocho láminas, disponible para trabajos existentes.'},
  {type:'word',name:'Plantilla institucional',file:'downloads/feedback-documento-institucional-2026.docx',tag:'DOCX · 2026',desc:'Documento A4 para completar con tus propios textos.'},
  {type:'word',name:'Informe de ejemplo',file:'downloads/Feedback_Informe_Institucional_Skill_2026.docx',tag:'DOCX · Ejemplo',desc:'Rediseño demostrativo con datos ficticios.'},
  {type:'svg',name:'Recursos vectoriales',file:'downloads/feedback-recursos-vectoriales-v1.2.zip',tag:'ZIP / SVG · v1.2',desc:'Elementos de marca editables. Comprueba la autorización de uso.'},
  {type:'guide',name:'Instrucciones principales',file:'guia-skill-v2.2.txt',tag:'Markdown · v2.2',desc:'Guía con criterios por producto. El ZIP incluye las referencias complementarias.'},
  {type:'guide',name:'Uso y licencias',file:'uso-y-licencias.md',tag:'Markdown',desc:'Condiciones de marca, tipografías y recursos.'}
];
const commonChecks = ['Comparé textos, cifras, fechas y fuentes con el original cuando corresponde.','Revisé legibilidad, contraste, márgenes y ausencia de traslapes.','Verifiqué permisos de imágenes, marcas y tipografías.','Abrí el archivo final y comprobé su formato.'];
const specificChecks = {
  presentation:['Los textos y las formas solicitadas se pueden editar.','La portada y las láminas interiores siguen las reglas aplicables.','El orden y la cantidad de láminas coinciden con lo solicitado.'],
  word:['Los títulos usan estilos y las tablas se pueden editar.','Revisé saltos de página, encabezados y pies.'],
  chart:['Las categorías, unidades, valores y fuentes coinciden con la tabla original.','La escala representa correctamente los datos y el tipo responde a la pregunta.'],
  diagram:['Cada conexión y su sentido coinciden con el proceso original.','Las etiquetas y formas solicitadas se pueden editar.'],
  collage:['El fondo tiene transparencia real si fue solicitada.','Comprobé recortes y procedencia sobre fondos claros y oscuros.','Las imágenes sintéticas están identificadas cuando corresponde.'],
  web:['Probé navegación, foco de teclado y acciones principales.','Revisé reflujo móvil y estados vacíos o de error.'],
  social:['Verifiqué dimensiones, zona segura y créditos.','Revisé legibilidad a tamaño de publicación.'],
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
  renderProfile(key);
  generate();
  if(move) { if(location.hash==='#crear') route(true); else location.hash='crear'; }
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
    'Enfoque: '+$('focus').value+'. '+(profiles[key].focus.find(x=>x[0]===$('focus').value)||['',''])[1],
    'Entrega esperada: '+profiles[key].delivery,
    $('constraints').value.trim() ? 'Datos y restricciones proporcionados: '+$('constraints').value.trim() : '',
    'Control específico: '+profiles[key].check,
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
const artShapes={
  presentation:'<rect x="19" y="12" width="152" height="83" rx="2" fill="#111"/><path d="M35 40h54m-54 8h36" stroke="#fff" stroke-width="2"/><path d="M125 22l34 32-34 32-11-11 22-21-22-21z" fill="#F04D51"/><rect x="34" y="74" width="20" height="3" fill="#0BB0D2"/>',
  word:'<path d="M63 8h54l17 17v74H63z" fill="#fff" stroke="#111" stroke-width="2"/><path d="M117 8v17h17" fill="#F04D51" stroke="#111" stroke-width="2"/><path d="M74 37h47m-47 10h47m-47 10h47m-47 10h32m-32 10h47" stroke="#111" stroke-width="2"/><rect x="52" y="19" width="5" height="66" fill="#0BB0D2"/>',
  chart:'<path d="M30 91h132M30 91V14" stroke="#111" stroke-width="2"/><rect x="45" y="60" width="22" height="31" fill="#111"/><rect x="81" y="41" width="22" height="50" fill="#0BB0D2"/><rect x="117" y="20" width="22" height="71" fill="#F04D51"/>',
  diagram:'<path d="M55 53h29m29 0h29" stroke="#111" stroke-width="2"/><path d="M77 48l7 5-7 5m58-10 7 5-7 5" fill="none" stroke="#111" stroke-width="2"/><circle cx="39" cy="53" r="16" fill="#0BB0D2"/><rect x="85" y="37" width="29" height="32" fill="#111"/><path d="M143 37h20l13 16-13 16h-20z" fill="#F04D51"/>',
  collage:'<circle cx="61" cy="44" r="32" fill="#0BB0D2"/><rect x="83" y="14" width="73" height="51" fill="#F04D51"/><path d="M31 80l39-31 25 16 30-31 46 46z" fill="#111"/><path d="M41 76l35-16 25 12 40-28" fill="none" stroke="#fff" stroke-width="2"/><circle cx="76" cy="60" r="3" fill="#fff"/>',
  divider:'<rect x="17" y="13" width="155" height="82" rx="2" fill="#111"/><path d="M122 19l36 35-36 35-12-12 24-23-24-23z" fill="#0BB0D2"/><path d="M30 45h58m-58 9h36" stroke="#fff" stroke-width="2"/><rect x="30" y="76" width="19" height="3" fill="#F04D51"/>',
  web:'<rect x="24" y="12" width="144" height="84" rx="5" fill="#fff" stroke="#111" stroke-width="2"/><path d="M24 29h144" stroke="#111" stroke-width="2"/><g fill="#F04D51"><circle cx="34" cy="21" r="2.5"/></g><circle cx="43" cy="21" r="2.5" fill="#0BB0D2"/><rect x="35" y="39" width="35" height="45" fill="#111"/><path d="M81 44h70m-70 9h52m-52 9h65" stroke="#111" stroke-width="2"/><rect x="81" y="72" width="32" height="11" rx="2" fill="#F04D51"/>',
  social:'<rect x="65" y="4" width="64" height="99" rx="4" fill="#fff" stroke="#111" stroke-width="2"/><rect x="73" y="15" width="22" height="4" fill="#F04D51"/><path d="M73 27h46m-46 8h32" stroke="#111" stroke-width="2"/><rect x="73" y="44" width="48" height="39" fill="#0BB0D2"/><path d="M73 82l17-21 12 11 9-14 10 15v10z" fill="#111"/><path d="M73 91h39" stroke="#111" stroke-width="2"/>'
};
function productArt(key) {
  return '<svg viewBox="0 0 192 108" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+artShapes[key]+'</svg>';
}
function renderTasks() {
  addOptions(task,Object.keys(tasks).map(k=>k));
  [...task.options].forEach(o=>o.textContent=tasks[o.value].name);
  Object.entries(tasks).forEach(([key,t],i)=>{
    const b=element('button','','task-card');b.type='button';
    b.dataset.search=[t.name,t.desc,profiles[key].input,...profiles[key].focus.map(x=>x[0])].join(' ');
    const art=element('span','','task-art');art.setAttribute('aria-hidden','true');art.innerHTML=productArt(key);
    const body=element('span','','task-body');
    body.append(element('span',String(i+1).padStart(2,'0')+' / Producto','number'),element('strong',t.name),element('span',t.desc,'task-desc'),element('span','Preparar →','task-action'));
    b.append(art,body);
    b.addEventListener('click',()=>setTask(key,true));$('task-grid').append(b);
  });
  setTask('presentation',false);
}
function svgFor(id) {
  const axis='<path d="M30 12 V120 H290" fill="none" stroke="#52565a" stroke-width="2"/>';
  const body={
    bars:axis+'<g fill="#66727a"><rect x="55" y="76" width="45" height="44"/><rect x="130" y="54" width="45" height="66"/></g><rect x="205" y="32" width="45" height="88" fill="#a82332"/>',
    lines:axis+'<polyline points="55,92 145,65 245,37" fill="none" stroke="#00677d" stroke-width="4"/><g fill="#a82332"><circle cx="55" cy="92" r="5"/><circle cx="145" cy="65" r="5"/><circle cx="245" cy="37" r="5"/></g>',
    donut:'<circle cx="150" cy="72" r="46" fill="none" stroke="#66727a" stroke-width="25"/><circle cx="150" cy="72" r="46" fill="none" stroke="#a82332" stroke-width="25" stroke-dasharray="115.6 289" transform="rotate(-90 150 72)"/><circle cx="150" cy="72" r="46" fill="none" stroke="#00677d" stroke-width="25" stroke-dasharray="101.2 289" stroke-dashoffset="-115.6" transform="rotate(-90 150 72)"/>',
    scatter:axis+'<g fill="#00677d"><circle cx="55" cy="99" r="6"/><circle cx="115" cy="70" r="6"/><circle cx="175" cy="85" r="6"/><circle cx="245" cy="35" r="6"/></g>',
    table:'<rect x="48" y="15" width="204" height="110" fill="#fff" stroke="#52565a"/><rect x="48" y="15" width="204" height="27" fill="#d8dadd"/><path d="M48 42H252 M48 70H252 M48 98H252 M145 15V125" stroke="#52565a" fill="none"/><g font-family="Arial" font-size="12" fill="#111"><text x="60" y="61">A</text><text x="160" y="61">40</text><text x="60" y="89">B</text><text x="160" y="89">60</text><text x="60" y="117">C</text><text x="160" y="117">80</text></g>',
    flow:'<g fill="#fff" stroke="#52565a"><rect x="8" y="48" width="77" height="42"/><rect x="111" y="48" width="77" height="42"/><rect x="214" y="48" width="77" height="42"/></g><path d="M85 69H108 M102 63L108 69L102 75 M188 69H211 M205 63L211 69L205 75" stroke="#a82332" stroke-width="3"/><g font-family="Arial" font-size="11" fill="#111" text-anchor="middle"><text x="46" y="73">Inicio</text><text x="149" y="73">Revisión</text><text x="252" y="73">Cierre</text></g>'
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
    const chosen={bars:'Comparación',lines:'Evolución',donut:'Distribución',scatter:'Relación',table:'Valores exactos'}[chartTypes[selectedChart].id];
    if(chosen) $('focus').value=chosen;
    if(!$('goal').value.trim() || $('goal').value===suggestedGoal) {
      suggestedGoal='Preparar una visualización para '+chartTypes[selectedChart].question.toLowerCase()+'.';
      $('goal').value=suggestedGoal;
    }
    generate();if(location.hash==='#crear') route(true); else location.hash='crear';
  });
}
const installs={
  chatgpt:{title:'ChatGPT · paquete v2.2.0',steps:['Comprueba que tu cuenta tenga Skills habilitado. En la barra lateral abre Plugins y luego Skills.','En Añadir, elige subir desde tu equipo y selecciona el ZIP. Revisa el resultado de la instalación.','Prueba con un archivo pequeño y una instrucción de rediseño.'],file:'downloads/feedback-design-skill-v2.2.0.zip',official:'https://help.openai.com/en/articles/20001066-skills-in-chatgpt'},
  claude:{title:'Claude · paquete disponible v1.2.0',steps:['Comprueba que la ejecución de código y las skills estén habilitadas en tu cuenta.','Abre tus skills y usa Añadir para subir el ZIP según las opciones disponibles.','Revisa que la skill figure instalada y prueba con un archivo pequeño. Esta versión tiene un alcance anterior al paquete 2.2.0.'],file:'downloads/feedback-design-skill-claude-v1.2.0.zip',official:'https://support.claude.com/en/articles/12512198-how-to-create-custom-skills'},
  manual:{title:'Usar instrucciones manualmente',steps:['Descarga el paquete y revisa sus instrucciones y referencias.','En un asistente compatible, adjunta las instrucciones que admita y pega el texto del constructor.','Adjunta el material de origen y revisa la salida. Este método no instala una skill.'],file:'guia-skill-v2.2.txt'}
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
  $('fill-example').addEventListener('click',fillExample);
  $('focus').addEventListener('change',()=>{chartHint='';generate();});
  document.querySelector('.result-panel .text-link').addEventListener('click',()=>{$('review-type').value=task.value;renderReview();});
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
  setupWorkspace();

}
const iconPaths={
  home:'<path d="M3 10l9-7 9 7v10H5V10"/><path d="M9 20v-7h6v7"/>',
  compose:'<path d="M4 5h11M4 10h8M4 15h6M4 20h16"/><path d="M14 15l6-6 2 2-6 6-3 1z"/>',
  chart:'<path d="M4 20V4m0 16h17M8 16v-5m5 5V7m5 9V4"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  library:'<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="9" y="4" width="5" height="16" rx="1"/><path d="M15 6l4-1 3 14-4 1z"/>',
  layers:'<path d="M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  check:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M16 16l5 5"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>'
};
const routeNames={inicio:'Inicio',crear:'Crear encargo',graficos:'Gráficos',instalar:'Instalar',recursos:'Recursos',identidad:'Identidad',revision:'Revisión'};
function route(focus=false) {
  const raw=location.hash.slice(1)||'inicio';
  const key=['productos','como-usar'].includes(raw)?'inicio':(routeNames[raw]?raw:'inicio');
  document.querySelectorAll('.app-view').forEach(v=>v.classList.toggle('is-current',v.id===key));
  document.querySelectorAll('.side-link').forEach(a=>{
    if(a.dataset.route===key) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  $('route-name').textContent=routeNames[key];
  if(key!=='inicio' && $('product-search').value) {
    $('product-search').value='';filterProducts();
  }
  closeMenu(false);
  const target=['productos','como-usar'].includes(raw)?$(raw):null;
  if(target) target.scrollIntoView({block:'start',behavior:'instant'});
  else window.scrollTo({top:0,behavior:'instant'});
  if(focus) {
    const heading=target ? target.querySelector('h2') : document.querySelector('.app-view.is-current h1, .app-view.is-current h2');
    if(key==='crear') task.focus({preventScroll:true});
    else if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}
  }
}
function filterProducts() {
  const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const terms=normalize($('product-search').value.trim()).split(/\s+/).filter(Boolean);
  let count=0;
  document.querySelectorAll('.task-card').forEach(card=>{
    const match=terms.every(t=>normalize(card.dataset.search).includes(t));
    card.hidden=!match;if(match) count++;
  });
  $('search-empty').hidden=count>0;
}
function syncMenu() {
  const mobile=window.matchMedia('(max-width:950px)').matches;
  const sidebar=$('sidebar'), open=mobile&&sidebar.classList.contains('is-open');
  sidebar.inert=mobile&&!open;
  document.querySelector('.menu-toggle').setAttribute('aria-expanded',String(open));
  document.querySelector('.menu-backdrop').hidden=!open;
  document.body.classList.toggle('menu-open',open);
}
function closeMenu(restore) {
  const sidebar=$('sidebar'), wasOpen=sidebar.classList.contains('is-open');
  sidebar.classList.remove('is-open');syncMenu();
  if(restore&&wasOpen) document.querySelector('.menu-toggle').focus();
}
function setupWorkspace() {
  document.querySelectorAll('[data-icon]').forEach(el=>{
    el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+iconPaths[el.dataset.icon]+'</svg>';
  });
  const toggle=document.querySelector('.menu-toggle'), sidebar=$('sidebar');
  document.querySelector('.search-wrap kbd').textContent=/Mac|iPhone|iPad/.test(navigator.platform||'')?'⌘ K':'Ctrl K';
  toggle.addEventListener('click',()=>{
    sidebar.classList.add('is-open');syncMenu();document.querySelector('.close-menu').focus();
  });
  document.querySelector('.close-menu').addEventListener('click',()=>closeMenu(true));
  document.querySelector('.menu-backdrop').addEventListener('click',()=>closeMenu(true));
  document.querySelectorAll('.side-link, .brand').forEach(a=>a.addEventListener('click',()=>{
    closeMenu(false);
    if(a.getAttribute('href')==='#inicio') {$('product-search').value='';filterProducts();}
  }));
  window.addEventListener('resize',()=>{if(!window.matchMedia('(max-width:950px)').matches)closeMenu(false);else syncMenu();});
  document.addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k') {e.preventDefault();$('product-search').focus();}
    if(e.key==='Escape'&&sidebar.classList.contains('is-open')) closeMenu(true);
    if(e.key==='Tab'&&sidebar.classList.contains('is-open')) {
      const items=[...sidebar.querySelectorAll('a,button')].filter(el=>!el.disabled);
      if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1).focus();}
      else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0].focus();}
    }
  });
  $('product-search').addEventListener('input',()=>{
    filterProducts();
    if($('product-search').value.trim()){
      if(!['','#inicio','#productos','#como-usar'].includes(location.hash)) {
        history.replaceState(null,'','#productos');route(false);
      }
      $('productos').scrollIntoView({block:'start',behavior:'instant'});
    }
  });
  document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();$('contenido').focus();});
  window.addEventListener('hashchange',()=>route(true));
  route(false);document.body.classList.add('app-ready');syncMenu();
}
init();


