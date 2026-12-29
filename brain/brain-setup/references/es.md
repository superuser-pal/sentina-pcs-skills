# Setup in Spanish

The reviewed Spanish of setup, opened only when setup speaks Spanish (SKILL.md, "In Spanish"). The English files still say what to do and when; this one gives the words.

**Find a text** by its file, its heading and its first words in English, then say the Spanish as written, with each `<…>` filled in and invented examples (`add-notes`, a time, a count) replaced as in English. A sentence that isn't here: say it in Spanish yourself, with «tú» and the words of brain-query's references/words-es.md.

**What the user may answer:** in Spanish or in English, and in their own words. A map is agreed with «sí», «dale», «ok» or «así está bien». On the settings screen «sí» or «activado» is `on`, «no» or «desactivado» is `off`, «preguntar» is `ask`, «automático» is `auto`, «recuérdamelo» is `remind`, «Estándar» is Standard, «Sencillo» is Simple and «A tu medida» is Custom. What is written to `brain.json` or the log is always the English value.

**Where each thing is,** in these words and no others:

| English | Spanish |
|---|---|
| saved in your brain | guardado en tu cerebro |
| not in Notion yet | todavía no está en Notion |
| in Notion | en Notion |
| on this computer only | solo en este equipo |
| waiting for your yes | espera tu sí |
| left out | quedó fuera |

**The names of Notion pages, databases and buttons** below are those of a Spanish space. The space may be in English (`notion.language` isn't `es`): you still speak Spanish, but each name of a page, database, property, option or button is the English one, as the space shows it, and so is every text the user pastes or types into Notion for it: the prompt, the line after it, the Instructions and a skill's name. An ordinary word (un Proyecto, tu Agente) and the invented samples stay in Spanish, and Notion's own menus are in the language of the user's Notion.

| English space | Spanish space |
|---|---|
| Sentina PCS (a fresh duplicate's top page) | Sentina PCS |
| Ultimate Brain (the top page of a duplicate from before 0.25.0) | Segundo Cerebro |
| Brain Data | Datos del cerebro |
| How it works | Cómo funciona |
| What your brain knows | Lo que sabe tu cerebro |
| Home | Inicio |
| Today | Hoy |
| Run Today | Ejecuta Hoy |
| Tidy capture | Refinar captura |
| Write up | Redactar |
| Refresh report | Actualizar reporte |
| Areas | Áreas |
| Projects | Proyectos |
| Meetings | Reuniones |
| Tasks | Tareas |
| People | Personas |
| Documents | Documentos |
| Domains | Dominios |
| Orgs | Organizaciones |
| Status | Estado |
| Active | Activo |
| Planned | Planificado |
| On Hold | En pausa |
| Ready | Listo |
| Selection | Selección |

## SKILL.md

### Rules for the whole setup

- "We stop here. What you agreed" → Lo dejamos aquí. Lo que ya aprobaste está guardado. Vuelve cualquier día y escribe lo que sea: sabré por dónde íbamos.
- "We stop here. Nothing is saved yet" → Lo dejamos aquí. Todavía no hay nada guardado: a tu mapa le falta tu sí. Vuelve cualquier día y escribe lo que sea.

### The six steps

- "Next: a map" → Siguiente: un mapa de tu trabajo, unos 10 minutos. ¿Seguimos?
- "Next: see your map" → Siguiente: ver tu mapa en Notion, unos 10 minutos. ¿Seguimos?
- "Next: a private copy" → Siguiente: una copia privada, para que nunca pierdas esto, unos 5 minutos. ¿Seguimos?
- "Next: choose the project" → Siguiente: elegir el proyecto que importa esta semana, unos 15 minutos. ¿Seguimos?
- "Next: an answer" → Siguiente: una respuesta que puedas usar, unos 10 minutos. ¿Seguimos?

### Coming back

- "I couldn't check your private copy." → No pude comprobar tu copia privada.
- "On Tuesday you agreed your map." → El martes aprobaste tu mapa.
- "Welcome back." →

```text
Hola de nuevo. Lo acabo de comprobar: tu mapa está guardado en tu cerebro y tu copia privada está al día.
No pude comprobar Notion.
Siguiente: elegir el proyecto que importa esta semana, unos 15 minutos. ¿Seguimos?
```

### Nothing more goes in before the private copy

- "I can't take that in yet: I don't know your work." → Todavía no puedo guardar eso: no conozco tu trabajo. Hagamos primero tu mapa, unos 10 minutos, y después voy directo a ello.
- "I can't take that in yet: your brain" → Todavía no puedo guardar eso: tu cerebro está solo en este equipo. Hagamos primero tu copia privada, unos 5 minutos, y después voy directo a ello.
- "I couldn't check your private copy, so" → No pude comprobar tu copia privada, así que no he guardado nada nuevo. Revisa tu conexión a internet y di «inténtalo otra vez».

## prerequisites.md

### One piece is missing

- "One piece is missing on this computer" → Falta una pieza en este equipo: <tool>. Es lo que <what it does>. ¿Puedo instalarla? Tarda unos minutos.
- "Close the app and open it again" → Cierra la aplicación y vuelve a abrirla, abre un chat nuevo en esta misma carpeta y di hola.

## map.md

### 1. Ask

- "Hello! Your brain is empty" →

```text
¡Hola! Tu cerebro está vacío, así que empecemos por tu trabajo. Lleva unos 10 minutos y puedes parar cuando quieras.

Voy a hacer un mapa corto: tus áreas (lo que cuidas todo el tiempo, como los clientes o el dinero) y tus proyectos (lo que tiene un final, como una web nueva).

Cuéntame tu trabajo como te sea más fácil:
1. Cuéntamelo sin más, como lo dirías en voz alta. ¿A qué te dedicas y en qué estás trabajando estos días?
2. ¿Usas ChatGPT u otra IA? Quizá ya sepa casi todo esto. Di «2» y te doy una pregunta para pegarla allí.
3. ¿Tienes un documento que lo explique? Arrástralo aquí.

Con una de las tres basta, y una respuesta corta también vale. No guardo nada hasta que me digas que sí.
```

- "What are you working on now" → ¿En qué estás trabajando ahora que tenga un final?

### 2. The list

- "Here is your map." →

```text
Este es tu mapa. No guardo nada hasta que me digas que sí.

Tú
1. Sam Rivera, que lleva un pequeño estudio de diseño de interiores
Áreas: lo que cuidas todo el tiempo
2. Clientes. Para no perder de vista: presupuestos y fechas
3. El dinero del estudio
Proyectos: lo que tiene un final
4. Renovación de Harbor Lane, en Clientes: la cocina y el baño, listos para la primavera
5. Web nueva, en Clientes: enseñar los tres últimos trabajos (de ChatGPT)
Personas y empresas
6. Harbor Lane Homes, el cliente de 4
7. Robin Vale, responsable de obra en Harbor Lane Homes, en 4
Idioma
8. Te hablo en español y escribo tus notas en español

¿Está bien? Dime qué cambio por su número («el 5 se llama Portafolio», «quita el 3») o di «sí».
```

- "To keep an eye on:" → Para no perder de vista:
- "Domains: the big parts" → Dominios: las partes grandes de tu vida

### 3. After the yes: save it, in one go

- "Your map is saved in your brain" → Tu mapa está guardado en tu cerebro: <n> áreas, <n> proyectos y <n> personas. He usado la configuración habitual; di «muestra mi configuración» para verla o cambiarla.

## private-copy.md

### 1. Say what it is, and ask

- "Your map is saved, but on this computer only." → Tu mapa está guardado, pero solo en este equipo. Hagamos una copia privada para que nunca pierdas esto. Va a GitHub, un servicio gratuito que guarda archivos en internet de forma segura, en una cuenta que solo tú puedes abrir. Lleva unos 5 minutos. ¿Seguimos?
- "That's fine. Your brain" → Está bien. Tu cerebro está solo en este equipo, así que no guardaré nada más hasta que haya una copia. Di «haz mi copia privada» cuando la quieras.

### 2. Sign in to GitHub

- "Three things to do in your browser:" →

```text
Tres cosas en tu navegador:
1. Abre https://github.com/login/device
2. Inicia sesión. Si no tienes cuenta, crea primero una gratuita allí y vuelve a abrir la página.
3. Escribe este código: <code>. Después elige «Authorize».
Avísame cuando esté. Yo nunca veo tu contraseña.
```

- "I can't open the sign-in from here." → No puedo abrir el inicio de sesión desde aquí. Abre la aplicación Terminal de tu equipo, pega esta línea, pulsa Intro y sigue lo que te diga. Después vuelve aquí y di «hecho».
- "GitHub didn't let you in" → GitHub no te dejó entrar, así que todavía no hay copia privada. No se ha perdido nada: tu cerebro está en este equipo. Podemos intentarlo otra vez ahora o cualquier otro día.

### 3. Make it

- "Done: your private copy" → Listo: tu copia privada está en tu cuenta de GitHub, con el nombre <name>, y solo tú puedes abrirla. A partir de ahora yo la mantengo al día.

### The check

- "I couldn't check your private copy." → No pude comprobar tu copia privada.
- "GitHub asks you to sign in again." → GitHub te pide que inicies sesión otra vez.
- "Anyone can open your copy" → Ahora mismo cualquiera puede abrir tu copia en GitHub. ¿La hago privada?
- "Then nothing more goes in" → Entonces no entra nada más hasta que solo tú puedas abrirla.
- "I can't open your copy on GitHub" → No puedo abrir tu copia en GitHub: puede que alguien la haya borrado o movido. ¿Hago una nueva?

## settings.md

### The screen

- "Your brain's settings." →

```text
La configuración de tu cerebro. Para cambiar algo, dilo: «guarda los archivos en ~/Inbox/brain», «copia: recuérdamelo».

1. Tu cerebro: ~/Brain
   La carpeta de este equipo donde está todo lo que sabe.
2. El nombre en lo que guarda: Sam Rivera
   Cada cosa que guarda tu cerebro lleva este nombre y una dirección, la tuya o una inventada que no recibe correo.
3. Copia privada: en tu cuenta de GitHub, al día
   Una copia que solo tú puedes abrir, para que no se pierda nada si se pierde el equipo.
4. Carpeta para tus archivos: ~/brain-dropbox/
   Deja archivos aquí y tu cerebro los lee la próxima vez que se ponga al día.
5. Idioma: español
   Te hablo y escribo tus notas en él, sea cual sea el idioma de un documento.
6. Partes de tu Notion en uso: Organizaciones, Documentos, Reportes, Tareas. Sin usar: Dominios, Planificación
   Di «activa planificación» para usar una, o «desactiva reportes» para dejar de usarla.
7. Escribir en tu Notion: te pregunto antes
   O escribo cada vez que guardo algo, sin preguntar.
8. Mantener al día la copia privada: activado
   O solo te recuerdo que lo hagas.
9. Lo que recuerdo, en tus otros proyectos: desactivado
   Si lo activas, tus agentes empiezan con lo que recuerdo de cada proyecto enlazado.
10. Leer PDF, Word y presentaciones: activado
11. La conexión de tu copia privada con GitHub: activada
12. Con su propio horario: sin programar
    Tu cerebro puede ponerse al día cada día y revisar tu semana por su cuenta. Di «programa mi cerebro».
13. Cómo te hablo: Estándar
    O Sencillo (palabras sencillas, respuestas cortas, la respuesta primero) o A tu medida, donde eliges tú.
14. Lo que te espera: en mi primera respuesta
    Di «muestra mi cerebro en la línea de estado» para verlo también debajo del chat, o «quítala» para que deje de salir.
```

- "not everything has been sent yet" → todavía no se ha enviado todo
- "Your copy on GitHub: anyone" → Tu copia en GitHub: ahora mismo cualquiera puede abrirla
- "Copy on GitHub: I couldn't check" → Copia en GitHub: no pude comprobar que solo tú puedas abrirla
- "Keeping the copy on GitHub up to date" → Mantener al día la copia de GitHub: activado
- "Your copy's connection to GitHub" → La conexión de tu copia con GitHub: activada
- "Your brain needs it for now: it keeps your copy on GitHub" → Tu cerebro lo necesita por ahora: con él funciona tu copia en GitHub.
- "Your brain needs it for now: it keeps quotes" → Tu cerebro lo necesita por ahora: con él, las citas de tus documentos son exactas.
- "Your brain needs it for now: it keeps your private copy" → Tu cerebro lo necesita por ahora: con él funciona tu copia privada.

### "Move my drop folder"

The place is Documentos, Escritorio, Descargas, iCloud Drive, la carpeta de una app en la nube or otro disco.

- "Your drop folder is in <place>" → La carpeta para tus archivos está en <place>, y macOS puede dejar esperando ahí una ejecución programada hasta que alguien da un permiso. ¿La pasamos a ~/brain-dropbox/? Yo creo la carpeta y tú arrastras tus archivos.
- "A scheduled run couldn't read" → Una ejecución programada no pudo leer la carpeta para tus archivos.
- "In Finder, open" → En el Finder, abre <old folder>, selecciona todo lo que tiene (también las carpetas) y arrástralo a ~/brain-dropbox/. Si el Finder pregunta por un archivo con el mismo nombre, elige «Conservar ambos». Después di «hecho».
- "New files go in" → Los archivos nuevos van en ~/brain-dropbox/ a partir de ahora. Lo que tu cerebro ya procesó no se procesa otra vez: reconoce cada archivo por su contenido.

### The folder for your files

- "~/brain-dropbox/ is read" → ~/brain-dropbox/ ya la lee tu cerebro de ~/GitHub/brain, así que cada uno se llevaría los archivos del otro. Elige otra carpeta.

### The language

- "From now on I speak to you in English." → A partir de ahora te hablo en español. Tu espacio de Notion conserva sus nombres y las notas que ya tienes se quedan como están.

### Spanish replies, offered once

- "Your notes are in Spanish." → Tus notas están en español. ¿Quieres que también te hable en español, con los mensajes del programa? Tu espacio de Notion conserva sus nombres. (sí / no)

### How the brain talks to you

- "Choose one level for each" →

```text
Elige un nivel para cada cosa, o di «déjalo así» para quedarte con el primero:
 - Explicaciones: algunas (cada término nuevo se define una vez) · para expertos (no se define ninguno) · sencillas (sin jerga, con un ejemplo para cada término)
 - Extensión: normal · corta (cinco cosas como mucho; di «más» para ver el resto) · completa (con los detalles y los motivos)
 - Qué va primero: el contexto · la respuesta (y «paso 3 de 5» cuando el trabajo tiene varios pasos)
```

- "Custom: plain words" → A tu medida: palabras sencillas, respuestas cortas, la respuesta primero

### The status line

- "in my first reply and under the chat" → en mi primera respuesta y debajo del chat
- "off" → desactivado
- "Say "show my brain in the status line" to have" → Di «muestra mi cerebro en la línea de estado» para que vuelva a salir.
- "Say "remove it" to stop" → Di «quítala» para que deje de salir.
- "Done. I won't say what is waiting" → Hecho. Ya no te diré lo que te espera, ni en mi primera respuesta ni debajo del chat.

### Changing the response style

- "Saved, but your AGENTS.md" → Guardado, pero tu AGENTS.md ha perdido sus marcadores y el cerebro todavía no puede aplicarlo. Ejecuta `brain upgrade` para restaurarlos.
- "From now on: plain words" → A partir de ahora: palabras sencillas, respuestas cortas, la respuesta primero.
- "Linked folders follow" → Las carpetas enlazadas cambiarán la próxima vez que ejecutes brain link en ellas, o con brain upgrade si son proyectos registrados en el cerebro.

### The `AGENTS.md` lines

- "Your AGENTS.md has lost the markers" → Tu AGENTS.md ha perdido los marcadores que rodean las reglas del cerebro, así que no sé dónde empiezan las tuyas. Ejecuta `brain upgrade` o vuelve a poner los marcadores a mano, y di otra vez «configura mi cerebro».

## notion.md

### 1. Their own space

- "Notion is where you'll see your brain" → Notion es donde verás tu cerebro: ahora tu mapa y, más adelante, lo que vaya aprendiendo. Necesitas una cuenta de Notion. El plan gratuito sirve para empezar y admite hasta 5,000 bloques (sus líneas y párrafos).
- "Your copy of the template wasn't whole." → Tu copia de la plantilla no estaba completa. ¿Ya hiciste una nueva?
- "I'm in your Notion, and I don't see" → Ya estoy en tu Notion y no veo ninguna copia de la plantilla. ¿Ya hiciste una?
- "How far did we get in Notion?" →

```text
¿Hasta dónde llegamos en Notion?
1. Todavía no empecé
2. Ya hice mi copia de la plantilla
3. Ya hice mi copia y también te conecté
```

- "Open this link and choose Duplicate" → Abre este enlace y elige Duplicar, arriba a la derecha: <link>. Notion hace tu propia copia. Avísame cuando la veas.
- "The Spanish template isn't out" → En esta versión todavía no está la plantilla en español, así que esta es la que está en inglés. Yo te sigo hablando en español; los nombres en Notion están en inglés y se quedan así.

### 2. Connect you to Notion

- "Now let me into your Notion" → Ahora dame entrada a tu Notion, para que pueda poner ahí tu mapa.
- "Then come back here" → Después vuelve aquí y di «hecho».
- "Open a new chat in this same folder" → Abre un chat nuevo en esta misma carpeta y escribe lo que sea: sigo desde aquí.
- "I'm in your Notion, but" → Ya estoy en tu Notion, pero no veo tu copia de la plantilla. ¿Está en la misma cuenta de Notion con la que iniciaste sesión? Si todavía se está copiando, espera a que se abra y di «compruébalo otra vez».
- "I found a copy of the template" → Encontré una copia de la plantilla en tu Notion, en «<top page>», así que uso esa. Si no es tuya, dímelo.
- "I found more than one copy" →

```text
Encontré más de una copia de la plantilla en tu Notion:
1. <top page>, hecha el <day>: <link>
2. <top page>, hecha el <day>: <link>
¿Cuál uso? Las demás no las toco.
```

### 3. Store the databases

- "Your copy of the template isn't whole" → Tu copia de la plantilla no está completa: no encuentro <names>. Borra esa copia en Notion y haz una nueva desde el enlace.

### The Example rows

- "Your template still has these" → Tu plantilla todavía tiene estas <n> filas de ejemplo. Las muevo ahora a la papelera de Notion, para que nada de tu cerebro salga de ellas. ¿Te parece bien?

### 4. Before the map goes there

- "Before I put anything there" → Antes de poner nada ahí: ¿alguien más que tú puede hacer cambios en este Notion? (sí / no) Si alguien más puede, un sí dado ahí espera hasta que me lo confirmes aquí.
- "<name> is already in your Notion" → <name> ya está en tu Notion, así que uso esa página

### 5. The map, once, and look at it

- "Your map is saved in your brain, but" → Tu mapa está guardado en tu cerebro, pero todavía no está en Notion: <what happened>. Podemos intentarlo otra vez ahora o cualquier otro día.
- "Your map is in Notion: <link>. The page" → Tu mapa está en Notion: <link>. La página se llama «Lo que sabe tu cerebro» y se va llenando mientras trabajas. Échale un vistazo: si algo no está bien, dímelo aquí y lo arreglo en los dos sitios.
- "Your map is in Notion: <link>. That link" → Tu mapa está en Notion: <link>. Ese enlace lleva a tus proyectos: no pude terminar la página que lo reúne todo, «Lo que sabe tu cerebro». No se ha perdido nada, y lo intentaré otra vez la próxima vez que escriba en tu Notion.
- "On Home, add a shortcut" → En Inicio, añade un acceso directo a cada uno de tus Dominios o Áreas en el bloque destacado Acceso rápido: escribe @ y elige su página.

### The minutes prompt

In an English space the prompt is the English one, and so is its line, here and at the end of the message about the transcript: `Write the minutes on this page, below the transcript, and nothing else.`

- "Write the minutes on this page" →

```text
Escribe las notas en esta página, debajo de la transcripción, y nada más.
```

- "Notion AI replaced the transcript." → Notion AI ha reemplazado la transcripción. Vuelve a ponerla en la página, encima de las notas: restaura una versión anterior desde el historial de versiones de Notion (••• arriba a la derecha) o pega otra vez el ejemplo. Conserva las notas. La próxima vez, ejecuta el prompt en el chat de Notion AI de la página y añade: Escribe las notas en esta página, debajo de la transcripción, y nada más.
- "no `Selection:` line" → falta la línea `Selección:` en el tema 2
- "the quote in [s1.i2]" → la cita de [s1.i2] no está en el ejemplo

### The sample meeting

- "Weekly sync, Harbor Lane renovation" →

```text
Reunión semanal, renovación de Harbor Lane

Yo: Buenos días a los dos. Hoy hay dos cosas: la distribución de la cocina y el calendario.
Robin: Sobre la cocina, el cliente aprobó ayer por la tarde la distribución con isla.
Yo: Genial, entonces vamos con la isla y dejamos de dibujar la opción en paralelo.
Robin: De acuerdo, la opción en paralelo queda descartada desde hoy.
Jamie: Sobre el calendario, los azulejos no se pueden empezar a poner hasta el catorce.
Yo: Le mando al cliente el calendario actualizado a más tardar el viernes.
Jamie: Bien, y yo miro si el electricista puede venir antes.
Yo: Gracias, eso es todo por esta semana.
```

### Notion Brain Assistant

- "Your workspace has two pages" → En tu espacio de trabajo hay dos páginas que se llaman <top page>. Cámbiale el nombre a esta, por ejemplo a <top page> · Test, para distinguirlas en Notion, y di «hecho».

### Your own agent: create it, or keep the one you have

- "Does this space already have" → ¿Ya creaste en este espacio un Notion Brain Assistant (antes de la 0.17.0 se llamaba Brain Assistant) que responde en su chat?
- "Add **Brain Data**" → Añade **Datos del cerebro**, **Cómo funciona** y **Skills**, las que están dentro de <top page>, y nada más. En el selector, cada resultado muestra la página en la que está: elige solo los que están dentro de <top page> y, si alguno no lo muestra, pega el enlace de la página.
- "The agent runs the skills" → El agente usa las skills de la base de datos Skills que tenga en Herramientas y acceso, así que deja ahí una sola base de datos Skills: la que está dentro de tu página principal.

### The checks

In an English space the user writes **Run Today** (not `/Today`): Notion Brain Assistant's skills have their English names there.

- "To check it, I'll create" → Para comprobarlo, voy a crear en tu espacio una tarea y hasta tres páginas de prueba, las leeré y después las moveré a la papelera. ¿Te parece bien?
- "In Notion Brain Assistant's chat" → En el chat de Notion Brain Assistant, escribe **Ejecuta Hoy** (por su nombre, no `/Hoy`). Tiene que mostrar **Setup check: delete me**, de la base de datos Tareas que está en <top page> › Datos del cerebro, y nada de fuera de <top page>. Pega aquí lo que muestra, o cuéntamelo.
- "Open Notion Brain Assistant's settings." → Abre la configuración de Notion Brain Assistant. ¿En Herramientas y acceso están Datos del cerebro, Cómo funciona y Skills, las de <top page>, y nada más? ¿Y cada mención de sus instrucciones abre la página que está dentro de <top page>? (Pasa el cursor por encima o ábrela.)
- "Open the button's settings" → Abre la configuración del botón y comprueba que en **Enviar mensaje a** está tu Notion Brain Assistant. Después haz clic en **<button>** en la página **<title>** y avísame cuando Notion Brain Assistant haya respondido.
- "You checked that Tidy capture" → Tú has comprobado que Refinar captura le escribe a tu Notion Brain Assistant; yo he leído la página de prueba y está refinada.

### Recorded

- "Next: in Tidy capture's settings" → Siguiente: en la configuración de Refinar captura, elige tu Notion Brain Assistant en Enviar mensaje a y di «comprueba otra vez Notion Brain Assistant».

### The samples

The check that reads the tidied sample back looks for Sam Rivera, 1200 (`1.200` and `1,200` count) and «3 de marzo».

- "call sam rivera" →

```text
llamar a sam rivera x el presupuesto. dice q 1200 está bien si empezamos antes del 3 de marzo
preguntar también por la segunda habitación
```

- "A short guide" →

```text
Una guía breve para tener las notas de las reuniones en un solo lugar.
```

- "## Where it stands" →

```text
## En qué punto está
- El proyecto de ejemplo va según lo previsto.

## Lo que falta saber
- Nada
```

### Your Notion token

- "Do you own your Notion workspace?" → ¿El espacio de trabajo de Notion es tuyo? Si lo es, el cerebro puede leer y actualizar Notion por su cuenta, más rápido y sin consumir el uso de tu plan de Claude o ChatGPT: es un solo paso en Notion, unos cinco minutos, una vez. Si no lo es, o prefieres no hacerlo, todo funciona igual que ahora.
- "In scheduled runs, your agent also needs that token" → En las ejecuciones programadas, tu agente también necesita ese token para leer los archivos adjuntos a tus páginas de Notion. Sin él, una fila o una reunión con un archivo adjunto se queda en espera, y el informe dice por qué.
- "Then your agent keeps reading" → Entonces tu agente sigue leyendo y escribiendo en Notion por el cerebro, como ahora: solo el propietario del espacio de trabajo puede crear la integración que haría falta.
- "Saved: the brain reads" → Guardado: a partir de ahora el cerebro lee y actualiza con él las propiedades de Notion.

## project.md

### 1. Which project

- "Let's start with one project" →

```text
Empecemos por un proyecto, el que más importa esta semana. ¿Cuál es?
1. Renovación de Harbor Lane
2. Web nueva
3. Un proyecto distinto: dime cómo se llama

Después elegimos lo que tu cerebro tiene que saber de él. No leo ningún archivo entero antes de que me lo digas.
```

- "Shall we start with <project>" → ¿Empezamos por <project> o por otro?

### 2. Where its material is

- "Where do you have things about <project>?" →

```text
¿Dónde tienes cosas de <project>? Con una de estas basta:
1. En una carpeta: arrástrala aquí o dime dónde está. Primero miro los nombres y tú eliges lo que entra.
2. En uno o dos archivos: arrástralos aquí.
3. En un correo o unas notas: pégalos aquí.
4. En tu cabeza: cuéntame cómo va y qué viene ahora.

Tus archivos se quedan donde están.
```

### 3. Take it in

- "Shall I save this in your brain" → ¿Guardo esto en tu cerebro y lo pongo en Notion?
- "That's three." → Ya van tres. ¿Sigo con los otros <n> o usamos lo que hay?
- "Done: what you chose for <project> is saved in your brain, and" → Listo: lo que elegiste de <project> está guardado en tu cerebro, y puedes verlo en Notion: <link>. Tus archivos están donde estaban. A partir de ahora, pon los archivos para tu cerebro en <folder>.
- "Done: what you chose for <project> is saved in your brain. It isn't" → Listo: lo que elegiste de <project> está guardado en tu cerebro. Todavía no está en Notion: lo intento otra vez la próxima vez.

## answer.md

### Step 6: an answer you use

- "Did you get to use the answer" → ¿Llegaste a usar la respuesta sobre <project>?
- "Shall I write it for you now" → ¿Te la escribo ahora, como un correo o un mensaje?

### 1. The question

- "What do you need to know about <project>" →

```text
¿Qué necesitas saber de <project> esta semana? Pregúntame como a alguien que lo ha leído todo. Por ejemplo:
1. ¿Cuándo necesita el cliente el plan final?
2. ¿Qué queda por decidir de la cocina?
```

- "The client needs the final plan by 8 May." →

```text
El cliente necesita el plan final a más tardar el 8 de mayo.
Está en Launch plan.docx: «Final plan to the client by 8 May.»
```

- "If that's right" → Si es así, vamos a usarla ahora. ¿Es para un correo, un mensaje o una agenda, o la usas tú?
- "We stop here. What you brought is saved." → Lo dejamos aquí. Lo que trajiste está guardado. Vuelve cualquier día con otra pregunta.

### 3. "I'll use it myself"

- "Good. Use it, then come back" → Muy bien. Úsala y después vuelve y cuéntame cómo fue.

## the-end.md

### 1. The end

- "That's it: your brain is ready" →

```text
Ya está: tu cerebro está listo, y ya lo has usado.

Lo que tienes ahora:
- el mapa de tu trabajo, en tu cerebro y en Notion
- <project>, con lo que elegiste
- una copia privada que solo tú puedes abrir

A partir de ahora, escríbeme aquí cuando quieras:
- pregunta: «¿En qué quedamos con Robin?»
- trae algo: «Guarda esto en mi cerebro», con un archivo o unas notas
- dime qué cambió: «El cliente lo pasó al 15 de mayo». Te enseño la fecha de antes y la nueva, y solo cambio algo si me dices que sí.

Tus otras áreas y proyectos están aquí cuando los quieras.
```

- "I couldn't check your private copy." → No pude comprobar tu copia privada.
- "One thing to look at:" → Una cosa por revisar: Robin Vale aparece dos veces. ¿Las junto en una?

### 3. The schedule

- "A scheduled run in Codex isn't ready yet" → Codex todavía no puede hacer las ejecuciones programadas: usa Claude Code para el horario.
- "A scheduled run in Codex reads Notion" → Una ejecución programada en Codex lee Notion con tu token. Sin él, usa Claude Code para el horario, o di tú «ponte al día».
- "Until then, say" → Hasta entonces, di «ponte al día» cuando quieras.
- "Fine. Say" → Está bien. Di «ponte al día» cuando quieras, o «programa mi cerebro» si cambias de idea.
- "Your brain is in a folder" → Tu cerebro está en una carpeta que tu Mac protege, así que puede que ahí nunca arranque solo. Di «ponte al día» cuando quieras.

### They only have the Claude app

- "For this your computer needs one more piece" → Para esto falta una pieza en tu equipo: el comando de Claude, que funciona con la aplicación cerrada. Lo instalo yo desde Anthropic, y después inicias sesión en Claude una vez más, en un terminal. Es la misma cuenta.
- "One last step, in a terminal" → Un último paso, en un terminal tuyo, no en este chat. Pega esta línea y pulsa Intro. Se abre tu navegador: apruébalo y ya está. Avísame cuando diga «Guardado».
- "Claude opens first" → Primero se abre Claude: elige que confías en esta carpeta y escribe /exit. Después se abre tu navegador.

## notion-ai.md

### They show a need, and don't ask about Notion AI

- "Say 'schedule my brain' and I set it up." → Di «programa mi cerebro» y lo preparo.

### They ask whether to pay for it

- "It costs <price>" → Cuesta <price> por persona al mes, según la página de Notion de hoy.
- "I couldn't read the price now" → No pude leer el precio ahora: está en https://www.notion.com/pricing.
- "Notion AI records an online meeting" → Notion AI graba una reunión en línea y escribe las notas por ti, y yo guardo lo que tú elijas. Viene con el plan Business de Notion. <cost> Si más adelante vuelves al plan gratuito, Notion limita lo que puedes añadir desde entonces. La forma gratuita: pega lo que se dijo o arrastra el archivo, y yo escribo las notas. Tú decides, y tu cerebro funciona igual de las dos formas.
- "Notion Brain Assistant answers questions" → Notion Brain Assistant responde preguntas en el teléfono: se vio el 28 de diciembre de 2026, en un espacio de trabajo. No se sabe si sus botones funcionan ahí. Viene con el plan Business de Notion. <cost> La forma gratuita: la aplicación de Claude o de ChatGPT en tu teléfono, que puede mirar tu cerebro en Notion. Las dos ven solo lo que está en Notion, no todo tu cerebro. Tú decides.
- "Notion's AI can work" → La IA de Notion puede trabajar con tu equipo apagado, pero solo con lo que está en Notion, y nada entra en tu cerebro hasta que tu equipo se enciende otra vez. Viene con el plan Business de Notion. <cost> La forma gratuita: tu cerebro se pone al día solo cuando tu equipo está encendido. Tú decides.

## report.md

The setup report stays in English: it goes to the product's repository, which others read. Say so when you show it: «El reporte está en inglés porque lo lee el equipo del producto.»

### The setup report

- "One favour, if you like." → Un favor, si quieres. Este es un reporte corto de cómo fue la configuración: solo números y códigos, sin nombres y sin nada de lo que escribiste.
- "Shall I send this report" → ¿Envío este reporte a quienes hacen Sentina PCS, para que mejoren la configuración? Se convierte en una página pública de GitHub, con tu nombre de GitHub. No se envía nada más.

## backup.md

### The report's last line

- "Not backed up: <reason>." → Sin copia de seguridad: <reason>. Di «arregla mi copia de seguridad».
- "<n> changes not backed up yet" → <n> cambios todavía sin copia de seguridad (Copia de seguridad al final de cada ejecución: recuérdamelo).
- "Not run: off-working-branch." → Not run: off-working-branch. El cerebro no está en su rama de trabajo; di «arregla mi copia de seguridad» en una sesión del cerebro.
- "no backup is set up" → no hay ninguna copia de seguridad configurada
- "the brain is not on its working branch" → el cerebro no está en su rama de trabajo
- "your backup has changes" → tu copia de seguridad tiene cambios que no están en tu equipo
- "GitHub sign-in needed" → hay que iniciar sesión en GitHub
- "GitHub can't be reached" → no se puede conectar con GitHub; revisa tu conexión
- "the push failed" → no se pudo enviar la copia

### Off the working branch, at the start of a run

- "Your brain is on branch" → Tu cerebro está en la rama add-notes, no en main. ¿Lo arreglo primero? Traeré ese trabajo de vuelta a main, aquí en tu equipo.
- "Not backed up: the brain" → Sin copia de seguridad: el cerebro no está en su rama de trabajo. Di «arregla mi copia de seguridad».

### "Fix my backup"

- "Say "fix my backup" in a session" → Di «arregla mi copia de seguridad» en una sesión de tu cerebro.
- "Your backup isn't a GitHub repository" → Tu copia de seguridad no está en un repositorio de GitHub que yo pueda comprobar: asegúrate de que sea privado.
- "Your brain folder isn't a Git repository" → La carpeta de tu cerebro no es un repositorio de Git: ejecuta `brain init` en ella, o dime dónde está tu cerebro.

### Check 4: bringing the work back, locally

- "Your work on add-notes" → Voy a traer tu trabajo de add-notes, 2 cambios, a la copia principal de tu cerebro, y después quito add-notes. ¿Sigo?
- "Which of these is your brain?" → ¿Cuál de estas es tu cerebro?
- "Two changes touch the same lines" → Dos cambios tocan las mismas líneas en <files>. Dime cuál conservo, o arréglalo en tu editor y di otra vez «arregla mi copia de seguridad».

### Check 5: the push

- "Your backup has changes this copy" → Tu copia de seguridad tiene cambios que no están en tu equipo, hechos en otro equipo o en la web de GitHub. No los he mezclado: no se ha perdido nada en ninguno de los dos lados.

### The end

- "Backup fixed:" → Copia de seguridad arreglada: <n> cambios guardados en ella.
- "Backup checked: nothing to fix." → Copia de seguridad revisada: no hay nada que arreglar.

### The brain's warnings, and "I know"

- "<k> more: say" → <k> más: di «muestra los avisos de mi cerebro».

## own-skills.md

### Make it theirs

- "I'll make brain-catch-up your own version." → Voy a hacer una versión tuya de brain-catch-up. Ninguna actualización la cambiará y, cuando cambie la del producto, te mostraré las novedades. ¿Uso también tu versión en las ejecuciones programadas?

### A commit that is refused (`SKILL_EDITED`)

- "That changes brain-catch-up" → Eso cambia brain-catch-up, una skill de Sentina PCS. ¿Lo conservo como versión tuya o descarto el cambio?

### "Upgrade my brain", «actualiza mi cerebro»

- "I'll get the newest version" → Voy a traer la versión más nueva del programa, que puede tardar unos minutos, y después actualizo tu cerebro con ella. ¿Lo hago?

### An upgrade that stops (`UPGRADE_NEEDS_YOU`)

- "You changed <skill>." → Cambiaste <skill>.
- "The product no longer has" → El producto ya no tiene <skill>, y tú la cambiaste.
- "This release has a skill" → Esta versión trae una skill que se llama <skill>, y tú tienes otra con el mismo nombre.
- "You changed the brain's writing rules." → Cambiaste las reglas de escritura del cerebro.
- "Your <skill or Factory>" → Tu <skill or Factory> usa un nombre que esta versión cambió
