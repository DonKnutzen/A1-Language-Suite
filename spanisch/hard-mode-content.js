/* Spanish A1 Finale & Arcade: per lesson a short cloze text and a radio dialogue with three questions.
   Original A1 practice, no official DELE items. Only Spanish taught in this or an earlier lesson
   (checked by tests/spanish-a1-hard-mode.test.cjs).
   Compact source: t = text with [answer|German hint] gaps (answer/alternative); d = [speaker, gender, text];
   q = [German question, correct option, [wrong, wrong, wrong]]. */
(() => {
  'use strict';
  const S={
1:{t:'¡Hola! [Me llamo|ich heiße] Ana. [Soy|ich bin / komme] de Alemania. [Vivo|ich wohne] en Berlín. [Hablo|ich spreche] alemán y un poco de español. ¿Y tú? ¿Cómo [te|du] llamas? ¿De [dónde|woher] eres?',
 d:[['A','male','Hola, ¿cómo te llamas?'],['B','female','Me llamo Laura. Soy de Austria.'],['A','male','¿Y dónde vives?'],['B','female','Vivo en Madrid. Hablo alemán y español.']],
 q:[['Wie heißt die Frau?','Laura',['Ana','Julia','Marta']],['Woher kommt sie?','de Austria',['de Alemania','de Suiza','de España']],['Wo wohnt sie?','en Madrid',['en Viena','en Berlín','en Halifax']]]},
2:{t:'Mi [apellido|Nachname] es Sanz. ¿Cómo se [escribe|schreibt man]? Se escribe ese, a, ene, zeta. ¿Con b o con [v|Buchstabe uve]? La [letra|Buchstabe] h no se pronuncia. La [jota|Buchstabe j] suena fuerte. [Repita|wiederholen Sie], por favor.',
 d:[['A','female','¿Cómo se escribe su apellido?'],['B','male','Muñiz: eme, u, eñe, i, zeta.'],['A','female','¿Con zeta o con ese?'],['B','male','Con zeta.']],
 q:[['Wie heißt der Mann mit Nachnamen?','Muñiz',['Muniz','Muñoz','Núñez']],['Was fragt die Frau zuerst?','¿Cómo se escribe su apellido?',['¿Cómo se llama?','¿De dónde es?','¿Puede repetir?']],['Mit welchem Buchstaben endet der Name?','con zeta',['con ese','con ce','con a']]]},
3:{t:'Tengo [treinta|30] y un años. Mi [número|Nummer] de teléfono es el 902 555 1840. [Nací|ich bin geboren] el 17 de abril. Mi código [postal|Post-] es 28013. Son [quince|15] euros.',
 d:[['A','male','¿Qué número de teléfono tienes?'],['B','female','Es el seis, cuatro, dos; nueve, ocho, uno.'],['A','male','¿Y cuándo es tu cumpleaños?'],['B','female','Nací el diecisiete de abril.']],
 q:[['Welche Nummer hat die Frau?','642 981',['642 891','624 981','642 918']],['Wann hat sie Geburtstag?','am 17. April',['am 7. April','am 17. August','am 27. April']],['Was fragt der Mann zuerst?','nach der Telefonnummer',['nach dem Alter','nach dem Geburtstag','nach der Postleitzahl']]]},
4:{t:'[Soy|ser: ich] estudiante. La casa [es|ser: sie] grande. [Estoy|estar: ich] cansado. Madrid [está|estar: es] en España. [Hay|es gibt] un banco aquí. No [hay|es gibt] farmacia cerca. ¿Dónde [está|estar: es] el hotel?',
 d:[['A','female','¿Hay un banco cerca?'],['B','male','Sí, hay un banco en esta calle. Está al lado del hotel.'],['A','female','¿Y una farmacia?'],['B','male','No, no hay farmacia cerca.']],
 q:[['Was gibt es in der Straße?','un banco',['una farmacia','un hotel y una farmacia','nada']],['Wo ist die Bank?','al lado del hotel',['al lado de la farmacia','en el centro','en el hotel']],['Gibt es eine Apotheke in der Nähe?','No.',['Sí, en esta calle.','Sí, al lado del banco.','Sí, en el hotel.']]]},
5:{t:'Esta es mi [madre|Mutter]. Mis [padres|Eltern] viven en Berlín. ¿[Tienes|tener: du] hermanos? [Tengo|tener: ich] un hermano. Mi hermana [tiene|tener: sie] veinticinco años. Estamos [casados|verheiratet]. No tengo [hijos|Kinder].',
 d:[['A','male','¿Tienes hermanos?'],['B','female','Sí, tengo dos hermanos. Mi hermano tiene veinte años.'],['A','male','¿Y tus padres?'],['B','female','Mis padres viven en Madrid.']],
 q:[['Wie viele Geschwister hat die Frau?','dos',['uno','tres','cuatro']],['Wie alt ist ihr Bruder?','20 Jahre',['25 Jahre','12 Jahre','30 Jahre']],['Wo wohnen ihre Eltern?','en Madrid',['en Berlín','en Halifax','en Austria']]]},
6:{t:'Me [levanto|levantarse: ich] a las siete. Me [ducho|ducharse: ich] por la mañana. [Desayuno|ich frühstücke] café y pan. [Trabajo|ich arbeite] de ocho a cuatro. [Vuelvo|ich komme zurück] a casa a las cinco. Me [acuesto|acostarse: ich] a las once.',
 d:[['A','female','¿A qué hora te levantas?'],['B','male','Me levanto a las seis.'],['A','female','¿Y cuándo te acuestas?'],['B','male','Me acuesto a las diez. Los domingos descanso.']],
 q:[['Wann steht der Mann auf?','a las seis',['a las siete','a las diez','a las cinco']],['Wann geht er ins Bett?','a las diez',['a las once','a las seis','a las nueve']],['Was macht er sonntags?','Descansa.',['Trabaja.','Se levanta a las seis.','Cena con su familia.']]]},
7:{t:'¿Qué [hora|Uhrzeit] es? Son las cuatro y [media|halb]. Hoy es [lunes|Montag]. [Mañana|morgen] tengo clase. La [cita|Termin] es el miércoles. Nos [vemos|wir sehen uns] a las diez.',
 d:[['A','male','¿Cuándo tienes tiempo?'],['B','female','El miércoles a las cuatro.'],['A','male','¿A las cuatro y media también puedes?'],['B','female','Sí, perfecto.']],
 q:[['An welchem Tag treffen sie sich?','el miércoles',['el lunes','el martes','hoy']],['Um wie viel Uhr?','a las cuatro y media',['a las cuatro','a las cinco','a las dos']],['Was sagt die Frau am Ende?','Sí, perfecto.',['No puedo.','Llego tarde.','Hoy es lunes.']]]},
8:{t:'Me [gusta|gustar: Singular] el café. No me gusta la [carne|Fleisch]. [Prefiero|preferir: ich] pescado. ¿Qué [quieres|querer: du] comer? Quiero una [ensalada|Salat]. Para mí, [agua|Wasser], por favor. La [cuenta|Rechnung], por favor.',
 d:[['A','male','¿Qué desea?'],['B','female','Una sopa y pescado, por favor.'],['A','male','¿Y para beber?'],['B','female','Agua, por favor. No me gusta la carne.']],
 q:[['Was isst die Frau zuerst?','una sopa',['una ensalada','carne','pan']],['Was trinkt sie?','agua',['café','nada','una sopa']],['Was mag sie nicht?','la carne',['el agua','el pescado','la sopa']]]},
9:{t:'Busco una [chaqueta|Jacke]. ¿Tiene una [talla|Kleidergröße] más grande? ¿Cuánto [cuesta|kosten]? Cuesta veinte [euros|Euro]. Es demasiado [caro|teuer]. Me [llevo|mitnehmen: ich] este. Quiero pagar con [tarjeta|Karte].',
 d:[['A','female','¿Cuánto cuesta esta camiseta?'],['B','male','Cuesta quince euros.'],['A','female','¿Tiene una talla más grande?'],['B','male','Sí, aquí tiene.']],
 q:[['Was möchte die Frau kaufen?','una camiseta',['una chaqueta','unas camisetas','nada']],['Wie viel kostet es?','15 Euro',['50 Euro','5 Euro','25 Euro']],['Was braucht sie?','una talla más grande',['una talla más pequeña','otro color','la caja']]]},
10:{t:'Busco un [piso|Wohnung]. El piso tiene dos [dormitorios|Schlafzimmer]. Hay un [balcón|Balkon]. La [cocina|Küche] es pequeña. Está cerca del [centro|Zentrum]. El [alquiler|Miete] es de 700 euros.',
 d:[['A','male','¿Cómo es tu piso?'],['B','female','Es pequeño, pero tiene un balcón.'],['A','male','¿Cuántas habitaciones hay?'],['B','female','Hay dos habitaciones. Está cerca del centro.']],
 q:[['Wie ist die Wohnung?','pequeño',['grande','caro','abierto']],['Wie viele Zimmer gibt es?','dos',['tres','una','cuatro']],['Wo liegt die Wohnung?','cerca del centro',['al lado del banco','en Madrid','en Halifax']]]},
11:{t:'¿Dónde está la [estación|Bahnhof]? Siga todo [recto|geradeaus]. Gire a la [derecha|rechts]. Está a cinco [minutos|Minuten] a pie. Tome el [autobús|Bus] número ocho. Bajo en la próxima [parada|Haltestelle].',
 d:[['A','female','Perdón, ¿dónde está la estación?'],['B','male','Sigue recto y gira a la derecha.'],['A','female','¿Está lejos?'],['B','male','No, está a cinco minutos.']],
 q:[['Was sucht die Frau?','la estación',['el banco','la parada','el hotel']],['Wohin soll sie abbiegen?','a la derecha',['a la izquierda','todo recto','nada']],['Wie weit ist es?','cinco minutos',['quince minutos','cincuenta minutos','diez minutos']]]},
12:{t:'¿A qué te [dedicas|dedicarse: du]? Trabajo en una [oficina|Büro]. [Empiezo|empezar: ich] a las ocho. Mis [compañeros|Kollegen] son simpáticos. Hoy tengo el día [libre|frei]. [Estudio|estudiar: ich] ingeniería.',
 d:[['A','male','¿A qué te dedicas?'],['B','female','Soy estudiante.'],['A','male','¿Qué estudias?'],['B','female','Estudio informática. Tengo clase por la tarde.']],
 q:[['Was macht die Frau?','Es estudiante.',['Trabaja en una oficina.','Busca trabajo.','Tiene el día libre.']],['Was studiert sie?','informática',['ingeniería','español','alemán']],['Wann hat sie Unterricht?','por la tarde',['por la mañana','por la noche','hoy no']]]},
13:{t:'¿Qué [haces|hacer: du] en tu tiempo libre? [Juego|jugar: ich] al fútbol. Voy al [gimnasio|Fitnessstudio]. Me gusta [leer|lesen]. Los sábados [salgo|salir: ich] con amigos. A veces voy al [cine|Kino].',
 d:[['A','female','¿Qué te gusta hacer?'],['B','male','Me gusta nadar.'],['A','female','¿Quieres ir a la piscina el sábado?'],['B','male','Sí, buena idea.']],
 q:[['Was macht der Mann gern?','nadar',['leer','jugar al fútbol','ir al cine']],['Wohin gehen sie?','a la piscina',['al cine','al gimnasio','a casa']],['Wann?','el sábado',['el domingo','hoy','el viernes']]]},
14:{t:'¿Qué [tiempo|Wetter] hace mañana? Hoy hace [sol|Sonne]. Hace [frío|kalt] y viento. Está [lloviendo|regnen]. En verano hace [calor|heiß]. Necesito un [abrigo|Mantel]. Lleva un [paraguas|Regenschirm].',
 d:[['A','male','¿Qué tiempo hace hoy?'],['B','female','Hace frío y llueve.'],['A','male','¿Qué vas a llevar?'],['B','female','Una chaqueta y botas.']],
 q:[['Wie ist das Wetter heute?','Hace frío y llueve.',['Hace sol.','Hace calor.','Hace viento y sol.']],['Was zieht die Frau an?','una chaqueta y botas',['un abrigo','una camiseta','un paraguas']],['Was fragt der Mann zuerst?','¿Qué tiempo hace hoy?',['¿Qué vas a llevar?','¿Qué hora es?','¿Hace calor?']]]},
15:{t:'Quiero [reservar|reservieren] una habitación. Para dos [noches|Nächte]. El [desayuno|Frühstück] está incluido. ¿A qué hora [sale|salir: er] el tren? [Llegamos|llegar: wir] el viernes. Necesito mi [pasaporte|Reisepass].',
 d:[['A','female','Quisiera una habitación doble.'],['B','male','¿Para cuántas noches?'],['A','female','Para dos noches. ¿Incluye desayuno?'],['B','male','Sí, el desayuno está incluido.']],
 q:[['Welches Zimmer möchte die Frau?','una habitación doble',['un piso','dos habitaciones','una habitación pequeña']],['Für wie viele Nächte?','dos',['tres','una','cuatro']],['Ist das Frühstück dabei?','Sí, está incluido.',['No.','Solo el viernes.','Cuesta diez euros.']]]},
16:{t:'Me [duele|doler] la cabeza. Tengo [fiebre|Fieber]. Estoy [enfermo|krank] desde ayer. Necesito una cita con el [médico|Arzt]. Tome estas [pastillas|Tabletten]. [Beba|beber: Sie] mucha agua.',
 d:[['A','male','¿Qué le pasa?'],['B','female','Me duele la cabeza.'],['A','male','¿Tiene fiebre?'],['B','female','No, no tengo fiebre.']],
 q:[['Was tut der Frau weh?','la cabeza',['nada','todo','un poco']],['Hat sie Fieber?','No.',['Sí, un poco.','Sí, mucha.','Desde ayer.']],['Was fragt er als Zweites?','¿Tiene fiebre?',['¿Qué le pasa?','¿Dónde hay una farmacia?','¿Tiene una cita?']]]},
17:{t:'Hola, [soy|ser: ich] Ana. ¿Puede hablar más [despacio|langsam]? No [entiendo|entender: ich]. Mi [móvil|Handy] no funciona. [Llámame|ruf mich an] esta tarde. Te mando un [mensaje|Nachricht].',
 d:[['A','female','Hola, soy Ana. ¿Está Luis?'],['B','male','No, ahora no está.'],['A','female','¿Puede llamarme esta tarde?'],['B','male','Sí, le doy el mensaje.']],
 q:[['Wen möchte Ana sprechen?','Luis',['Pablo','Carlos','a la madre']],['Ist er da?','No.',['Sí.','Más tarde.','Está en casa.']],['Wann soll er anrufen?','esta tarde',['mañana','ahora','el lunes']]]},
18:{t:'Quiero [enviar|schicken] este paquete. Necesito un [sello|Briefmarke]. ¿A qué hora [abre|öffnen] la oficina? Quiero abrir una [cuenta|Konto]. [Rellene|ausfüllen: Sie] este formulario. [Firme|unterschreiben: Sie] aquí, por favor.',
 d:[['A','male','Buenos días. Quiero enviar esta carta.'],['B','female','¿A Alemania?'],['A','male','Sí. ¿Cuánto cuesta?'],['B','female','Cuesta tres euros.']],
 q:[['Was schickt der Mann?','una carta',['un paquete','un correo','un sello']],['Wohin?','a Alemania',['a España','a Austria','a Madrid']],['Wie viel kostet es?','3 Euro',['13 Euro','30 Euro','2 Euro']]]},
19:{t:'[Hablo|hablar: ich] español. [Trabajo|trabajar: ich] los lunes. [Aprendes|aprender: du] rápido. [Bebo|beber: ich] agua. [Comemos|comer: wir] a las dos. [Escribimos|escribir: wir] un mensaje. [Viven|vivir: sie] en Valencia.',
 d:[['A','female','¿Dónde vives?'],['B','male','Vivo en Halifax.'],['A','female','¿Hablas español en casa?'],['B','male','Sí, hablamos español juntos.']],
 q:[['Wo wohnt der Mann?','en Halifax',['en Valencia','en Madrid','en Berlín']],['Welche Sprache sprechen sie zu Hause?','español',['alemán','inglés','alemán y español']],['Wie sprechen sie zu Hause?','juntos',['solo','con amigos','en clase']]]},
20:{t:'[Tengo|tener: ich] dos hermanos. [Voy|ir: ich] al trabajo en autobús. [Vengo|venir: ich] de Alemania. [Hago|hacer: ich] deporte los martes. [Quiero|querer: ich] aprender español. [Puedo|poder: ich] pagar con tarjeta.',
 d:[['A','male','¿Puedes venir hoy?'],['B','female','No, tengo que trabajar.'],['A','male','¿Quieres venir mañana?'],['B','female','Sí, voy a las cinco.']],
 q:[['Kann die Frau heute kommen?','No.',['Sí.','Más tarde.','A las cinco.']],['Warum nicht?','Tiene que trabajar.',['Está enferma.','Hace deporte.','No quiere.']],['Wann kommt sie morgen?','a las cinco',['a las cuatro','a las seis','a las tres']]]},
21:{t:'Tengo un libro [nuevo|neu]. Vivo en una casa [pequeña|klein]. Hay unos coches [rojos|rot] en la calle. Las calles son [largas|lang]. [El|Artikel] problema es difícil. Tengo unos amigos [españoles|spanisch].',
 d:[['A','female','¿Cómo es tu casa?'],['B','male','Es pequeña y blanca.'],['A','female','¿Y las habitaciones?'],['B','male','Son pequeñas, pero bonitas.']],
 q:[['Wie ist das Haus?','pequeña y blanca',['grande y blanca','pequeña y roja','nueva']],['Wie sind die Zimmer?','pequeñas, pero bonitas',['grandes','largas','nuevas y grandes']],['Was fragt die Frau zuerst?','¿Cómo es tu casa?',['¿Y las habitaciones?','¿Dónde vives?','¿Hay un balcón?']]]},
22:{t:'¿[Dónde|wo] vives? ¿[Cuándo|wann] empieza la clase? ¿Por [qué|was / warum] estudias español? ¿Con [quién|wem] vas? Voy [a|nach] Madrid. Vengo [de|von] casa. El banco está al lado [del|von dem] hotel.',
 d:[['A','male','¿De dónde eres?'],['B','female','Soy de Canadá.'],['A','male','¿A dónde vas ahora?'],['B','female','Voy al supermercado.']],
 q:[['Woher kommt die Frau?','de Canadá',['de España','de Alemania','de Austria']],['Wohin geht sie jetzt?','al supermercado',['a casa','al banco','a la estación']],['Wie fragt der Mann nach dem Ziel?','¿A dónde vas ahora?',['¿De dónde eres?','¿Dónde vives?','¿Cuándo vas?']]]},
23:{t:'[Nombre|Vorname] y apellidos: Ana Ruiz. [Dirección|Adresse]: calle del Sol 5. [Correo|E-Mail] electrónico: ana@correo.es. Se [alquila|vermietet] piso. [Llame|anrufen: Sie] al 600 123 456.',
 d:[['A','female','¿Qué buscas?'],['B','male','Busco una habitación.'],['A','female','¿En qué zona?'],['B','male','Cerca del centro, por favor.']],
 q:[['Was sucht der Mann?','una habitación',['un piso','una oficina','una casa']],['Wo?','cerca del centro',['en el norte','cerca de la estación','lejos del centro']],['Was fragt die Frau als Zweites?','¿En qué zona?',['¿Qué buscas?','¿Cuánto cuesta?','¿Dónde vives?']]]},
24:{t:'[Lea|lesen: Sie] primero la pregunta. [Escuche|hören: Sie] dos veces. [Marque|markieren: Sie] la opción correcta. [Escriba|schreiben: Sie] entre treinta y cuarenta palabras. Hable de tres [aspectos|Aspekte]. No lea sus [notas|Notizen].',
 d:[['A','male','¿Cómo te llamas y de dónde eres?'],['B','female','Me llamo Laura y soy de Alemania.'],['A','male','¿Qué te gusta hacer?'],['B','female','Me gusta nadar y escuchar música.']],
 q:[['Woher kommt Laura?','de Alemania',['de Austria','de España','de Suiza']],['Was macht sie gern?','nadar y escuchar música',['leer y nadar','jugar al fútbol','ir al cine']],['Wie viele Fragen stellt der Prüfer?','dos',['una','tres','cuatro']]]}
  };
  const out={};
  for(const [id,{t,d,q}] of Object.entries(S)){
    const gaps=[];
    const text=t.replace(/\[([^\]|]+)\|([^\]]+)\]/g,(_,answers,hint)=>{gaps.push({answers:answers.split('/'),hint,objective:'grammar-0',strictAccents:true});return '{{'+(gaps.length-1)+'}}';});
    const turns=d.map(([speaker,gender,line])=>({speaker,gender,text:line}));
    out[id]={version:1,text,gaps,
      listening:[{kind:'dialogue',text:turns.map(x=>x.speaker+': '+x.text).join('\n'),turns,questions:q.map(([question,answer,wrong],i)=>{const options=[...wrong];options.splice((Number(id)+i)%4,0,answer);return {q:question,answers:[answer],objective:'listening',options};})}],
      minutes:[10,15],objectives:{'grammar-0':{label:'Formen und Wörter der Lektion'},listening:{label:'Genaue Informationen verstehen'}},
      taskCount:gaps.length+q.length};
  }
  window.ES_A1_HARD_CONTENT=out;
})();
