// Contenido del nivel 10 — Salta (1813)
// Hechos de la historiografía clásica. Textos a revisar y completar con las tesis de González y Gullo (libro y capítulo).
window.NIVEL10 = {
  n: 10, anio: 1813, nombre: 'Salta',
  srcX: 120, srcW: 1682, musica: 'cielito_lindo.mp3', forceWho: 'belgrano', extraPlayer: 'belgrano',
  jefeAtlas: 'jefe10', npcsAtlas: 'npcs10', enemigosAtlas: 'enemigos10',
  et: [{n:'fusilero',f:0,hp:2,v:1.1,sh:1},{n:'lancero',f:6,hp:3,v:1.7,sh:0},{n:'artillero',f:12,hp:3,v:.9,sh:2}],
  fondos: ['F01_Ejercito_avanza','F02_Guia_y_sendero','F03_Quebrada_Chachapoyas','F04_Campamento_cerro','F05_Llanura_Castanares','F06_Batalla','F07_Ciudad_de_Salta','F08_Rendicion'],
  intro: {
    tag: 'Febrero de 1813',
    t: 'Hacia Salta por la quebrada',
    b: 'Después de Tucumán, Belgrano marcha al norte tras los realistas de Pío Tristán. Con la ayuda de los pobladores toma un camino inesperado por la quebrada para atacar de flanco. Cabalgá con él hasta la plaza de Salta.',
    fuente: ''
  },
  carteles: [
    { x: 500, tag: 'Enero de 1813', t: 'El ejército avanza', b: 'Después de Tucumán, Belgrano persigue a los realistas hacia el norte y marcha sobre Salta.', fuente: '' },
    { x: 1250, tag: 'Febrero de 1813', t: 'El camino de los pobladores', b: 'Los pobladores de la zona muestran al ejército un sendero por la quebrada de Chachapoyas para llegar a Salta sin ser vistos.', fuente: '' },
    { x: 2000, tag: 'Febrero de 1813', t: 'La quebrada de Chachapoyas', b: 'El ejército cruza la quebrada con cañones, carretas y mulas. Llega por un flanco que el enemigo no esperaba.', fuente: '' },
    { x: 2800, tag: '19 de febrero de 1813', t: 'Cerca de Salta', b: 'Belgrano ubica a sus tropas cerca de la ciudad, sobre el flanco del ejército realista de Pío Tristán.', fuente: '' },
    { x: 3600, tag: '20 de febrero de 1813', t: 'La batalla de Salta', b: 'El ejército patriota ataca de flanco y derrota a los realistas en los campos de Castañares.', fuente: '' },
    { x: 4500, tag: '20 de febrero de 1813', t: 'La ciudad cercada', b: 'Los realistas derrotados se repliegan a la ciudad de Salta, cercados por las fuerzas patriotas.', fuente: '' },
    { x: 5300, tag: '20 de febrero de 1813', t: 'La capitulación', b: 'Pío Tristán capitula. Belgrano permite que los vencidos se retiren tras jurar que no volverán a combatir contra la revolución.', fuente: '' }
  ],
  npcs: [
    { x: 800, k: 0, nombre: 'El baqueano', d: [
      'Conozco la quebrada como la palma de mi mano. Si me siguen, llegan por la espalda del enemigo.',
      'Caminen despacio, que las piedras sueltas no perdonan.' ], fuente: '' },
    { x: 1450, k: 1, nombre: 'La vendedora de empanadas', d: [
      'Tengo empanadas calentitas para la tropa. Un soldado con hambre no pelea.',
      'Que Dios los cuide, muchachos.' ], fuente: '' },
    { x: 3400, k: 2, nombre: 'El cura de Salta', d: [
      'Rezo por todos los que combaten hoy, de uno y otro bando.',
      'La paz también se gana, hijo.' ], fuente: '' }
  ],
  enemigos: [
    [900,0],[1150,1],[1400,0],[1650,0],[1900,1],[2150,2],[2400,0],[2650,1],[2900,0],[3200,2],
    [3450,0],[3700,1],[3950,0],[4200,2],[4450,1],[4700,0],[4900,1],[5100,2],[5300,0],[5450,1],[5600,2]
  ],
  jefe: { x: 5940, nombre: 'Pío Tristán', hp: 38, aviso: 'Levanta el sable hacia atrás antes del tajo largo. Saltá o retrocedé y contraatacá.' },
  preguntas: [
    { q: '¿Qué ciudad ocupó el ejército patriota después de vencer el 20 de febrero de 1813?', o: ['Salta', 'Potosí', 'Montevideo'], c: 0, e: 'Después de la batalla de Salta, Pío Tristán capituló y los patriotas ocuparon la ciudad.' },
    { q: '¿Por dónde llegaron los patriotas para atacar de flanco?', o: ['Por la quebrada de Chachapoyas', 'Por el río Paraná', 'Por la cordillera de los Andes'], c: 0, e: 'Con la ayuda de los pobladores, el ejército cruzó la quebrada de Chachapoyas.' },
    { q: '¿Quién comandaba a los realistas en Salta?', o: ['Pío Tristán', 'Santiago de Liniers', 'Diego de Souza'], c: 0, e: 'Pío Tristán comandaba el ejército realista y capituló después de la derrota.' },
    { q: '¿Qué les permitió Belgrano a los vencidos?', o: ['Retirarse tras jurar que no volverían a combatir contra la revolución', 'Quedarse en el ejército patriota', 'Conservar sus armas y cañones'], c: 0, e: 'Belgrano aceptó la capitulación y dejó que se retiraran después de prestar juramento.' }
  ],
  epc: { modo:'caballo', fondo:'EP_Rendicion', hero:'belgrano_caballo', enem:'lvl', need:6, nombre:'Belgrano', cuenta:'Realistas desarmados', meta:'¡Hacia la plaza! Galopá hasta el cabildo', alto:310, hit:[9,99], reach:260, hint:'X: sablazo · Z/Espacio: saltar · ◀ ▶: galopar' },
  episodio: { tag: 'Episodio · 20 de febrero de 1813', t: 'La plaza de Salta', b: 'Derrotado en Castañares, el ejército de Pío Tristán queda cercado en la ciudad. Algunos realistas todavía resisten: abrite paso a caballo hasta la plaza.', fuente: '' },
  epfin: { tag: 'La rendición', t: 'Pío Tristán capitula', b: 'Los realistas dejaron sus armas en la plaza de Salta. Belgrano aceptó que se retiraran después de jurar que no volverían a combatir contra la revolución.', fuente: '' },
  final: { tag: '20 de febrero de 1813', t: 'La victoria de Salta', b: 'Después de Tucumán, la victoria de Salta consolidó el dominio patriota del norte. Belgrano aceptó la capitulación de Pío Tristán y dejó que sus soldados se retiraran bajo juramento.', fuente: '' }
};
