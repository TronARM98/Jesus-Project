// Bible texts from the Reina-Valera 1909 (public domain), copied verbatim
// with the original spelling ("fué", "á", "Bethlehem", etc.).

export type Verse = { n: number; t: string }
export type Passage = { ref: string; verses: Verse[] }

export const NUMBERS_24_17: Passage = {
  ref: 'Números 24:17',
  verses: [
    {
      n: 17,
      t: 'Verélo, mas no ahora: Lo miraré, mas no de cerca: Saldrá ESTRELLA de Jacob, Y levantaráse cetro de Israel, Y herirá los cantones de Moab, Y destruirá á todos los hijos de Seth.',
    },
  ],
}

export const MICAH_5_2: Passage = {
  ref: 'Miqueas 5:2',
  verses: [
    {
      n: 2,
      t: 'Mas tú, Beth-lehem Ephrata, pequeña para ser en los millares de Judá, de ti me saldrá el que será Señor en Israel; y sus salidas son desde el principio, desde los días del siglo.',
    },
  ],
}

export const ISAIAH_7_14: Passage = {
  ref: 'Isaías 7:14',
  verses: [
    {
      n: 14,
      t: 'Por tanto el mismo Señor os dará señal: He aquí que la virgen concebirá, y parirá hijo, y llamará su nombre Emmanuel.',
    },
  ],
}

export const ISAIAH_9_6: Passage = {
  ref: 'Isaías 9:6',
  verses: [
    {
      n: 6,
      t: 'Porque un niño nos es nacido, hijo nos es dado; y el principado sobre su hombro: y llamaráse su nombre Admirable, Consejero, Dios fuerte, Padre eterno, Príncipe de paz.',
    },
  ],
}

export const MATTHEW_2_1_2: Passage = {
  ref: 'Mateo 2:1-2',
  verses: [
    {
      n: 1,
      t: 'Y COMO fué nacido Jesús en Bethlehem de Judea en días del rey Herodes, he aquí unos magos vinieron del oriente á Jerusalem,',
    },
    {
      n: 2,
      t: 'Diciendo: ¿Dónde está el Rey de los Judíos, que ha nacido? porque su estrella hemos visto en el oriente, y venimos á adorarle.',
    },
  ],
}

export const MATTHEW_2_3_5: Passage = {
  ref: 'Mateo 2:3-5',
  verses: [
    { n: 3, t: 'Y oyendo esto el rey Herodes, se turbó, y toda Jerusalem con él.' },
    {
      n: 4,
      t: 'Y convocados todos los príncipes de los sacerdotes, y los escribas del pueblo, les preguntó dónde había de nacer el Cristo.',
    },
    { n: 5, t: 'Y ellos le dijeron: En Bethlehem de Judea; porque así está escrito por el profeta:' },
  ],
}

export const MATTHEW_2_6: Passage = {
  ref: 'Mateo 2:6',
  verses: [
    {
      n: 6,
      t: 'Y tú, Bethlehem, de tierra de Judá, No eres muy pequeña entre los príncipes de Judá; Porque de ti saldrá un guiador, Que apacentará á mi pueblo Israel.',
    },
  ],
}

export const MATTHEW_2_7_10: Passage = {
  ref: 'Mateo 2:7-10',
  verses: [
    {
      n: 7,
      t: 'Entonces Herodes, llamando en secreto á los magos, entendió de ellos diligentemente el tiempo del aparecimiento de la estrella;',
    },
    {
      n: 8,
      t: 'Y enviándolos á Bethlehem, dijo: Andad allá, y preguntad con diligencia por el niño; y después que le hallareis, hacédmelo saber, para que yo también vaya y le adore.',
    },
    {
      n: 9,
      t: 'Y ellos, habiendo oído al rey, se fueron: y he aquí la estrella que habían visto en el oriente, iba delante de ellos, hasta que llegando, se puso sobre donde estaba el niño.',
    },
    { n: 10, t: 'Y vista la estrella, se regocijaron con muy grande gozo.' },
  ],
}

export const MATTHEW_2_11_12: Passage = {
  ref: 'Mateo 2:11-12',
  verses: [
    {
      n: 11,
      t: 'Y entrando en la casa, vieron al niño con su madre María, y postrándose, le adoraron; y abriendo sus tesoros, le ofrecieron dones, oro, é incienso y mirra.',
    },
    {
      n: 12,
      t: 'Y siendo avisados por revelación en sueños que no volviesen á Herodes, se volvieron á su tierra por otro camino.',
    },
  ],
}

// --- Childhood ---

export const LUKE_2_6_7: Passage = {
  ref: 'Lucas 2:6-7',
  verses: [
    { n: 6, t: 'Y aconteció que estando ellos allí, se cumplieron los días en que ella había de parir.' },
    {
      n: 7,
      t: 'Y parió á su hijo primogénito, y le envolvió en pañales, y acostóle en un pesebre, porque no había lugar para ellos en el mesón.',
    },
  ],
}

export const LUKE_2_10_11: Passage = {
  ref: 'Lucas 2:10-11',
  verses: [
    {
      n: 10,
      t: 'Mas el ángel les dijo: No temáis; porque he aquí os doy nuevas de gran gozo, que será para todo el pueblo:',
    },
    { n: 11, t: 'Que os ha nacido hoy, en la ciudad de David, un Salvador, que es CRISTO el Señor.' },
  ],
}

export const LUKE_2_21_22: Passage = {
  ref: 'Lucas 2:21-22',
  verses: [
    {
      n: 21,
      t: 'Y pasados los ocho días para circuncidar al niño, llamaron su nombre JESUS; el cual le fué puesto por el ángel antes que él fuese concebido en el vientre.',
    },
    {
      n: 22,
      t: 'Y como se cumplieron los días de la purificación de ella, conforme á la ley de Moisés, le trajeron á Jerusalem para presentarle al Señor,',
    },
  ],
}

export const LUKE_2_28_32: Passage = {
  ref: 'Lucas 2:28-32',
  verses: [
    { n: 28, t: 'Entonces él le tomó en sus brazos, y bendijo á Dios, y dijo:' },
    { n: 29, t: 'Ahora despides, Señor, á tu siervo, Conforme á tu palabra, en paz;' },
    { n: 30, t: 'Porque han visto mis ojos tu salvación,' },
    { n: 31, t: 'La cual has aparejado en presencia de todos los pueblos;' },
    { n: 32, t: 'Luz para ser revelada á los Gentiles, Y la gloria de tu pueblo Israel.' },
  ],
}

export const MATTHEW_2_13_15: Passage = {
  ref: 'Mateo 2:13-15',
  verses: [
    {
      n: 13,
      t: 'Y partidos ellos, he aquí el ángel del Señor aparece en sueños á José, diciendo: Levántate, y toma al niño y á su madre, y huye á Egipto, y estáte allá hasta que yo te lo diga; porque ha de acontecer, que Herodes buscará al niño para matarlo.',
    },
    { n: 14, t: 'Y él despertando, tomó al niño y á su madre de noche, y se fué á Egipto;' },
    {
      n: 15,
      t: 'Y estuvo allá hasta la muerte de Herodes: para que se cumpliese lo que fué dicho por el Señor, por el profeta que dijo: De Egipto llamé á mi Hijo.',
    },
  ],
}

export const MATTHEW_2_19_23: Passage = {
  ref: 'Mateo 2:19-23',
  verses: [
    { n: 19, t: 'Mas muerto Herodes, he aquí el ángel del Señor aparece en sueños á José en Egipto,' },
    {
      n: 20,
      t: 'Diciendo: Levántate, y toma al niño y á su madre, y vete á tierra de Israel; que muertos son los que procuraban la muerte del niño.',
    },
    { n: 21, t: 'Entonces él se levantó, y tomó al niño y á su madre, y se vino á tierra de Israel.' },
    {
      n: 22,
      t: 'Y oyendo que Archelao reinaba en Judea en lugar de Herodes su padre, temió ir allá: mas amonestado por revelación en sueños, se fué á las partes de Galilea.',
    },
    {
      n: 23,
      t: 'Y vino, y habitó en la ciudad que se llama Nazaret: para que se cumpliese lo que fué dicho por los profetas, que había de ser llamado Nazareno.',
    },
  ],
}

export const LUKE_2_40: Passage = {
  ref: 'Lucas 2:40',
  verses: [
    { n: 40, t: 'Y el niño crecía, y fortalecíase, y se henchía de sabiduría; y la gracia de Dios era sobre él.' },
  ],
}

export const LUKE_2_41_42: Passage = {
  ref: 'Lucas 2:41-42',
  verses: [
    { n: 41, t: 'E iban sus padres todos los años á Jerusalem en la fiesta de la Pascua.' },
    {
      n: 42,
      t: 'Y cuando fué de doce años, subieron ellos á Jerusalem conforme á la costumbre del día de la fiesta.',
    },
  ],
}

export const LUKE_2_46_49: Passage = {
  ref: 'Lucas 2:46-49',
  verses: [
    {
      n: 46,
      t: 'Y aconteció, que tres días después le hallaron en el templo, sentado en medio de los doctores, oyéndoles y preguntándoles.',
    },
    { n: 47, t: 'Y todos los que le oían, se pasmaban de su entendimiento y de sus respuestas.' },
    {
      n: 48,
      t: 'Y cuando le vieron, se maravillaron; y díjole su madre: Hijo, ¿por qué nos has hecho así? He aquí, tu padre y yo te hemos buscado con dolor.',
    },
    {
      n: 49,
      t: 'Entonces él les dice: ¿Qué hay? ¿por qué me buscabais? ¿No sabíais que en los negocios de mi Padre me conviene estar?',
    },
  ],
}

export const LUKE_2_51_52: Passage = {
  ref: 'Lucas 2:51-52',
  verses: [
    {
      n: 51,
      t: 'Y descendió con ellos, y vino á Nazaret, y estaba sujeto á ellos. Y su madre guardaba todas estas cosas en su corazón.',
    },
    { n: 52, t: 'Y Jesús crecía en sabiduría, y en edad, y en gracia para con Dios y los hombres.' },
  ],
}

// --- John the Baptist ---

export const MALACHI_3_1: Passage = {
  ref: 'Malaquías 3:1',
  verses: [
    {
      n: 1,
      t: 'HE aquí, yo envío mi mensajero, el cual preparará el camino delante de mí: y luego vendrá á su templo el Señor á quien vosotros buscáis, y el ángel del pacto, á quien deseáis vosotros. He aquí viene, ha dicho Jehová de los ejércitos.',
    },
  ],
}

export const ISAIAH_40_3: Passage = {
  ref: 'Isaías 40:3',
  verses: [
    {
      n: 3,
      t: 'Voz que clama en el desierto: Barred camino á Jehová: enderezad calzada en la soledad á nuestro Dios.',
    },
  ],
}

export const MATTHEW_3_1_3: Passage = {
  ref: 'Mateo 3:1-3',
  verses: [
    { n: 1, t: 'Y EN aquellos días vino Juan el Bautista predicando en el desierto de Judea,' },
    { n: 2, t: 'Y diciendo: Arrepentíos, que el reino de los cielos se ha acercado.' },
    {
      n: 3,
      t: 'Porque éste es aquel del cual fué dicho por el profeta Isaías, que dijo: Voz de uno que clama en el desierto: Aparejad el camino del Señor, Enderezad sus veredas.',
    },
  ],
}

export const MATTHEW_3_4_6: Passage = {
  ref: 'Mateo 3:4-6',
  verses: [
    {
      n: 4,
      t: 'Y tenía Juan su vestido de pelos de camellos, y una cinta de cuero alrededor de sus lomos; y su comida era langostas y miel silvestre.',
    },
    { n: 5, t: 'Entonces salía á él Jerusalem, y toda Judea, y toda la provincia de alrededor del Jordán;' },
    { n: 6, t: 'Y eran bautizados de él en el Jordán, confesando sus pecados.' },
  ],
}

export const JOHN_1_26_27: Passage = {
  ref: 'Juan 1:26-27',
  verses: [
    {
      n: 26,
      t: 'Y Juan les respondió, diciendo: Yo bautizo con agua; mas en medio de vosotros ha estado á quien vosotros no conocéis.',
    },
    {
      n: 27,
      t: 'Este es el que ha de venir tras mí, el cual es antes de mí: del cual yo no soy digno de desatar la correa del zapato.',
    },
  ],
}

export const MATTHEW_3_13_17: Passage = {
  ref: 'Mateo 3:13-17',
  verses: [
    { n: 13, t: 'Entonces Jesús vino de Galilea á Juan al Jordán, para ser bautizado de él.' },
    { n: 14, t: 'Mas Juan lo resistía mucho, diciendo: Yo he menester ser bautizado de ti, ¿y tú vienes á mí?' },
    {
      n: 15,
      t: 'Empero respondiendo Jesús le dijo: Deja ahora; porque así nos conviene cumplir toda justicia. Entonces le dejó.',
    },
    {
      n: 16,
      t: 'Y Jesús, después que fué bautizado, subió luego del agua; y he aquí los cielos le fueron abiertos, y vió al Espíritu de Dios que descendía como paloma, y venía sobre él.',
    },
    { n: 17, t: 'Y he aquí una voz de los cielos que decía: Este es mi Hijo amado, en el cual tengo contentamiento.' },
  ],
}

export const JOHN_1_29: Passage = {
  ref: 'Juan 1:29',
  verses: [
    {
      n: 29,
      t: 'El siguiente día ve Juan á Jesús que venía á él, y dice: He aquí el Cordero de Dios, que quita el pecado del mundo.',
    },
  ],
}

export const JOHN_1_32_34: Passage = {
  ref: 'Juan 1:32-34',
  verses: [
    {
      n: 32,
      t: 'Y Juan dió testimonio, diciendo: Vi al Espíritu que descendía del cielo como paloma, y reposó sobre él.',
    },
    {
      n: 33,
      t: 'Y yo no le conocía; mas el que me envió á bautizar con agua, aquél me dijo: Sobre quien vieres descender el Espíritu, y que reposa sobre él, éste es el que bautiza con Espíritu Santo.',
    },
    { n: 34, t: 'Y yo le vi, y he dado testimonio que éste es el Hijo de Dios.' },
  ],
}

export const JOHN_1_35_37: Passage = {
  ref: 'Juan 1:35-37',
  verses: [
    { n: 35, t: 'El siguiente día otra vez estaba Juan, y dos de sus discípulos.' },
    { n: 36, t: 'Y mirando á Jesús que andaba por allí, dijo: He aquí el Cordero de Dios.' },
    { n: 37, t: 'Y oyéronle los dos discípulos hablar, y siguieron á Jesús.' },
  ],
}

// --- Ministry and miracles ---

export const MATTHEW_4_23: Passage = {
  ref: 'Mateo 4:23',
  verses: [
    {
      n: 23,
      t: 'Y rodeó Jesús toda Galilea, enseñando en las sinagogas de ellos, y predicando el evangelio del reino, y sanando toda enfermedad y toda dolencia en el pueblo.',
    },
  ],
}

export const ISAIAH_61_1: Passage = {
  ref: 'Isaías 61:1',
  verses: [
    {
      n: 1,
      t: 'EL espíritu del Señor Jehová es sobre mí, porque me ungió Jehová; hame enviado á predicar buenas nuevas á los abatidos, á vendar á los quebrantados de corazón, á publicar libertad á los cautivos, y á los presos abertura de la cárcel;',
    },
  ],
}

export const LUKE_4_18_19: Passage = {
  ref: 'Lucas 4:18-19',
  verses: [
    {
      n: 18,
      t: 'El Espíritu del Señor es sobre mí, Por cuanto me ha ungido para dar buenas nuevas á los pobres: Me ha enviado para sanar á los quebrantados de corazón; Para pregonar á los cautivos libertad, Y á los ciegos vista; Para poner en libertad á los quebrantados:',
    },
    { n: 19, t: 'Para predicar el año agradable del Señor.' },
  ],
}

export const LUKE_4_21: Passage = {
  ref: 'Lucas 4:21',
  verses: [{ n: 21, t: 'Y comenzó á decirles: Hoy se ha cumplido esta Escritura en vuestros oídos.' }],
}

export const MATTHEW_4_18_20: Passage = {
  ref: 'Mateo 4:18-20',
  verses: [
    {
      n: 18,
      t: 'Y andando Jesús junto á la mar de Galilea, vió á dos hermanos, Simón, que es llamado Pedro, y Andrés su hermano, que echaban la red en la mar; porque eran pescadores.',
    },
    { n: 19, t: 'Y díceles: Venid en pos de mí, y os haré pescadores de hombres.' },
    { n: 20, t: 'Ellos entonces, dejando luego las redes, le siguieron.' },
  ],
}

export const MATTHEW_7_28_29: Passage = {
  ref: 'Mateo 7:28-29',
  verses: [
    { n: 28, t: 'Y fué que, como Jesús acabó estas palabras, las gentes se admiraban de su doctrina;' },
    { n: 29, t: 'Porque les enseñaba como quien tiene autoridad, y no como los escribas.' },
  ],
}

export const ISAIAH_35_5_6: Passage = {
  ref: 'Isaías 35:5-6',
  verses: [
    { n: 5, t: 'Entonces los ojos de los ciegos serán abiertos, y los oídos de los sordos se abrirán.' },
    {
      n: 6,
      t: 'Entonces el cojo saltará como un ciervo, y cantará la lengua del mudo; porque aguas serán cavadas en el desierto, y torrentes en la soledad.',
    },
  ],
}

export const MATTHEW_11_4_5: Passage = {
  ref: 'Mateo 11:4-5',
  verses: [
    { n: 4, t: 'Y respondiendo Jesús, les dijo: Id, y haced saber á Juan las cosas que oís y veis:' },
    {
      n: 5,
      t: 'Los ciegos ven, y los cojos andan; los leprosos son limpiados, y los sordos oyen; los muertos son resucitados, y á los pobres es anunciado el evangelio.',
    },
  ],
}

export const JOHN_2_11: Passage = {
  ref: 'Juan 2:11',
  verses: [
    {
      n: 11,
      t: 'Este principio de señales hizo Jesús en Caná de Galilea, y manifestó su gloria; y sus discípulos creyeron en él.',
    },
  ],
}

export const MATTHEW_8_2_3: Passage = {
  ref: 'Mateo 8:2-3',
  verses: [
    { n: 2, t: 'Y he aquí un leproso vino, y le adoraba, diciendo: Señor, si quisieres, puedes limpiarme.' },
    {
      n: 3,
      t: 'Y extendiendo Jesús su mano, le tocó, diciendo: Quiero; sé limpio. Y luego su lepra fué limpiada.',
    },
  ],
}

export const MARK_2_11_12: Passage = {
  ref: 'Marcos 2:11-12',
  verses: [
    { n: 11, t: 'A ti te digo: Levántate, y toma tu lecho, y vete á tu casa.' },
    {
      n: 12,
      t: 'Entonces él se levantó luego, y tomando su lecho, se salió delante de todos, de manera que todos se asombraron, y glorificaron á Dios, diciendo: Nunca tal hemos visto.',
    },
  ],
}

export const MARK_4_39_41: Passage = {
  ref: 'Marcos 4:39-41',
  verses: [
    {
      n: 39,
      t: 'Y levantándose, increpó al viento, y dijo á la mar: Calla, enmudece. Y cesó el viento, y fué hecha grande bonanza.',
    },
    { n: 40, t: 'Y á ellos dijo: ¿Por qué estáis así amedrentados? ¿Cómo no tenéis fe?' },
    {
      n: 41,
      t: 'Y temieron con gran temor, y decían el uno al otro. ¿Quién es éste, que aun el viento y la mar le obedecen?',
    },
  ],
}

export const MATTHEW_14_19_20: Passage = {
  ref: 'Mateo 14:19-20',
  verses: [
    {
      n: 19,
      t: 'Y mandando á las gentes recostarse sobre la hierba, tomando los cinco panes y los dos peces, alzando los ojos al cielo, bendijo, y partió y dió los panes á los discípulos, y los discípulos á las gentes.',
    },
    {
      n: 20,
      t: 'Y comieron todos, y se hartaron; y alzaron lo que sobró de los pedazos, doce cestas llenas.',
    },
  ],
}

export const MATTHEW_14_25_27: Passage = {
  ref: 'Mateo 14:25-27',
  verses: [
    { n: 25, t: 'Mas á la cuarta vela de la noche, Jesús fué á ellos andando sobre la mar.' },
    {
      n: 26,
      t: 'Y los discípulos, viéndole andar sobre la mar, se turbaron, diciendo: Fantasma es. Y dieron voces de miedo.',
    },
    { n: 27, t: 'Mas luego Jesús les habló, diciendo: Confiad, yo soy; no tengáis miedo.' },
  ],
}

export const MARK_10_51_52: Passage = {
  ref: 'Marcos 10:51-52',
  verses: [
    {
      n: 51,
      t: 'Y respondiendo Jesús, le dice: ¿Qué quieres que te haga? Y el ciego le dice: Maestro, que cobre la vista.',
    },
    {
      n: 52,
      t: 'Y Jesús le dijo: Ve, tu fe te ha salvado. Y luego cobró la vista, y seguía á Jesús en el camino.',
    },
  ],
}

export const JOHN_11_43_44: Passage = {
  ref: 'Juan 11:43-44',
  verses: [
    { n: 43, t: 'Y habiendo dicho estas cosas, clamó á gran voz: Lázaro, ven fuera.' },
    {
      n: 44,
      t: 'Y el que había estado muerto, salió, atadas las manos y los pies con vendas; y su rostro estaba envuelto en un sudario. Díceles Jesús: Desatadle, y dejadle ir.',
    },
  ],
}

export const JOHN_20_30_31: Passage = {
  ref: 'Juan 20:30-31',
  verses: [
    {
      n: 30,
      t: 'Y también hizo Jesús muchas otras señales en presencia de sus discípulos, que no están escritas en este libro.',
    },
    {
      n: 31,
      t: 'Estas empero son escritas, para que creáis que Jesús es el Cristo, el Hijo de Dios; y para que creyendo, tengáis vida en su nombre.',
    },
  ],
}

// --- Passion and crucifixion ---

export const ISAIAH_53_3_7: Passage = {
  ref: 'Isaías 53:3-7',
  verses: [
    {
      n: 3,
      t: 'Despreciado y desechado entre los hombres, varón de dolores, experimentado en quebranto: y como que escondimos de él el rostro, fué menospreciado, y no lo estimamos.',
    },
    {
      n: 4,
      t: 'Ciertamente llevó él nuestras enfermedades, y sufrió nuestros dolores; y nosotros le tuvimos por azotado, por herido de Dios y abatido.',
    },
    {
      n: 5,
      t: 'Mas él herido fué por nuestras rebeliones, molido por nuestros pecados: el castigo de nuestra paz sobre él; y por su llaga fuimos nosotros curados.',
    },
    {
      n: 6,
      t: 'Todos nosotros nos descarriamos como ovejas, cada cual se apartó por su camino: mas Jehová cargó en él el pecado de todos nosotros.',
    },
    {
      n: 7,
      t: 'Angustiado él, y afligido, no abrió su boca: como cordero fué llevado al matadero; y como oveja delante de sus trasquiladores, enmudeció, y no abrió su boca.',
    },
  ],
}

export const MATTHEW_26_36_39: Passage = {
  ref: 'Mateo 26:36-39',
  verses: [
    {
      n: 36,
      t: 'Entonces llegó Jesús con ellos á la aldea que se llama Gethsemaní, y dice á sus discípulos: Sentaos aquí, hasta que vaya allí y ore.',
    },
    {
      n: 37,
      t: 'Y tomando á Pedro, y á los dos hijos de Zebedeo, comenzó á entristecerse y á angustiarse en gran manera.',
    },
    {
      n: 38,
      t: 'Entonces Jesús les dice: Mi alma está muy triste hasta la muerte; quedaos aquí, y velad conmigo.',
    },
    {
      n: 39,
      t: 'Y yéndose un poco más adelante, se postró sobre su rostro, orando, y diciendo: Padre mío, si es posible, pase de mí este vaso; empero no como yo quiero, sino como tú.',
    },
  ],
}

export const LUKE_22_47_48: Passage = {
  ref: 'Lucas 22:47-48',
  verses: [
    {
      n: 47,
      t: 'Estando él aún hablando, he aquí una turba; y el que se llamaba Judas, uno de los doce, iba delante de ellos; y llegóse á Jesús para besarlo.',
    },
    { n: 48, t: 'Entonces Jesús le dijo: Judas, ¿con beso entregas al Hijo del hombre?' },
  ],
}

export const LUKE_22_60_62: Passage = {
  ref: 'Lucas 22:60-62',
  verses: [
    { n: 60, t: 'Y Pedro dijo: Hombre, no sé qué dices. Y luego, estando él aún hablando, el gallo cantó.' },
    {
      n: 61,
      t: 'Entonces, vuelto el Señor, miró á Pedro: y Pedro se acordó de la palabra del Señor como le había dicho: Antes que el gallo cante, me negarás tres veces.',
    },
    { n: 62, t: 'Y saliendo fuera Pedro, lloró amargamente.' },
  ],
}

export const JOHN_18_37_38: Passage = {
  ref: 'Juan 18:37-38',
  verses: [
    {
      n: 37,
      t: 'Díjole entonces Pilato: ¿Luego rey eres tu? Respondió Jesús: Tu dices que yo soy rey. Yo para esto he nacido, y para esto he venido al mundo, para dar testimonio á la verdad. Todo aquél que es de la verdad, oye mi voz.',
    },
    {
      n: 38,
      t: 'Dícele Pilato: ¿Qué cosa es verdad? Y como hubo dicho esto, salió otra vez á los Judíos, y díceles: Yo no hallo en él ningún crimen.',
    },
  ],
}

export const JOHN_19_1_2: Passage = {
  ref: 'Juan 19:1-2',
  verses: [
    { n: 1, t: 'ASI que, entonces tomó Pilato á Jesús, y le azotó.' },
    {
      n: 2,
      t: 'Y los soldados entretejieron de espinas una corona, y pusiéron la sobre su cabeza, y le vistieron de una ropa de grana;',
    },
  ],
}

export const JOHN_19_4_5: Passage = {
  ref: 'Juan 19:4-5',
  verses: [
    {
      n: 4,
      t: 'Entonces Pilato salió otra vez fuera, y díjoles: He aquí, os le traigo fuera, para que entendáis que ningún crimen hallo en él.',
    },
    {
      n: 5,
      t: 'Y salió Jesús fuera, llevando la corona de espinas y la ropa de grana. Y díceles Pilato: He aquí el hombre.',
    },
  ],
}

export const JOHN_19_16_18: Passage = {
  ref: 'Juan 19:16-18',
  verses: [
    {
      n: 16,
      t: 'Así que entonces lo entregó á ellos para que fuese crucificado. Y tomaron á Jesús, y le llevaron.',
    },
    { n: 17, t: 'Y llevando su cruz, salió al lugar que se dice de la Calavera, y en hebreo, Gólgotha;' },
    { n: 18, t: 'Donde le crucificaron, y con él otros dos, uno á cada lado, y Jesús en medio.' },
  ],
}

export const PSALM_22_16_18: Passage = {
  ref: 'Salmos 22:16-18',
  verses: [
    {
      n: 16,
      t: 'Porque perros me han rodeado, Hame cercado cuadrilla de malignos: Horadaron mis manos y mis pies.',
    },
    { n: 17, t: 'Contar puedo todos mis huesos; Ellos miran, considéranme.' },
    { n: 18, t: 'Partieron entre sí mis vestidos, Y sobre mi ropa echaron suertes.' },
  ],
}

export const JOHN_19_23_24: Passage = {
  ref: 'Juan 19:23-24',
  verses: [
    {
      n: 23,
      t: 'Y como los soldados hubieron crucificado á Jesús, tomaron sus vestidos, é hicieron cuatro partes (para cada soldado una parte); y la túnica; mas la túnica era sin costura, toda tejida desde arriba.',
    },
    {
      n: 24,
      t: 'Y dijeron entre ellos: No la partamos, sino echemos suertes sobre ella, de quién será; para que se cumpliese la Escritura, que dice: Partieron para sí mis vestidos, Y sobre mi vestidura echaron suertes. Y los soldados hicieron esto.',
    },
  ],
}

// The seven sayings from the cross (each verse in full).

export const LUKE_23_34: Passage = {
  ref: 'Lucas 23:34',
  verses: [
    {
      n: 34,
      t: 'Y Jesús decía: Padre, perdónalos, porque no saben lo que hacen. Y partiendo sus vestidos, echaron suertes.',
    },
  ],
}

export const LUKE_23_42_43: Passage = {
  ref: 'Lucas 23:42-43',
  verses: [
    { n: 42, t: 'Y dijo á Jesús: Acuérdate de mí cuando vinieres á tu reino.' },
    { n: 43, t: 'Entonces Jesús le dijo: De cierto te digo, que hoy estarás conmigo en el paraíso.' },
  ],
}

export const JOHN_19_26_27: Passage = {
  ref: 'Juan 19:26-27',
  verses: [
    {
      n: 26,
      t: 'Y como vió Jesús á la madre, y al discípulo que él amaba, que estaba presente, dice á su madre: Mujer, he ahí tu hijo.',
    },
    { n: 27, t: 'Después dice al discípulo: He ahí tu madre. Y desde aquella hora el discípulo la recibió consigo.' },
  ],
}

export const MATTHEW_27_45_46: Passage = {
  ref: 'Mateo 27:45-46',
  verses: [
    { n: 45, t: 'Y desde la hora de sexta fueron tinieblas sobre toda la tierra hasta la hora de nona.' },
    {
      n: 46,
      t: 'Y cerca de la hora de nona, Jesús exclamó con grande voz, diciendo: Eli, Eli, ¿lama sabachtani? Esto es: Dios mío, Dios mío, ¿por qué me has desamparado?',
    },
  ],
}

export const JOHN_19_28: Passage = {
  ref: 'Juan 19:28',
  verses: [
    {
      n: 28,
      t: 'Después de esto, sabiendo Jesús que todas las cosas eran ya cumplidas, para que la Escritura se cumpliese, dijo: Sed tengo.',
    },
  ],
}

export const JOHN_19_30: Passage = {
  ref: 'Juan 19:30',
  verses: [
    { n: 30, t: 'Y como Jesús tomó el vinagre, dijo: Consumado es. Y habiendo inclinado la cabeza, dió el espíritu.' },
  ],
}

export const LUKE_23_46: Passage = {
  ref: 'Lucas 23:46',
  verses: [
    {
      n: 46,
      t: 'Entonces Jesús, clamando á gran voz, dijo: Padre, en tus manos encomiendo mi espíritu. Y habiendo dicho esto, espiró.',
    },
  ],
}

export const MATTHEW_27_50_51: Passage = {
  ref: 'Mateo 27:50-51',
  verses: [
    { n: 50, t: 'Mas Jesús, habiendo otra vez exclamado con grande voz, dió el espíritu.' },
    {
      n: 51,
      t: 'Y he aquí, el velo del templo se rompió en dos, de alto á bajo: y la tierra tembló, y las piedras se hendieron;',
    },
  ],
}

export const MATTHEW_27_54: Passage = {
  ref: 'Mateo 27:54',
  verses: [
    {
      n: 54,
      t: 'Y el centurión, y los que estaban con él guardando á Jesús, visto el terremoto, y las cosas que habían sido hechas, temieron en gran manera, diciendo: Verdaderamente Hijo de Dios era éste.',
    },
  ],
}

export const MATTHEW_27_57_60: Passage = {
  ref: 'Mateo 27:57-60',
  verses: [
    {
      n: 57,
      t: 'Y como fué la tarde del día, vino un hombre rico de Arimatea, llamado José, el cual también había sido discípulo de Jesús.',
    },
    {
      n: 58,
      t: 'Este llegó á Pilato, y pidió el cuerpo de Jesús: entonces Pilato mandó que se le diese el cuerpo.',
    },
    { n: 59, t: 'Y tomando José el cuerpo, lo envolvió en una sábana limpia,' },
    {
      n: 60,
      t: 'Y lo puso en su sepulcro nuevo, que había labrado en la peña: y revuelta una grande piedra á la puerta del sepulcro, se fué.',
    },
  ],
}

export const JOHN_3_16: Passage = {
  ref: 'Juan 3:16',
  verses: [
    {
      n: 16,
      t: 'Porque de tal manera amó Dios al mundo, que ha dado á su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.',
    },
  ],
}

// --- Resurrection ---
// Note: John 20:16 and 20:28 use "¡", which BibleGateway's RVA page garbles;
// verified against Blue Letter Bible (rvr09).

export const MATTHEW_28_1_7: Passage = {
  ref: 'Mateo 28:1-7',
  verses: [
    {
      n: 1,
      t: 'Y LA víspera de sábado, que amanece para el primer día de la semana, vino María Magdalena, y la otra María, á ver el sepulcro.',
    },
    {
      n: 2,
      t: 'Y he aquí, fué hecho un gran terremoto: porque el ángel del Señor, descendiendo del cielo y llegando, había revuelto la piedra, y estaba sentado sobre ella.',
    },
    { n: 3, t: 'Y su aspecto era como un relámpago, y su vestido blanco como la nieve.' },
    { n: 4, t: 'Y de miedo de él los guardas se asombraron, y fueron vueltos como muertos.' },
    {
      n: 5,
      t: 'Y respondiendo el ángel, dijo á las mujeres: No temáis vosotras; porque yo sé que buscáis á Jesús, que fué crucificado.',
    },
    { n: 6, t: 'No está aquí; porque ha resucitado, como dijo. Venid, ved el lugar donde fué puesto el Señor.' },
    {
      n: 7,
      t: 'E id presto, decid á sus discípulos que ha resucitado de los muertos: y he aquí va delante de vosotros á Galilea; allí le veréis; he aquí, os lo he dicho.',
    },
  ],
}

export const JOHN_20_6_8: Passage = {
  ref: 'Juan 20:6-8',
  verses: [
    { n: 6, t: 'Llegó luego Simón Pedro siguiéndole, y entró en el sepulcro, y vió los lienzos echados,' },
    {
      n: 7,
      t: 'Y el sudario, que había estado sobre su cabeza, no puesto con los lienzos, sino envuelto en un lugar aparte.',
    },
    {
      n: 8,
      t: 'Y entonces entró también el otro discípulo, que había venido primero al sepulcro, y vió, y creyó.',
    },
  ],
}

export const JOHN_20_14_16: Passage = {
  ref: 'Juan 20:14-16',
  verses: [
    {
      n: 14,
      t: 'Y como hubo dicho esto, volvióse atrás, y vió á Jesús que estaba allí; mas no sabía que era Jesús.',
    },
    {
      n: 15,
      t: 'Dícele Jesús: Mujer, ¿por qué lloras? ¿á quién buscas? Ella, pensando que era el hortelano, dícele: Señor, si tú lo has llevado, dime dónde lo has puesto, y yo lo llevaré.',
    },
    { n: 16, t: 'Dícele Jesús: ¡María! Volviéndose ella, dícele: ¡Rabboni! que quiere decir, Maestro.' },
  ],
}

export const LUKE_24_30_32: Passage = {
  ref: 'Lucas 24:30-32',
  verses: [
    { n: 30, t: 'Y aconteció, que estando sentado con ellos á la mesa, tomando el pan, bendijo, y partió, y dióles.' },
    {
      n: 31,
      t: 'Entonces fueron abiertos los ojos de ellos, y le conocieron; mas él se desapareció de los ojos de ellos.',
    },
    {
      n: 32,
      t: 'Y decían el uno al otro: ¿No ardía nuestro corazón en nosotros, mientras nos hablaba en el camino, y cuando nos abría las Escrituras?',
    },
  ],
}

export const JOHN_20_26_29: Passage = {
  ref: 'Juan 20:26-29',
  verses: [
    {
      n: 26,
      t: 'Y ocho días después, estaban otra vez sus discípulos dentro, y con ellos Tomás. Vino Jesús, las puertas cerradas, y púsose en medio, y dijo: Paz á vosotros.',
    },
    {
      n: 27,
      t: 'Luego dice á Tomás: Mete tu dedo aquí, y ve mis manos: y alarga acá tu mano, y métela en mi costado: y no seas incrédulo, sino fiel.',
    },
    { n: 28, t: 'Entonces Tomás respondió, y díjole: ¡Señor mío, y Dios mío!' },
    {
      n: 29,
      t: 'Dícele Jesús: Porque me has visto, Tomás, creiste: bienaventurados los que no vieron y creyeron.',
    },
  ],
}

export const PSALM_16_10: Passage = {
  ref: 'Salmos 16:10',
  verses: [{ n: 10, t: 'Porque no dejarás mi alma en el sepulcro; Ni permitirás que tu santo vea corrupción.' }],
}

export const ACTS_2_31_32: Passage = {
  ref: 'Hechos 2:31-32',
  verses: [
    {
      n: 31,
      t: 'Viéndolo antes, habló de la resurrección de Cristo, que su alma no fué dejada en el infierno, ni su carne vió corrupción.',
    },
    { n: 32, t: 'A este Jesús resucitó Dios, de lo cual todos nosotros somos testigos.' },
  ],
}

export const FIRST_CORINTHIANS_15_3_6: Passage = {
  ref: '1 Corintios 15:3-6',
  verses: [
    {
      n: 3,
      t: 'Porque primeramente os he enseñado lo que asimismo recibí: Que Cristo fué muerto por nuestros pecados conforme á las Escrituras;',
    },
    { n: 4, t: 'Y que fué sepultado, y que resucitó al tercer día, conforme á las Escrituras;' },
    { n: 5, t: 'Y que apareció á Cefas, y después á los doce.' },
    {
      n: 6,
      t: 'Después apareció á más de quinientos hermanos juntos; de los cuales muchos viven aún, y otros son muertos.',
    },
  ],
}

export const MATTHEW_28_18_20: Passage = {
  ref: 'Mateo 28:18-20',
  verses: [
    { n: 18, t: 'Y llegando Jesús, les habló, diciendo: Toda potestad me es dada en el cielo y en la tierra.' },
    {
      n: 19,
      t: 'Por tanto, id, y doctrinad á todos los Gentiles, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo:',
    },
    {
      n: 20,
      t: 'Enseñándoles que guarden todas las cosas que os he mandado: y he aquí, yo estoy con vosotros todos los días, hasta el fin del mundo. Amén.',
    },
  ],
}

export const JOHN_11_25_26: Passage = {
  ref: 'Juan 11:25-26',
  verses: [
    { n: 25, t: 'Dícele Jesús: Yo soy la resurrección y la vida: el que cree en mí, aunque esté muerto, vivirá.' },
    { n: 26, t: 'Y todo aquel que vive y cree en mí, no morirá eternamente. ¿Crees esto?' },
  ],
}

// --- Ascension and the promise of his return ---

export const LUKE_24_50_53: Passage = {
  ref: 'Lucas 24:50-53',
  verses: [
    { n: 50, t: 'Y sacólos fuera hasta Bethania, y alzando sus manos, los bendijo.' },
    { n: 51, t: 'Y aconteció que bendiciéndolos, se fué de ellos; y era llevado arriba al cielo.' },
    { n: 52, t: 'Y ellos, después de haberle adorado, se volvieron á Jerusalem con gran gozo;' },
    { n: 53, t: 'Y estaban siempre en el templo, alabando y bendiciendo á Dios. Amén.' },
  ],
}

export const ACTS_1_9_10: Passage = {
  ref: 'Hechos 1:9-10',
  verses: [
    {
      n: 9,
      t: 'Y habiendo dicho estas cosas, viéndo lo ellos, fué alzado; y una nube le recibió y le quitó de sus ojos.',
    },
    {
      n: 10,
      t: 'Y estando con los ojos puestos en el cielo, entre tanto que él iba, he aquí dos varones se pusieron junto á ellos en vestidos blancos;',
    },
  ],
}

export const ACTS_1_11: Passage = {
  ref: 'Hechos 1:11',
  verses: [
    {
      n: 11,
      t: 'Los cuales también les dijeron: Varones Galileos, ¿qué estáis mirando al cielo? este mismo Jesús que ha sido tomado desde vosotros arriba en el cielo, así vendrá como le habéis visto ir al cielo.',
    },
  ],
}

export const JOHN_14_1_3: Passage = {
  ref: 'Juan 14:1-3',
  verses: [
    { n: 1, t: 'NO se turbe vuestro corazón; creéis en Dios, creed también en mí.' },
    {
      n: 2,
      t: 'En la casa de mi Padre muchas moradas hay: de otra manera os lo hubiera dicho: voy, pues, á preparar lugar para vosotros.',
    },
    {
      n: 3,
      t: 'Y si me fuere, y os aparejare lugar, vendré otra vez, y os tomaré á mí mismo: para que donde yo estoy, vosotros también estéis.',
    },
  ],
}

export const DANIEL_7_13_14: Passage = {
  ref: 'Daniel 7:13-14',
  verses: [
    {
      n: 13,
      t: 'Miraba yo en la visión de la noche, y he aquí en las nubes del cielo como un hijo de hombre que venía, y llegó hasta el Anciano de grande edad, é hiciéronle llegar delante de él.',
    },
    {
      n: 14,
      t: 'Y fuéle dado señorío, y gloria, y reino; y todos los pueblos, naciones y lenguas le sirvieron; su señorío, señorío eterno, que no será transitorio, y su reino que no se corromperá.',
    },
  ],
}

export const MATTHEW_24_30_31: Passage = {
  ref: 'Mateo 24:30-31',
  verses: [
    {
      n: 30,
      t: 'Y entonces se mostrará la señal del Hijo del hombre en el cielo; y entonces lamentarán todas las tribus de la tierra, y verán al Hijo del hombre que vendrá sobre las nubes del cielo, con grande poder y gloria.',
    },
    {
      n: 31,
      t: 'Y enviará sus ángeles con gran voz de trompeta, y juntarán sus escogidos de los cuatro vientos, de un cabo del cielo hasta el otro.',
    },
  ],
}

export const REVELATION_1_7: Passage = {
  ref: 'Apocalipsis 1:7',
  verses: [
    {
      n: 7,
      t: 'He aquí que viene con las nubes, y todo ojo le verá, y los que le traspasaron; y todos los linajes de la tierra se lamentarán sobre él. Así sea. Amén.',
    },
  ],
}

export const FIRST_THESSALONIANS_4_16_17: Passage = {
  ref: '1 Tesalonicenses 4:16-17',
  verses: [
    {
      n: 16,
      t: 'Porque el mismo Señor con aclamación, con voz de arcángel, y con trompeta de Dios, descenderá del cielo; y los muertos en Cristo resucitarán primero:',
    },
    {
      n: 17,
      t: 'Luego nosotros, los que vivimos, los que quedamos, juntamente con ellos seremos arrebatados en las nubes á recibir al Señor en el aire, y así estaremos siempre con el Señor.',
    },
  ],
}

export const MATTHEW_24_42_44: Passage = {
  ref: 'Mateo 24:42-44',
  verses: [
    { n: 42, t: 'Velad pues, porque no sabéis á qué hora ha de venir vuestro Señor.' },
    {
      n: 43,
      t: 'Esto empero sabed, que si el padre de la familia supiese á cuál vela el ladrón había de venir, velaría, y no dejaría minar su casa.',
    },
    {
      n: 44,
      t: 'Por tanto, también vosotros estad apercibidos; porque el Hijo del hombre ha de venir á la hora que no pensáis.',
    },
  ],
}

export const REVELATION_22_12_13: Passage = {
  ref: 'Apocalipsis 22:12-13',
  verses: [
    {
      n: 12,
      t: 'Y he aquí, yo vengo presto, y mi galardón conmigo, para recompensar á cada uno según fuere su obra.',
    },
    { n: 13, t: 'Yo soy Alpha y Omega, principio y fin, el primero y el postrero.' },
  ],
}

export const REVELATION_22_20: Passage = {
  ref: 'Apocalipsis 22:20',
  verses: [
    {
      n: 20,
      t: 'El que da testimonio de estas cosas, dice: Ciertamente, vengo en breve. Amén, sea así. Ven: Señor Jesús.',
    },
  ],
}
