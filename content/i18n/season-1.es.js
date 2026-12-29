// Codaluna – Übersetzung des Kurses "season-1": Español.
// Überschreibt nur Texte und Code der deutschen Basis (content/courses/season-1.js).

import { py } from "../lib/check-kit.js";

export default {
  chapters: {
    c1: "Primeros comandos",
    c2: "Decisiones y bucles",
    c3: "Colecciones y comandos propios",
    c4: "Todo junto",
    d1: "Pilotar a Lumo sobre el hielo",
    g1: "Reparar programas rotos",
  },

  regions: {
    c1: {
      name: "Sala de radio",
      intro: "La sala de radio está a oscuras. Si la estación ha de volver a hablar, necesita comandos, y esos los escribes tú.",
      outro: "La estación vuelve a hablar, a calcular y a hacer preguntas. Lumo da una vuelta de alegría y quiere salir al hielo: en «Misiones exteriores», dentro de la ruta de aprendizaje, ya puedes pilotar a Lumo. A continuación, la estación aprenderá a decidir por sí misma.",
    },
    c2: {
      name: "Hangar",
      intro: "En el hangar esperan puertas, rovers y luces de señal. Para que decidan por su cuenta y repitan cosas, necesitan condiciones y bucles.",
      outro: "El portón del hangar se abre y fuera brilla el hielo. Con bucles y sensores, Lumo encuentra ahora en las misiones exteriores incluso caminos que nadie conocía de antemano. A continuación, la estación aprenderá a reunir cosas y a entender comandos propios.",
    },
    c3: {
      name: "Laboratorio",
      intro: "En el laboratorio, las provisiones, las muestras y las notas están revueltas. Las listas, los diccionarios y los comandos propios pondrán orden.",
      outro: "Todo está en su sitio, y la IA de a bordo te reconoce como miembro de la tripulación. A continuación lo juntarás todo: un juego, un código secreto y la primera imagen para la sala de control.",
    },
    c4: {
      name: "Sala de control",
      intro: "En la sala de control se unen todos los sistemas. Aquí demuestras lo que sabes: juegos, códigos, imágenes y datos de medición reales.",
      outro: "¡La estación Polaris vuelve a brillar! A partir de ahora construyes tus propios módulos. En la zona libre puedes seguir construyendo cuando quieras, y con «Compartir» enseñas a otras personas lo que has creado.",
    },
    d1: {
      name: "Campo de hielo",
      intro: "Delante de la estación se extiende el campo de hielo. Aquí pilotas a Lumo directamente con Python: cada comando es una maniobra de vuelo.",
      outro: "Lumo ya conoce cada rincón del campo de hielo, y tú has programado un dron que encuentra el camino por sí solo.",
    },
    g1: {
      name: "Pozo de mantenimiento",
      intro: "En el pozo de mantenimiento hay programas viejos de la tripulación, llenos de glitches. Cada uno que reparas hace avanzar un poco más a la estación.",
      outro: "El pozo de mantenimiento está limpio. Ya encuentras los glitches más rápido que la IA de a bordo.",
    },
  },

  // ================================================================== CAPÍTULO 1
  "s1-l1": {
    title: "¡Hola, mundo!",
    story: "La radio de la estación lleva años en silencio. Envía el primer mensaje de todos: ¡lo importante es que suene a ti!",
    intro: `
<p>Un programa es una lista de <b>comandos</b> que el ordenador ejecuta uno tras otro.
Tu primer comando es <code>print()</code>. Escribe algo en la <b>consola</b>, el recuadro oscuro
que hay debajo del editor.</p>

<pre><code>print("¡Hola, mundo!")</code></pre>

<p>Todo lo que va entre las comillas <code>"…"</code> lo muestra Python tal cual. A un texto así
se le llama <b>string</b>. Las comillas en sí no aparecen.</p>

<p>Aquí no se puede romper nada. Cambia el texto y pulsa <b>Ejecutar</b>.</p>`,
    taskHtml:
      "Cambia el texto: muestra un <b>mensaje propio</b>, por ejemplo tu lema, un saludo o tu frase favorita. ¡No olvides las comillas!",
    hints: [
      'Escribe tu texto entre las comillas: <code>print("…")</code>.',
      'Por ejemplo: <code>print("¡Hoy aprendo Python!")</code>',
    ],
    starterCode: py`
      print("¡Hola, mundo!")
    `,
    solution: py`
      print("¡Hoy aprendo Python!")
    `,
    expert: {
      html: `
<p>Puedes mostrar <b>varias cosas</b> separadas por comas, y Python pone automáticamente un espacio
entre ellas: <code>print("Hola", "mundo")</code>. Y <code>\\n</code> empieza una línea nueva
<i>dentro</i> de un texto.</p>
<p><b>Reto extra:</b> Escribe un <code>print()</code> que muestre varias partes separadas por comas y que,
gracias a <code>\\n</code>, ocupe al menos dos líneas.</p>`,
      solution: py`
        print("¡Hola,", "mundo!", "\n¡Hoy empieza mi aventura con Python!")
      `,
      feedback: {
        printComma: 'Muestra varias partes en <b>un solo</b> <code>print()</code>, separadas por comas: <code>print("A", "B")</code>.',
        newline: "Usa <code>\\n</code> dentro de un texto para empezar una línea nueva.",
      },
    },
  },

  "s1-l2": {
    title: "Recordar con variables",
    story: "La estación ha perdido la memoria. Enséñale a recordar algo: empieza por tu número favorito.",
    intro: `
<p>Una <b>variable</b> es como una caja con nombre. Con el signo igual
<code>=</code> guardas algo dentro (a eso se le llama «asignar»). Después puedes usar el nombre
para recuperar el valor.</p>

<pre><code>numero_favorito = 7
print(numero_favorito)</code></pre>

<p>El <b>nombre</b> va a la izquierda del <code>=</code> y el <b>valor</b>, a la derecha. Aquí el
<code>=</code> significa «recibe el valor», no «es igual a» como en matemáticas. Por cierto, en los
nombres de variables es mejor no usar tildes ni la ñ: por eso escribimos <code>numero</code> y no
<code>número</code>.</p>

<p><b>¿Número o texto?</b> Los números se escriben <i>sin</i> comillas (<code>7</code>).
Y para mostrar la <i>variable</i>, su nombre va entre los paréntesis <b>sin</b> comillas:
<code>print(numero_favorito)</code> muestra <code>7</code>. En cambio, <code>print("numero_favorito")</code>
mostraría simplemente esa palabra.</p>

<p>Las líneas que empiezan por <code>#</code> son <b>comentarios</b>: notas para ti que Python
se salta. En el código inicial suele haber pequeñas indicaciones así.</p>`,
    taskHtml:
      "Guarda tu <b>número favorito</b> en la variable y muéstralo con <code>print()</code>. ¡El nombre de la variable va sin comillas!",
    hints: ["Primero asigna: <code>numero_favorito = 42</code>", "Después muéstralo: <code>print(numero_favorito)</code>"],
    starterCode: py`
      numero_favorito = 0
      # Pon tu número favorito y muéstralo
    `,
    solution: py`
      numero_favorito = 42
      print(numero_favorito)
    `,
    feedback: {
      printName:
        "Muestra la <b>variable</b>: su nombre va entre los paréntesis <b>sin</b> comillas, así: <code>print(numero_favorito)</code>.",
      needNumber: "Guarda un <b>número</b>, sin comillas, por ejemplo <code>numero_favorito = 7</code>.",
    },
    expert: {
      html: `
<p>Una variable puede <b>cambiar</b>. Para ello calculas con su valor anterior y vuelves a guardar
el resultado en la misma caja:</p>

<pre><code>vidas = 3
vidas = vidas - 1
print(vidas)</code></pre>

<p>La primera línea le da a <code>vidas</code> el valor inicial 3. La segunda toma ese valor, le resta 1
y guarda el resultado otra vez en <code>vidas</code>, así que se muestra 2. Sin la primera línea no
funciona, porque Python solo puede calcular con un valor que ya conoce.</p>

<p><b>Reto extra:</b> Escribe tres líneas nuevas debajo de tu código. Primero dale a <code>puntos</code>
el valor inicial 100, luego auméntalo en 50 y al final muéstralo. Debe salir 150.</p>

<p>Por cierto, los nombres como <code>puntos</code> pueden tener letras, cifras y <code>_</code>, pero no
pueden empezar por una cifra.</p>`,
      solution: py`
        puntos = 100
        puntos = puntos + 50
        print(puntos)
      `,
      feedback: {
        selfUpdate: "Aumenta el valor con <code>puntos = puntos + 50</code> (o, más corto, <code>puntos += 50</code>).",
        result150: "Al final debería mostrarse 150. ¿Le das antes a <code>puntos</code> el valor inicial 100?",
      },
    },
  },

  "s1-l3": {
    title: "La calculadora de ahorro",
    story: "En el sistema de a bordo sigue atascado un viejo cálculo de la tripulación: ¿cuántas celdas de energía hay en el almacén de emergencia? Demuéstrale que la estación vuelve a saber calcular.",
    intro: `
<p>Python es una calculadora genial. Puedes calcular con <code>+</code> (más),
<code>-</code> (menos), <code>*</code> (por) y <code>/</code> (entre). Es decir, se usa
<code>*</code> en lugar de «×» y <code>/</code> en lugar de «÷».</p>

<p><b>Importante:</b> los números se escriben sin comillas. Si no, Python los trata como
texto y no calcula (¡<code>"5" + "3"</code> daría <code>"53"</code> en vez de <code>8</code>!).
Los decimales se escriben con punto: <code>2.5</code>.</p>

<pre><code>horas = 3
por_hora = 12
print(horas * por_hora)</code></pre>

<p>¿Qué muestra el ejemplo? Piénsalo primero y después pulsa <b>Probar</b>. Lo bueno de las
variables: si cambia un valor, el programa vuelve a calcularlo todo automáticamente.</p>`,
    taskHtml:
      "Durante <b>8 semanas</b>, la tripulación ha llevado cada semana <b>5 celdas de energía</b> al almacén de emergencia. ¿Cuántas hay en total? Calcula con las dos variables y muestra el resultado. (Para comprobarlo: son 40.)",
    hints: [
      "Para multiplicar se usa <code>*</code>. En lugar de los números, escribe los nombres de las variables.",
      "<code>print(por_semana * semanas)</code>",
    ],
    starterCode: py`
      por_semana = 5
      semanas = 8
      # Calcula cuántas celdas hay en el almacén y muéstralo
    `,
    solution: py`
      por_semana = 5
      semanas = 8
      print(por_semana * semanas)
    `,
    feedback: {
      needMult: "Deja que Python calcule: para multiplicar se usa <code>*</code>.",
      useVars:
        "Calcula con las <b>variables</b> en lugar de con números fijos: <code>por_semana * semanas</code>. Así el resultado sigue siendo correcto aunque cambie un valor.",
      result40: "El resultado debería ser 40. Revisa tu cálculo.",
    },
    expert: {
      html: `
<p>El operador <code>//</code> divide y descarta el resto: <code>17 // 5</code> da 3.
El resto lo obtienes con <code>%</code>: <code>17 % 5</code> da 2, porque 3 por 5 son 15, y hasta
17 faltan 2.</p>
<p><b>Reto extra:</b> En el almacén hay <code>reserva = 102</code> celdas de energía. Van en cajas de
<code>por_caja = 5</code> unidades. Muestra cuántas cajas <b>llenas</b> salen y cuántas celdas
sobran.</p>`,
      solution: py`
        reserva = 102
        por_caja = 5
        print(reserva // por_caja, "cajas llenas")
        print(reserva % por_caja, "celdas sobrantes")
      `,
      feedback: {
        floorDiv: "Usa <code>//</code> para las cajas llenas: <code>reserva // por_caja</code>.",
        mod: "El resto lo obtienes con <code>%</code>: <code>reserva % por_caja</code>.",
        result: "Deberían salir 20 cajas llenas y 2 celdas sobrantes.",
      },
    },
  },

  "s1-l4": {
    title: "Historias locas",
    story: "La radio solo capta trozos de palabras: un animal, un lugar. Conviértelos en el mensaje de radio más loco de la luna helada.",
    intro: `
<p>¿Cómo metes el contenido de una variable <i>dentro</i> de un texto? Un string normal
lo muestra todo tal cual: <code>print("Me gusta animal")</code> escribe de verdad «Me gusta animal».
La solución es un <b>f-string</b>: pon una <code>f</code> justo delante de las comillas y
escribe la variable entre llaves <code>{ }</code>.</p>

<pre><code>animal = "gato"
print(f"¡Un {animal} aprende Python!")</code></pre>

<p>La <code>f</code> viene de «format» (formato). Solo los nombres entre <code>{ }</code> se sustituyen
por su valor; el resto sigue siendo texto normal. Así construyes en un momento frases,
historias o perfiles.</p>`,
    taskHtml:
      "Escribe con un <b>f-string</b> una frase loca en la que aparezcan <code>animal</code> y <code>lugar</code>.",
    hints: [
      'Empieza con <code>print(f"...")</code>. ¡No olvides la <code>f</code>!',
      "Pon las variables entre llaves: <code>{animal}</code> y <code>{lugar}</code>.",
    ],
    starterCode: py`
      animal = "gato"
      lugar = "Luna"
      # Construye una frase divertida con un f-string
    `,
    solution: py`
      animal = "gato"
      lugar = "Luna"
      print(f"¡Un {animal} baila en la {lugar}!")
    `,
    feedback: {
      twoFields: "Pon <b>las dos</b> variables entre llaves en tu f-string: <code>{animal}</code> y <code>{lugar}</code>.",
      valuesInOutput: "En la salida deben aparecer los valores de <code>animal</code> y <code>lugar</code>: usa un f-string con llaves.",
    },
    expert: {
      html: `
<p>Dentro de las <code>{ }</code> incluso puedes <b>calcular</b>: <code>print(f"{3 * 4} goles")</code>
muestra «12 goles».</p>
<p><b>Reto extra:</b> Crea <code>victorias = 5</code> y muestra con un f-string cuántos puntos
son (3 puntos por victoria), calculándolo <i>dentro</i> de las llaves.</p>`,
      solution: py`
        victorias = 5
        print(f"¡{victorias} victorias son {victorias * 3} puntos!")
      `,
      feedback: {
        calcInBraces: "Calcula directamente dentro de las llaves: <code>{victorias * 3}</code>.",
        result15: "Con 5 victorias deberían salir 15 puntos.",
      },
    },
  },

  "s1-l5": {
    title: "El programa pregunta",
    story: "La estación quiere saber con quién está hablando. Haz que te pregunte tu nombre… y que te salude.",
    intro: `
<p><code>input()</code> detiene tu programa, muestra una pregunta y espera a que escribas algo
y pulses Enter. Lo mejor es guardar tu respuesta en una variable.</p>

<pre><code>nombre = input("¿Cómo te llamas? ")
print("Hola, " + nombre)</code></pre>

<p>El texto entre paréntesis es la pregunta (el «prompt»). Con <code>+</code> puedes
<b>pegar</b> dos textos. Fíjate en el espacio que hay después de la coma en <code>"Hola, "</code>.</p>

<p><b>Recuerda:</b> <code>input()</code> devuelve <i>siempre</i> texto, aunque escribas
un número. Cómo convertirlo en un número de verdad lo aprenderás en el capítulo 2.</p>`,
    taskHtml:
      "Pregunta el nombre y después muestra un <b>saludo personal</b> en el que aparezca ese nombre. Al ejecutar el programa, abajo en la consola aparece un campo para escribir.",
    hints: [
      "La respuesta está guardada en la variable <code>nombre</code>.",
      'Para pegar textos: <code>print("Hola, " + nombre)</code>',
    ],
    starterCode: py`
      nombre = input("¿Cómo te llamas? ")
      # Saluda a la persona de forma personal
    `,
    solution: py`
      nombre = input("¿Cómo te llamas? ")
      print("¡Qué bien que estés aquí, " + nombre + "!")
    `,
    feedback: {
      nameInGreeting:
        'En el saludo debe aparecer el nombre que se escribió: <code>print("Hola, " + nombre)</code>, con <code>nombre</code> sin comillas.',
    },
    expert: {
      html: `
<p><b>Reto extra:</b> Pregunta <b>dos</b> cosas (por ejemplo, el nombre y dónde vive la persona)
y une las respuestas en una frase con un <b>f-string</b>: queda más claro que con
<code>+</code>.</p>`,
      solution: py`
        nombre = input("Nombre: ")
        ciudad = input("¿Dónde vives? ")
        print(f"{nombre} vive en {ciudad}. ¡Genial!")
      `,
      feedback: { bothInSentence: "Las dos respuestas deben aparecer en tu frase." },
    },
  },

  "s1-boss1": {
    title: "Tu generador de perfiles",
    story: "La esclusa de seguridad solo deja pasar a los miembros de la tripulación con identificación. Crea un generador de perfiles para que la estación te conozca.",
    intro: `
<p>¡Hora de juntarlo todo! Vas a preguntar unas cuantas cosas y con las respuestas construirás una
tarjeta de perfil con estilo. Para eso necesitas <code>input()</code> (preguntar), variables (recordar) y
f-strings (mostrar).</p>

<pre><code>nombre = input("Nombre: ")
print(f"Nombre: {nombre}")</code></pre>

<p>Consejo: empieza con una pregunta, pruébala y después añade más, paso a paso.</p>`,
    taskHtml:
      "Pregunta al menos <b>tres</b> cosas con <code>input()</code> y muestra un <b>perfil</b> en el que aparezcan todas las respuestas, usando f-strings.",
    hints: [
      "Ejecuta una vez el código inicial y responde las dos preguntas. Después faltan una tercera pregunta y mostrar el perfil.",
      'Añade otro <code>input(…)</code> debajo, por ejemplo <code>animal = input("Animal favorito: ")</code>.',
      'Una línea por respuesta: <code>print(f"Nombre: {nombre}")</code>, y lo mismo con <code>hobby</code> y tu tercera variable.',
    ],
    starterCode: py`
      nombre = input("Nombre: ")
      hobby = input("Hobby favorito: ")
      # Pregunta una cosa más y muestra un perfil con f-strings
    `,
    solution: py`
      nombre = input("Nombre: ")
      hobby = input("Hobby favorito: ")
      animal = input("Animal favorito: ")
      print("--- MI PERFIL ---")
      print(f"Nombre: {nombre}")
      print(f"Hobby:  {hobby}")
      print(f"Animal: {animal}")
    `,
    feedback: {
      allAnswers: "En el perfil deben aparecer <b>todas</b> las respuestas. Muestra cada variable con un f-string.",
    },
    expert: {
      html: `
<p>Dale más estilo a la tarjeta: un marco hecho con caracteres queda genial. <code>"=" * 20</code>
crea una línea de 20 signos de igual.</p>
<p><b>Reto extra:</b> Pon una línea así encima y otra debajo de tu perfil (de al menos 10 caracteres).</p>`,
      solution: py`
        nombre = input("Nombre: ")
        hobby = input("Hobby favorito: ")
        animal = input("Animal favorito: ")
        print("=" * 24)
        print(f"  PERFIL: {nombre}")
        print(f"  Hobby: {hobby} · Animal: {animal}")
        print("=" * 24)
      `,
      feedback: { frame: 'Muestra una línea encima y otra debajo del perfil, por ejemplo <code>print("=" * 20)</code>.' },
    },
  },

  // ================================================================== CAPÍTULO 2
  "s2-l1": {
    title: "Si… entonces…",
    story: "La puerta del hangar solo se abre si hay suficientes puntos de energía. Enséñale también a decir que no, con amabilidad.",
    intro: `
<p>Los programas tienen que <b>decidir</b>. Con <code>if</code> («si») compruebas una condición,
por ejemplo una comparación de la lección anterior. Si es <code>True</code>, se ejecuta el bloque con
sangría que hay debajo. <code>else</code> («si no») es el otro caso.</p>

<pre><code>puntos = 120
if puntos &gt;= 100:
    print("¡Nivel superado!")
else:
    print("¡Casi! Sigue intentándolo.")</code></pre>

<p><b>Python es estricto con dos reglas:</b> después de la condición van los <b>dos puntos</b>
<code>:</code>, y las líneas que dependen de ella llevan <b>sangría</b> (también se dice «indentación»):
van 4 espacios más a la derecha. Después de los dos puntos, el editor pone él solo la sangría de la
línea siguiente.</p>

<p><b>¿Más de dos casos?</b> Entonces va <code>elif</code> («si no, si») en medio. Python comprueba
de arriba abajo y se queda con el primer caso que se cumple:</p>
<pre><code>puntos = 70
if puntos &gt;= 100:
    print("¡Nivel superado!")
elif puntos &gt;= 50:
    print("¡Casi!")
else:
    print("¡Sigue practicando!")</code></pre>

<p><b>Nuevo: escribir números.</b> <code>input()</code> siempre devuelve texto. Con <code>int(…)</code>
lo conviertes en un número entero con el que Python puede comparar y calcular:</p>
<pre><code>puntos = int(input("¿Cuántos puntos? "))</code></pre>`,
    taskHtml:
      "Añade un bloque <code>else</code> que muestre un mensaje de ánimo cuando haya <b>menos de 100</b> puntos. Prueba tu programa con 120 y con 50.",
    hints: [
      "<code>else:</code> va alineado con el <code>if</code>, sin sangría, y también lleva dos puntos.",
      'La línea de debajo lleva sangría: <code>    print("¡Casi! ¡Sigue practicando!")</code>',
    ],
    starterCode: py`
      puntos = int(input("¿Cuántos puntos tienes? "))
      if puntos >= 100:
          print("¡Nivel superado! 🎉")
      # Añade aquí el caso else
    `,
    solution: py`
      puntos = int(input("¿Cuántos puntos tienes? "))
      if puntos >= 100:
          print("¡Nivel superado! 🎉")
      else:
          print("¡Casi! ¡Sigue practicando!")
    `,
    feedback: {
      noElseOutput: "Con 50 puntos todavía no aparece nada. Muestra un mensaje en el bloque <code>else</code>.",
      sameOutput: "Con 120 y con 50 puntos sale lo mismo. En el bloque <code>else</code> debe ir un mensaje diferente.",
      boundary: "Con 100 puntos justos el nivel está superado: deja la condición <code>puntos &gt;= 100</code> como está.",
    },
    expert: {
      html: `
<p><b>Reto extra:</b> Crea con <code>elif</code> tres niveles: a partir de 100 puntos, «Nivel superado»;
a partir de 50 puntos, «Casi lo tienes»; y si no, «Sigue practicando».</p>`,
      solution: py`
        puntos = int(input("¿Cuántos puntos tienes? "))
        if puntos >= 100:
            print("¡Nivel superado! 🎉")
        elif puntos >= 50:
            print("¡Casi lo tienes!")
        else:
            print("¡Sigue practicando!")
      `,
      feedback: { threeCases: "Con 120, 70 y 10 puntos debe aparecer cada vez algo diferente." },
    },
  },

  "s2-l2": {
    title: "¿Verdadero o falso?",
    story: "Los sensores del hangar ya solo responden True o False. Comprueba si entiendes su idioma.",
    intro: `
<p>Los programas a menudo tienen que <b>comprobar</b> algo: ¿alcanza la energía? ¿Es correcto el código?
Para eso existen las <b>comparaciones</b>. Cada comparación tiene un resultado: <code>True</code> (verdadero)
o <code>False</code> (falso). A esto se le llama <b>valor booleano</b> (en inglés, <i>boolean</i>).</p>

<pre><code>print(10 &gt; 3)    # True
print(5 == 6)   # False</code></pre>

<p>Puedes comparar con <code>==</code> (igual), <code>!=</code> (distinto),
<code>&lt;</code> (menor), <code>&gt;</code> (mayor), <code>&lt;=</code> y <code>&gt;=</code>.
Ojo: <code>==</code> pregunta «¿es igual?», mientras que un solo <code>=</code> asigna un valor.</p>

<p>En la próxima lección, tu programa tomará decisiones de verdad con comparaciones como estas.</p>`,
    taskHtml:
      "Muestra los resultados de <b>al menos tres comparaciones distintas</b>. Al menos una tiene que dar <code>False</code>.",
    hints: [
      "Muestra las comparaciones directamente: <code>print(7 &gt; 2)</code>",
      "Para <code>False</code>, por ejemplo: <code>print(5 == 6)</code>",
    ],
    starterCode: py`
      # Haz que Python compruebe al menos tres comparaciones
      print(10 > 3)
    `,
    solution: py`
      print(10 > 3)
      print(5 == 5)
      print("manzana" == "pera")
    `,
    feedback: {
      threeCompares: "Necesitas al menos tres comparaciones, por ejemplo con <code>&gt;</code>, <code>&lt;</code> y <code>==</code>.",
      printResults: "Muestra el resultado de cada comparación con <code>print(…)</code>.",
      needFalse: "Al menos una comparación debe dar <code>False</code>, por ejemplo <code>print(5 == 6)</code>.",
      sameCompare: "Es siempre la misma comparación. Prueba comparaciones <b>distintas</b>, por ejemplo una con <code>&gt;</code> y otra con <code>==</code>.",
    },
    expert: {
      html: `
<p>Las condiciones se pueden <b>combinar</b>: <code>and</code> (las dos tienen que cumplirse),
<code>or</code> (basta con una) y <code>not</code> (le da la vuelta al resultado).</p>
<p><b>Reto extra:</b> Crea <code>edad = 12</code> y comprueba con <code>and</code> si la edad
está entre 10 y 15. Muestra el resultado.</p>`,
      solution: py`
        edad = 12
        print(edad >= 10 and edad <= 15)
      `,
      feedback: {
        useAnd: "Une las dos comparaciones con <code>and</code>: <code>edad &gt;= 10 and edad &lt;= 15</code>.",
        printBool: "Muestra el resultado (<code>True</code> o <code>False</code>) con <code>print(…)</code>.",
      },
    },
  },

  "s2-l3": {
    title: "El azar decide",
    story: "Al juego de rover de la tripulación le falta el dado. Me encantaría tener uno que sea aleatorio de verdad.",
    intro: `
<p>El azar hace que los juegos sean emocionantes. Python trae herramientas listas para usar en
<b>módulos</b>, que cargas con <code>import</code>. El módulo <code>random</code> sabe tirar dados.</p>

<pre><code>import random
numero = random.randint(1, 6)
print("Sacas un", numero)</code></pre>

<p><code>random.randint(1, 6)</code> da un número entero al azar del 1 al 6 (los dos extremos
incluidos). <code>import random</code> se escribe una sola vez, arriba del todo del programa.
Con comas puedes mezclar texto y números dentro de <code>print</code>.</p>`,
    taskHtml: "Construye un <b>dado</b>: muestra un número al azar del 1 al 6. ¡Ejecuta el programa varias veces!",
    hints: [
      "<code>import random</code> ya está arriba del todo.",
      "<code>numero = random.randint(1, 6)</code> y después <code>print(numero)</code>.",
    ],
    starterCode: py`
      import random
      # Tira el dado (un número al azar del 1 al 6) y muestra el resultado
    `,
    solution: py`
      import random
      numero = random.randint(1, 6)
      print("Sacas un", numero)
    `,
    feedback: {
      exact16: "Un dado va del 1 al 6, y cada uno de esos números tiene que poder salir. Revisa los dos números entre paréntesis: <code>random.randint(1, 6)</code>.",
      useRandint: "Usa <code>random.randint(1, 6)</code> para obtener un número al azar.",
      range16: "El número del dado debe estar entre 1 y 6 y aparecer al final de la salida.",
      notRandom: "El número sale siempre igual. Muestra el resultado de <code>random.randint(1, 6)</code>.",
    },
    expert: {
      html: `
<p>Una <b>lista</b> reúne varios valores entre corchetes, separados por comas:
<code>premios = ["Helado", "Comodín", "Ronda extra", "Pausa"]</code>. Aprenderás más sobre las listas en
el capítulo 3. <code>random.choice(premios)</code> saca al azar un elemento de ella.</p>
<p><b>Reto extra:</b> Construye una ruleta de premios con al menos <b>cuatro</b> premios inventados por ti.</p>`,
      solution: py`
        import random
        premios = ["Nada 😅", "Un helado", "5 puntos", "Comodín", "¡El gran premio!"]
        print("Ganas:", random.choice(premios))
      `,
      feedback: {
        useChoice: "Usa <code>random.choice(premios)</code> para sacar un premio al azar.",
        fourPrizes: 'Tu lista necesita al menos cuatro premios: <code>["A", "B", "C", "D"]</code>.',
        notRandom: "El resultado sale siempre igual. Muestra lo que saca <code>random.choice(…)</code>.",
      },
    },
  },

  "s2-l4": {
    title: "Repite el ritmo",
    story: "Los altavoces del hangar vuelven a crepitar. Es hora del primer ritmo en años: ¡haz que se repita!",
    intro: `
<p>En lugar de copiar una línea cuatro veces, haces que se <b>repita</b>. Para eso está el
bucle <code>for</code>:</p>

<pre><code>for i in range(4):
    print("Bum - chas")</code></pre>

<p><code>range(4)</code> cuenta <code>0, 1, 2, 3</code>, o sea, cuatro vueltas. La variable
<code>i</code> es el contador de la vuelta actual. Aquí también hay <b>dos puntos</b> al final, y la parte
que se repite lleva <b>sangría</b>.</p>

<p><b>Tu ritmo se oye con el altavoz de la estación.</b> Para eso, trae <code>drum</code>
(batería) y <code>note</code> (notas) del módulo <code>station</code>:</p>

<pre><code>from station import drum, note

for i in range(4):
    drum("kick")
    drum("snare")
note("do5", 2)</code></pre>

<p>Qué sonidos hay lo tienes en el código inicial. En <code>note</code>, el número después de la coma
es la duración en tiempos.</p>`,
    taskHtml:
      "Crea un <b>ritmo</b> con un <b>bucle <code>for</code></b> que se repita <b>al menos tres veces</b>: que se oiga con <code>drum()</code> o <code>note()</code>, o como texto con <code>print()</code>. La instrucción aparece una sola vez en el código: el bucle se encarga de repetirla.",
    hints: [
      '<code>for i in range(4):</code> y debajo, con sangría, <code>drum("kick")</code> o <code>print(…)</code>.',
      "Para el sonido, arriba del todo va <code>from station import drum, note</code>; eso ya está escrito.",
    ],
    starterCode: py`
      from station import drum, note

      # Batería: "kick", "snare", "hihat", "clap", "tom"
      # Notas: "do4", "re4", "mi4"… o también "C4", "D4", "E4"…
      # Crea tu ritmo con un bucle for
      drum("kick")
    `,
    solution: py`
      from station import drum, note

      for i in range(4):
          drum("kick")
          drum("hihat")
          drum("snare")
          drum("hihat")
      note("do5", 2)
    `,
    feedback: {
      useRange: "Usa <code>range(…)</code>, por ejemplo <code>for i in range(4):</code>.",
      printInLoop:
        "La instrucción (<code>drum</code>, <code>note</code> o <code>print</code>) tiene que ir <b>con sangría</b> debajo de la línea del <code>for</code> para que se repita.",
      threeTimes: "Tu ritmo debe sonar al menos tres veces (o dar al menos tres líneas). Pon un número más alto en <code>range(…)</code>.",
    },
    expert: {
      html: `
<p>El contador <code>i</code> es muy útil: con él puedes numerar lo que muestras.
<code>range(1, 6)</code> cuenta del 1 al 5.</p>
<p><b>Reto extra:</b> Muestra con un bucle desde «Ronda 1» hasta «Ronda 5».</p>`,
      solution: py`
        for i in range(1, 6):
            print(f"Ronda {i}")
      `,
      feedback: {
        numbered: 'Las líneas deben ir numeradas del 1 al 5: <code>print(f"Ronda {i}")</code> con <code>range(1, 6)</code>.',
      },
    },
  },

  "s2-l5": {
    title: "Dibuja patrones",
    story: "Las luces de señal del portón del hangar deberían mostrar un patrón que crece. Ahora mismo todas las filas brillan igual, y eso se puede mejorar.",
    intro: `
<p>Con <code>*</code> no solo puedes calcular: también puedes <b>multiplicar</b> texto.
<code>"ab" * 3</code> da <code>"ababab"</code>. Si lo juntas con un bucle y el contador
<code>i</code>, salen patrones que crecen.</p>

<pre><code>for i in range(1, 4):
    print("#" * i)</code></pre>

<p><code>range(1, 4)</code> cuenta del 1 al 3. En la primera vuelta <code>i</code> vale 1,
después 2 y después 3, y esa misma cantidad de caracteres aparece en la línea.</p>`,
    taskHtml:
      "El patrón de abajo todavía es aburrido: todas las líneas miden lo mismo. Cambia el programa para que cada línea sea <b>más larga que la anterior</b>. Puedes elegir el símbolo que quieras.",
    hints: [
      '<code>"#" * 3</code> da <code>###</code>. Entonces, ¿qué dará <code>"#" * i</code>?',
      'Cambia el 3 fijo por el contador: <code>print("⭐" * i)</code>',
    ],
    starterCode: py`
      # El patrón aún es aburrido: todas las líneas miden lo mismo.
      for i in range(1, 6):
          print("⭐" * 3)
    `,
    solution: py`
      for i in range(1, 6):
          print("⭐" * i)
    `,
    feedback: { grow: 'Las líneas todavía miden lo mismo. Haz que la longitud crezca con el contador: <code>"⭐" * i</code>.' },
    expert: {
      html: `
<p>Las luces de señal de verdad están en la <b>pantalla de la estación</b>: 16 por 16 luces.
<code>pixel(x, y, color)</code> enciende una de ellas. <code>x</code> cuenta desde la izquierda (0 a 15),
<code>y</code> desde arriba (0 a 15).</p>

<pre><code>from station import pixel

for i in range(4):
    pixel(i, 0, "amarillo")</code></pre>

<p>Aquí el contador <code>i</code> va pasando de luz en luz.</p>
<p><b>Reto extra:</b> Haz que se encienda con un bucle una fila de al menos <b>8 luces de señal</b>.
Si te apetece, construye una escalera: <code>pixel(i, i, "amarillo")</code>.</p>`,
      solution: py`
        from station import pixel

        for i in range(16):
            pixel(i, 8, "amarillo")
      `,
      feedback: {
        pixelInLoop: "Llama a <code>pixel(…)</code> con sangría dentro del bucle y usa el contador <code>i</code> como coordenada.",
        eight: "Tienen que encenderse al menos 8 luces. Haz que el bucle dé más vueltas, por ejemplo con <code>range(8)</code>.",
      },
    },
  },

  "s2-l6": {
    title: "Mientras…",
    story: "El rover está listo en la rampa de salida. Solo falta la cuenta atrás.",
    intro: `
<p>El bucle <code>while</code> repite algo <b>mientras</b> se cumpla una condición. Es ideal
cuando no sabes de antemano cuántas veces hará falta.</p>

<pre><code>numero = 3
while numero &gt; 0:
    print(numero)
    numero = numero - 1
print("¡Ya!")</code></pre>

<p><b>Muy importante:</b> dentro del bucle tiene que cambiar algo que, en algún momento, haga que la
condición sea <code>False</code>. Aquí, <code>numero</code> se va haciendo más pequeño. Si eso no pasa,
el bucle sigue <i>para siempre</i>. No te preocupes: Codaluna se da cuenta y detiene tu programa
(o puedes pulsar <b>Detener</b>).</p>

<p>Por cierto, <code>numero = numero - 1</code> también se puede escribir más corto:
<code>numero -= 1</code>, y lo mismo con <code>numero += 1</code>. Las dos formas son correctas.</p>`,
    taskHtml:
      "Cuenta <b>hacia atrás del 10 al 1</b> con un bucle <code>while</code> y después muestra <code>¡Despegue! 🚀</code>.",
    hints: [
      "Un bucle <code>while</code> se repite mientras su condición sea verdadera. ¿Qué condición encaja con «el número todavía es mayor que 0»?",
      "Dentro del bucle pasan dos cosas: mostrar el número y después hacerlo 1 más pequeño. Después del bucle, sin sangría, va «¡Despegue!».",
      '<code>while numero &gt; 0:</code>, debajo con sangría <code>print(numero)</code> y <code>numero = numero - 1</code>, y abajo del todo, sin sangría, <code>print("¡Despegue! 🚀")</code>.',
    ],
    starterCode: py`
      numero = 10
      # Cuenta hacia atrás del 10 al 1 con un bucle while
      # y después muestra "¡Despegue! 🚀"
    `,
    solution: py`
      numero = 10
      while numero > 0:
          print(numero)
          numero = numero - 1
      print("¡Despegue! 🚀")
    `,
    feedback: {
      countdown: "La salida debe contar hacia atrás del 10 al 1, con un número por línea.",
      untilOne: "Tu cuenta atrás llega hasta 0, pero debe parar en 1. ¿Qué condición todavía se cumple con 1 y ya no con 0?",
      finalLine: "Después del bucle, muestra también «¡Despegue! 🚀», <b>sin</b> sangría, para que salga una sola vez.",
    },
    expert: {
      html: `
<p>En un bucle también puedes <b>ir acumulando</b> algo: una segunda variable crece en
cada vuelta.</p>
<p><b>Reto extra:</b> Calcula con un bucle <code>while</code> la suma de todos los números del 1 al 10
y muéstrala.</p>`,
      solution: py`
        numero = 1
        suma = 0
        while numero <= 10:
            suma = suma + numero
            numero = numero + 1
        print("Suma:", suma)
      `,
      feedback: {
        accumulate: "Necesitas dos variables que cambien: el contador y la suma (<code>suma = suma + numero</code>).",
        result55: "La suma del 1 al 10 es 55. ¿Llega tu bucle hasta el 10 incluido?",
      },
    },
  },

  "s2-boss2": {
    title: "Adivina el número",
    story: "El portón del hangar está protegido con un código numérico, y la cerradura solo dice «demasiado alto» o «demasiado bajo». ¡Crea el juego y descubre el código!",
    intro: `
<p>¡El gran clásico! Python piensa un número y tú intentas adivinarlo con las pistas
«demasiado alto» o «demasiado bajo» hasta que aciertes. Necesitas todo lo de este capítulo:
<code>random</code>, <code>int(input())</code>, <code>if</code>/<code>elif</code> y <code>while</code>.</p>

<p>El bucle <code>while numero != secreto:</code> se repite mientras tu número <b>no</b> sea el correcto.
Dentro todavía falta lo más importante: las pistas.</p>

<p>Recuerda: <code>elif</code> significa «si no, si». Python solo lo comprueba si la condición anterior
era falsa. Aquí necesitas dos comparaciones: si el número es mayor que el secreto, sale «demasiado
alto»; si es menor, sale «demasiado bajo». Si es igual, no sale ninguna pista. Las dos comparaciones
van <b>dentro</b> del bucle, y sus líneas de <code>print</code> llevan una sangría más.</p>`,
    taskHtml:
      "Completa el juego: dentro del bucle debe mostrarse <b>«demasiado alto»</b> o <b>«demasiado bajo»</b>, según el número que escribas. Si aciertas, no sale ninguna pista. ¡Después pruébalo tú!",
    hints: [
      "Un número puede ser demasiado alto, demasiado bajo o justo el correcto. Solo necesitas una pista para los dos primeros casos. ¿Por qué estaría mal usar <code>else</code> para la segunda pista?",
      "Debajo de la línea del <code>input</code>, con sangría dentro del bucle: primero <code>if</code> para «demasiado alto» y después <code>elif</code> para «demasiado bajo».",
      '<code>if numero &gt; secreto:</code> con <code>print("demasiado alto")</code> debajo, y después <code>elif numero &lt; secreto:</code> con <code>print("demasiado bajo")</code>. Las dos líneas de <code>print</code> llevan una sangría más.',
    ],
    starterCode: py`
      import random
      secreto = random.randint(1, 20)
      numero = 0   # 0 nunca es el número secreto, así el bucle arranca

      while numero != secreto:
          numero = int(input("Tu número (1-20): "))
          # Da aquí una pista: ¿demasiado alto o demasiado bajo?

      print("¡Acertaste! 🎉")
    `,
    solution: py`
      import random
      secreto = random.randint(1, 20)
      numero = 0

      while numero != secreto:
          numero = int(input("Tu número (1-20): "))
          if numero > secreto:
              print("demasiado alto")
          elif numero < secreto:
              print("demasiado bajo")

      print("¡Acertaste! 🎉")
    `,
    feedback: {
      tooHigh: "Si el número es demasiado grande, todavía no aparece ninguna pista. Compruébalo con <code>if numero &gt; secreto:</code>.",
      tooLow: "Si el número es demasiado pequeño, todavía no aparece ninguna pista. Compruébalo con <code>elif numero &lt; secreto:</code>.",
      highLow: "Con números demasiado altos y demasiado bajos aparece la misma pista. Muestra pistas diferentes.",
      winNoHint:
        "Si aciertas, no debe salir «demasiado alto» ni «demasiado bajo». Usa <code>elif numero &lt; secreto:</code> en lugar de <code>else:</code>.",
    },
    expert: {
      html: `
<p><b>Reto extra:</b> Cuenta los intentos y muestra al final cuántos fueron, por ejemplo
«¡Acertaste! Intentos: 3». Truco: antes del bucle crea <code>intentos = 0</code> y aumenta
el valor en cada intento.</p>`,
      solution: py`
        import random
        secreto = random.randint(1, 20)
        numero = 0
        intentos = 0

        while numero != secreto:
            numero = int(input("Tu número (1-20): "))
            intentos = intentos + 1
            if numero > secreto:
                print("demasiado alto")
            elif numero < secreto:
                print("demasiado bajo")

        print(f"¡Acertaste! Intentos: {intentos} 🎉")
      `,
      feedback: {
        counter: "Aumenta un contador dentro del bucle: <code>intentos = intentos + 1</code>.",
        count3: "Después de probar 12, 3 y 7, al final deberían salir 3 intentos. ¿Cuentas cada intento exactamente una vez?",
        count1: "Si aciertas a la primera, necesitas 1 intento. ¿Empieza tu contador en 0?",
      },
    },
  },

  // ================================================================== CAPÍTULO 3
  "s3-l1": {
    title: "Listas: tu colección",
    story: "En el laboratorio todo está revuelto. Empieza con una lista: muestras, música para el turno de noche, lo que quieras.",
    intro: `
<p>Una <b>lista</b> guarda muchos valores juntos en una sola variable: una playlist,
un equipo, las cosas que llevas de viaje. La escribes entre corchetes <code>[ ]</code>, con los elementos
separados por comas.</p>

<pre><code>playlist = ["Canción A", "Canción B", "Canción C"]
print(playlist)
print(playlist[0])   # el primer elemento</code></pre>

<p>A cada elemento llegas por su <b>posición</b>, ¡y se empieza a contar desde <code>0</code>!
<code>playlist[0]</code> es el primer elemento y <code>playlist[1]</code>, el segundo.</p>`,
    taskHtml:
      "Crea una <b>lista</b> (una playlist, un equipo, tus comidas favoritas…) con al menos 3 elementos. Muestra la lista entera y después el <b>primer</b> elemento por separado.",
    hints: [
      'Corchetes y elementos separados por comas: <code>comidas = ["pizza", "tacos", "sushi"]</code>',
      "El primer elemento lo obtienes con <code>comidas[0]</code>.",
    ],
    starterCode: py`
      # Crea una lista con al menos 3 cosas
      # Muestra la lista y después el primer elemento
    `,
    solution: py`
      playlist = ["Canción A", "Canción B", "Canción C"]
      print(playlist)
      print(playlist[0])
    `,
    feedback: {
      printList: "Muestra la lista completa con <code>print(…)</code>.",
      printFirst: "Después, muestra el primer elemento en una línea aparte. Las posiciones empiezan en 0: <code>lista[0]</code>.",
    },
    expert: {
      html: `
<p><code>len(lista)</code> te dice cuántos elementos tiene una lista. Y con
<code>lista[-1]</code> cuentas desde el final: ese es el último elemento.</p>
<p><b>Reto extra:</b> Muestra cuántos elementos tiene tu lista y su último elemento usando <code>[-1]</code>.</p>`,
      solution: py`
        playlist = ["Canción A", "Canción B", "Canción C"]
        print("Cantidad:", len(playlist))
        print("Última:", playlist[-1])
      `,
      feedback: {
        useLen: "Usa <code>len(lista)</code> para saber la cantidad.",
        useNeg: "El último elemento lo obtienes con <code>lista[-1]</code>.",
        printBoth: "Muestra la cantidad y el último elemento.",
      },
    },
  },

  "s3-l2": {
    title: "Cambiar listas",
    story: "Han llegado provisiones nuevas. Añádelas a la lista y ordena el caos.",
    intro: `
<p>Las listas se pueden cambiar después de crearlas. Con un punto usas <b>métodos</b>: pequeños
comandos que pertenecen a la lista.</p>

<pre><code>equipo = ["Yara", "Noah"]
equipo.append("Lena")   # añadir al final
equipo.sort()           # ordenar alfabéticamente
print(equipo)</code></pre>

<p><code>.append(x)</code> añade <code>x</code> al final y <code>.sort()</code> ordena la
lista. Estos métodos cambian la lista directamente; por eso, delante del punto va el nombre de la lista.</p>`,
    taskHtml:
      "Añade a la lista al menos un nombre con <code>.append(…)</code>, después <b>ordénala</b> con <code>.sort()</code> y muéstrala.",
    hints: ['Añadir: <code>equipo.append("Nombre")</code>', "Ordenar: <code>equipo.sort()</code>, y después <code>print(equipo)</code>"],
    starterCode: py`
      equipo = ["Yara", "Noah"]
      # Añade a alguien, ordena la lista y muéstrala
    `,
    solution: py`
      equipo = ["Yara", "Noah"]
      equipo.append("Lena")
      equipo.sort()
      print(equipo)
    `,
    feedback: {
      useAppend: 'Añade a alguien con <code>equipo.append("Nombre")</code>.',
      useSort: "Ordena la lista con <code>equipo.sort()</code>.",
      sortNone:
        "Ahí pone <code>None</code>: <code>equipo.sort()</code> ordena la lista directamente y no devuelve nada. Escribe solo <code>equipo.sort()</code>, no <code>equipo = equipo.sort()</code>.",
      threeNames: "Al final, la lista debe tener al menos 3 nombres.",
      sorted: "Muestra la lista <b>ordenada</b>. ¿Llamas a <code>.sort()</code> <b>después</b> de añadir y antes del <code>print</code>?",
    },
    expert: {
      html: `
<p>Más métodos: <code>.remove("x")</code> quita un elemento y <code>.reverse()</code>
invierte el orden.</p>
<p><b>Reto extra:</b> Quita un nombre del equipo, invierte el orden y muestra el resultado.</p>`,
      solution: py`
        equipo = ["Yara", "Noah", "Lena"]
        equipo.remove("Noah")
        equipo.reverse()
        print(equipo)
      `,
      feedback: {
        useRemove: 'Quita a alguien con <code>equipo.remove("Nombre")</code>.',
        useReverse: "Invierte la lista con <code>equipo.reverse()</code>.",
      },
    },
  },

  "s3-l3": {
    title: "Para cada cosa…",
    story: "Tengo que revisar cada elemento de la lista, uno tras otro. Con un bucle, eso se hace en segundos.",
    intro: `
<p>Con <code>for … in lista</code> recorres <b>cada elemento</b> uno tras otro, sin
tener que contar posiciones:</p>

<pre><code>canciones = ["A", "B", "C"]
for cancion in canciones:
    print("Ahora suena:", cancion)</code></pre>

<p>En cada vuelta, <code>cancion</code> es el siguiente elemento. Ese nombre lo eliges tú:
<code>for x in canciones</code> funcionaría igual, pero un nombre que diga algo se lee mejor.</p>`,
    taskHtml:
      "Recorre la lista con un bucle <code>for</code> y muestra <b>cada elemento en su propia línea</b>. Si quieres, pon un texto delante, por ejemplo «Ahora suena: …». Cuando funcione, añade una cuarta canción a la lista. ¿Hay que cambiar el bucle para eso? Pruébalo.",
    hints: ["<code>for cancion in canciones:</code>", "Debajo, con sangría: <code>print(cancion)</code>"],
    starterCode: py`
      canciones = ["Intro", "Beat 1", "Final"]
      # Muestra cada canción por separado
    `,
    solution: py`
      canciones = ["Intro", "Beat 1", "Final"]
      for cancion in canciones:
          print("Ahora suena:", cancion)
    `,
    feedback: {
      loopOverList: "Haz que el bucle recorra directamente la lista: <code>for cancion in canciones:</code>",
      printInLoop: "El <code>print(…)</code> va dentro del bucle, con sangría.",
      eachItem: "Cada elemento de la lista debe aparecer en la salida, uno por línea.",
    },
    expert: {
      html: `
<p>Si tu lista contiene números, puedes calcular una <b>suma</b> dentro del bucle.</p>
<p><b>Reto extra:</b> Suma con un bucle todos los goles de la lista <code>goles = [2, 1, 3, 0, 2]</code>
(sin usar <code>sum()</code>) y muestra el total.</p>`,
      solution: py`
        goles = [2, 1, 3, 0, 2]
        suma = 0
        for g in goles:
            suma = suma + g
        print("Goles en total:", suma)
      `,
      feedback: {
        accumulate: "Antes del bucle, crea <code>suma = 0</code>, y dentro del bucle súmale cada gol.",
        result8: "En total son 8 goles.",
      },
    },
  },

  "s3-l4": {
    title: "Crea tus propios comandos",
    story: "Cada día llegan visitantes a la estación, y yo saludo a cada uno por separado. Constrúyeme un comando que se encargue de eso.",
    intro: `
<p>Una <b>función</b> es un comando propio que construyes una vez y puedes usar tantas veces como quieras.
La defines con <code>def</code>; entre los paréntesis van los <b>parámetros</b>, es decir, los valores
que recibe la función cuando la llamas.</p>

<pre><code>def animar(palabra):
    print(f"¡{palabra}! ¡{palabra}! ¡{palabra}!")

animar("Hurra")
animar("Python")</code></pre>

<p>El bloque con sangría es el «plano de construcción». Solo se ejecuta cuando <b>llamas</b> a la
función, con el valor que le pasas. Así te ahorras repetir código.</p>

<p>En el código inicial ya está el plano, pero todavía sin contenido. <code>pass</code> es un marcador
de posición y significa «aquí todavía no pasa nada». Sustitúyelo por tu propio código.</p>

<p>Con comandos propios, ahí fuera puedo incluso girar a la derecha. Pruébalo en la misión
exterior «Hacia la derecha».</p>`,
    taskHtml:
      "Completa la función <code>saludar(nombre)</code>: debe mostrar un saludo en el que aparezca el nombre. Después llámala con <b>dos nombres distintos</b>.",
    hints: [
      "Sustituye <code>pass</code> por un <code>print(…)</code> con sangría en el que aparezca <code>nombre</code>, por ejemplo con un f-string.",
      'Dentro de la función: <code>    print(f"¡Hola, {nombre}! 👋")</code>. Debajo, sin sangría, dos llamadas: <code>saludar("Mia")</code> y otra con un nombre distinto.',
    ],
    starterCode: py`
      def saludar(nombre):
          # Muestra aquí un saludo con el nombre
          pass

      # Llama a la función con dos nombres distintos
    `,
    solution: py`
      def saludar(nombre):
          print(f"¡Hola, {nombre}! 👋")

      saludar("Mia")
      saludar("Mateo")
    `,
    feedback: {
      twoCalls: 'Llama a la función dos veces, cada vez en su propia línea: <code>saludar("Mia")</code>.',
      useName:
        'Tu función debe mostrar el nombre que recibe. Sustituye <code>pass</code> por un <code>print</code> con <code>nombre</code>, por ejemplo <code>print(f"¡Hola, {nombre}!")</code>.',
      returnNotPrint: "Tu función prepara el saludo, pero lo devuelve con <code>return</code>. Aquí tiene que <b>mostrarlo</b> ella misma: usa <code>print(…)</code> en lugar de <code>return</code>. Para qué sirve <code>return</code> lo verás en la próxima lección.",
      differentNames: "Usa dos nombres <b>distintos</b>.",
    },
    expert: {
      html: `
<p>Una función puede tener <b>varios parámetros</b>, separados por comas.</p>
<p><b>Reto extra:</b> Construye <code>saludar(nombre, momento)</code> para que salga, por ejemplo,
«¡Buenas tardes, Mia!», y llámala dos veces.</p>`,
      solution: py`
        def saludar(nombre, momento):
            print(f"¡Buenas {momento}, {nombre}!")

        saludar("Mia", "tardes")
        saludar("Leo", "noches")
      `,
      feedback: {
        twoParams: "Dale dos parámetros a la función: <code>def saludar(nombre, momento):</code>",
        twoCalls: "Llama a la función dos veces.",
        useBoth: "Los dos parámetros deben aparecer en el saludo.",
      },
    },
  },

  "s3-l5": {
    title: "Devolver un resultado",
    story: "Los medidores dan tres valores, pero falta el promedio. Crea una función que lo devuelva, sean cuales sean los números.",
    intro: `
<p>Las funciones pueden <b>devolver</b> un resultado con <code>return</code>. La diferencia
con <code>print</code> es esta: <code>print</code> solo <i>muestra</i> algo, mientras que <code>return</code>
<i>entrega</i> un valor con el que puedes seguir calculando.</p>

<pre><code>def doble(x):
    return x * 2

resultado = doble(5)
print(resultado)   # 10</code></pre>

<p>Después de <code>return</code>, la función termina y devuelve el valor al lugar desde donde
la llamaste. Ese valor lo puedes guardar, mostrar o seguir usando.</p>

<p>Una función también puede recibir <b>varios valores</b>. Entonces los parámetros van entre los
paréntesis, separados por comas: <code>def promedio(a, b, c):</code>. Al llamarla con
<code>promedio(2, 4, 6)</code>, <code>a</code> recibe el primer valor, <code>b</code> el segundo y
<code>c</code> el tercero.</p>`,
    taskHtml:
      "Completa <code>promedio</code> para que la función devuelva el <b>promedio</b> de los tres números. Para 2, 4 y 6 sale <b>4.0</b>, y con cualquier otro número también tiene que ser correcto.",
    hints: [
      "Suma entre cantidad: <code>(a + b + c) / 3</code>. ¡Los paréntesis son importantes!",
      "Devuélvelo con <code>return</code>, no con <code>print</code>.",
    ],
    starterCode: py`
      def promedio(a, b, c):
          # Devuelve el promedio de los tres números
          return 0

      print(promedio(2, 4, 6))
    `,
    solution: py`
      def promedio(a, b, c):
          return (a + b + c) / 3

      print(promedio(2, 4, 6))
    `,
    feedback: {
      returnsNothing: "Tu función todavía no devuelve nada. Usa <code>return</code> en lugar de <code>print</code> dentro de la función.",
      wrongValues:
        "Con otros números el resultado todavía no es correcto. ¿Calculas con <code>a</code>, <code>b</code> y <code>c</code>? Ojo con los paréntesis: <code>(a + b + c) / 3</code>.",
      printResult: "Muestra el resultado para 2, 4 y 6: <code>print(promedio(2, 4, 6))</code>.",
    },
    expert: {
      html: `
<p><b>Reto extra:</b> Escribe <code>puntos(victorias, empates)</code>, que <b>devuelva</b> los puntos
de un equipo de fútbol (victoria = 3 puntos, empate = 1 punto), y úsala para comparar dos equipos.</p>`,
      solution: py`
        def puntos(victorias, empates):
            return victorias * 3 + empates

        print("Equipo A:", puntos(5, 3))
        print("Equipo B:", puntos(7, 1))
      `,
      feedback: {
        wrongValues: "Los puntos todavía no cuadran. Una victoria vale 3 y un empate, 1: <code>victorias * 3 + empates</code>.",
      },
    },
  },

  "s3-l6": {
    title: "Diccionarios: clave y valor",
    story: "Cada miembro de la tripulación tiene una ficha de equipo con nombres y valores. Completa la tuya.",
    intro: `
<p>Un <b>diccionario</b> guarda pares de <b>clave</b> y <b>valor</b>, como un diccionario
de verdad (palabra → significado) o la ficha de un personaje. Se escribe con llaves <code>{ }</code>,
con dos puntos entre la clave y el valor, y con comas entre los pares:</p>

<pre><code>personaje = {"nombre": "Ada", "nivel": 3}
print(personaje["nombre"])   # Ada
print(personaje["nivel"])    # 3</code></pre>

<p>A diferencia de las listas (donde accedes por la <b>posición</b>), aquí usas la <b>clave</b>:
<code>personaje["nombre"]</code>. Es genial para agrupar información que va junta.</p>`,
    taskHtml:
      "Amplía el diccionario a al menos <b>tres</b> pares (por ejemplo, con una herramienta, una mascota o un color) y muestra <b>dos valores</b> usando su clave.",
    hints: [
      'Un par más: <code>personaje = {"nombre": "Ada", "nivel": 3, "color": "lila"}</code>',
      'Acceso por la clave: <code>print(personaje["color"])</code>',
    ],
    starterCode: py`
      personaje = {"nombre": "Ada", "nivel": 3}
      # Añade un tercer par y muestra dos valores
    `,
    solution: py`
      personaje = {"nombre": "Ada", "nivel": 3, "color": "lila"}
      print(personaje["nombre"])
      print(personaje["color"])
    `,
    feedback: {
      accessByKey: 'Obtén dos valores usando su clave: <code>personaje["nombre"]</code>.',
      printValues: "Muestra al menos dos valores del diccionario.",
    },
    expert: {
      html: `
<p>Los pares nuevos se añaden así: <code>personaje["puntos"] = 100</code>. Y con
<code>for clave in personaje:</code> recorres todas las claves.</p>
<p><b>Reto extra:</b> Añade un par nuevo y después muestra todos los pares con un bucle.</p>`,
      solution: py`
        personaje = {"nombre": "Ada", "nivel": 3}
        personaje["puntos"] = 100
        for clave in personaje:
            print(clave, "=", personaje[clave])
      `,
      feedback: {
        addKey: 'Añade un par: <code>personaje["puntos"] = 100</code>.',
        loopDict: "Recorre todas las claves con <code>for clave in personaje:</code>.",
      },
    },
  },

  "s3-boss3": {
    title: "Tu miniquiz",
    story: "La IA de a bordo solo deja entrar al laboratorio a quien supera su quiz. ¡Cambia los papeles: ahora el quiz lo creas tú!",
    intro: `
<p>Construye un <b>quiz</b> sobre el tema que tú elijas (animales, música, deporte, el espacio…). Esta vez
necesitas todo lo de este capítulo: las preguntas están como <b>tarjetas</b> en una lista, y cada tarjeta
es un diccionario con pregunta y respuesta. Un bucle hace cada pregunta, y tu propia función comprueba
la respuesta.</p>

<pre><code>def es_grande(numero):
    if numero &gt; 100:
        return 1
    else:
        return 0

print(es_grande(250))   # 1
print(es_grande(7))     # 0</code></pre>

<p>El bucle del código inicial ya está terminado. Hace cada pregunta y va sumando lo que devuelve
<code>comprobar</code>: 1 si la respuesta es correcta y 0 si es falsa. <code>len(tarjetas)</code> cuenta
las tarjetas de la lista.</p>`,
    taskHtml:
      "Completa la función <code>comprobar(respuesta, correcta)</code>: debe devolver <b>1</b> si la respuesta es correcta y <b>0</b> si no lo es. Además, añade <b>al menos dos tarjetas propias</b> a la lista para que tu quiz tenga tres preguntas.",
    hints: [
      "Empieza por la función. Recibe la respuesta y la solución correcta. ¿Cuándo es correcta la respuesta?",
      'En <code>comprobar</code>: <code>if respuesta == correcta:</code> con <code>return 1</code>, y si no, <code>return 0</code>. Una tarjeta nueva tiene este aspecto: <code>{"pregunta": "¿Cuál es el planeta rojo? ", "respuesta": "marte"},</code>',
      "<code>def comprobar(respuesta, correcta):</code>, debajo con sangría <code>if respuesta == correcta:</code> con <code>return 1</code> y <code>else:</code> con <code>return 0</code>. Las tarjetas van entre los corchetes, cada una con una coma detrás.",
    ],
    starterCode: py`
      def comprobar(respuesta, correcta):
          # Devuelve 1 si la respuesta es correcta y 0 si no lo es
          return 0

      tarjetas = [
          {"pregunta": "¿Cuántas patas tiene una araña? ", "respuesta": "8"},
          # Añade aquí al menos dos tarjetas propias
      ]

      puntos = 0
      for tarjeta in tarjetas:
          respuesta = input(tarjeta["pregunta"])
          puntos = puntos + comprobar(respuesta, tarjeta["respuesta"])

      print("Puntos:", puntos, "de", len(tarjetas))
    `,
    solution: py`
      def comprobar(respuesta, correcta):
          if respuesta == correcta:
              print("¡Correcto!")
              return 1
          else:
              print("Lo siento, la respuesta correcta es:", correcta)
              return 0

      tarjetas = [
          {"pregunta": "¿Cuántas patas tiene una araña? ", "respuesta": "8"},
          {"pregunta": "¿Cuál es la capital de Italia? ", "respuesta": "roma"},
          {"pregunta": "¿Qué planeta se conoce como el planeta rojo? ", "respuesta": "marte"},
      ]

      puntos = 0
      for tarjeta in tarjetas:
          respuesta = input(tarjeta["pregunta"])
          puntos = puntos + comprobar(respuesta, tarjeta["respuesta"])

      print("Puntos:", puntos, "de", len(tarjetas))
    `,
    feedback: {
      threeCards: 'Añade a la lista <code>tarjetas</code> al menos dos tarjetas propias, cada una con <code>"pregunta"</code> y <code>"respuesta"</code>.',
      returnOne: "Si la respuesta es correcta, <code>comprobar</code> debe devolver 1. Compara <code>respuesta</code> con <code>correcta</code> y escribe <code>return 1</code>.",
      returnZero: "Si la respuesta es falsa, <code>comprobar</code> debe devolver 0: <code>else:</code> con <code>return 0</code>.",
      scoreAtEnd: 'Muestra la puntuación al final del todo, por ejemplo <code>print("Puntos:", puntos)</code>.',
    },
    expert: {
      html: `
<p><code>respuesta.lower()</code> convierte todas las letras en minúsculas. Así, «Roma» cuenta igual que
«roma» o «ROMA».</p>
<p><b>Reto extra:</b> Haz que <code>comprobar</code> no tenga en cuenta las mayúsculas y minúsculas:
<code>comprobar("ROMA", "roma")</code> debe dar 1.</p>`,
      solution: py`
        def comprobar(respuesta, correcta):
            if respuesta.lower() == correcta.lower():
                print("¡Correcto!")
                return 1
            else:
                print("Lo siento, la respuesta correcta es:", correcta)
                return 0

        tarjetas = [
            {"pregunta": "¿Cuántas patas tiene una araña? ", "respuesta": "8"},
            {"pregunta": "¿Cuál es la capital de Italia? ", "respuesta": "Roma"},
            {"pregunta": "¿Qué planeta se conoce como el planeta rojo? ", "respuesta": "Marte"},
        ]

        puntos = 0
        for tarjeta in tarjetas:
            respuesta = input(tarjeta["pregunta"])
            puntos = puntos + comprobar(respuesta, tarjeta["respuesta"])

        print("Puntos:", puntos, "de", len(tarjetas))
      `,
      feedback: {
        useLower: "Pasa la respuesta a minúsculas antes de comparar: <code>respuesta.lower()</code>.",
        ignoreCase: '<code>comprobar("ROMA", "roma")</code> todavía no da 1. ¿Comparas <code>respuesta.lower()</code> con <code>correcta</code>?',
      },
    },
  },

  // ================================================================== CAPÍTULO 4
  "s4-l1": {
    title: "El motor del juego",
    story: "En la sala de control hay una vieja máquina recreativa de la tripulación. Le falta el corazón, el bucle de juego. Constrúyelo de nuevo.",
    intro: `
<p>Muchos juegos tienen un <b>bucle de juego</b>: mientras al personaje le queden vidas o energía,
la partida continúa. Es un bucle <code>while</code> alrededor de un valor que va cambiando.</p>

<pre><code>vidas = 3
while vidas &gt; 0:
    print("Vidas restantes:", vidas)
    vidas = vidas - 1
print("Game Over")</code></pre>

<p>El valor <code>vidas</code> es el <b>estado</b> del juego. Y con el azar se pone interesante:
si en cada ronda el daño es distinto, nadie sabe de antemano cuánto va a durar la partida.</p>`,
    taskHtml:
      "Construye el <b>bucle de juego</b>: mientras <code>energia</code> sea mayor que 0, el juego saca al azar un golpe de 1 a 6, se lo resta y muestra la ronda y la energía. Después aparece «Game Over».",
    hints: [
      "<code>while energia &gt; 0:</code> y todo lo que pasa en cada ronda va debajo, con sangría.",
      "Dentro del bucle: <code>golpe = random.randint(1, 6)</code> y después <code>energia = energia - golpe</code>.",
    ],
    starterCode: py`
      import random
      energia = 20
      ronda = 1
      # Bucle de juego: mientras energia sea mayor que 0…
      #   1. saca al azar un golpe de 1 a 6
      #   2. réstaselo a energia
      #   3. muestra la ronda y la energía
      #   4. aumenta ronda en 1
      print("Game Over")
    `,
    solution: py`
      import random
      energia = 20
      ronda = 1
      while energia > 0:
          golpe = random.randint(1, 6)
          energia = energia - golpe
          print(f"Ronda {ronda}: -{golpe} → Energía {energia}")
          ronda = ronda + 1
      print("Game Over")
    `,
    feedback: {
      randomInLoop: "Saca el golpe <b>dentro</b> del bucle con <code>random.randint(1, 6)</code>, para que cada ronda sea distinta.",
      rounds: "Muestra algo en cada ronda, por ejemplo la ronda y la energía.",
      gameOver: "Después del bucle siempre debe salir «Game Over», <b>sin</b> sangría.",
    },
    expert: {
      html: `
<p><b>Reto extra:</b> Después de la partida, muestra cuántas rondas duró, por ejemplo
«Sobreviviste 6 rondas». Cuidado: <code>ronda</code> empieza en 1 y aumenta después de cada ronda.
Entonces, ¿qué valor tiene <code>ronda</code> después de 4 rondas?</p>`,
      solution: py`
        import random
        energia = 20
        ronda = 1
        while energia > 0:
            golpe = random.randint(1, 6)
            energia = energia - golpe
            print(f"Ronda {ronda}: -{golpe} → Energía {energia}")
            ronda = ronda + 1
        print("Game Over")
        print(f"Sobreviviste {ronda - 1} rondas")
      `,
      feedback: {
        rounds: "Al final, muestra cuántas rondas fueron.",
        count4:
          "Con 20 de energía y siempre 5 de daño son exactamente 4 rondas. Recuerda: después de la última ronda, <code>ronda</code> ya va una por delante.",
        count20: "Con siempre 1 de daño son 20 rondas. ¿Cuentas cada ronda exactamente una vez?",
      },
    },
  },

  "s4-l2": {
    title: "Códigos secretos",
    story: "Ha llegado una señal desconocida, pero está cifrada. Desplaza cada letra y descubre qué dice.",
    intro: `
<p>¡Cifrar mensajes es divertido! En el <b>cifrado César</b> se desplaza cada letra un número
fijo de posiciones. Para eso necesitas dos herramientas: <code>ord()</code> convierte una letra en
su número, y <code>chr()</code> convierte un número otra vez en letra.</p>

<pre><code>print(ord("A"))   # 65
print(chr(66))    # B</code></pre>

<p>Si recorres cada letra y aumentas su número, sale un texto secreto.
Para descifrarlo, simplemente desplazas en la dirección contraria:</p>

<pre><code>secreto = ""
for letra in "HOLA":
    secreto = secreto + chr(ord(letra) + 1)
print(secreto)   # IPMB</code></pre>

<p>Un bucle <code>for</code> también puede recorrer un texto: entonces <code>letra</code> es, en cada
vuelta, la siguiente letra. <code>secreto</code> empieza como un texto vacío <code>""</code> y va
creciendo letra a letra.</p>`,
    taskHtml:
      "Descifra el mensaje secreto: desplaza cada letra <b>1 posición hacia atrás</b> con <code>ord()</code> y <code>chr()</code>. ¿Qué sale?",
    hints: [
      "<code>ord(letra)</code> da el número, <code>- 1</code> lo desplaza hacia atrás y <code>chr(…)</code> lo convierte otra vez en letra.",
      "<code>descifrado = descifrado + chr(ord(letra) - 1)</code>",
    ],
    starterCode: py`
      secreto = "QZUIPO"   # cada letra está desplazada 1 posición
      descifrado = ""
      for letra in secreto:
          # Desplaza cada letra 1 posición hacia atrás
          descifrado = descifrado + letra
      print(descifrado)
    `,
    solution: py`
      secreto = "QZUIPO"
      descifrado = ""
      for letra in secreto:
          descifrado = descifrado + chr(ord(letra) - 1)
      print(descifrado)
    `,
    feedback: {
      useOrdChr: "Usa <code>ord()</code> y <code>chr()</code> para desplazar cada letra.",
      decrypt: "Todavía no está descifrado. Desplaza 1 posición <b>hacia atrás</b>: <code>chr(ord(letra) - 1)</code>.",
    },
    expert: {
      html: `
<p>Los cifrados César de verdad suelen desplazar 3 posiciones. Pero ¿qué pasa con <code>"Z"</code> + 3?
Para que después de la Z se vuelva a empezar por la A, ayuda el <b>resto</b> de una división con
<code>%</code>: <code>27 % 26</code> da 1 y <code>28 % 26</code> da 2.</p>
<p>El truco en tres pasos: convertir la letra en un número del 0 al 25 (<code>ord(c) - 65</code>),
desplazarlo y mantenerlo dentro del alfabeto con <code>% 26</code>, y convertirlo otra vez en letra
(<code>+ 65</code> y después <code>chr</code>). Pruébalo primero con una sola letra:</p>
<pre><code>c = "Z"
numero = ord(c) - 65         # 25
nuevo = (numero + 3) % 26    # 2
print(chr(nuevo + 65))       # C</code></pre>
<p><b>Reto extra:</b> Escribe una función <code>cesar(texto, desplazamiento)</code> que desplace las letras
mayúsculas (también más allá de la Z) y deje todo lo demás, como los espacios, sin cambios. Con un
desplazamiento negativo, la función vuelve a descifrar.</p>`,
      solution: py`
        def cesar(texto, desplazamiento):
            resultado = ""
            for c in texto:
                if "A" <= c <= "Z":
                    resultado = resultado + chr((ord(c) - 65 + desplazamiento) % 26 + 65)
                else:
                    resultado = resultado + c
            return resultado

        secreto = cesar("HOLA MUNDO", 3)
        print(secreto)
        print(cesar(secreto, -3))
      `,
      feedback: {
        useMod: "Usa <code>% 26</code> para que después de la Z se vuelva a empezar por la A.",
        shift: 'La comprobación prueba, por ejemplo, <code>cesar("HALLO", 3)</code>: debería devolver <code>"KDOOR"</code>.',
        wrap: '<code>cesar("XYZ", 3)</code> debería dar <code>"ABC"</code>: después de la Z se vuelve a la A.',
        spaces: "Los espacios y los demás signos deben quedarse sin cambios.",
        decryptBack: "Con un desplazamiento negativo, la función debe volver a descifrar.",
      },
    },
  },

  "s4-l3": {
    title: "Dibujar con código",
    story: "La gran pantalla de la sala de control vuelve a funcionar… y está totalmente vacía. ¡Dibuja la primera imagen!",
    intro: `
<p>La estación tiene una <b>pantalla de 16 × 16 puntos de luz</b> (píxeles). Con
<code>pixel(x, y, color)</code> enciendes uno de ellos. <code>x</code> cuenta de izquierda
(0) a derecha (15), y <code>y</code>, de arriba (0) abajo (15).</p>

<pre><code>from station import pixel, fill

for x in range(16):
    pixel(x, 12, "turquesa")   # una línea a lo ancho de la pantalla
pixel(7, 4, "dorado")</code></pre>

<p>Puedes indicar los colores con su nombre, en español o en inglés (<code>"rojo"</code>,
<code>"red"</code>, <code>"azul"</code>, <code>"rosa"</code>…), o con un código de color como
<code>"#ff8800"</code>. <code>"negro"</code> vuelve a apagar un píxel, y
<code>fill(color)</code> pinta toda la pantalla de un color.</p>

<p>Con un bucle dibujas una línea entera. Cómo se rellenan superficies te lo enseña el reto extra.</p>`,
    taskHtml:
      "Dibuja una <b>imagen en la pantalla de la estación</b>: al menos <b>12 píxeles</b> en al menos <b>dos colores</b>, y usa para ello al menos <b>un bucle</b>. Un árbol, un cohete, una cara, tu logo favorito…",
    hints: [
      'Una línea se hace con un bucle: <code>for x in range(3, 13):</code> y debajo <code>pixel(x, 14, "verde")</code>.',
      "Para el segundo color, simplemente pon encima unos cuantos píxeles más de otro color.",
    ],
    starterCode: py`
      from station import pixel, fill

      # Dibuja tu imagen: pixel(x, y, "color")  (x e y van de 0 a 15)
      pixel(7, 7, "dorado")
    `,
    solution: py`
      from station import pixel

      # Tronco
      for y in range(10, 15):
          pixel(7, y, "marrón")
          pixel(8, y, "marrón")
      # Copa: cada bucle dibuja líneas horizontales
      for x in range(6, 10):
          pixel(x, 4, "verde")
      for x in range(5, 11):
          pixel(x, 5, "verde")
          pixel(x, 6, "verde")
      for x in range(4, 12):
          pixel(x, 7, "verde")
          pixel(x, 8, "verde")
          pixel(x, 9, "verde")
      # Manzanas
      pixel(6, 6, "rojo")
      pixel(9, 8, "rojo")
    `,
    feedback: {
      usePixel: 'Enciende píxeles con <code>pixel(x, y, "color")</code>; para eso, arriba del todo va <code>from station import pixel</code>.',
      useLoop: "Usa al menos un bucle, por ejemplo para una línea: <code>for x in range(16):</code>",
    },
    expert: {
      html: `
<p>Un bucle <b>dentro</b> de otro bucle rellena una superficie: para cada fila <code>y</code>, el bucle
de dentro recorre todas las columnas <code>x</code>.</p>
<pre><code>for y in range(2, 5):
    for x in range(3, 9):
        pixel(x, y, "azul")   # un rectángulo de 3 por 6 píxeles</code></pre>
<p>Quienes hacen pixel art también suelen dibujar sus imágenes como una <b>lista de textos</b>: cada
carácter es un píxel, y un diccionario indica qué color corresponde a cada carácter.</p>
<pre><code>imagen = [
    ".RR.RR.",
    "RRRRRRR",
    ".RRRRR.",
    "..RRR..",
    "...R...",
]
colores = {"R": "rojo"}</code></pre>
<p><b>Reto extra:</b> Dibuja una imagen de al menos <b>20 píxeles</b> con dos bucles
<b>anidados</b>, por ejemplo un rectángulo, un patrón o una imagen hecha con una lista de textos.</p>`,
      solution: py`
        from station import pixel

        imagen = [
            ".RR.RR.",
            "RRRRRRR",
            "RRRBRRR",
            ".RRRRR.",
            "..RRR..",
            "...R...",
        ]
        colores = {"R": "rojo", "B": "blanco"}

        for y in range(len(imagen)):
            for x in range(len(imagen[y])):
                caracter = imagen[y][x]
                if caracter in colores:
                    pixel(x + 4, y + 5, colores[caracter])
      `,
      feedback: { nested: "Pon un bucle <b>dentro</b> de otro: el de fuera recorre las filas y el de dentro, los caracteres de cada fila." },
    },
  },

  "s4-l4": {
    title: "Analizar datos reales",
    story: "Los sensores del invernadero de la estación han medido la temperatura durante seis días. Analiza los datos.",
    intro: `
<p>Programar ayuda a entender datos reales. Para listas de números hay herramientas
listas para usar: <code>max()</code> (el valor más grande), <code>min()</code> (el más pequeño),
<code>sum()</code> (la suma) y <code>len()</code> (la cantidad).</p>

<pre><code>temperaturas = [21, 25, 19, 28, 23, 24]
print("Temperatura más baja:", min(temperaturas))</code></pre>

<p>El <b>promedio</b> se obtiene con «suma entre cantidad», es decir, usando
<code>sum</code> y <code>len</code> juntos.</p>`,
    taskHtml:
      "Encuentra con <code>max()</code> la <b>temperatura más alta</b> y calcula el <b>promedio</b> de las temperaturas con <code>sum()</code> y <code>len()</code>. Muestra las dos cosas.",
    hints: ["<code>max(temperaturas)</code> te da el valor más grande.", "Promedio: <code>sum(temperaturas) / len(temperaturas)</code>"],
    starterCode: py`
      temperaturas = [21, 25, 19, 28, 23, 24]
      # Muestra la temperatura más alta y el promedio
    `,
    solution: py`
      temperaturas = [21, 25, 19, 28, 23, 24]
      print("Temperatura más alta:", max(temperaturas))
      print("Promedio:", sum(temperaturas) / len(temperaturas))
    `,
    feedback: {
      useMax: "Usa <code>max(temperaturas)</code> para la temperatura más alta.",
      useSumLen: "Calcula el promedio con <code>sum(temperaturas) / len(temperaturas)</code>.",
      max28: "La temperatura más alta fue de 28 grados: muéstrala.",
      average: "El promedio debería ser aproximadamente 23.33. ¿Divides la suma entre la cantidad?",
    },
    expert: {
      html: `
<p><b>Reto extra:</b> Redondea el promedio a un decimal con <code>round(valor, 1)</code>
y averigua con un bucle cuántos días hizo <b>más de 22 grados</b>.</p>`,
      solution: py`
        temperaturas = [21, 25, 19, 28, 23, 24]
        print("Promedio:", round(sum(temperaturas) / len(temperaturas), 1))
        calurosos = 0
        for t in temperaturas:
            if t > 22:
                calurosos = calurosos + 1
        print("Días calurosos:", calurosos)
      `,
      feedback: {
        useRound: "Redondea con <code>round(…, 1)</code>.",
        rounded: "Muestra también el promedio redondeado. Con un decimal son 23.3 grados.",
        countLoop: "Cuenta con un bucle <code>for</code> y un <code>if</code> cuántos valores son mayores que 22.",
        count4: "Hubo 4 días de más de 22 grados (25, 28, 23 y 24).",
      },
    },
  },

  "s4-l5": {
    title: "Encontrar errores (depurar)",
    story: "Un último glitch bloquea la sala de control: hay tres errores escondidos en el código. Arréglalos y la estación quedará libre.",
    intro: `
<p>Los profesionales cometen errores y los encuentran. A eso se le llama <b>depurar</b> (en inglés,
<i>debugging</i>). En el código de abajo hay exactamente <b>tres bugs</b>. Ejecútalo, lee la explicación
en la consola (¡te dice la línea!) y corrige los errores uno por uno. Después de cada arreglo puede
aparecer el siguiente error: es completamente normal.</p>

<p>Tropiezos típicos: faltan los dos puntos <code>:</code>, falta la sangría,
o se mezclan texto y número con <code>+</code> (eso se arregla con <code>str(…)</code>).</p>`,
    taskHtml:
      "Corrige los tres errores hasta que el programa funcione sin ningún mensaje de error. Al final, «¡Hurra!» debe aparecer tres veces.",
    hints: [
      "Dos errores están en la línea del <code>for</code> y en la de debajo: los dos puntos y la sangría.",
      "El tercero: convierte el número en texto antes de unirlo con <code>+</code>: <code>str(edad + 1)</code>.",
    ],
    starterCode: py`
      nombre = "Emma"
      edad = 13
      print("Hola, " + nombre)
      print("El año que viene tendrás " + (edad + 1) + " años")
      for i in range(3)
      print("¡Hurra!")
    `,
    solution: py`
      nombre = "Emma"
      edad = 13
      print("Hola, " + nombre)
      print("El año que viene tendrás " + str(edad + 1) + " años")
      for i in range(3):
          print("¡Hurra!")
    `,
    feedback: {
      keepLoop: "Deja el bucle donde está y arréglalo.",
      allLines: "Deben mostrarse todas las líneas: no borres comandos, corrígelos.",
      age: "En la salida debe aparecer cuántos años tendrá Emma el año que viene (14). Usa <code>str(edad + 1)</code>.",
      threeHurra: "«¡Hurra!» debe aparecer tres veces: la línea del <code>print</code> va dentro del bucle, con sangría.",
    },
    expert: {
      html: `
<p>Algunos errores se pueden prever, por ejemplo, cuando alguien escribe letras donde se espera
un número. Con <code>try:</code> y <code>except ValueError:</code> atrapas el error en lugar de
que el programa se detenga de golpe.</p>
<p><b>Reto extra:</b> Pregunta la edad con <code>int(input(…))</code>. Si es un número, muestra
la edad que tendrá la persona el año que viene; si son letras, muestra un mensaje amable.</p>`,
      solution: py`
        try:
            edad = int(input("¿Cuántos años tienes? "))
            print("El año que viene tendrás", edad + 1)
        except ValueError:
            print("Por favor, escribe un número entero.")
      `,
      feedback: {
        useTry: "Mete la conversión en un bloque <code>try:</code> y atrapa el error con <code>except ValueError:</code>.",
        useInput: "Pregunta la edad con <code>int(input(…))</code>.",
        friendly: "Si se escriben letras, debe aparecer un mensaje amable.",
        normalCase: "Si se escribe 11, el programa debe mostrar 12.",
      },
    },
  },

  "s4-boss4": {
    title: "Tu propio proyecto",
    story: "¡La estación Polaris vuelve a funcionar! Ahora solo falta tu propio módulo: algo que nunca ha existido.",
    intro: `
<p>La gran final: <b>¡crea algo tuyo!</b> Un juego, una historia, un quiz o una herramienta
útil. Usa lo que has aprendido: <code>input()</code>, <code>if</code>, bucles, listas,
diccionarios, funciones propias, <code>random</code>…</p>

<p>No tiene que ser perfecto: lo importante es que sea tuyo. Empieza con algo pequeño, pruébalo a menudo
y luego ve ampliándolo poco a poco. ¿No se te ocurre nada? En las pistas hay dos planos de construcción.</p>

<p>Con <b>Compartir</b>, encima del editor, obtienes un enlace a tu programa que puedes enviar.
¡Enséñaselo a alguien! Y cuando termines, te espera tu diploma. 🚀</p>`,
    taskHtml:
      "Crea tu propio programa que use al menos <b>tres piezas</b> del curso (<code>input()</code>, <code>if</code>, un bucle, una lista o un diccionario, una función propia, <code>random</code>, la pantalla o el altavoz de la estación) y que funcione sin errores. Piensa primero: ¿qué debe saber hacer la primera versión pequeña? Constrúyela y después amplíala.",
    hints: [
      "Elige <b>una</b> idea de los comentarios del código inicial. Escribe primero solo una línea que muestre algo y ejecútala. Después añade pieza por pieza.",
      "Plano del juego de dados: 1. <code>import random</code> y una lista con nombres · 2. un bucle <code>for</code> que recorra los nombres · 3. dentro del bucle, tirar el dado para cada uno y mostrar el resultado · 4. celebrar un seis con <code>if</code>.",
      "Plano del quiz: 1. una lista con tarjetas de preguntas, como en el miniquiz · 2. un bucle que recorra las tarjetas · 3. <code>input()</code> dentro del bucle · 4. contar puntos con <code>if</code> y mostrarlos al final.",
    ],
    starterCode: py`
      # 🌟 Tu proyecto. Algunas ideas:
      #  - una aventura de texto con decisiones (if/else)
      #  - un quiz sobre tu tema favorito
      #  - un juego de dados o un entrenador de cálculo mental
      #  - una herramienta útil (conversor, generador de ideas)
      #  - una imagen o una melodía con la estación
      # En las pistas encontrarás dos planos de construcción.

      print("Mi proyecto arranca…")
    `,
    solution: py`
      import random

      respuestas = ["¡Sí, seguro!", "Mejor no…", "Pregúntame más tarde", "¡Por supuesto!"]

      def oraculo():
          return random.choice(respuestas)

      print("🎲 Oráculo de la suerte 🎲")
      for ronda in range(3):
          pregunta = input("Hazme una pregunta de sí o no: ")
          if pregunta == "":
              print("¡Si no preguntas nada, no puedo responder!")
          else:
              print(oraculo())
    `,
    feedback: {
      blocks:
        "Tu programa solo usa {n} de las piezas. Añade alguna más, por ejemplo un bucle, una lista o una función propia.",
    },
  },

  // ================================================================== MISIONES EXTERIORES
  "d-1": {
    title: "Primera salida",
    story: "Fuera de la estación, el hielo brilla. Puedo salir volando, pero solo con tus comandos. ¡Llévame a la base de carga!",
    intro: `
<p>Aquí pilotas a Lumo directamente con Python. Los comandos de vuelo los traes con
<code>from drone import *</code>: el asterisco significa «todos los comandos».</p>

<pre><code>from drone import *

move()
move()</code></pre>

<p><code>move()</code> hace volar a Lumo una casilla hacia delante, en la dirección a la que apunta la flecha.
La meta es la <b>base de carga</b> ⚡. Si Lumo choca contra una pared, no pasa nada grave: aparece
un glitch y lo vuelves a intentar.</p>`,
    taskHtml: "Lleva a Lumo a la <b>base de carga</b> ⚡. ¡Cuenta las casillas!",
    hints: [
      "Cuenta las casillas de hielo que hay entre Lumo y la base de carga.",
      "Cada casilla necesita su propio <code>move()</code>.",
      "Son cinco casillas: cinco veces <code>move()</code>, una debajo de otra.",
    ],
    starterCode: py`
      from drone import *

      move()
    `,
    solution: py`
      from drone import *

      move()
      move()
      move()
      move()
      move()
    `,
  },

  "d-2": {
    title: "A la vuelta de la esquina",
    story: "La base de carga está detrás de una pared de hielo. Tengo que girar; por suerte, puedo girar sobre mí mismo.",
    intro: `
<p><code>turn_left()</code> hace girar a Lumo sobre sí mismo hacia la izquierda, un cuarto de vuelta. Un comando
para girar a la derecha no existe. ¿Se podrá llegar a la derecha de todos modos? Lo descubrirás más adelante.</p>

<pre><code>from drone import *

move()
turn_left()</code></pre>

<p>Pruébalo: Lumo vuela una casilla y después mira hacia arriba. Para llegar a la base de carga
tienes que combinar bien volar y girar.</p>`,
    taskHtml: "Haz volar a Lumo por la esquina hasta la base de carga ⚡.",
    hints: [
      "¿Dónde tiene que girar Lumo? Cuenta las casillas hasta la esquina y desde la esquina hasta la base de carga.",
      "Primero todo recto hasta la pared, después <code>turn_left()</code> y luego sigue con <code>move()</code>.",
      "Cuatro veces <code>move()</code>, una vez <code>turn_left()</code> y dos veces <code>move()</code>.",
    ],
    starterCode: py`
      from drone import *

      move()
    `,
    solution: py`
      from drone import *

      move()
      move()
      move()
      move()
      turn_left()
      move()
      move()
    `,
    expert: {
      html: "<p><b>Reto extra:</b> Al final, en la base de carga, Lumo debe mirar hacia la <b>izquierda</b> (hacia el oeste), para que la cámara tenga la base a la vista.</p>",
      solution: py`
        from drone import *

        move()
        move()
        move()
        move()
        turn_left()
        move()
        move()
        turn_left()
      `,
      feedback: { faceWest: "Lumo está en el sitio correcto, pero todavía no mira hacia la izquierda. Falta un giro." },
    },
  },

  "d-3": {
    title: "Recoger cristales",
    story: "Sobre el hielo hay cristales de energía. Cada uno ayuda a la estación: ayúdame a recogerlos por el camino.",
    intro: `
<p>Los cristales de hielo almacenan energía. <code>collect()</code> recoge el cristal de la casilla
en la que Lumo está en ese momento. Si ahí no hay ninguno, Lumo avisa de un glitch.</p>

<pre><code>from drone import *

move()
move()
collect()</code></pre>`,
    taskHtml: "Recoge <b>los dos cristales</b> y después vuela hasta la base de carga ⚡.",
    hints: [
      "Lumo solo puede recoger el cristal de la casilla en la que está.",
      "Vuela hasta la casilla del cristal y llama ahí a <code>collect()</code>.",
      "El primer cristal está dos casillas delante de Lumo, el segundo dos casillas más allá, y la base de carga, otras dos casillas detrás.",
    ],
    starterCode: py`
      from drone import *

      move()
      move()
    `,
    solution: py`
      from drone import *

      move()
      move()
      collect()
      move()
      move()
      collect()
      move()
      move()
    `,
  },

  "d-4": {
    title: "Pasillos largos",
    story: "Un estrecho canal de hielo lleva a la base de carga exterior. Es largo, y a mí no me gustan nada las listas de comandos largas.",
    intro: `
<p>¿13 casillas, 13 líneas de <code>move()</code>? Con un bucle <code>for</code> lo haces en
dos líneas:</p>

<pre><code>from drone import *

for i in range(4):
    move()</code></pre>

<p>Lumo repite todo lo que va con sangría debajo de la línea del <code>for</code>.</p>`,
    taskHtml: "El pasillo mide <b>13 casillas</b>. Lleva a Lumo a la base de carga ⚡ con un <b>bucle <code>for</code></b>.",
    hints: [
      "¿Qué comando se repite? Lo escribes una sola vez, con sangría, dentro del bucle.",
      "<code>for i in range(…):</code> y debajo, con sangría, <code>move()</code>.",
      "<code>range(13)</code> repite 13 veces.",
    ],
    starterCode: py`
      from drone import *

      # El pasillo mide 13 casillas
      move()
    `,
    solution: py`
      from drone import *

      for i in range(13):
          move()
    `,
    expert: {
      html: "<p><b>Reto extra:</b> Haz que Lumo transmita por radio el número de la casilla en cada paso: 1, 2, 3… hasta 13, cada número en su propia línea. Consejo: <code>i</code> empieza a contar en 0.</p>",
      solution: py`
        from drone import *

        for i in range(13):
            move()
            print("Casilla", i + 1)
      `,
      feedback: { count13: "Dentro del bucle, muestra en cada paso el número de la casilla, del 1 al 13. Como <code>i</code> empieza en 0: <code>print(i + 1)</code>." },
    },
  },

  "d-5": {
    title: "Distancia desconocida",
    story: "La tormenta de nieve mueve sin parar las placas de hielo. Nadie sabe a qué distancia está hoy la base de carga: tengo que darme cuenta yo solo por el camino.",
    intro: `
<p>Lumo tiene <b>sensores</b>. Responden preguntas con <code>True</code> o <code>False</code>.
<code>at_goal()</code> es <code>True</code> cuando Lumo está en la base de carga:</p>

<pre><code>from drone import *

print(at_goal())   # False: Lumo todavía está en el punto de partida</code></pre>

<p>Con <code>while</code>, Lumo repite algo <b>mientras</b> una condición sea verdadera. Y
<code>not</code> le da la vuelta a <code>True</code> y <code>False</code>: <code>not at_goal()</code>
significa «todavía no está en la meta».</p>`,
    taskHtml:
      "Aquí ves un recorrido posible. Además, tu programa se prueba en recorridos <b>más cortos y más largos</b> que no ves. Lleva a Lumo a la base de carga ⚡ con un <b>bucle <code>while</code></b> y <code>at_goal()</code>, sin contar las casillas.",
    hints: [
      "Lumo debe volar hasta llegar a la meta. ¿Qué sensor te dice si Lumo ya ha llegado?",
      "<code>while not at_goal():</code> significa «mientras Lumo todavía no esté en la meta».",
      "Debajo, con sangría, solo va <code>move()</code>.",
    ],
    starterCode: py`
      from drone import *

      # ¿A qué distancia está la base de carga? Lumo no lo sabe…
      move()
    `,
    solution: py`
      from drone import *

      while not at_goal():
          move()
    `,
    expert: {
      html: "<p><b>Reto extra:</b> Haz que Lumo <b>vaya contando</b> por el camino y que al final muestre cuántas casillas ha volado.</p>",
      solution: py`
        from drone import *

        casillas = 0
        while not at_goal():
            move()
            casillas = casillas + 1
        print("Casillas voladas:", casillas)
      `,
      feedback: { count: "Al final, muestra cuántas casillas ha volado Lumo. Cuenta dentro del bucle con <code>casillas = casillas + 1</code>." },
    },
  },

  "d-6": {
    title: "Rastro de cristales",
    story: "Después de la tormenta hay cristales repartidos por el recorrido, y cada vez en otro sitio. No quiero pasar ninguno por alto.",
    intro: `
<p>Con <code>if</code>, Lumo toma decisiones por el camino. <code>on_crystal()</code> es
<code>True</code> cuando debajo de Lumo hay un cristal:</p>

<pre><code>from drone import *

if on_crystal():
    collect()
print("¿Hay un cristal debajo de mí?", on_crystal())</code></pre>

<p>Si pones la decisión <b>dentro</b> de un bucle, Lumo revisa cada casilla por la que pasa.</p>`,
    taskHtml:
      "Recoge <b>todos</b> los cristales y vuela hasta la base de carga ⚡. En la comprobación, los cristales también están en otros sitios, así que tu programa debe revisar cada casilla.",
    hints: [
      "En cada casilla, Lumo se pregunta: ¿hay aquí un cristal? Si es así, lo recoge. Después sigue adelante.",
      "Dentro del bucle <code>while</code>: primero comprueba si hay un cristal y después avanza una casilla.",
      "<code>while not at_goal():</code>, debajo <code>if on_crystal():</code> con <code>collect()</code> y después <code>move()</code>.",
    ],
    starterCode: py`
      from drone import *

      while not at_goal():
          move()
    `,
    solution: py`
      from drone import *

      while not at_goal():
          if on_crystal():
              collect()
          move()
    `,
    expert: {
      html: "<p><b>Reto extra:</b> Cuenta los cristales y muestra al final cuántos ha recogido Lumo.</p>",
      solution: py`
        from drone import *

        cristales = 0
        while not at_goal():
            if on_crystal():
                collect()
                cristales = cristales + 1
            move()
        print("Cristales:", cristales)
      `,
      feedback: { count: "Al final, muestra el número de cristales recogidos. Cuenta justo después de <code>collect()</code>." },
    },
  },

  "d-8": {
    title: "Espiral",
    story: "Un pasillo se enrosca como una espiral hacia el interior de una vieja cueva de hielo. Cada cueva es distinta, así que tengo que decidir yo solo cuándo girar.",
    intro: `
<p><code>front_clear()</code> es <code>True</code> cuando delante de Lumo está libre. Con <code>if</code> y
<code>else</code>, Lumo vuelve a decidir en cada paso:</p>

<pre><code>from drone import *

if front_clear():
    move()
else:
    turn_left()</code></pre>`,
    taskHtml:
      "El pasillo se enrosca hacia dentro como una espiral. Deja que Lumo encuentre solo el camino hasta la base de carga ⚡ con <code>while</code>, <code>if</code> y <code>else</code>. Tu programa también se prueba en otra espiral que no ves.",
    hints: [
      "En cada paso, Lumo solo tiene que responder a una pregunta: ¿está libre delante?",
      "Mientras Lumo no esté en la meta: si delante está libre, Lumo sigue volando; si no, gira a la izquierda.",
      "<code>while not at_goal():</code>, dentro <code>if front_clear():</code> con <code>move()</code> y <code>else:</code> con <code>turn_left()</code>.",
    ],
    starterCode: py`
      from drone import *

      # Lumo debe decidir solo: ¿seguir volando o girar?
      move()
    `,
    solution: py`
      from drone import *

      while not at_goal():
          if front_clear():
              move()
          else:
              turn_left()
    `,
  },

  "d-7": {
    title: "Hacia la derecha",
    story: "Una escalera de bloques de hielo sube hacia la derecha. Pero yo solo sé girar a la izquierda… ¿o no?",
    intro: `
<p>¡Girar tres veces a la izquierda es lo mismo que girar una vez a la derecha! En lugar de escribir tres líneas
cada vez, te construyes un <b>comando propio</b>:</p>

<pre><code>from drone import *

def turn_right():
    turn_left()
    turn_left()
    turn_left()

turn_right()</code></pre>

<p>A partir de ahora, Python conoce <code>turn_right()</code> igual de bien que los comandos incorporados.
En el código inicial, dentro del comando todavía está el marcador de posición <code>pass</code>.
Sustitúyelo por tus tres comandos de giro.</p>`,
    taskHtml:
      "Construye el comando <code>turn_right()</code> con <code>def</code> y haz subir a Lumo por la escalera de hielo hasta la base de carga ⚡. Lo mejor es ir escalón a escalón con un bucle.",
    hints: [
      "Mira la escalera: ¿cómo es un solo escalón y cuántas veces aparece?",
      "Un escalón es: <code>move()</code>, <code>turn_left()</code>, <code>move()</code>, <code>turn_right()</code>. Son cuatro escalones, y después falta una casilla más.",
      "<code>for i in range(4):</code> y debajo, con sangría, los cuatro comandos de un escalón. Después del bucle, sin sangría, un <code>move()</code> más.",
    ],
    starterCode: py`
      from drone import *

      def turn_right():
          # tres veces a la izquierda es una vez a la derecha
          pass   # marcador de posición: sustituye esta línea por tus comandos

      move()
    `,
    solution: py`
      from drone import *

      def turn_right():
          turn_left()
          turn_left()
          turn_left()

      for i in range(4):
          move()
          turn_left()
          move()
          turn_right()
      move()
    `,
    feedback: { useDef: "Has construido el comando, pero todavía no lo has usado. Llama a <code>turn_right()</code> donde Lumo tenga que girar a la derecha." },
    expert: {
      html: "<p><b>Reto extra:</b> Construye un segundo comando, <code>escalon()</code>, que vuele un escalón entero, y llámalo dentro de un bucle.</p>",
      solution: py`
        from drone import *

        def turn_right():
            turn_left()
            turn_left()
            turn_left()

        def escalon():
            move()
            turn_left()
            move()
            turn_right()

        for i in range(4):
            escalon()
        move()
      `,
      feedback: { twoDefs: "Además de <code>turn_right()</code>, construye un segundo comando, por ejemplo <code>def escalon():</code>." },
    },
  },

  "d-10": {
    title: "Plan de vuelo",
    story: "La sala de control me envía por radio un plan de vuelo en forma de lista. Tengo que seguirlo tal cual, paso a paso.",
    intro: `
<p>Un plan de vuelo es una <b>lista</b> de comandos escritos como texto. Un bucle <code>for</code> lo
recorre elemento a elemento, y con <code>if</code> y <code>elif</code> Lumo decide en cada elemento
qué hacer:</p>

<pre><code>from drone import *

plan = ["adelante", "izquierda", "adelante"]
for paso in plan:
    if paso == "adelante":
        move()
    elif paso == "izquierda":
        turn_left()</code></pre>

<p>Así, la sala de control puede enviar a Lumo por cualquier camino sin que nadie cambie el programa.
Lo único nuevo cada vez es el plan.</p>`,
    taskHtml:
      'Haz que Lumo siga el plan de vuelo del código inicial. En él también aparece <code>"derecha"</code>; para eso ya tienes preparado <code>turn_right()</code>. Recorre el plan con un bucle <code>for</code> y lleva a Lumo a la base de carga ⚡.',
    hints: [
      "Para cada elemento del plan, Lumo se pregunta: ¿es «adelante», «izquierda» o «derecha»? Cada palabra va con un comando.",
      '<code>for paso in plan:</code>, dentro <code>if paso == "adelante":</code> con <code>move()</code>, y después dos <code>elif</code> para «izquierda» y «derecha».',
      'Después de <code>elif paso == "izquierda":</code> va <code>turn_left()</code>, y después de <code>elif paso == "derecha":</code> va <code>turn_right()</code>, cada uno con una sangría más.',
    ],
    starterCode: py`
      from drone import *

      def turn_right():
          turn_left()
          turn_left()
          turn_left()

      plan = ["adelante", "adelante", "derecha", "adelante", "adelante", "izquierda", "adelante", "adelante"]

      # Recorre el plan con un bucle for
    `,
    solution: py`
      from drone import *

      def turn_right():
          turn_left()
          turn_left()
          turn_left()

      plan = ["adelante", "adelante", "derecha", "adelante", "adelante", "izquierda", "adelante", "adelante"]

      for paso in plan:
          if paso == "adelante":
              move()
          elif paso == "izquierda":
              turn_left()
          elif paso == "derecha":
              turn_right()
    `,
    feedback: {
      loopOverPlan: "Haz que el bucle recorra directamente el plan: <code>for paso in plan:</code>",
      allCommands: "Dentro del bucle, Lumo debe entender los tres comandos: <code>move()</code>, <code>turn_left()</code> y <code>turn_right()</code>.",
    },
  },

  "d-9": {
    title: "Rescate en el laberinto",
    story: "Una tormenta de nieve me ha arrastrado hasta un laberinto de hielo, y no hay dos iguales. Solo un programa inteligente puede traerme de vuelta a casa.",
    intro: `
<p>Un viejo truco para laberintos: <b>mantén siempre la mano derecha en la pared.</b> Quien lo hace
encuentra con seguridad la salida en laberintos como estos. Para Lumo, eso significa en cada paso:</p>
<ul>
<li>primero girar a la derecha,</li>
<li>después girar a la izquierda mientras delante haya una pared,</li>
<li>y luego volar una casilla.</li>
</ul>
<p>Para eso necesitas un bucle <b>dentro</b> de otro bucle. El <b>bucle de fuera</b> se ocupa de todo el
camino: se repite hasta que Lumo llega a la meta. El <b>bucle de dentro</b> solo se ocupa de la siguiente
dirección: gira a Lumo a la izquierda mientras delante haya una pared. Entonces termina el bucle de
dentro, Lumo vuela una casilla y empieza el siguiente paso.</p>`,
    taskHtml:
      "Lleva a Lumo por el laberinto hasta la base de carga ⚡ con la regla de la mano derecha. Tu programa también se prueba en otros laberintos de este tipo que no ves.",
    hints: [
      "Repasa un paso mentalmente: Lumo gira a la derecha. Si ahí hay una pared, gira a la izquierda hasta que delante esté libre. Después vuela una casilla. <code>turn_right()</code> de «Hacia la derecha» ya está en el código inicial.",
      "Dos bucles: el de fuera se repite con <code>while not at_goal():</code>. Dentro va primero <code>turn_right()</code>, después el bucle de dentro, que gira con <code>turn_left()</code> mientras delante no esté libre, y luego exactamente un <code>move()</code>.",
      "Por fuera, <code>while not at_goal():</code>; dentro, <code>turn_right()</code>, después <code>while not front_clear():</code> con <code>turn_left()</code> y luego <code>move()</code>.",
    ],
    starterCode: py`
      from drone import *

      def turn_right():
          turn_left()
          turn_left()
          turn_left()

      # Mano derecha en la pared…
      move()
    `,
    solution: py`
      from drone import *

      def turn_right():
          turn_left()
          turn_left()
          turn_left()

      while not at_goal():
          turn_right()
          while not front_clear():
              turn_left()
          move()
    `,
  },

  // ================================================================== CAZA DE GLITCHES
  "g-1": {
    title: "Silencio de radio",
    story: "Un viejo programa de bienvenida de la tripulación debería saludar a las visitas por su nombre. En lugar de eso, solo da glitches.",
    intro: `
<p>¡Te damos la bienvenida a la <b>caza de glitches</b>! Aquí no escribes un programa nuevo, sino que
reparas uno roto. Así lo hacen los profesionales:</p>
<ul>
<li>Ejecuta el programa y lee con calma la tarjeta de error.</li>
<li>Haz clic en «Línea …»: ahí está el atasco.</li>
<li>Arregla un error y vuelve a ejecutar. Muchas veces, después aparece el siguiente.</li>
</ul>`,
    taskHtml:
      "Repara el programa: debe preguntar el nombre y después mostrar <b>dos líneas</b>, un saludo con el nombre y «¡Te damos la bienvenida a bordo!».",
    hints: [
      "Primero Python señala la última línea: ahí falta una comilla antes del paréntesis.",
      "Después: Python distingue entre mayúsculas y minúsculas. <code>nombre</code> y <code>Nombre</code> son dos nombres distintos.",
    ],
    starterCode: py`
      nombre = input("¿Cómo te llamas? ")
      print("¡Hola, " + Nombre + "!")
      print("¡Te damos la bienvenida a bordo!)
    `,
    solution: py`
      nombre = input("¿Cómo te llamas? ")
      print("¡Hola, " + nombre + "!")
      print("¡Te damos la bienvenida a bordo!")
    `,
    feedback: { greet: "El saludo debe contener el nombre que se escribió, y después debe aparecer «¡Te damos la bienvenida a bordo!»." },
  },

  "g-2": {
    title: "Error de cálculo",
    story: "La calculadora de edad de la estación solo tiene que calcular cuántos años tendrás dentro de diez años. Pero falla con cada número que le escribes.",
    intro: `
<p>Este glitch es un clásico: <code>input()</code> siempre devuelve <b>texto</b>, aunque alguien
escriba un número. Y un texto y un número no se pueden sumar así sin más.</p>
<pre><code>print(int("12") + 10)
print("Edad: " + str(22))</code></pre>
<p><code>int(…)</code> convierte un texto en número, y <code>str(…)</code> convierte un número en texto.</p>`,
    taskHtml: "Repara la calculadora: para <b>cualquier</b> edad, debe calcular bien cuántos años se tendrán dentro de diez años.",
    hints: [
      "La primera tarjeta de error señala el cálculo: texto + número no funciona. Convierte la respuesta con <code>int(…)</code>.",
      "Después se atasca al mostrar el resultado: texto + número otra vez no encaja. <code>str(…)</code> o un f-string te ayudan.",
    ],
    starterCode: py`
      edad = input("¿Cuántos años tienes? ")
      edad_futura = edad + 10
      print("Dentro de diez años tendrás " + edad_futura + " años.")
    `,
    solution: py`
      edad = int(input("¿Cuántos años tienes? "))
      edad_futura = edad + 10
      print(f"Dentro de diez años tendrás {edad_futura} años.")
    `,
    feedback: { math: "El programa funciona, pero todavía no calcula bien para cualquier edad. Con 12 debe salir 22, y con 30, 40." },
  },

  "g-3": {
    title: "Cuenta atrás sin fin",
    story: "La rampa de salida cuenta hacia atrás… y nunca termina. El rover lleva años esperando su «¡Despegue!».",
    intro: `
<p>Algunos glitches no producen ningún mensaje de error: el programa simplemente sigue <b>sin fin</b>.
Tranquilidad: Codaluna lo detiene al cabo de un rato. Entonces vale la pena preguntarse qué tendría que
cambiar dentro del bucle para que, en algún momento, la condición sea <code>False</code>.</p>`,
    taskHtml: "Repara la cuenta atrás: debe mostrar <b>5, 4, 3, 2, 1</b> y después «¡Despegue!», y luego parar de verdad.",
    hints: [
      "Ejecuta el programa una vez, sin miedo. ¿Por qué no termina nunca el bucle?",
      "Dentro del bucle, <code>numero</code> tiene que hacerse más pequeño: <code>numero = numero - 1</code>, con sangría, después del <code>print</code>.",
    ],
    starterCode: py`
      numero = 5
      while numero > 0:
          print(numero)
      print("¡Despegue!")
    `,
    solution: py`
      numero = 5
      while numero > 0:
          print(numero)
          numero = numero - 1
      print("¡Despegue!")
    `,
    feedback: { countdown: "La cuenta atrás debe contar exactamente 5, 4, 3, 2, 1 y después mostrar una vez «¡Despegue!»." },
  },

  "g-4": {
    title: "Lista descolocada",
    story: "La lista del almacén del laboratorio se corta siempre antes de terminar. En algún sitio, el programa cuenta mal.",
    intro: `
<p>Una lista también se puede recorrer por sus <b>posiciones</b>. <code>len(provisiones)</code> cuenta los
elementos; aquí son cuatro. Por eso las posiciones son 0, 1, 2 y 3, y <code>range(4)</code> da justo
esos cuatro números. <code>provisiones[i]</code> obtiene entonces el elemento de la posición <code>i</code>.</p>
<p>En este programa se esconden dos glitches. El primero impide que llegue siquiera a arrancar. El segundo
solo aparece al ejecutarlo y tiene que ver justo con esas posiciones.</p>`,
    taskHtml: "Repara la lista del almacén: cada provisión debe aparecer en su propia línea y, al final, la cantidad.",
    hints: [
      "Cuenta los paréntesis de la última línea.",
      "<code>range(len(provisiones))</code> cuenta justo las posiciones de la lista, sin <code>+ 1</code>.",
    ],
    starterCode: py`
      provisiones = ["Hielo", "Cristales", "Baterías", "Galletas"]
      for i in range(len(provisiones) + 1):
          print("En el almacén:", provisiones[i])
      print("Cantidad:", len(provisiones)
    `,
    solution: py`
      provisiones = ["Hielo", "Cristales", "Baterías", "Galletas"]
      for i in range(len(provisiones)):
          print("En el almacén:", provisiones[i])
      print("Cantidad:", len(provisiones))
    `,
    feedback: { list: "Deben aparecer exactamente cuatro provisiones, cada una en su propia línea, y después la cantidad 4." },
  },

  "g-5": {
    title: "El return olvidado",
    story: "La calculadora de energía de la sala de control muestra un número, pero después sigue calculando con… nada. ¡Un glitch de manual!",
    intro: `
<p>Una función puede <b>mostrar</b> algo (<code>print</code>) o <b>devolver</b> algo
(<code>return</code>). No es lo mismo: el programa solo puede seguir usando lo que se devuelve.
Sin <code>return</code>, una función devuelve <code>None</code>, es decir, «nada».</p>`,
    taskHtml:
      "Repara la función <code>doble</code>: debe <b>devolver</b> su resultado para que el programa pueda seguir calculando con él. Al final debe aparecer «Energía total: 50».",
    hints: [
      "La tarjeta de error dice que <code>None</code> más un número no funciona. O sea, la función no devuelve nada.",
      "Dentro de la función, cambia <code>print(resultado)</code> por <code>return resultado</code>.",
    ],
    starterCode: py`
      def doble(numero):
          resultado = numero * 2
          print(resultado)

      energia = doble(21)
      print("Energía total:", energia + 8)
    `,
    solution: py`
      def doble(numero):
          resultado = numero * 2
          return resultado

      energia = doble(21)
      print("Energía total:", energia + 8)
    `,
    feedback: {
      double: "La función debe devolver el doble, es decir, 14 si recibe 7.",
      fifty: "Al final debe aparecer «Energía total: 50».",
    },
  },

  "g-6": {
    title: "Clave equivocada",
    story: "El carnet de un miembro de la tripulación ya no se puede leer. Algo falla al buscar los datos.",
    intro: `
<p>Un <code>KeyError</code> significa que esa clave no existe en el diccionario. Muchas veces es solo una
errata o una mayúscula donde va una minúscula. Compara la clave que va entre los corchetes, letra a
letra, con las del diccionario.</p>`,
    taskHtml: "Repara el carnet: debe mostrar el nombre, el rol y la edad, cada uno en su propia línea.",
    hints: [
      "Primero Python señala la última línea: ahí falta un paréntesis.",
      'Después: en el diccionario, la clave se llama <code>"rol"</code>, en minúsculas.',
    ],
    starterCode: py`
      carnet = {"nombre": "Yara", "rol": "piloto", "edad": 14}
      print("Nombre:", carnet["nombre"])
      print("Rol:", carnet["Rol"])
      print("Edad:", carnet["edad"]
    `,
    solution: py`
      carnet = {"nombre": "Yara", "rol": "piloto", "edad": 14}
      print("Nombre:", carnet["nombre"])
      print("Rol:", carnet["rol"])
      print("Edad:", carnet["edad"])
    `,
    feedback: { card: "El carnet debe mostrar exactamente tres líneas: el nombre, el rol y la edad del diccionario." },
  },

  "g-7": {
    title: "Píxeles en la nada",
    story: "La pantalla de la sala de control debería mostrar una línea luminosa y un punto de estado. En lugar de eso, el programa falla.",
    intro: `
<p>La pantalla tiene 16 por 16 píxeles. Como se empieza a contar desde 0, las coordenadas van de 0 a 15.
Quien quiere encender una luz en el 16 apunta al vacío, y Python avisa de un glitch. La tarjeta de error
te dice qué valor era demasiado grande.</p>`,
    taskHtml:
      "Repara el programa: una línea azul debe cruzar <b>toda</b> la pantalla (fila 8), y <b>arriba del todo a la derecha</b> debe brillar un punto rojo.",
    hints: [
      "<code>range(17)</code> cuenta de 0 a 16. ¿Qué número sobra?",
      "Lo más a la derecha es <code>x = 15</code>, no 16.",
    ],
    starterCode: py`
      from station import pixel

      for x in range(17):
          pixel(x, 8, "azul")
      pixel(16, 0, "rojo")
    `,
    solution: py`
      from station import pixel

      for x in range(16):
          pixel(x, 8, "azul")
      pixel(15, 0, "rojo")
    `,
    feedback: {
      line: "La línea de la fila 8 debe ocupar los 16 píxeles, de x = 0 a x = 15, en un solo color.",
      corner: "Arriba del todo a la derecha, es decir, en <code>pixel(15, 0, …)</code>, debe brillar un punto de otro color.",
    },
  },
};
