// Contenido del nivel 2 — La Defensa de Buenos Aires (1807)
// Hechos documentados de la historiografía clásica. Las citas de González y Gullo se agregan con libro y capítulo cuando se carguen.
window.NIVEL2 = {
  n: 2, anio: 1807, nombre: 'La Defensa de Buenos Aires',
  srcX: 120, srcW: 1682, jefeAtlas: 'jefe2', npcsAtlas: 'npcs2',
  fondos: ['F01_Ensenada_de_Barragan','F02_Camino_anegado_a_Buenos_Aires','F03_Canada_de_Miserere_y_Corrales','F04_Arrabal_con_quintas_y_huertas','F05_Calle_de_tierra_cerrada_y_barricadas','F06_Calle_empedrada_en_pendiente_ollas','F07_Plaza_de_Toros_del_Retiro','F08_Convento_Santo_Domingo_1807','F09_Plaza_Mayor','F10_Frente_del_Fuerte'],
  intro: {
    tag: 'Junio de 1807',
    t: 'Vuelven, y con más soldados',
    b: 'Londres no se resignó. Con Montevideo ya en su poder desde febrero, una nueva expedición desembarca en la Ensenada de Barragán rumbo a Buenos Aires. Esta vez la ciudad está preparada: cada casa es una trinchera. Abrite paso a sablazos, y de vez en cuando date el gusto con el mosquete.',
    fuente: ''
  },
  carteles: [
    { x: 600, tag: 'Dato', t: 'Montevideo ya estaba tomada', b: 'En febrero de 1807 los ingleses habían asaltado Montevideo. Desde allí partió la nueva expedición, que desembarcó el 28 de junio en la Ensenada de Barragán, bastante lejos de la ciudad para evitar las defensas de la costa.', fuente: '' },
    { x: 2000, tag: 'Miserere', t: 'Los Corrales de Miserere', b: 'El 2 de julio Liniers salió al encuentro del invasor en los Corrales de Miserere y fue derrotado. Parte de sus tropas se dispersó. La defensa de la ciudad quedó en manos de los vecinos, el Cabildo y Martín de Álzaga.', fuente: '' },
    { x: 3600, tag: 'Dato poco conocido', t: 'La libertad se ganaba en la trinchera', b: 'En la defensa participaron milicias de distintos orígenes y también esclavos y libertos. Las autoridades prometieron la libertad a los esclavos que se destacaran en el combate.', fuente: '' },
    { x: 5000, tag: 'La ciudad se defiende', t: 'Ollas, tejas y azoteas', b: 'El 5 de julio los ingleses entraron en columnas por calles angostas, sin cañones de apoyo. Desde las azoteas llovieron balas, piedras y agua hirviendo, arrojada por vecinas y vecinos. Una ciudad entera se había vuelto fortaleza.', fuente: '' },
    { x: 6300, tag: 'La Plaza Mayor', t: 'Las columnas, atrapadas', b: 'Las columnas inglesas que avanzaron por las calles quedaron separadas y bajo fuego desde las azoteas. Una de ellas se rindió en Santo Domingo; otras terminaron sitiadas en la zona de la Plaza Mayor.', fuente: '' },
    { x: 7100, tag: '7 de julio de 1807', t: 'Whitelocke acepta irse', b: 'El jefe inglés firma la capitulación: evacuar Buenos Aires y también Montevideo, y canjear prisioneros. La invasión terminó con una derrota completa.', fuente: '' }
  ],
  npcs: [
    { x: 1500, k: 1, nombre: 'El miliciano liberto', d: [
      'No tengo uniforme de gala, paisano, pero tengo mosquete y esta ciudad también es mía.',
      'Dicen que al que se destaque en la defensa le tocará la libertad. Yo pienso destacarme.' ], fuente: '' },
    { x: 3000, k: 0, nombre: 'La vecina', d: [
      '¡Cuidado en las esquinas, que arriba tenemos agua hirviendo para los colorados!',
      'Acá no hay hombres y mujeres: hay vecinos. Cada azotea es una trinchera.' ], fuente: '' },
    { x: 4800, k: 2, nombre: 'El fraile', d: [
      'Hijo, en nuestro convento ya entraron prisioneros con sus banderas. La ciudad no se rinde.',
      'Que Dios te guíe el pulso. Llegá hasta Santo Domingo.' ], fuente: '' }
  ],
  enemigos: [
    [900,0],[1150,0],[1400,1],[1700,0],[1950,0],[2200,1],[2450,0],[2650,2],[2900,0],[3100,1],
    [3350,0],[3550,2],[3750,0],[3950,1],[4150,0],[4350,2],[4550,0],[4750,1],[4950,0],[5150,2],
    [5300,0],[5450,1],[5600,0],[5800,0],[6000,1],[6200,2],[6400,0],[6600,1],[6800,2],[7000,0],[7150,1]
  ],
  jefe: { x: 7560, nombre: 'John Whitelocke', hp: 38, aviso: 'El teniente general Whitelocke, jefe de la segunda invasión inglesa, avanza por calles que no conoce. Esquivá la espada (saltá o agachate) y no pares de cortar.' },
  preguntas: [
    { q: '¿Dónde desembarcó la expedición inglesa en junio de 1807?', o: ['En la Ensenada de Barragán', 'En el puerto de Buenos Aires', 'En Quilmes, como en 1806'], c: 0, e: 'Desembarcaron el 28 de junio de 1807 en la Ensenada de Barragán.' },
    { q: '¿Qué ocurrió en los Corrales de Miserere?', o: ['Liniers derrotó a los ingleses', 'Liniers fue derrotado y la defensa pasó a la ciudad', 'Los ingleses se rindieron'], c: 1, e: 'El 2 de julio Liniers fue derrotado en Miserere y la ciudad se preparó para resistir calle por calle.' },
    { q: '¿Quién organizó la defensa urbana junto con el Cabildo?', o: ['Martín de Álzaga', 'Sobremonte', 'Beresford'], c: 0, e: 'Martín de Álzaga, alcalde del Cabildo, fue una pieza clave de la defensa.' },
    { q: '¿Qué se acordó tras la derrota inglesa del 5 de julio?', o: ['Los ingleses se quedaban en Montevideo', 'Evacuar Buenos Aires y también Montevideo', 'Pagar un tributo al virrey'], c: 1, e: 'El jefe inglés firmó la evacuación de Buenos Aires y de Montevideo y el canje de prisioneros.' }
  ],
  epc: { modo:'azotea', fondo:'EP_Azotea', enem:'lvl', need:10, nombre:'La vecina', cuenta:'Soldados detenidos', meta:'¡La calle es nuestra!', alto:190, hint:'X o Espacio: tirar la olla · ◀ ▶: moverte por la azotea' },
  episodio: { tag: 'Episodio · 5 de julio de 1807', t: 'La azotea', b: 'Los ingleses avanzan por las calles angostas de Buenos Aires. Desde las azoteas, el pueblo los recibe con agua hirviendo, grasa, cebo y ladrillos. Defendé tu casa: la olla va sola hacia el soldado más cercano.', fuente: '' },
  epfin: { tag: 'Buenos Aires resiste', t: 'Una columna atrapada en las calles', b: 'Las columnas inglesas quedaron encerradas entre barricadas, balas y ollas. Defendían la ciudad vecinos, mujeres, esclavos y libertos: el pueblo. Dos días después, Whitelocke firmó la capitulación.', fuente: '' },
  final: { tag: '5 de julio de 1807', t: '¡Buenos Aires resiste!', b: 'Las columnas inglesas quedaron atrapadas en las calles. Una de ellas se rindió en el convento de Santo Domingo y las banderas capturadas quedaron en la iglesia. Los invasores aceptaron irse del Río de la Plata. Un pueblo que se defendió solo empezó a saber de lo que era capaz.', fuente: '' }
};
