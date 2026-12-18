// Contenido del nivel 3 — Revolución de Mayo y Cabeza de Tigre (1810)
// Hechos documentados de la historiografía clásica. Las tesis de González y Gullo se agregan con libro y capítulo cuando se carguen.
window.NIVEL3 = {
  n: 3, anio: 1810, nombre: 'Mayo y Cabeza de Tigre',
  srcX: 120, srcW: 1682, forceWho: 'guemes', musica: 'himno_nacional.mp3',
  jefeAtlas: 'jefe3', npcsAtlas: 'npcs3', enemigosAtlas: 'enemigos3',
  et: [{n:'soldado',f:0,hp:2,v:1.1,sh:1},{n:'letrado',f:6,hp:3,v:1.2,sh:0},{n:'dragon',f:12,hp:3,v:1.9,sh:0}],
  fondos: ['F01_Plaza_22_de_Mayo','F02_Calle_de_Buenos_Aires','F03_Jaboneria','F04_Cuartel_de_milicias','F05_Plaza_25_de_Mayo','F06_Sala_Capitular','F07_Camino_real_a_Cordoba','F08_Cabeza_de_Tigre'],
  intro: {
    tag: 'Mayo de 1810',
    t: 'Cae España, se mueve Buenos Aires',
    b: 'Llegan noticias de que España está en manos de Napoleón y de que la Junta de Sevilla cayó. En la ciudad nadie duerme: se arman tertulias, se mueven los cuarteles y se junta el pueblo en la plaza. Abrite paso hasta el Cabildo y después seguí el camino a Córdoba. Jugás con Güemes.',
    fuente: ''
  },
  carteles: [
    { x: 800, tag: '18 de mayo', t: 'La noticia que lo cambia todo', b: 'Un barco inglés trae la confirmación de que la Junta de Sevilla se disolvió y de que España quedó casi toda en manos francesas. El virrey Cisneros pierde la legitimidad que sostenía su poder.', fuente: '' },
    { x: 1900, tag: '22 de mayo', t: 'Cabildo abierto', b: 'Los vecinos son convocados al Cabildo y votan, con la lluvia de fondo. Triunfa la posición de que el virrey debe cesar. La discusión es qué gobierno lo reemplaza.', fuente: '' },
    { x: 3000, tag: 'Dato poco conocido', t: 'El motín que ya había fracasado', b: 'En enero de 1809 el Cabildo, con Martín de Álzaga, había intentado destituir a Liniers y fracasó por la reacción de los cuerpos de Patricios, Arribeños y otros. Los vecinos de 1810 saben que el Cabildo puede ser derrotado.', fuente: '' },
    { x: 4300, tag: '25 de mayo', t: 'Una Junta con pueblo', b: 'Con la plaza llena y la llovizna, se forma la Primera Junta, presidida por Cornelio Saavedra, con Mariano Moreno y Juan José Paso como secretarios. La tradición recuerda a French y Beruti repartiendo cintas celestes y blancas.', fuente: '' },
    { x: 5200, tag: 'Agosto de 1810', t: 'La contrarrevolución en Córdoba', b: 'Liniers, el héroe de la Reconquista, organiza la resistencia contra la Junta en Córdoba junto a antiguos jefes españoles. Una expedición patriota sale a su encuentro.', fuente: '' }
  ],
  npcs: [
    { x: 1400, k: 0, nombre: 'El chispero', d: [
      '¡Tomá, paisano, una cinta! Hoy en esta plaza se juega el futuro.',
      'Dicen que el pueblo quiere saber de qué se trata. ¡Pues que se entere!' ], fuente: '' },
    { x: 3400, k: 1, nombre: 'La vecina del paraguas', d: [
      'Llueve a cántaros y nadie se mueve de la plaza. Nunca vi algo así.',
      'Mi marido dice que el virrey ya no manda. Yo no sé, pero se siente en el aire.' ], fuente: '' },
    { x: 5000, k: 2, nombre: 'El postillón', d: [
      'Vengo de la posta de Córdoba. Allá armaron mucha gente con Liniers.',
      'Cuidado en Cabeza de Tigre, que el camino se pone espeso.' ], fuente: '' }
  ],
  enemigos: [
    [900,0],[1150,1],[1400,0],[1650,0],[1900,1],[2200,0],[2450,1],[2700,0],[2950,1],[3250,0],
    [3500,1],[3750,0],[4000,1],[4250,0],[4500,1],[4700,2],[4900,2],[5100,0],[5300,2],[5450,1],[5600,2]
  ],
  jefe: { x: 5940, nombre: 'El Virrey del Sello', hp: 38, aviso: 'Quiere estampar el sello del rey sobre todo el Río de la Plata. Esquivá el golpe (saltá o agachate) y no pares de cortar.' },
  preguntas: [
    { q: '¿Qué noticia llegó a Buenos Aires en mayo de 1810?', o: ['La caída de la Junta de Sevilla y el avance francés en España', 'La llegada de una nueva flota inglesa', 'La muerte del virrey'], c: 0, e: 'La confirmación de que la Junta de Sevilla había caído quitó legitimidad al virrey.' },
    { q: '¿Quién presidió la Primera Junta?', o: ['Cornelio Saavedra', 'Manuel Belgrano', 'Mariano Moreno'], c: 0, e: 'Cornelio Saavedra presidió la Primera Junta; Moreno y Paso fueron secretarios.' },
    { q: '¿Qué símbolo repartían, según la tradición, French y Beruti en la plaza?', o: ['Escarapelas rojas', 'Cintas celestes y blancas', 'Banderas azules'], c: 1, e: 'La tradición recuerda la entrega de cintas celestes y blancas.' },
    { q: '¿Dónde fue fusilado Liniers en agosto de 1810?', o: ['En Cabeza de Tigre, Córdoba', 'En el Fuerte de Buenos Aires', 'En Montevideo'], c: 0, e: 'Liniers fue ejecutado en Cabeza de Tigre, provincia de Córdoba, por orden de la Junta.' }
  ],
  epc: { modo:'pie', fondo:'EP_Plaza', hero:'french', enem:'guardia', need:6, nombre:'Domingo French', cuenta:'Guardias vencidos', meta:'¡Al Cabildo! Cruzá la plaza', alto:330, ealto:215, vx:3.6, reach:230, hit:[1,8], hint:'X: bastonazo · Z/Espacio: saltar · ◀ ▶: caminar' },
  episodio: { tag: 'Episodio · 21 y 22 de mayo de 1810', t: 'Las cintas de la plaza', b: 'Llueve sobre la Plaza de la Victoria y los criollos se reconocen por unas cintas celestes y blancas. Domingo French las reparte entre la gente mientras los guardias del virrey intentan frenarlo. Abrite paso hasta el Cabildo.', fuente: '' },
  epfin: { tag: '25 de mayo de 1810', t: 'La Primera Junta', b: 'Después de dos días de Cabildo abierto, el pueblo reunido en la plaza consiguió que el virrey Cisneros dejara el mando y se formó la Primera Junta.', fuente: '' },
  final: { tag: '26 de agosto de 1810', t: 'La revolución no vuelve atrás', b: 'La Junta quería cortar de raíz la contrarrevolución, y en Cabeza de Tigre fueron fusilados Liniers y otros jefes. Una revolución que empezó con paraguas y cintas se dio cuenta de que iba en serio. Desde ahí, el camino no tuvo vuelta.', fuente: '' }
};
