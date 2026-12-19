// Contenido del nivel 9 — Tucumán (1812)
// Hechos de la historiografía clásica. Textos a revisar y completar con las tesis de González y Gullo (libro y capítulo).
window.NIVEL9 = {
  n: 9, anio: 1812, nombre: 'Tucumán',
  srcX: 120, srcW: 1682, musica: 'himno_nacional.mp3', forceWho: 'belgrano', extraPlayer: 'belgrano',
  jefeAtlas: 'jefe9', npcsAtlas: 'npcs9', enemigosAtlas: 'enemigos9',
  et: [{n:'fusilero',f:0,hp:2,v:1.1,sh:1},{n:'granadero',f:6,hp:3,v:1.7,sh:0},{n:'artillero',f:12,hp:3,v:.9,sh:2}],
  fondos: ['F01_Tucuman_cabildo','F02_Ejercito_llega','F03_Pueblo_se_arma','F04_Campo_de_las_Carreras','F05_Caballeria_gaucha','F06_Nube_de_langostas','F07_Combate','F08_Campo_despues'],
  intro: {
    tag: 'Septiembre de 1812',
    t: 'Belgrano se queda en Tucumán',
    b: 'Buenos Aires ordena retirarse hasta Córdoba, pero Belgrano decide quedarse y dar batalla en Tucumán, con el apoyo del pueblo y de la caballería gaucha. Cabalgá hasta el Campo de las Carreras.',
    fuente: ''
  },
  carteles: [
    { x: 500, tag: 'Septiembre de 1812', t: 'La decisión', b: 'El gobierno de Buenos Aires ordena a Belgrano retirarse hasta Córdoba. Belgrano decide quedarse y presentar batalla en Tucumán.', fuente: '' },
    { x: 1250, tag: 'Septiembre de 1812', t: 'El pueblo apoya', b: 'El Cabildo y los vecinos de Tucumán piden que el ejército se quede y ofrecen víveres, caballos y hombres.', fuente: '' },
    { x: 2000, tag: 'Septiembre de 1812', t: 'Gauchos y vecinos se arman', b: 'Paisanos con lanzas y boleadoras se suman a las milicias que defienden la ciudad.', fuente: '' },
    { x: 2800, tag: '23 de septiembre de 1812', t: 'El Campo de las Carreras', b: 'El ejército patriota se ubica en el Campo de las Carreras, a las afueras de la ciudad, con su artillería y su caballería.', fuente: '' },
    { x: 3600, tag: '24 de septiembre de 1812', t: 'La caballería gaucha', b: 'Los jinetes patriotas cargan sobre las líneas realistas y desordenan su formación.', fuente: '' },
    { x: 4400, tag: 'Septiembre de 1812', t: 'Las langostas', b: 'Según la tradición, una nube de langostas cayó sobre el campo durante la batalla y desordenó a los realistas.', fuente: '' },
    { x: 5300, tag: '24 de septiembre de 1812', t: 'Victoria en Tucumán', b: 'Los patriotas derrotan al ejército realista de Pío Tristán, que se retira hacia Salta.', fuente: '' }
  ],
  npcs: [
    { x: 800, k: 0, nombre: 'La vecina de la canasta', d: [
      'Traje pan y fruta para la tropa. Si el General se queda, nosotros nos quedamos con él.',
      'Dicen que viene el enemigo, pero acá nadie piensa en irse.' ], fuente: '' },
    { x: 1450, k: 1, nombre: 'El gaucho de las boleadoras', d: [
      'Con las boleadoras y el caballo, en estos campos no nos gana nadie.',
      'Cuando mande la carga, yo voy adelante.' ], fuente: '' },
    { x: 3400, k: 2, nombre: 'El cura', d: [
      'Bendigo a los que defienden esta tierra.',
      'Vayan con cuidado, hijos, y vuelvan sanos.' ], fuente: '' }
  ],
  enemigos: [
    [900,0],[1150,1],[1400,0],[1650,0],[1900,1],[2150,2],[2400,0],[2650,1],[2900,0],[3200,2],
    [3450,0],[3700,1],[3950,0],[4200,2],[4450,1],[4700,0],[4900,1],[5100,2],[5300,0],[5450,1],[5600,2]
  ],
  jefe: { x: 5940, nombre: 'Pío Tristán', hp: 38, aviso: 'Levanta el sable hacia atrás antes del tajo largo. Saltá o retrocedé y contraatacá.' },
  preguntas: [
    { q: '¿Qué orden desobedeció Belgrano antes de la batalla de Tucumán?', o: ['Retirarse hasta Córdoba', 'Avanzar sobre Lima', 'Disolver el ejército'], c: 0, e: 'Buenos Aires le ordenó retirarse hasta Córdoba, pero Belgrano decidió quedarse en Tucumán.' },
    { q: '¿En qué fecha se libró la batalla de Tucumán?', o: ['24 de septiembre de 1812', '25 de mayo de 1810', '9 de julio de 1816'], c: 0, e: 'La batalla de Tucumán se libró el 24 de septiembre de 1812.' },
    { q: '¿Quién comandaba el ejército realista en Tucumán?', o: ['Pío Tristán', 'Santiago de Liniers', 'Baltasar Hidalgo de Cisneros'], c: 0, e: 'Pío Tristán comandaba a los realistas, que después se retiraron hacia Salta.' },
    { q: '¿Qué cuenta la tradición que cayó sobre el campo durante la batalla?', o: ['Una nube de langostas', 'Una nevada', 'Una tormenta de arena'], c: 0, e: 'La tradición cuenta que una nube de langostas desordenó a los realistas.' }
  ],
  epc: { modo:'caballo', fondo:'EP_Langostas', hero:'belgrano_caballo', enem:'lvl', need:6, swarm:true, nombre:'Belgrano', cuenta:'Realistas dispersados', meta:'¡Persiguelos! Galopá hacia las lomas', alto:310, hit:[9,99], reach:260, hint:'X: sablazo · Z/Espacio: saltar · ◀ ▶: galopar' },
  episodio: { tag: 'Episodio · 24 de septiembre de 1812', t: 'La nube de langostas', b: 'En medio de la batalla, una nube de langostas cae sobre el campo y desordena a los realistas. Aprovechá la confusión: cargá a caballo y abrite paso.', fuente: '' },
  epfin: { tag: 'Tucumán', t: '¡Victoria!', b: 'Los realistas huyeron entre las langostas y el humo. La victoria de Tucumán frenó el avance de Pío Tristán hacia el sur.', fuente: '' },
  final: { tag: '24 de septiembre de 1812', t: 'La victoria de Tucumán', b: 'Belgrano desobedeció la orden de retirarse y, con el apoyo del pueblo tucumano y de la caballería gaucha, derrotó a los realistas en Tucumán.', fuente: '' }
};
