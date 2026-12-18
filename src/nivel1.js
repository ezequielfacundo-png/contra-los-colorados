// Contenido del nivel 1 — La Reconquista (1806)
// Las tesis de González y de Gullo se presentan tal cual, con la fuente (libro y capítulo) al pie.
window.NIVEL1 = {
  n: 1, anio: 1806, nombre: 'La Reconquista',
  srcX: 120, srcW: 1682,
  fondos: ['F01_Costa_de_Quilmes','F02_Camino_a_Lujan','F03_Afueras_de_Buenos_Aires','F04_Barrio_colonial','F05_Calle_empedrada','F06_Puerto_de_Buenos_Aires','F07_Plaza_de_la_Victoria','F08_Convento_Santo_Domingo','F09_Calle_de_la_Reconquista','F10_Fuerte_de_Buenos_Aires'],
  intro: {
    tag: '25 de junio de 1806',
    t: 'Los colorados desembarcan',
    b: 'Una flota inglesa fondea frente a Quilmes. El virrey Sobremonte huye hacia Córdoba y Buenos Aires cae casi sin pelear. La gente de la pampa los llamó "colorados" por el color de sus casacas. Abrite paso a sablazo limpio hasta el Fuerte, y guardá el mosquetazo (X: sablazo, C: mosquete, que tarda en recargar) para cuando de verdad lo necesites.',
    fuente: ''
  },
  // Carteles que saltan al pasar por una posición del mundo (x)
  carteles: [
    { x: 700, tag: 'Dato', t: 'El virrey se fue con los caudales', b: 'Sobremonte se retiró hacia Córdoba llevándose los fondos del Virreinato. Esos caudales no alcanzaron a salvarse: el general Beresford tomó la ciudad con unos 1.600 hombres.', fuente: 'Hecho histórico, 27 de junio de 1806.' },
    { x: 2800, tag: 'Dato poco conocido', t: 'El desfile del tesoro', b: 'El 20 de septiembre de 1806 ocho carros tirados por seis caballos cada uno cruzaron Londres con banderas que decían "Tesoro": más de dos millones de pesos fuertes que fueron al Banco de Inglaterra. Era el botín de una ciudad que había caído sin resistencia.', fuente: 'J. C. González, La involución hispanoamericana, cap. VII (cita a Foster).' },
    { x: 5600, tag: 'Dato poco conocido', t: 'El libro de las firmas', b: 'El general Gillespie llevaba un libro donde firmaron 58 porteños que juraban fidelidad a la Corona británica. Entre ellos, tres de los seis integrantes de la futura Junta de 1810.', fuente: 'J. C. González, La involución hispanoamericana, cap. VII.' },
    { x: 6600, tag: 'Plaza de la Victoria', t: 'La bandera inglesa en el Fuerte', b: 'Durante 46 días flameó la Union Jack sobre el Fuerte de Buenos Aires. Liniers ya cruzaba desde Montevideo con unos mil hombres, y Pueyrredón había combatido en Perdriel el 1° de agosto.', fuente: 'Hecho histórico.' }
  ],
  // NPCs que te frenan: x, tipo (0 cura, 1 vecina, 2 miliciano)
  npcs: [
    { x: 1800, k: 0, nombre: 'El cura', d: [
      'Hijo, el obispo Lué salió a recibir con elogios al invasor. No todos en la Iglesia pensamos igual.',
      'La muerte del obispo Lué fue, muy probablemente, un envenenamiento.' ], fuente: 'J. C. González, cap. VII (cita a Carbia).' },
    { x: 4300, k: 1, nombre: 'La vecina', d: [
      '¡Vecino! Mirá cómo desfilan por la calle como si fueran los dueños. La gente bien los recibe con los brazos abiertos.',
      'La clase alta apoyó con fervor a los invasores: los agasajaba desde los balcones y esperaba hacer buenos negocios con ellos. El pueblo de los barrios, en cambio, se armaba.' ], fuente: 'J. C. González, cap. VII.' },
    { x: 6000, k: 2, nombre: 'El miliciano', d: [
      'Liniers cruza el río con lo que tiene. ¡No somos soldados de oficio, pero esta es nuestra tierra!',
      'Hay que llegar al Fuerte antes de que Beresford se atrinchere. ¡Con vos, paisano!' ], fuente: '' }
  ],
  enemigos: [
    // [x, tipo] 0 soldado, 1 gaitero, 2 artillero
    [900,0],[1150,0],[1500,1],[1950,0],[2150,0],[2400,1],[2650,0],[2950,2],[3200,0],[3350,1],
    [3600,0],[3800,2],[4000,0],[4150,1],[4500,0],[4700,2],[4900,1],[5100,0],[5250,0],[5450,2],
    [5800,0],[5950,1],[6200,0],[6350,2],[6500,1],[6800,0],[6950,0],[7150,2],[7300,1]
  ],
  jefe: { x: 7560, nombre: 'William Carr Beresford', hp: 34, aviso: 'El brigadier Beresford, jefe de la primera invasión inglesa, defiende el Fuerte con su sable. Esquivá el golpe (saltá o agachate) y no pares de cortar.' },
  preguntas: [
    { q: '¿Qué hizo el virrey Sobremonte cuando desembarcaron los ingleses?', o: ['Se retiró hacia Córdoba con los caudales', 'Encabezó la resistencia en el Fuerte', 'Se rindió a Beresford en la playa'], c: 0, e: 'Sobremonte se retiró hacia Córdoba con los fondos del Virreinato.' },
    { q: '¿Qué mandaron los invasores a Londres tras tomar Buenos Aires?', o: ['Armas y cañones', 'Los caudales, en un desfile de carros con banderas de "Tesoro"', 'Cartas al rey Jorge III'], c: 1, e: 'Ocho carros con más de dos millones de pesos que terminaron en el Banco de Inglaterra.' },
    { q: '¿Desde dónde cruzó el río Santiago de Liniers para reconquistar la ciudad?', o: ['Desde Montevideo', 'Desde Córdoba', 'Desde Asunción'], c: 0, e: 'Liniers cruzó desde la Banda Oriental, desde Montevideo.' },
    { q: '¿En qué fecha se rindió Beresford ante Liniers?', o: ['9 de julio de 1816', '12 de agosto de 1806', '25 de mayo de 1810'], c: 1, e: 'El 12 de agosto de 1806 se produjo la Reconquista de Buenos Aires.' }
  ],
  episodio: { tag: 'Episodio · 12 de agosto de 1806', t: 'Güemes y el barco varado', b: 'El Río de la Plata está en una bajante extraordinaria y una nave inglesa quedó varada cerca de la costa. Güemes, un joven de 22 años, se lanza a caballo por el barro hacia la nave. Vencé a los marineros y galopá hasta el barco.', fuente: 'Episodio de la tradición histórica de la Reconquista.' },
  abordaje: { tag: 'La caballería toma un buque', t: '¡Abordaje a caballo!', b: 'Con sus jinetes, Güemes se acerca a la nave encallada por la bajante y la toma. Se lo recuerda como una hazaña casi única: una carga de caballería contra un barco.', fuente: 'Tradición histórica; el nombre de la nave suele recordarse como "Justina".' },
  final: { tag: '12 de agosto de 1806', t: '¡Buenos Aires es reconquistada!', b: 'Beresford se rinde ante Liniers. Pero Londres no se resigna: el año próximo volverá con muchos más soldados. Prepará el pecho para la Defensa.' }
};
