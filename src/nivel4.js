// Contenido del nivel 4 — Belgrano en el Paraguay (1810-1811)
// Hechos documentados de la historiografía clásica. Las tesis de González y Gullo se agregan con libro y capítulo cuando se carguen.
window.NIVEL4 = {
  n: 4, anio: 1810, nombre: 'Belgrano en el Paraguay',
  srcX: 120, srcW: 1682, musica: 'pajaro_campana.mp3', forceWho: 'belgrano', extraPlayer: 'belgrano',
  jefeAtlas: 'jefe4', npcsAtlas: 'npcs4', enemigosAtlas: 'enemigos4',
  et: [{n:'soldado',f:0,hp:2,v:1.1,sh:1},{n:'lancero',f:6,hp:3,v:1.8,sh:0},{n:'artillero',f:12,hp:3,v:.9,sh:2}],
  fondos: ['F01_Costa_Parana_Candelaria','F02_Pueblo_Guarani_Misiones','F03_Camino_Monte_Estero','F04_Campamento_Patriota','F05_Lomada_Paraguari','F06_Arroyo_Tacuari','F07_Campamento_Paraguayo','F08_Despedida_Costa_Parana'],
  intro: {
    tag: 'Fines de 1810',
    t: 'Un abogado al frente del ejército',
    b: 'La Junta de Buenos Aires manda a Manuel Belgrano, que es abogado y economista y no militar de carrera, a llevar la Revolución al Paraguay. Cruzá el Paraná, atravesá las Misiones y el monte, y llegá hasta el arroyo Tacuarí.',
    fuente: ''
  },
  carteles: [
    { x: 700, tag: 'Septiembre de 1810', t: 'La Junta lo manda al Paraguay', b: 'La Primera Junta designa a Belgrano jefe de la expedición que debe llegar al Paraguay. Belgrano era abogado y no militar de carrera, pero acepta el mando. La expedición sale de Buenos Aires con unos novecientos hombres.', fuente: '' },
    { x: 1800, tag: '30 de diciembre de 1810', t: 'El Reglamento de Misiones', b: 'En su paso por las Misiones, Belgrano dicta un reglamento para los treinta pueblos guaraníes. Declara a los indígenas iguales a los demás ciudadanos y dispone medidas contra los abusos que sufrían.', fuente: '' },
    { x: 3000, tag: 'Verano de 1811', t: 'Marchar por el monte', b: 'El ejército avanza por montes, esteros y caminos difíciles, con poca provisión y pocos soldados. La expedición cuenta con voluntarios y milicianos de los pueblos del camino.', fuente: '' },
    { x: 4100, tag: '19 de enero de 1811', t: 'Paraguarí', b: 'Las fuerzas del Paraguay, mucho más numerosas, se encuentran con la columna de Belgrano en Paraguarí. El combate termina con una derrota patriota y Belgrano retrocede.', fuente: '' },
    { x: 5100, tag: '9 de marzo de 1811', t: 'Tacuarí', b: 'En el arroyo Tacuarí, Belgrano enfrenta a un ejército paraguayo muy superior con una fuerza chica. Después del combate negocia con los jefes paraguayos y se acuerda el retiro de las tropas patriotas.', fuente: '' }
  ],
  npcs: [
    { x: 1300, k: 0, nombre: 'El cacique guaraní', d: [
      'Hace mucho que cargamos con el trabajo y los tributos. Esta lectura nos cambia la cara.',
      'Los pueblos de las Misiones escuchamos y queremos ver si cumplen.' ], fuente: '' },
    { x: 3500, k: 1, nombre: 'La paraguaya del cántaro', d: [
      'Paraguayos y porteños hablamos casi la misma lengua. No entiendo por qué hay que pelear.',
      'Tomá agua, soldado, que el camino es largo.' ], fuente: '' },
    { x: 4800, k: 2, nombre: 'El oficial paraguayo', d: [
      'Aunque estemos en bandos distintos, un mate no se le niega a nadie.',
      'Dicen que el jefe porteño es un hombre de ley y de palabra.' ], fuente: '' }
  ],
  enemigos: [
    [900,0],[1150,1],[1400,0],[1650,0],[1900,1],[2200,0],[2450,2],[2700,0],[2950,1],[3250,0],
    [3500,2],[3750,0],[4000,1],[4250,0],[4500,2],[4700,1],[4900,0],[5100,2],[5300,1],[5450,0],[5600,1]
  ],
  jefe: { x: 5940, nombre: 'El Gobernador Atrincherado', hp: 38, aviso: 'Se cubre tras su escudo con el bastón en alto. Esquivá el golpe (saltá o agachate) y no pares de cortar.' },
  preguntas: [
    { q: '¿Quién fue puesto por la Junta al frente de la expedición al Paraguay?', o: ['Manuel Belgrano', 'Cornelio Saavedra', 'Santiago de Liniers'], c: 0, e: 'La Primera Junta nombró a Manuel Belgrano jefe de la expedición.' },
    { q: '¿Qué documento dictó Belgrano en diciembre de 1810 para los pueblos guaraníes de las Misiones?', o: ['El Reglamento de Misiones', 'La Declaración de la Independencia', 'El Plan de Operaciones'], c: 0, e: 'El Reglamento de Misiones fue dictado por Belgrano el 30 de diciembre de 1810.' },
    { q: '¿Cómo terminó el combate de Paraguarí en enero de 1811?', o: ['Con una derrota patriota', 'Con una victoria patriota', 'Con la rendición de Asunción'], c: 0, e: 'En Paraguarí las fuerzas paraguayas, más numerosas, derrotaron a la columna de Belgrano.' },
    { q: '¿Dónde se libró el combate de marzo de 1811 que terminó con un acuerdo entre Belgrano y los jefes paraguayos?', o: ['En el arroyo Tacuarí', 'En la Quebrada de Humahuaca', 'En Las Piedras'], c: 0, e: 'Después del combate de Tacuarí, Belgrano negoció con los jefes paraguayos.' }
  ],
  epc: { modo:'caballo', fondo:'EP_Tacuari', hero:'belgrano_caballo', enem:'miliciano', need:6, nombre:'Belgrano', cuenta:'Realistas vencidos', meta:'¡Al vado! Galopá hacia el arroyo', alto:310, ealto:205, hit:[9,99], reach:260, hint:'X: sablazo · Z/Espacio: saltar · ◀ ▶: galopar' },
  episodio: { tag: 'Episodio · 9 de marzo de 1811', t: 'Tacuarí', b: 'Belgrano enfrenta a las fuerzas paraguayas en la orilla del Tacuarí. Cargá a caballo contra los realistas y abrite paso hasta el vado.', fuente: '' },
  epfin: { tag: 'Después del Tacuarí', t: 'Un armisticio en el monte', b: 'Belgrano combatió hasta el final y después negoció con Cabañas, el jefe paraguayo. Ese año el Paraguay tomó su propio camino.', fuente: '' },
  final: { tag: 'Marzo de 1811', t: 'Una derrota con ideas', b: 'La expedición no logró tomar Asunción. Pero el contacto con los jefes paraguayos y el Reglamento de Misiones dejaron una huella. Pocos meses después, en mayo de 1811, el Paraguay hizo su propia revolución.', fuente: '' }
};
