/* Guion narrativo basado en los acontecimientos aportados por Lau. */
window.CHAPTERS = [
{month:"ENERO",title:"El primer mensaje",date:"ENERO 2026",scene:"phone",caption:"Una historia de Instagram. Un cumpleaños. Una duda.",events:[
{speaker:"Narrador",text:"Enero de 2026. Lau está mirando Instagram cuando aparece una historia: hoy es el cumpleaños de Sofi.",caption:"La historia de cumpleaños aparece en la pantalla.",props:["📱","🎂"],show:["lau"]},
{speaker:"Lau",text:"¿Le mando feliz cumpleaños?",thought:true,caption:"Lau se queda pensando unos segundos.",show:["lau"],anim:"think"},
{speaker:"Narrador",text:"Después de pensarlo un poquito, Lau se anima y abre el chat.",caption:"Lau respira hondo y empieza a escribir.",show:["lau"],anim:"typing"},
{speaker:"Lau",text:"¡Feliz cumpleaños, Sofi! Espero que tengas un día hermoso. 🎂",caption:"Mensaje enviado.",show:["lau"],props:["💬"]},
{speaker:"Sofi",text:"¡Muchas gracias!! 💗",caption:"Sofi recibe el mensaje y responde muy alegre.",show:["sofi"],anim:"happy"},
{speaker:"Narrador",text:"Y así, con un simple saludo de cumpleaños, empezó a escribirse una historia que todavía no sabían adónde los iba a llevar.",caption:"Enero termina con una conversación que recién comienza.",show:["lau","sofi"]}
]},
{month:"FEBRERO",title:"Un mes tranquilo",date:"FEBRERO 2026",scene:"quiet",caption:"Febrero pasó… y no pasó nada.",events:[
{speaker:"Narrador",text:"Febrero de 2026. No hubo grandes acontecimientos. Cada uno siguió con sus cosas, y el calendario avanzó tranquilamente.",caption:"El tiempo pasa sin novedades.",props:["🌾","☀️"]},
{speaker:"Narrador",text:"A veces, en una historia, también hay meses en los que no pasa absolutamente nada.",caption:"La rueda del tiempo sigue girando.",anim:"cowboy"},
{speaker:"Narrador",text:"Fin de febrero. Próxima parada: la universidad.",caption:"Marzo está a la vuelta de la esquina.",props:["📅"]}
]},
{month:"MARZO",title:"Un día de lluvia",date:"19 DE MARZO DE 2026",scene:"rain",caption:"19 de marzo · Parada del colectivo.",events:[
{speaker:"Narrador",text:"Marzo trae la vuelta a la universidad. Sofi y Lau todavía no se hablan. Se ven por ahí, pero todavía no se conocen de verdad.",caption:"La universidad vuelve a llenarse de estudiantes.",props:["🎒","🏫"]},
{speaker:"Narrador",text:"Hasta que llega el 19 de marzo. Llueve. Los dos esperan el colectivo en la misma parada.",caption:"Una tarde lluviosa en la parada.",props:["☔","🚌"],show:["lau","sofi"],anim:"rain"},
{speaker:"Narrador",text:"Sofi, haciéndose la graciosa, le pega una patadita a Lau para invitarlo a hablar.",caption:"Sofi le da una patadita juguetona.",show:["lau","sofi"],anim:"kick"},
{speaker:"Lau",text:"(La mira, sonríe y no se lo toma a mal).",caption:"Lau sonríe. La conversación empieza.",show:["lau"],anim:"smile"},
{speaker:"Narrador",text:"Se suben al colectivo y terminan sentándose cerca. De a poco, la charla empieza a fluir.",caption:"El colectivo arranca bajo la lluvia.",props:["🚌"],show:["lau","sofi"]},
{speaker:"Sofi",text:"A mí me encanta comer papas.",caption:"La charla deriva en comida.",show:["sofi"]},
{speaker:"Lau",text:"A mí también. Pero pará… ¿y el huevo?",show:["lau"]},
{speaker:"Sofi",text:"No me gusta el huevo.",show:["sofi"]},
{speaker:"Lau",text:"¿CÓMO NO TE VA A GUSTAR EL HUEVO?",show:["lau"],anim:"shock"},
{speaker:"Sofi",text:"Es que tiene una textura rara.",show:["sofi"]},
{speaker:"Narrador",text:"Los dos se ríen. Una patadita, una charla sobre papas y una discusión sobre el huevo: así empezó todo.",caption:"19 de marzo: el día en que empezaron a hablar.",show:["lau","sofi"],anim:"laugh"}
]},
{month:"ABRIL",title:"Pequeños detalles",date:"ABRIL 2026",scene:"bus",caption:"Un viaje en colectivo y un saludo en el aula.",events:[
{speaker:"Narrador",text:"Abril. En el colectivo, Sofi y Lau se sientan juntos.",caption:"Un viaje compartido.",props:["🚌"],show:["lau","sofi"]},
{speaker:"Sofi",text:"¿No te molesta si me pongo los auriculares, no?",show:["sofi"]},
{speaker:"Lau",text:"No te preocupes, yo también soy un poco autista.",show:["lau"],anim:"serious"},
{speaker:"Sofi · pensamiento",text:"¿ME ACABA DE DECIR AUTISTA?!",thought:true,show:["sofi"],anim:"shock"},
{speaker:"Narrador",text:"Sofi se queda impactada por la respuesta. Una frase que definitivamente no esperaba escuchar.",caption:"Sofi intenta procesar lo que acaba de pasar.",show:["sofi"]},
{speaker:"Narrador",text:"En otra ocasión, Lau entra a un salón donde hay varios chicos estudiando. Se acerca a Sofi para saludarla.",caption:"Un aula de la universidad.",props:["📚","🪑"],show:["lau","sofi"],scene:"school"},
{speaker:"Sofi",text:"Qué rico perfume que tenés.",show:["sofi"],anim:"smile"},
{speaker:"Lau",text:"Gracias…",show:["lau"],anim:"blush"},
{speaker:"Narrador",text:"Lau se ruboriza y no sabe muy bien dónde meterse. Un comentario pequeño que le quedó dando vueltas.",caption:"Hay detalles que se quedan con uno.",show:["lau","sofi"]}
]},
{month:"MAYO",title:"Por fin",date:"18 DE MAYO DE 2026",scene:"night",caption:"Y después de 84 años… ¡se empezaron a hablar por WhatsApp!",events:[
{speaker:"Narrador",text:"Y DESPUÉS DE 84 AÑOS… se empezaron a hablar por WhatsApp.",caption:"Por fin, el chat empieza a tener movimiento.",anim:"pop",props:["📱"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Cada uno acostado en su habitación, mirando el celular y hablando con el otro.",caption:"Dos habitaciones. Una conversación.",show:["lau","sofi"],anim:"phone"},
{speaker:"Lau",text:"¡UN PANCHO!!!",show:["lau"],props:["🌭"]},
{speaker:"Lau · pensamiento",text:"Hotdog.",thought:true,show:["lau"]},
{speaker:"Sofi · pensamiento",text:"Me dice la idea y no me invita…",thought:true,show:["sofi"],anim:"disappointed"},
{speaker:"Narrador",text:"Pero esta vez la conversación sí termina en un plan: después de rendir el parcial de Valoración Aduanera, van a ir a comer. Por fin.",caption:"Un plan queda pactado.",props:["📝","🌭"]},
{speaker:"Narrador",text:"Llega el día del parcial. Sofi pasa a rendir su examen oral.",caption:"Sofi rinde primero.",props:["📚"],show:["sofi"]},
{speaker:"Narrador",text:"Lau también rinde… pero sale DOS HORAS MÁS TARDE.",caption:"La espera se hace larga.",props:["⏰"],show:["lau"]},
{speaker:"Narrador",text:"Y Sofi lo espera. Sí: Sofi lo esperó para que pudieran ir a comer juntos.",caption:"Sofi se queda esperándolo.",show:["sofi"],anim:"wait"},
{speaker:"Narrador",text:"18 de mayo. Finalmente se sientan en una mesa al aire libre y comen tequeños.",caption:"18 de mayo · La primera salida a comer.",props:["🧀","🌿"],show:["lau","sofi"]},
{speaker:"Narrador",text:"No pasó nada extraordinario. Fueron tequeños, una mesa afuera y un momento compartido. Pero fue un comienzo.",caption:"Un recuerdo sencillo que merece su capítulo.",show:["lau","sofi"]}
]},
{month:"JUNIO",title:"Primeros acercamientos",date:"JUNIO 2026",scene:"park",caption:"Brownies, mate y una invitación esperada.",events:[
{speaker:"Narrador",text:"Junio empieza con una caminata por el parque. Sofi y Lau pasan la tarde juntos.",caption:"Una tarde tranquila en el parque.",props:["🌳","🌼"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Comen brownies hechos por Sofi y toman mate.",caption:"Primera vez que Lau prueba los dotes culinarios de Sofía.",props:["🍫","🧉"],show:["lau","sofi"],anim:"happy"},
{speaker:"Lau",text:"Sabiendo que la semana que viene te ponés los brackets, quisiera que vayamos a merendar para que me muestres por qué disfrutás tanto de eso.",show:["lau"]},
{speaker:"Sofi · pensamiento",text:"POR FIN ME LO DICE.",thought:true,show:["sofi"],anim:"happy"},
{speaker:"Sofi",text:"¡¡¡SÍÍÍ!!!",show:["sofi"],anim:"bounce"},
{speaker:"Narrador",text:"20 de junio. La merienda es en Casa Chinchin.",caption:"20 de junio · Casa Chinchin.",props:["☕","🥐"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Cada uno pide un café frío, una medialuna con jamón y queso y un sándwich. Una merienda que ya tenía un significado especial.",caption:"Café frío, medialunas y sándwich.",props:["🧋","🥪"]},
{speaker:"Narrador",text:"30 de junio. Un día antes de la Semana de la Dulzura, Lau tiene algo preparado.",caption:"30 de junio · Un pequeño plan.",props:["🍬"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Lau saca dos barritas Bon o Bon del bolsillo. Está nervioso y piensa si se anima a darle un beso… pero no hace nada.",caption:"Lau sostiene los dos Bon o Bon, nervioso.",props:["🍫"],show:["lau"],anim:"nervous"},
{speaker:"Sofi",text:"No te voy a comer el culo, Lautaro.",show:["sofi"],anim:"tease"},
{speaker:"Lau",text:"¡NO, NO, NO! ¡No fue a propósito!",show:["lau"],anim:"shock"},
{speaker:"Narrador",text:"Pero entonces Sofi se da vuelta, se acerca y le da un beso ella a él.",caption:"El primer beso. 30 de junio de 2026.",show:["lau","sofi"],anim:"kiss"}
]},
{month:"JULIO",title:"Secretos y regalos",date:"JULIO 2026",scene:"night",caption:"Arcane, una puerta que se abre y un pingüino.",events:[
{speaker:"Narrador",text:"Una tarde están mirando Arcane en la televisión, tranquilos, hasta que se escucha que alguien abre la puerta.",caption:"La serie está pausada. Se escucha una puerta.",props:["📺"],show:["lau","sofi"]},
{speaker:"Sofi",text:"¡Escondete en el armario!",show:["sofi"],anim:"urgent"},
{speaker:"Narrador",text:"Lau corre a esconderse… pero al meterse en el armario HACE RUIDO.",caption:"El armario no fue precisamente silencioso.",props:["🚪"],show:["lau"],anim:"shake"},
{speaker:"Narrador",text:"Por suerte, logran zafar de la situación.",caption:"Peligro superado.",show:["lau","sofi"]},
{speaker:"Sofi",text:"¿Cómo vas a hacer ruido? ¡Tenías que ser discreto!",show:["sofi"],anim:"laugh"},
{speaker:"Narrador",text:"En otro momento, están en un parque, bajo un árbol enorme. Sofi tiene un regalo para Lau.",caption:"Un árbol grande, una tarde de parque.",props:["🌳"],show:["lau","sofi"]},
{speaker:"Sofi",text:"Te hice esto. ♥",show:["sofi"],anim:"gift",props:["🎁"]},
{speaker:"Narrador",text:"Es una yerbera hecha con una lata y pintada con un pingüino.",caption:"La yerbera del pingüino.",props:["🐧","🧉"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Lau se queda en shock al verla. Sofi sonríe de oreja a oreja.",caption:"Un regalo hecho a mano, con muchísimo cariño.",show:["lau","sofi"],anim:"happy"}
]},
{month:"AGOSTO",title:"Conocer su mundo",date:"AGOSTO 2026",scene:"park",caption:"Un día de campo y una mudanza.",events:[
{speaker:"Narrador",text:"En agosto, Sofi lleva a Lau a un día de campo y le presenta a todos sus amigos.",caption:"Lau conoce al grupo de Sofi.",props:["🌳","🧺"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Todos se juntan para sacarse una foto. Sonrisas por todos lados.",caption:"Una foto grupal para guardar el día.",props:["📸"],anim:"flash",show:["lau","sofi"]},
{speaker:"Narrador",text:"También llega el momento de la mudanza de Sofi. Lau va a ayudarla con todo lo que puede.",caption:"Día de cajas y movimiento.",props:["📦","🚚"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Lau está medio enfermo, pero igual ayuda a Sofi a mudarse. Porque a veces estar presente es lo que importa.",caption:"Un Lau un poco pachucho, pero cumpliendo.",show:["lau"],anim:"tired"},
{speaker:"Sofi",text:"Gracias por ayudarme. ♥",show:["sofi"]},
{speaker:"Narrador",text:"Agosto termina con nuevas personas conocidas y una mudanza compartida.",caption:"De a poquito, sus mundos se van mezclando.",show:["lau","sofi"]}
]},
{month:"SEPTIEMBRE",title:"La pregunta",date:"17 DE SEPTIEMBRE DE 2026",scene:"park",caption:"17 de septiembre · El día de la pregunta.",events:[
{speaker:"Narrador",text:"Septiembre. Un mes de muchas charlas, momentos compartidos y sentimientos que cada vez se hacen más difíciles de guardar.",caption:"Algo importante está por pasar.",show:["lau","sofi"]},
{speaker:"Narrador",text:"17 de septiembre. Lau preparó varias sorpresas para Sofi.",caption:"Un día especial.",props:["🎁"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Primero, unas golosinas. Después, una carta. Y también van a comer un pancho.",caption:"Golosinas, una carta y un pancho.",props:["🍬","💌","🌭"]},
{speaker:"Narrador",text:"Más tarde van por un helado… pero a Lau se le cae.",caption:"El helado no llegó a durar demasiado.",props:["🍦"],anim:"drop"},
{speaker:"Sofi",text:"Pero qué choto que sos.",show:["sofi"],anim:"laugh"},
{speaker:"Narrador",text:"Los dos se ríen. Y entre bromas, Lau intenta decir algo importante.",caption:"Lau empieza a ponerse nervioso.",show:["lau","sofi"]},
{speaker:"Narrador",text:"Lau la abraza. Intenta decirlo… pero vuelve a abrazarla.",caption:"Primer intento. Abrazo.",show:["lau","sofi"],anim:"hug"},
{speaker:"Narrador",text:"Lo intenta otra vez. La abraza de nuevo. Y todavía no encuentra las palabras.",caption:"Segundo y tercer intento. Más abrazos.",show:["lau","sofi"],anim:"hug"},
{speaker:"Narrador",text:"Cuatro veces. Cuatro abrazos. Hasta que finalmente se anima.",caption:"Lau respira hondo.",show:["lau"],anim:"nervous"},
{speaker:"Lau",text:"Te amo.",show:["lau"],anim:"hug"},
{speaker:"Lau",text:"¿Querés ser mi novia?",show:["lau","sofi"],anim:"proposal"},
{speaker:"Sofi",text:"NO. …Mentira. ¡SÍ!",show:["sofi"],anim:"laugh"},
{speaker:"Narrador",text:"Y así, entre nervios, abrazos y una broma de Sofi, el 17 de septiembre de 2026 se convirtieron oficialmente en novios.",caption:"17 · 09 · 2026 — El comienzo de una nueva etapa.",props:["💗","✨"],show:["lau","sofi"],anim:"hearts"}
]},
{month:"OCTUBRE",title:"Nuestro primer mes",date:"17 Y 31 DE OCTUBRE DE 2026",scene:"autumn",caption:"Disfraces, flores y el primer mes.",events:[
{speaker:"Narrador",text:"Octubre llega con un cumpleaños de disfraces. Y ellos deciden armar un disfraz en conjunto.",caption:"Una pareja de película… o de hospital.",props:["🩺"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Lau va vestido de doctor cirujano, con bata azul. Sofi es una paciente recién operada.",caption:"Disfraz en conjunto: doctor y paciente.",props:["🩺","🩹"],show:["lau","sofi"]},
{speaker:"Narrador",text:"17 de octubre. ¡Primer mes de novios!",caption:"17 de octubre · Un mes juntos.",props:["🌷"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Lau llega a la casa de Sofi con un ramo de lirios.",caption:"Un ramo de lirios para Sofi.",props:["💐"],show:["lau","sofi"],anim:"gift"},
{speaker:"Narrador",text:"Sofi no para de saltar cuando ve las flores.",caption:"La emoción de Sofi lo dice todo.",show:["sofi"],anim:"bounce"},
{speaker:"Narrador",text:"Después, Sofi le da sus regalos: una billetera, una remera, unas barritas Kinder y un alfajor.",caption:"Los regalos de Sofi para Lau.",props:["👛","👕","🍫"],show:["lau","sofi"]},
{speaker:"Narrador",text:"A la tarde salen a merendar. Lau le regala una caja de los alfajores favoritos de Sofi y una carta.",caption:"Una merienda, alfajores favoritos y otra carta.",props:["☕","💌"],show:["lau","sofi"]},
{speaker:"Narrador",text:"El 31 de octubre vuelven a hacer un disfraz en conjunto, esta vez inspirado en Plants vs. Zombies.",caption:"31 de octubre · Noche de disfraces.",props:["🧟","🌻"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Lau es un zombie con un balde en la cabeza y Sofi se disfraza de girasol. Un cierre de octubre muy de ustedes.",caption:"Zombie y girasol. ♥",show:["lau","sofi"],anim:"laugh"}
]},
{month:"NOVIEMBRE",title:"Dos meses",date:"17 DE NOVIEMBRE DE 2026",scene:"cafe",caption:"17 de noviembre · Dos meses juntos.",events:[
{speaker:"Narrador",text:"17 de noviembre. Sofi y Lau cumplen dos meses de novios.",caption:"Dos meses de esta aventura.",props:["💗","📅"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Sofi tiene un regalo muy especial para Lau: una camiseta de River.",caption:"Una camiseta de River Plate.",props:["⚽","🎁"],show:["sofi","lau"],anim:"gift"},
{speaker:"Narrador",text:"Lau le regala una carta. Después salen a festejar yendo por un café.",caption:"Una carta y un café para celebrar.",props:["💌","☕"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Dos meses. Muchas historias nuevas y un montón de recuerdos que ya son parte de ustedes.",caption:"Noviembre queda guardado en el diario.",show:["lau","sofi"]}
]},
{month:"DICIEMBRE",title:"Un año inolvidable",date:"DICIEMBRE 2026",scene:"winter",caption:"Un diciembre lleno de logros y regalos.",events:[
{speaker:"Narrador",text:"Diciembre empieza FUERTE. El 1 de diciembre es una locura de día.",caption:"1 de diciembre de 2026.",props:["🎉"],show:["lau","sofi"],anim:"confetti"},
{speaker:"Narrador",text:"Primero, Lau firma contrato con una empresa para empezar a trabajar.",caption:"¡Lau consiguió trabajo!",props:["📄","💼"],show:["lau"],anim:"happy"},
{speaker:"Narrador",text:"Y además, Sofi se recibe de Técnica en Comercio Internacional.",caption:"¡Sofi se recibió!",props:["🎓","📚"],show:["sofi"],anim:"confetti"},
{speaker:"Lau",text:"Estoy muy orgulloso de vos, Sofi. Te lo merecés.",show:["lau","sofi"]},
{speaker:"Narrador",text:"Sofi está feliz por el nuevo trabajo de Lau, y Lau está orgullosísimo de todo lo que consiguió Sofi. Es un día de festejos para los dos.",caption:"Dos logros que se celebran juntos.",props:["🥂","🎊"],show:["lau","sofi"]},
{speaker:"Narrador",text:"17 de diciembre. Cumplen tres meses de novios.",caption:"17 de diciembre · Tres meses.",props:["💗"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Sofi le regala a Lau un LEGO de Sanji, de One Piece.",caption:"Un Sanji para la colección de Lau.",props:["🧱","🍳"],show:["sofi","lau"]},
{speaker:"Narrador",text:"Lau le regala unas gomitas y otra carta.",caption:"Dulces palabras y algo dulce para compartir.",props:["🍬","💌"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Sofi también empieza su emprendimiento: vende cookies estilo New York, acompañadas de café y exprimido de naranja.",caption:"El emprendimiento de Sofi empieza a crecer.",props:["🍪","☕","🍊"],show:["sofi"]},
{speaker:"Narrador",text:"A Lau le encanta ver que le vaya bien. Mientras tanto, él también empieza a trabajar.",caption:"Los dos avanzan con sus proyectos.",props:["💼","✨"],show:["lau","sofi"]},
{speaker:"Narrador",text:"25 de diciembre. Navidad. Llega el momento de intercambiar regalos.",caption:"25 de diciembre · Navidad.",props:["🎄","🎁"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Sofi le regala a Lau un perfume.",caption:"El regalo de Sofi para Lau.",props:["🧴"],show:["sofi","lau"]},
{speaker:"Narrador",text:"Lau le regala a Sofi un collar y un osito vestido de cocinero.",caption:"Un collar y un osito cocinero para Sofi.",props:["📿","🧸"],show:["lau","sofi"]},
{speaker:"Narrador",text:"Y así termina 2026. Un año que empezó con un feliz cumpleaños y terminó con dos personas que construyeron un montón de recuerdos juntos.",caption:"Gracias por recorrer esta historia.",show:["lau","sofi"],anim:"hearts"},
{speaker:"Narrador",text:"Esto no es un final. Es solamente el final del primer año de su aventura.",caption:"25 de diciembre de 2026.",show:["lau","sofi"]}
]}
];