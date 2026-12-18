// Contenido del nivel 6 — Las Piedras (1811)
// Hechos documentados de la historiografía clásica. Las tesis de González y Gullo se agregan con libro y capítulo cuando se carguen.
window.NIVEL6 = {
  n: 6, anio: 1811, nombre: 'Las Piedras',
  srcX: 120, srcW: 1682, musica: 'cielitos_1811_16.mp3', forceWho: 'artigas', extraPlayer: 'artigas',
  jefeAtlas: 'jefe6', npcsAtlas: 'npcs6', enemigosAtlas: 'enemigos6',
  et: [{n:'fusilero',f:0,hp:2,v:1.1,sh:1},{n:'catalan',f:6,hp:3,v:1.7,sh:0},{n:'artillero',f:12,hp:3,v:.9,sh:2}],
  fondos: ['F01_Grito_Asencio','F02_Mercedes_Rio_Negro','F03_Puerto_Colonia','F04_Campamento_Oriental','F05_Camino_Las_Piedras','F06_Arroyo_Las_Piedras','F07_Batalla_Las_Piedras','F08_Rendicion_Realistas'],
  intro: {
    tag: 'Febrero de 1811',
    t: 'La campaña oriental se levanta',
    b: 'Mientras en Buenos Aires gobierna la Junta, la Banda Oriental sigue en manos de los españoles de Montevideo. Un capitán de blandengues llamado José Artigas cambia de bando y pone a los paisanos de la campaña en pie de guerra. Cabalgá con él hasta Las Piedras.',
    fuente: ''
  },
  carteles: [
    { x: 500, tag: '28 de febrero de 1811', t: 'El Grito de Asencio', b: 'En el arroyo Asencio, un grupo de paisanos se levanta contra las autoridades españolas. Es el comienzo del levantamiento rural de la Banda Oriental.', fuente: '' },
    { x: 1200, tag: 'Marzo de 1811', t: 'La campaña se suma', b: 'El levantamiento se extiende por Mercedes y Soriano, sobre el río Negro. Los vecinos, los paisanos y los milicianos se unen a los patriotas.', fuente: '' },
    { x: 2000, tag: 'Febrero de 1811', t: 'Artigas cambia de bando', b: 'José Artigas servía a España como capitán de blandengues. En febrero de 1811 deja Colonia, se pasa a la causa patriota y viaja a Buenos Aires, donde la Junta lo nombra jefe de la campaña oriental.', fuente: '' },
    { x: 2800, tag: 'Abril de 1811', t: 'Vuelve a la Banda Oriental', b: 'Con un pequeño apoyo de Buenos Aires, Artigas regresa a la Banda Oriental y se pone al frente de los paisanos, blandengues y milicianos levantados.', fuente: '' },
    { x: 4500, tag: '18 de mayo de 1811', t: 'Las Piedras', b: 'En el arroyo de las Piedras, Artigas enfrenta a una columna española salida de Montevideo. La derrota y la rendición de esa fuerza es la primera gran victoria patriota en la Banda Oriental.', fuente: '' },
    { x: 5300, tag: 'Fines de mayo de 1811', t: 'Hacia Montevideo', b: 'Después de Las Piedras, las fuerzas patriotas avanzan sobre Montevideo y empiezan a sitiarla. La ciudad queda como último gran bastión español del Río de la Plata.', fuente: '' }
  ],
  npcs: [
    { x: 800, k: 0, nombre: 'El gaucho viejo', d: [
      'Yo vi pasar a muchos jefes por estos campos. A este lo sigue la gente porque lo conoce.',
      'Cebate un mate, paisano. Mañana quién sabe.' ], fuente: '' },
    { x: 1450, k: 1, nombre: 'La mujer del balde', d: [
      'Mis hijos se fueron con las milicias. Yo me quedé con las vacas y la esperanza.',
      'Cuidá a los muchachos, soldado. Son todos de por acá.' ], fuente: '' },
    { x: 3400, k: 2, nombre: 'El capataz', d: [
      'Los peones dejaron las estancias para unirse. Aquí nadie quedó mirando.',
      'Dicen que el jefe conoce el campo mejor que nadie. Se nota en cómo manda.' ], fuente: '' }
  ],
  enemigos: [
    [900,0],[1150,1],[1400,0],[1650,0],[1900,1],[2150,2],[2400,0],[2650,1],[2900,0],[3200,2],
    [3450,0],[3700,1],[3950,0],[4200,2],[4450,1],[4700,0],[4900,1],[5100,2],[5300,0],[5450,1],[5600,2]
  ],
  jefe: { x: 5940, nombre: 'El Comandante del Cuadro', hp: 38, aviso: 'Retrocede el espontón antes de la estocada larga. Saltá o agachate cuando lo veas y no pares de cortar.' },
  preguntas: [
    { q: '¿Qué hecho de febrero de 1811 inició el levantamiento rural en la Banda Oriental?', o: ['El Grito de Asencio', 'La Batalla de Maipú', 'El Cabildo Abierto'], c: 0, e: 'El Grito de Asencio, el 28 de febrero de 1811, fue el comienzo del levantamiento de la campaña oriental.' },
    { q: '¿En qué cuerpo servía Artigas antes de pasarse al bando patriota?', o: ['En los blandengues', 'En los patricios', 'En los granaderos'], c: 0, e: 'Artigas era capitán de blandengues, una fuerza de frontera al servicio de España.' },
    { q: '¿Qué batalla del 18 de mayo de 1811 fue la primera gran victoria patriota en la Banda Oriental?', o: ['Las Piedras', 'Tacuarí', 'Suipacha'], c: 0, e: 'En Las Piedras, Artigas derrotó a una columna española que salió de Montevideo.' },
    { q: '¿Qué ciudad sitiaron los patriotas después de Las Piedras?', o: ['Montevideo', 'Asunción', 'Potosí'], c: 0, e: 'Después de Las Piedras las fuerzas patriotas comenzaron el sitio de Montevideo.' }
  ],
  epc: { modo:'caballo', fondo:'EP_Las_Piedras', hero:'artigas_caballo', enem:'lvl', need:6, nombre:'Artigas', cuenta:'Españoles vencidos', meta:'¡Adelante! Galopá hacia las cuchillas', alto:310, hit:[9,99], reach:260, hint:'X: sablazo · Z/Espacio: saltar · ◀ ▶: galopar' },
  episodio: { tag: 'Episodio · 18 de mayo de 1811', t: 'La carga de Las Piedras', b: 'Artigas, con blandengues y paisanos orientales, sale al encuentro de las tropas españolas en las cuchillas de Las Piedras. Cargá a caballo y abrite paso.', fuente: '' },
  epfin: { tag: 'Primera victoria oriental', t: '¡Las Piedras!', b: 'La victoria de Las Piedras fue el primer gran triunfo de las armas revolucionarias en la Banda Oriental y dejó a los españoles encerrados en Montevideo.', fuente: '' },
  final: { tag: '18 de mayo de 1811', t: 'El campo contra la ciudad', b: 'Las Piedras mostró que paisanos, blandengues y milicianos podían vencer a tropas regulares. Con esa victoria creció el liderazgo de Artigas y empezó el sitio de Montevideo.', fuente: '' }
};
