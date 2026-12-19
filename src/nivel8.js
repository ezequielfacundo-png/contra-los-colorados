// Contenido del nivel 8 — El éxodo jujeño (1812)
// Hechos de la historiografía clásica. Textos a revisar y completar con las tesis de González y Gullo (libro y capítulo).
window.NIVEL8 = {
  n: 8, anio: 1812, nombre: 'El éxodo jujeño',
  srcX: 120, srcW: 1682, musica: 'carnavalito.mp3', forceWho: 'belgrano', extraPlayer: 'belgrano',
  jefeAtlas: 'jefe8', npcsAtlas: 'npcs8', enemigosAtlas: 'enemigos8',
  et: [{n:'fusilero',f:0,hp:2,v:1.1,sh:1},{n:'dragon',f:6,hp:3,v:1.7,sh:0},{n:'cazador',f:12,hp:3,v:.9,sh:2}],
  fondos: ['F01_Rosario_bandera','F02_Marcha_al_norte','F03_Jujuy_ciudad','F04_Bando_en_Jujuy','F05_Quema_de_campos','F06_Quebrada','F07_Rio_Pasaje','F08_Llegada_Tucuman'],
  intro: {
    tag: 'Febrero a agosto de 1812',
    t: 'La bandera y el éxodo',
    b: 'Belgrano hace izar una bandera celeste y blanca en Rosario y marcha al norte con el ejército. Cuando los realistas avanzan sobre Jujuy, ordena evacuar la ciudad y quemar lo que no se pueda llevar. Cabalgá con él hasta Tucumán.',
    fuente: ''
  },
  carteles: [
    { x: 500, tag: '27 de febrero de 1812', t: 'La bandera en Rosario', b: 'Belgrano manda levantar baterías sobre el Paraná y hace izar una bandera celeste y blanca para que la tropa la reconozca.', fuente: '' },
    { x: 1250, tag: 'Marzo de 1812', t: 'Rumbo al norte', b: 'Belgrano marcha a hacerse cargo del Ejército del Norte, que había retrocedido desde el Alto Perú.', fuente: '' },
    { x: 2000, tag: 'Julio de 1812', t: 'Jujuy, la ciudad frontera', b: 'Jujuy es la puerta del norte. Desde el Alto Perú avanza un ejército realista que quiere recuperar el terreno perdido.', fuente: '' },
    { x: 2800, tag: '29 de julio de 1812', t: 'El bando de Belgrano', b: 'Belgrano ordena evacuar Jujuy, llevarse todo lo útil y destruir lo que pueda servir al enemigo. Quien no obedezca será castigado.', fuente: '' },
    { x: 3600, tag: 'Agosto de 1812', t: 'Quemar para no dejar nada', b: 'Los pobladores incendian cosechas y destruyen molinos y depósitos. El enemigo no debía encontrar provisiones en su camino.', fuente: '' },
    { x: 4400, tag: '23 de agosto de 1812', t: 'El éxodo jujeño', b: 'El pueblo de Jujuy abandona la ciudad con sus carretas y sus animales y se dirige a Tucumán junto al ejército.', fuente: '' },
    { x: 5200, tag: '13 de julio de 1812', t: 'El río del Juramento', b: 'En el río Pasaje, Belgrano había hecho jurar a su ejército obediencia a la bandera y a la Asamblea. Desde entonces ese río se llama Juramento.', fuente: '' }
  ],
  npcs: [
    { x: 800, k: 0, nombre: 'El carretero jujeño', d: [
      'Dejo la casa, la chacra y la cosecha. Lo que quede acá no le va a servir al enemigo.',
      'Dicen que el General nos pide un sacrificio. Lo hacemos.' ], fuente: '' },
    { x: 1450, k: 1, nombre: 'La mujer de la olla', d: [
      'Cargué la olla, la manta y a la nena. Lo demás se queda.',
      'Caminá con nosotros, soldado. Falta mucho hasta Tucumán.' ], fuente: '' },
    { x: 3400, k: 2, nombre: 'El arriero', d: [
      'Mis llamas conocen estos caminos mejor que nadie. Las pongo al servicio de la columna.',
      'En la quebrada el frío pega fuerte. Abrigate.' ], fuente: '' }
  ],
  enemigos: [
    [900,0],[1150,1],[1400,0],[1650,0],[1900,1],[2150,2],[2400,0],[2650,1],[2900,0],[3200,2],
    [3450,0],[3700,1],[3950,0],[4200,2],[4450,1],[4700,0],[4900,1],[5100,2],[5300,0],[5450,1],[5600,2]
  ],
  jefe: { x: 5940, nombre: 'El Coronel de Vanguardia', hp: 38, aviso: 'Levanta el sable detrás de la cabeza antes del tajo. Saltá o retrocedé y cortá cuando termine.' },
  preguntas: [
    { q: '¿Qué hizo izar Belgrano en Rosario el 27 de febrero de 1812?', o: ['Una bandera celeste y blanca', 'El estandarte real de España', 'La bandera de los Andes'], c: 0, e: 'Belgrano hizo izar una bandera celeste y blanca en las baterías sobre el Paraná.' },
    { q: '¿Qué ordenó Belgrano en el bando de julio de 1812?', o: ['Evacuar Jujuy y destruir lo que pudiera servir al enemigo', 'Atacar Potosí', 'Disolver el ejército'], c: 0, e: 'El bando ordenaba abandonar la ciudad, llevarse lo útil y destruir el resto.' },
    { q: '¿Hacia qué ciudad se dirigió el pueblo jujeño?', o: ['Tucumán', 'Asunción', 'Montevideo'], c: 0, e: 'El éxodo jujeño terminó en Tucumán, donde se libró la batalla de septiembre.' },
    { q: '¿Cómo pasó a llamarse el río Pasaje después de que Belgrano hizo jurar la bandera?', o: ['Juramento', 'Uruguay', 'Pilcomayo'], c: 0, e: 'Desde el juramento de la bandera, el río Pasaje se llama Juramento.' }
  ],
  epc: { modo:'quema', fondo:'EP_Campos', hero:'paisano', enem:'lvl', need:6, nombre:'Paisano jujeño', cuenta:'Campos incendiados', meta:'¡Nada le queda al enemigo!', alto:290, vx:3.6, hit:[1,8], reach:190, hint:'X: acercá la antorcha a los campos · Z/Espacio: saltar · ◀ ▶: caminar' },
  episodio: { tag: 'Episodio · Agosto de 1812', t: 'Quemar los campos', b: 'Antes de irse, el pueblo jujeño quema las cosechas y lo que no puede llevar, para que el enemigo no encuentre nada. Prendé los cinco campos con la antorcha y defendete de la vanguardia realista.', fuente: '' },
  epfin: { tag: 'Jujuy se va', t: 'Nada para el enemigo', b: 'Los campos ardieron y la columna salió rumbo a Tucumán. Cuando los realistas entraron a Jujuy no encontraron provisiones ni pobladores.', fuente: '' },
  final: { tag: 'Agosto de 1812', t: 'El éxodo jujeño', b: 'En agosto de 1812 el pueblo de Jujuy abandonó su ciudad con Belgrano y se llevó o destruyó lo que pudiera servir al enemigo. Fue el paso previo a la batalla de Tucumán.', fuente: '' }
};
