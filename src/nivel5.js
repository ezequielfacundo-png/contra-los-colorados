// Contenido del nivel 5 — Suipacha y Huaqui (1810-1811)
// Hechos documentados de la historiografía clásica. Las tesis de González y Gullo se agregan con libro y capítulo cuando se carguen.
window.NIVEL5 = {
  n: 5, anio: 1810, nombre: 'Suipacha y Huaqui',
  srcX: 120, srcW: 1682, musica: 'carnavalito.mp3', forceWho: 'guemes',
  jefeAtlas: 'jefe5', npcsAtlas: 'npcs5', enemigosAtlas: 'enemigos5',
  et: [{n:'fusilero',f:0,hp:2,v:1.1,sh:1},{n:'dragon',f:6,hp:3,v:1.7,sh:0},{n:'canonero',f:12,hp:3,v:.9,sh:2}],
  fondos: ['F01_Quebrada_Humahuaca','F02_Pueblo_Tupiza','F03_Quebrada_Suipacha','F04_Plaza_Potosi','F05_Tiahuanaco_25_Mayo','F06_Lago_Titicaca','F07_Campamento_Huaqui','F08_Retirada_Altiplano'],
  intro: {
    tag: 'Fines de 1810',
    t: 'La Revolución sube al Alto Perú',
    b: 'La Junta manda un ejército al norte, al Alto Perú, con Juan José Castelli como representante. Subí por la quebrada, ganá en Suipacha y llegá hasta el altiplano. Cuidado: no todo el camino es victoria.',
    fuente: ''
  },
  carteles: [
    { x: 500, tag: 'Octubre de 1810', t: 'Un ejército y un representante', b: 'La Junta organiza el Ejército Auxiliador del Alto Perú, con Antonio González Balcarce al mando militar y Juan José Castelli como representante de la Junta. Avanza por la quebrada de Humahuaca hacia el Alto Perú.', fuente: '' },
    { x: 1200, tag: '27 de octubre de 1810', t: 'Cotagaita', b: 'En Cotagaita el ejército patriota se enfrenta con las fuerzas realistas. El combate termina con una retirada patriota hacia Tupiza.', fuente: '' },
    { x: 2000, tag: '7 de noviembre de 1810', t: 'Suipacha', b: 'En Suipacha el ejército patriota derrota a las fuerzas realistas. Es la primera victoria patriota en el Alto Perú. Güemes participa en la campaña. Tras el triunfo se suman a la Revolución Chuquisaca, Cochabamba y Potosí.', fuente: '' },
    { x: 2800, tag: 'Fines de 1810', t: 'Potosí recibe a los patriotas', b: 'Después de Suipacha, el ejército entra en Potosí, la ciudad de la plata. El pueblo sale a la plaza a saludar a los soldados y la Revolución parece llegar más lejos de lo que nadie esperaba.', fuente: '' },
    { x: 3600, tag: '25 de mayo de 1811', t: 'Tiahuanaco', b: 'En las ruinas de Tiahuanaco, Castelli proclama ante las comunidades indígenas la igualdad de derechos y el fin de los tributos. Es el primer aniversario de la Revolución de Mayo.', fuente: '' },
    { x: 5200, tag: '20 de junio de 1811', t: 'Huaqui', b: 'Cerca del lago Titicaca el ejército realista de Goyeneche ataca a los patriotas y los derrota en Huaqui. El ejército se retira hacia el sur.', fuente: '' }
  ],
  npcs: [
    { x: 1000, k: 0, nombre: 'El arriero de la llama', d: [
      'Ando por estos caminos desde antes que pasaran los ejércitos. Las llamas conocen cada piedra.',
      'Si vas para el norte, cuidate de los pasos altos, que el frío no perdona.' ], fuente: '' },
    { x: 3400, k: 2, nombre: 'El cacique aymara', d: [
      'Hace siglos que estas piedras ven pasar gobiernos. Veremos si este escucha a las comunidades.',
      'Nuestros pueblos llevan mucho tiempo esperando que alguien cumpla su palabra.' ], fuente: '' },
    { x: 4300, k: 1, nombre: 'La mujer del aguayo', d: [
      'Mi bebé nació con la guerra en el aire. Solo quiero que vuelva la paz.',
      'Tomá un poco de agua del lago, soldado. El altiplano es duro con quien no lo conoce.' ], fuente: '' }
  ],
  enemigos: [
    [900,0],[1150,1],[1400,0],[1650,2],[1900,0],[2150,1],[2400,0],[2650,1],[2900,0],[3150,2],
    [3400,0],[3650,1],[3900,0],[4150,2],[4400,1],[4650,0],[4850,1],[5050,2],[5250,0],[5400,1],[5600,2]
  ],
  jefe: { x: 5940, nombre: 'El Mariscal del Altiplano', hp: 38, aviso: 'Levanta el sable antes del tajo ancho. Saltá o agachate cuando lo veas y no pares de cortar.' },
  preguntas: [
    { q: '¿Quién fue el representante de la Junta ante el ejército que fue al Alto Perú?', o: ['Juan José Castelli', 'Mariano Moreno', 'Cornelio Saavedra'], c: 0, e: 'Juan José Castelli fue el representante de la Junta ante el Ejército Auxiliador del Alto Perú.' },
    { q: '¿Dónde obtuvo el ejército patriota su primera victoria en el Alto Perú, en noviembre de 1810?', o: ['En Suipacha', 'En Huaqui', 'En Cotagaita'], c: 0, e: 'La victoria de Suipacha, el 7 de noviembre de 1810, fue la primera en el Alto Perú.' },
    { q: '¿Qué proclamó Castelli en Tiahuanaco el 25 de mayo de 1811?', o: ['La igualdad de derechos de los pueblos indígenas', 'La independencia del Alto Perú', 'El fin de la Junta de Buenos Aires'], c: 0, e: 'En Tiahuanaco, Castelli proclamó la igualdad de derechos de los indígenas y el fin de los tributos.' },
    { q: '¿Cómo terminó la batalla de Huaqui, en junio de 1811?', o: ['Con una derrota patriota', 'Con una victoria patriota', 'Con un empate'], c: 0, e: 'En Huaqui las fuerzas realistas de Goyeneche derrotaron al ejército patriota, que se retiró hacia el sur.' }
  ],
  epc: { modo:'caballo', fondo:'EP_Suipacha', heroBase:true, enem:'lvl', need:6, nombre:'Güemes', cuenta:'Realistas vencidos', meta:'¡Adelante! Galopá hacia el pueblo', hit:[9,99], reach:260, hint:'X: sablazo · Z/Espacio: saltar · ◀ ▶: galopar' },
  episodio: { tag: 'Episodio · 7 de noviembre de 1810', t: 'Suipacha', b: 'En la puna de Suipacha el ejército de la Revolución se enfrenta a los realistas de Córdova. Cargá a caballo como Güemes y abrite paso hacia el pueblo.', fuente: '' },
  epfin: { tag: 'Primera victoria en el Alto Perú', t: '¡Suipacha es patriota!', b: 'La victoria de Suipacha fue el primer triunfo de la Revolución en el Alto Perú y abrió el camino hacia el altiplano.', fuente: '' },
  final: { tag: 'Junio de 1811', t: 'Se pierde el Alto Perú, no la idea', b: 'La derrota de Huaqui cierra la primera expedición. Pero lo que pasó en Tiahuanaco, la igualdad de derechos para las comunidades indígenas, quedó como una idea que iba a volver. El norte va a seguir siendo el frente más duro de la guerra.', fuente: '' }
};
