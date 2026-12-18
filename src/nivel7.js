// Contenido del nivel 7 — El éxodo oriental (1811)
// Hechos de la historiografía clásica. Textos a revisar y completar con las tesis de González y Gullo (libro y capítulo).
window.NIVEL7 = {
  n: 7, anio: 1811, nombre: 'El éxodo oriental',
  srcX: 120, srcW: 1682, musica: 'cielitos_1811_16.mp3', forceWho: 'artigas', extraPlayer: 'artigas',
  jefeAtlas: 'jefe7', npcsAtlas: 'npcs7', enemigosAtlas: 'enemigos7',
  et: [{n:'fusilero',f:0,hp:2,v:1.1,sh:1},{n:'lancero',f:6,hp:3,v:1.7,sh:0},{n:'artillero',f:12,hp:3,v:.9,sh:2}],
  fondos: ['F01_Sitio_de_Montevideo','F02_Proclama_en_el_campamento','F03_Preparando_las_carretas','F04_Caravana_de_carretas','F05_Cruce_del_arroyo','F06_Campamento_nocturno','F07_Paso_rio_Uruguay','F08_Campamento_Ayui'],
  intro: {
    tag: 'Octubre de 1811',
    t: 'El pueblo oriental sigue a su jefe',
    b: 'Montevideo resiste el sitio, pero Buenos Aires firma un armisticio y se retira de la Banda Oriental. Artigas no se rinde: con su pueblo, sus carretas y su ganado, marcha hacia el río Uruguay. Cabalgá con él.',
    fuente: ''
  },
  carteles: [
    { x: 500, tag: 'Mayo a octubre de 1811', t: 'El sitio de Montevideo', b: 'Después de Las Piedras, las fuerzas patriotas sitian Montevideo, el último gran bastión español del Río de la Plata.', fuente: '' },
    { x: 1250, tag: '20 de octubre de 1811', t: 'El armisticio', b: 'El gobierno de Buenos Aires firma un armisticio con Montevideo: levanta el sitio y retira sus tropas de la Banda Oriental. La campaña queda expuesta a españoles y portugueses.', fuente: '' },
    { x: 2000, tag: 'Fines de 1811', t: 'Artigas no acepta', b: 'Artigas no acepta ese armisticio. Los orientales deciden seguirlo: familias enteras dejan sus chacras, sus pueblos y sus estancias.', fuente: '' },
    { x: 2800, tag: 'Diciembre de 1811', t: 'La Redota', b: 'Es el éxodo del pueblo oriental: miles de personas, con carretas, ganado y lo que pueden cargar, marchan junto al ejército de Artigas.', fuente: '' },
    { x: 4500, tag: 'Diciembre de 1811', t: 'Cruzar el río Uruguay', b: 'Para escapar de realistas y portugueses, el pueblo cruza el río Uruguay en balsas, canoas y a nado, rumbo a Entre Ríos.', fuente: '' },
    { x: 5300, tag: 'Enero de 1812', t: 'El campamento del Ayuí', b: 'En las orillas del Ayuí, en Entre Ríos, el pueblo oriental acampa durante meses junto a su jefe.', fuente: '' }
  ],
  npcs: [
    { x: 800, k: 0, nombre: 'La anciana del mate', d: [
      'Me llevo lo que puedo cargar, hijo. La casa se queda, pero el pueblo se va con el General.',
      'Cebate un mate. Hay que seguir caminando.' ], fuente: '' },
    { x: 1450, k: 1, nombre: 'El boyero', d: [
      'Los bueyes van lentos, pero llegan. En estas carretas va todo lo que tenemos.',
      'Si nos alcanzan los portugueses no queda nada. Cuidanos la retaguardia, soldado.' ], fuente: '' },
    { x: 3400, k: 2, nombre: 'La madre del niño', d: [
      'Mi marido está con las milicias. Yo voy con el niño, atrás de las carretas.',
      'Dicen que del otro lado del río vamos a estar a salvo. Ojalá.' ], fuente: '' }
  ],
  enemigos: [
    [900,0],[1150,1],[1400,0],[1650,0],[1900,1],[2150,2],[2400,0],[2650,1],[2900,0],[3200,2],
    [3450,0],[3700,1],[3950,0],[4200,2],[4450,1],[4700,0],[4900,1],[5100,2],[5300,0],[5450,1],[5600,2]
  ],
  jefe: { x: 5940, nombre: 'El General Portugués', hp: 38, aviso: 'Levanta el sable sobre el hombro antes de cada tajo. Cuando lo veas, saltá o retrocedé y contraatacá.' },
  preguntas: [
    { q: '¿Cómo se llama el movimiento por el cual el pueblo oriental dejó la Banda Oriental junto a Artigas?', o: ['El éxodo oriental', 'La campaña del Paraguay', 'La Reconquista'], c: 0, e: 'El éxodo del pueblo oriental, también llamado la Redota, ocurrió a fines de 1811.' },
    { q: '¿Qué hizo el gobierno de Buenos Aires el 20 de octubre de 1811?', o: ['Firmó un armisticio con Montevideo', 'Declaró la independencia', 'Tomó Montevideo'], c: 0, e: 'El armisticio levantó el sitio de Montevideo y retiró las tropas de Buenos Aires de la Banda Oriental.' },
    { q: '¿Qué río cruzó el pueblo oriental para llegar a Entre Ríos?', o: ['El Uruguay', 'El Pilcomayo', 'El Desaguadero'], c: 0, e: 'El pueblo oriental cruzó el río Uruguay hacia Entre Ríos.' },
    { q: '¿Dónde acampó el pueblo oriental junto a Artigas?', o: ['En el Ayuí', 'En Suipacha', 'En Cabeza de Tigre'], c: 0, e: 'El campamento del Ayuí, en Entre Ríos, fue el lugar donde el pueblo oriental acampó con Artigas.' }
  ],
  epc: { modo:'carretas', fondo:'EP_Exodo', hero:'artigas_caballo', enem:'lvl', need:8, nombre:'Artigas', cuenta:'Perseguidores detenidos', meta:'¡Las carretas cruzaron el vado!', alto:310, hit:[9,99], reach:260, calto:200, cvx:1, hint:'Defendé las carretas · X: sablazo · Z/Espacio: saltar · ◀ ▶: galopar' },
  episodio: { tag: 'Episodio · Diciembre de 1811', t: 'Las carretas del éxodo', b: 'La columna del pueblo oriental cruza un vado con sus carretas, y sus perseguidores quieren alcanzarlas. Galopá con Artigas y no dejes que ninguna carreta caiga.', fuente: '' },
  epfin: { tag: 'El pueblo cruzó', t: 'Rumbo al Ayuí', b: 'Las carretas atravesaron el vado y la columna siguió hacia el río Uruguay. Atrás quedaba la Banda Oriental; adelante, el campamento del Ayuí.', fuente: '' },
  final: { tag: 'Fines de 1811 – 1812', t: 'El pueblo en armas', b: 'El éxodo mostró que a Artigas no lo seguía solo un ejército: lo seguía un pueblo entero. Esa unión alrededor de su jefe fue una de las bases del artiguismo.', fuente: '' }
};
