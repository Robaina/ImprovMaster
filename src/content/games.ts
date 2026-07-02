/**
 * Improv game library.
 *
 * To add a new game: append a new object to the `games` array below.
 * Fill in every required field of `Game` (see ./types.ts) in both English
 * and Spanish. `categories` must only use keys from `gameCategories`.
 * Use `\n\n` inside `howToPlay` to separate paragraphs and lines starting
 * with "- " for bulleted steps. No other code changes are needed — the app
 * picks up new entries automatically.
 */

import type { Bilingual, Game } from './types';

export const gameCategories = {
  warmup: { en: 'Warm-up', es: 'Calentamiento' },
  scene: { en: 'Scene work', es: 'Escenas' },
  narrative: { en: 'Narrative', es: 'Narrativa' },
  musical: { en: 'Musical', es: 'Musical' },
  guessing: { en: 'Guessing', es: 'Adivinanza' },
  verbal: { en: 'Verbal', es: 'Verbal' },
} as const satisfies Record<string, Bilingual>;

export type GameCategory = keyof typeof gameCategories;

export const games: Game[] = [
  {
    id: 'freeze-tag',
    name: { en: 'Freeze Tag', es: 'Congelados' },
    tagline: {
      en: 'Shout freeze, steal a pose, start a brand-new scene.',
      es: 'Grita «¡congelados!», roba una pose y arranca una escena nueva.',
    },
    categories: ['scene', 'warmup'],
    players: { en: '4+', es: '4+' },
    howToPlay: {
      en:
        'Two players start a scene, ideally with big physical movement. ' +
        'The rest of the group watches from the sides, ready to jump in.\n\n' +
        'At any moment, anyone watching can shout "Freeze!". Both players ' +
        'freeze exactly as they are. The person who called it tags one ' +
        'player out, copies their frozen pose as precisely as possible, and ' +
        'starts a completely new scene justified by that physical position.\n\n' +
        'The game keeps rolling with fresh freezes and fresh scenes. End it ' +
        'when energy peaks — usually after everyone has jumped in at least once.',
      es:
        'Dos personas empiezan una escena, a poder ser con mucho movimiento ' +
        'físico. El resto del grupo observa desde los lados, listo para entrar.\n\n' +
        'En cualquier momento, alguien del grupo grita «¡Congelados!». Ambos ' +
        'se quedan inmóviles tal y como están. Quien ha gritado toca a uno de ' +
        'los dos para sacarlo, copia su pose congelada con la mayor exactitud ' +
        'posible y arranca una escena completamente nueva que justifique esa ' +
        'postura.\n\n' +
        'El juego sigue encadenando congelados y escenas nuevas. Se corta ' +
        'cuando la energía está en lo más alto, normalmente cuando ya ha ' +
        'entrado todo el mundo al menos una vez.',
    },
    tips: {
      en:
        'Freeze on interesting physical positions, not on punchlines — the ' +
        'pose is the gift for the next scene.',
      es:
        'Congela en posturas físicas interesantes, no después de un chiste: ' +
        'la pose es el regalo para la siguiente escena.',
    },
    example: {
      en:
        'Two players frozen mid arm-wrestle become a surgeon and a nurse ' +
        'fighting over the last scalpel.',
      es:
        'Dos personas congeladas echando un pulso se convierten en cirujana ' +
        'y enfermero peleándose por el último bisturí.',
    },
  },
  {
    id: 'alphabet',
    name: { en: 'Alphabet', es: 'Abecedario' },
    tagline: {
      en: 'A scene where each line must start with the next letter, A to Z.',
      es: 'Una escena donde cada frase empieza por la siguiente letra, de la A a la Z.',
    },
    categories: ['verbal', 'scene'],
    players: { en: '2–3', es: '2–3' },
    howToPlay: {
      en:
        'Get a suggestion for a scene (a location or relationship works ' +
        'well) and a starting letter from the audience.\n\n' +
        'The first line of dialogue must begin with that letter. The next ' +
        'line must begin with the next letter of the alphabet, and so on, ' +
        'wrapping around from Z back to A until the full alphabet is used.\n\n' +
        'The scene ends when you land the final letter — ideally on a line ' +
        'that also closes the story. The app has a built-in letter tracker ' +
        'so nobody loses count: open it from this page and it highlights the ' +
        'letter you are on.',
      es:
        'Pide al público una sugerencia para la escena (un lugar o una ' +
        'relación funcionan muy bien) y una letra para empezar.\n\n' +
        'La primera frase del diálogo debe empezar por esa letra. La ' +
        'siguiente frase, por la letra siguiente del abecedario, y así ' +
        'sucesivamente, volviendo de la Z a la A hasta completar las 27 ' +
        'letras. Ojo: en español el abecedario incluye la Ñ.\n\n' +
        'La escena termina al llegar a la última letra, idealmente con una ' +
        'frase que además cierre la historia. La app tiene un marcador de ' +
        'letras integrado para que nadie pierda la cuenta: ábrelo desde esta ' +
        'página y verás resaltada la letra que toca.',
    },
    tips: {
      en:
        'Keep the scene moving forward instead of hunting for clever words — ' +
        'a boring "X" line in a great story beats a great "X" line in a dead scene.',
      es:
        'Haz que la escena avance en vez de buscar palabras ingeniosas: una ' +
        'frase sosa con la Ñ dentro de una buena historia vale más que un ' +
        'chiste brillante en una escena muerta.',
    },
    example: {
      en:
        '"Anyone seen my keys?" / "Behind the couch, as always." / ' +
        '"Can\'t believe I checked everywhere but there."',
      es:
        '«¿Alguien ha visto mis llaves?» / «Bajo el sofá, como siempre.» / ' +
        '«Claro, el único sitio donde no he mirado.»',
    },
    helperLink: '/alphabet',
  },
  {
    id: 'party-quirks',
    name: { en: 'Party Quirks', es: 'Invitados con secreto' },
    tagline: {
      en: 'A host must guess who — or what — their bizarre party guests are.',
      es: 'Un anfitrión debe adivinar quiénes —o qué— son sus extraños invitados.',
    },
    categories: ['guessing', 'scene'],
    players: { en: '4–5', es: '4–5' },
    howToPlay: {
      en:
        'One player is the party host and leaves the room (or covers their ' +
        'ears). The audience assigns each remaining player a secret quirk: a ' +
        'strange identity, obsession, or condition — the weirder the better.\n\n' +
        'The host starts preparing the party. Guests arrive one at a time, ' +
        'ringing an imaginary doorbell, and play their quirk through behavior ' +
        'and dialogue without ever naming it.\n\n' +
        'The host mingles and, once they think they know a quirk, works the ' +
        'guess into conversation ("You can leave now, Napoleon — the party is ' +
        'no place to invade"). A guessed guest exits. The game ends when all ' +
        'quirks are guessed or the host gives up.',
      es:
        'Una persona hace de anfitriona y sale de la sala (o se tapa los ' +
        'oídos). El público asigna a cada invitado un secreto: una identidad ' +
        'extraña, una obsesión o una condición peculiar; cuanto más rara, mejor.\n\n' +
        'El anfitrión empieza a preparar la fiesta. Los invitados llegan de ' +
        'uno en uno, tocando un timbre imaginario, e interpretan su secreto ' +
        'con comportamiento y diálogo, sin nombrarlo nunca.\n\n' +
        'El anfitrión conversa con todos y, cuando cree saber un secreto, ' +
        'cuela la respuesta en la conversación («Ya puedes irte, Napoleón, ' +
        'que esta fiesta no se invade»). El invitado adivinado se marcha. El ' +
        'juego termina cuando se adivinan todos los secretos o el anfitrión ' +
        'se rinde.',
    },
    tips: {
      en:
        'Guests: escalate your clues gradually — start subtle and get more ' +
        'obvious each time the host circles back to you.',
      es:
        'Invitados: dosificad las pistas; empezad sutiles y sed cada vez más ' +
        'evidentes cuando el anfitrión vuelva a hablar con vosotros.',
    },
    example: {
      en:
        'Quirks: "thinks everyone is their reflection", "a slowly melting ' +
        'snowman", "narrating their own life as a nature documentary".',
      es:
        'Secretos: «cree que todos son su reflejo», «un muñeco de nieve que ' +
        'se derrite poco a poco», «narra su propia vida como un documental».',
    },
  },
  {
    id: 'sit-stand-kneel',
    name: { en: 'Sit, Stand, Kneel', es: 'Sentado, de pie, agachado' },
    tagline: {
      en: 'Three players, three postures — never two the same at once.',
      es: 'Tres personas, tres posturas... y nunca dos iguales a la vez.',
    },
    categories: ['scene'],
    players: { en: '3', es: '3' },
    howToPlay: {
      en:
        'Three players improvise a scene from an audience suggestion, with ' +
        'one rule: at every moment, one player must be sitting, one standing, ' +
        'and one kneeling (or crouching).\n\n' +
        'Whenever a player changes posture, the other two must immediately ' +
        'adjust so all three positions are covered again — and every change ' +
        'must be justified inside the story, not just done mechanically.\n\n' +
        'Play a full scene with a beginning and an end; the fun is watching ' +
        'the cast invent reasons to sit, stand and kneel that make sense in ' +
        'the fiction.',
      es:
        'Tres personas improvisan una escena a partir de una sugerencia del ' +
        'público, con una regla: en todo momento debe haber una sentada, una ' +
        'de pie y una agachada (o de rodillas).\n\n' +
        'Cada vez que alguien cambia de postura, los otros dos deben ' +
        'reajustarse de inmediato para que las tres posiciones vuelvan a ' +
        'estar cubiertas, y cada cambio tiene que justificarse dentro de la ' +
        'historia, no hacerse de forma mecánica.\n\n' +
        'Se juega una escena completa, con principio y final; la gracia está ' +
        'en ver al elenco inventar motivos para sentarse, levantarse o ' +
        'agacharse que tengan sentido en la ficción.',
    },
    tips: {
      en:
        'Change posture on purpose to force your partners to move — it ' +
        'injects action into scenes that start talking heads.',
      es:
        'Cambia de postura a propósito para obligar a tus compañeros a ' +
        'moverse: inyecta acción cuando la escena se queda en pura charla.',
    },
  },
  {
    id: 'genre-replay',
    name: { en: 'Genre Replay', es: 'Repetición por géneros' },
    tagline: {
      en: 'The same scene replayed as film noir, horror, musical and more.',
      es: 'La misma escena repetida como cine negro, terror, musical y más.',
    },
    categories: ['scene', 'narrative', 'musical'],
    players: { en: '2–4', es: '2–4' },
    howToPlay: {
      en:
        'Play a short, simple, everyday scene from an audience suggestion — ' +
        'about a minute long, with a clear beginning, middle and end.\n\n' +
        'Then ask the audience for film or theatre genres: western, horror, ' +
        'telenovela, musical, silent film... Replay the same scene in each ' +
        'genre, keeping the same characters, events and rough dialogue, but ' +
        'transforming the style completely.\n\n' +
        'Three or four replays is usually the sweet spot. The game ends after ' +
        'the last genre.',
      es:
        'Se improvisa una escena corta y cotidiana a partir de una ' +
        'sugerencia del público: alrededor de un minuto, con principio, nudo ' +
        'y desenlace claros.\n\n' +
        'Después se piden al público géneros de cine o teatro: wéstern, ' +
        'terror, telenovela, musical, cine mudo... La misma escena se repite ' +
        'en cada género, manteniendo personajes, hechos y diálogo ' +
        'aproximado, pero transformando el estilo por completo.\n\n' +
        'Tres o cuatro repeticiones suelen ser la medida justa. El juego ' +
        'termina tras el último género.',
    },
    tips: {
      en:
        'Make the base scene almost boringly clear — the comedy comes from ' +
        'the genre contrast, not from a complicated plot.',
      es:
        'Haz la escena base casi aburrida de tan clara: la comedia sale del ' +
        'contraste de géneros, no de una trama enrevesada.',
    },
    example: {
      en:
        'Base scene: returning a broken toaster. In horror, the toaster ' +
        'whispers; in the musical, the refund becomes a power ballad.',
      es:
        'Escena base: devolver una tostadora rota. En terror, la tostadora ' +
        'susurra; en el musical, el reembolso se convierte en balada épica.',
    },
  },
  {
    id: 'emotional-rollercoaster',
    name: { en: 'Emotional Rollercoaster', es: 'Montaña rusa de emociones' },
    tagline: {
      en: 'A scene where the emotions switch on a dime, on command.',
      es: 'Una escena donde la emoción cambia de golpe, a la orden.',
    },
    categories: ['scene', 'warmup'],
    players: { en: '2–3', es: '2–3' },
    howToPlay: {
      en:
        'Collect a list of emotions from the audience — joy, jealousy, ' +
        'paranoia, smugness, grief — and get a suggestion to start a scene.\n\n' +
        'The players begin the scene normally. A host calls out emotions from ' +
        'the list at any moment, and every player must instantly shift into ' +
        'that emotion while keeping the story and dialogue coherent.\n\n' +
        'End on an emotion that lets the scene close with a bang — the host ' +
        'controls the ride, so save an extreme one for the finale.',
      es:
        'Pide al público una lista de emociones —alegría, celos, paranoia, ' +
        'chulería, pena— y una sugerencia para arrancar la escena.\n\n' +
        'Los actores empiezan la escena con normalidad. Una persona hace de ' +
        'conductor y va cantando emociones de la lista en cualquier momento; ' +
        'todos deben cambiar al instante a esa emoción sin romper la ' +
        'coherencia de la historia ni del diálogo.\n\n' +
        'Conviene terminar con una emoción que permita cerrar por todo lo ' +
        'alto: quien conduce controla la montaña rusa, así que guarda una ' +
        'emoción extrema para el final.',
    },
    tips: {
      en:
        'Commit to each emotion at 100% with your whole body — half-hearted ' +
        'switches kill the game.',
      es:
        'Entrégate a cada emoción al cien por cien y con todo el cuerpo: los ' +
        'cambios tibios matan el juego.',
    },
  },
  {
    id: 'worlds-worst',
    name: { en: 'World\'s Worst', es: 'El peor del mundo' },
    tagline: {
      en: 'Rapid-fire snapshots of the worst possible person for the job.',
      es: 'Ráfagas de la peor persona posible para cada oficio.',
    },
    categories: ['warmup', 'verbal'],
    players: { en: 'Whole group', es: 'Todo el grupo' },
    howToPlay: {
      en:
        'The group stands in a line at the back. A host asks the audience ' +
        'for a profession or situation: "the world\'s worst... surgeon", ' +
        '"lifeguard", "wedding DJ".\n\n' +
        'Anyone with an idea steps forward and plays a two-to-five-second ' +
        'snapshot of the world\'s worst version — one line or one action — ' +
        'then steps back. Several people can go for the same prompt.\n\n' +
        'When the ideas dry up, the host asks for a new suggestion. Play ' +
        'three or four rounds and end on a big laugh.',
      es:
        'El grupo se coloca en fila al fondo. Una persona conduce y pide al ' +
        'público una profesión o situación: «el peor cirujano del mundo», ' +
        '«el peor socorrista», «el peor DJ de bodas».\n\n' +
        'Quien tenga una idea da un paso al frente e interpreta durante dos ' +
        'a cinco segundos la peor versión del mundo —una frase o una ' +
        'acción— y vuelve a la fila. Pueden salir varias personas con la ' +
        'misma consigna.\n\n' +
        'Cuando se agotan las ideas, se pide una sugerencia nueva. Con tres ' +
        'o cuatro rondas basta; se cierra con una carcajada grande.',
    },
    tips: {
      en:
        'Step out fast and trust the first idea — hesitation is the only way ' +
        'to fail this game.',
      es:
        'Sal rápido y confía en la primera idea: dudar es la única forma de ' +
        'fallar en este juego.',
    },
    example: {
      en:
        'World\'s worst lifeguard: "I\'ll save you right after this level!" ' +
        '(never looks up from phone).',
      es:
        'El peor socorrista del mundo: «¡Te salvo en cuanto pase esta ' +
        'pantalla!» (sin levantar la vista del móvil).',
    },
  },
  {
    id: 'dubbing',
    name: { en: 'Dubbing', es: 'Doblaje' },
    tagline: {
      en: 'Two players move their lips, two others put words in their mouths.',
      es: 'Dos actores mueven los labios y otros dos les ponen la voz.',
    },
    categories: ['scene', 'verbal'],
    players: { en: '4', es: '4' },
    howToPlay: {
      en:
        'Two players act out a scene on stage moving their mouths but making ' +
        'no sound. Two other players sit at the sides with microphones (real ' +
        'or imaginary) and provide all the voices, like a badly dubbed film.\n\n' +
        'The actors lead with physicality and lip movement; the dubbers must ' +
        'match the mouth flaps and justify the actions. At the same time, ' +
        'whatever the dubbers say, the actors must physically commit to.\n\n' +
        'It is a constant two-way negotiation. Play one full scene from an ' +
        'audience suggestion and end when the story resolves.',
      es:
        'Dos actores interpretan una escena en el escenario moviendo la boca ' +
        'pero sin emitir sonido. Otras dos personas, sentadas a los lados con ' +
        'micrófono (real o imaginario), ponen todas las voces, como en una ' +
        'película mal doblada.\n\n' +
        'Los actores proponen con el cuerpo y el movimiento de labios; los ' +
        'dobladores deben encajar sus frases en ese movimiento y justificar ' +
        'las acciones. A la vez, todo lo que digan los dobladores, los ' +
        'actores tienen que asumirlo físicamente.\n\n' +
        'Es una negociación constante en ambos sentidos. Se juega una escena ' +
        'completa a partir de una sugerencia del público y se cierra cuando ' +
        'la historia se resuelve.',
    },
    tips: {
      en:
        'Actors: open and close your mouth in clear, short bursts — endless ' +
        'lip-wiggling leaves your dubber stranded mid-sentence.',
      es:
        'Actores: abrid y cerrad la boca en frases claras y cortas; mover ' +
        'los labios sin parar deja a vuestro doblador tirado a media frase.',
    },
    example: {
      en:
        'The actor triumphantly holds up a fish; the dubber declares: "At ' +
        'last... my father\'s slipper!" Now the actor must treat it as a slipper.',
      es:
        'El actor levanta un pez con gesto triunfal y el doblador anuncia: ' +
        '«¡Por fin... la zapatilla de mi padre!». Ahora el pez es una zapatilla.',
    },
  },
  {
    id: 'yes-and',
    name: { en: 'Yes, And', es: 'Sí, y además' },
    tagline: {
      en: 'The core improv muscle: accept every offer and build on it.',
      es: 'El músculo básico de la impro: aceptar cada propuesta y sumar.',
    },
    categories: ['warmup', 'verbal'],
    players: { en: '2+', es: '2+' },
    howToPlay: {
      en:
        'In pairs (or around a circle), one person makes a statement: "We\'re ' +
        'painting the house today." The partner replies starting with "Yes, ' +
        'and..." — accepting the reality and adding new information: "Yes, ' +
        'and I bought glow-in-the-dark paint."\n\n' +
        'Keep alternating "Yes, and" lines, letting the situation grow more ' +
        'specific and more absurd with each addition. Never deny, never ' +
        'question, never say "yes, but".\n\n' +
        'Run each conversation for a minute or two, then switch partners or ' +
        'start a fresh topic. It is a warm-up: the goal is flow, not comedy.',
      es:
        'En parejas (o en círculo), una persona lanza una afirmación: «Hoy ' +
        'pintamos la casa». La otra responde empezando con «Sí, y además...», ' +
        'aceptando esa realidad y añadiendo información nueva: «Sí, y además ' +
        'he comprado pintura fosforescente».\n\n' +
        'Se van alternando frases de «sí, y además», dejando que la ' +
        'situación se vuelva más concreta y más absurda con cada aportación. ' +
        'Nunca se niega, nunca se cuestiona, nunca se dice «sí, pero».\n\n' +
        'Cada conversación dura uno o dos minutos; luego se cambia de pareja ' +
        'o de tema. Es un calentamiento: el objetivo es fluir, no hacer gracia.',
    },
    tips: {
      en:
        'Add one specific detail per turn instead of a whole plot — small ' +
        'bricks build taller towers.',
      es:
        'Añade un detalle concreto por turno en vez de una trama entera: con ' +
        'ladrillos pequeños se levantan torres más altas.',
    },
    example: {
      en:
        '"We\'re opening a bakery." / "Yes, and it only sells bread shaped ' +
        'like celebrities." / "Yes, and the Elvis baguette is our bestseller."',
      es:
        '«Vamos a abrir una panadería.» / «Sí, y además solo vende pan con ' +
        'forma de famosos.» / «Sí, y además la baguete de Elvis es la ' +
        'estrella.»',
    },
  },
  {
    id: 'blind-line',
    name: { en: 'Blind Line', es: 'Frases a ciegas' },
    tagline: {
      en: 'Random lines written by the audience must be justified mid-scene.',
      es: 'Frases escritas por el público que hay que justificar en plena escena.',
    },
    categories: ['scene', 'verbal'],
    players: { en: '2–3', es: '2–3' },
    howToPlay: {
      en:
        'Before the show, the audience writes short lines on slips of paper — ' +
        'quotes, nonsense, movie lines, anything. The slips are scattered on ' +
        'the stage floor, text hidden.\n\n' +
        'Players improvise a scene from a suggestion. Every so often, a ' +
        'player picks up a slip and reads it out loud, cold, as their next ' +
        'line of dialogue — then the whole cast must justify it and weave it ' +
        'into the story.\n\n' +
        'Use six to ten slips per scene. The scene ends when the story ' +
        'closes, ideally with a final slip as the last line.',
      es:
        'Antes de la función, el público escribe frases cortas en papelitos: ' +
        'citas, disparates, frases de película, lo que sea. Los papelitos se ' +
        'reparten por el suelo del escenario, con el texto oculto.\n\n' +
        'Se improvisa una escena a partir de una sugerencia. Cada cierto ' +
        'tiempo, un actor coge un papelito y lo lee en voz alta, sin mirarlo ' +
        'antes, como su siguiente frase de diálogo; después todo el elenco ' +
        'debe justificarla e integrarla en la historia.\n\n' +
        'Con seis a diez papelitos por escena es suficiente. La escena ' +
        'termina cuando la historia se cierra, idealmente con un último ' +
        'papelito como frase final.',
    },
    tips: {
      en:
        'Read the slip with full character conviction, whatever it says — ' +
        'the justification lands better when the delivery never wavers.',
      es:
        'Lee el papelito con total convicción de personaje, diga lo que ' +
        'diga: la justificación funciona mejor si la entrega no titubea.',
    },
    example: {
      en:
        'Mid marriage-proposal, the slip says "The tuna is not fresh." The ' +
        'proposer sighs: "That\'s what my heart has been trying to tell you."',
      es:
        'En plena pedida de mano, el papelito dice «El atún no está fresco». ' +
        'Quien se declara suspira: «Eso es lo que mi corazón intentaba decirte».',
    },
  },
  {
    id: 'expert-double-figures',
    name: { en: 'Expert Double Figures', es: 'Experto a cuatro manos' },
    tagline: {
      en: 'One player is the voice, the other is the arms of a world expert.',
      es: 'Una persona pone la voz y otra pone los brazos de un experto mundial.',
    },
    categories: ['scene', 'verbal'],
    players: { en: '2–4', es: '2–4' },
    howToPlay: {
      en:
        'One player stands with their hands behind their back; a second ' +
        'player hides behind them and slips their arms through, becoming the ' +
        'expert\'s hands. Ask the audience for an absurd field of expertise.\n\n' +
        'The front player is a world-renowned expert giving a talk or an ' +
        'interview (a third player can host). The face talks, the borrowed ' +
        'hands gesture, demonstrate, scratch, point — and the speaker must ' +
        'justify everything the hands do.\n\n' +
        'Run it as a short lecture or interview, four to five minutes, and ' +
        'end with a grand closing demonstration.',
      es:
        'Una persona se coloca con las manos a la espalda; otra se esconde ' +
        'detrás y pasa los brazos por delante, convirtiéndose en las manos ' +
        'del experto. Pide al público una especialidad absurda.\n\n' +
        'La persona de delante es una eminencia mundial dando una charla o ' +
        'una entrevista (una tercera puede hacer de presentadora). La cara ' +
        'habla y las manos prestadas gesticulan, demuestran, se rascan, ' +
        'señalan... y quien habla debe justificar todo lo que hagan las manos.\n\n' +
        'Se juega como una pequeña conferencia o entrevista de cuatro o ' +
        'cinco minutos, con una gran demostración final como cierre.',
    },
    tips: {
      en:
        'Hands: make big, clear offers and occasionally betray the speaker — ' +
        'watching the expert justify a rogue gesture is the heart of the game.',
      es:
        'Manos: haced propuestas grandes y claras y traicionad de vez en ' +
        'cuando a quien habla; ver al experto justificar un gesto rebelde es ' +
        'el corazón del juego.',
    },
    example: {
      en:
        'Expert in extreme origami: the hands suddenly mime folding something ' +
        'enormous. "And this, of course, is how we folded the Eiffel Tower."',
      es:
        'Experto en papiroflexia extrema: las manos miman de pronto un ' +
        'pliegue gigantesco. «Y así, por supuesto, plegamos la Torre Eiffel.»',
    },
  },
  {
    id: 'new-choice',
    name: { en: 'New Choice', es: 'Otra opción' },
    tagline: {
      en: 'A bell rings and the last line must be replaced — again and again.',
      es: 'Suena la campana y hay que sustituir la última frase, una y otra vez.',
    },
    categories: ['scene', 'verbal'],
    players: { en: '2–3', es: '2–3' },
    howToPlay: {
      en:
        'Players improvise a scene from a suggestion while a host watches ' +
        'with a bell (or just shouts "New choice!").\n\n' +
        'Whenever the bell rings, the player who spoke last must immediately ' +
        'replace their last line or action with a different one. The host can ' +
        'ring repeatedly on the same line, forcing three, four, five ' +
        'alternatives — and the scene continues from whichever version stands ' +
        'when the ringing stops.\n\n' +
        'The scene ends normally when the story resolves. Hosts: ring on ' +
        'strong moments, then let the cast run with the wildest choice.',
      es:
        'Se improvisa una escena a partir de una sugerencia mientras una ' +
        'persona conduce con una campana (o simplemente grita «¡Otra opción!»).\n\n' +
        'Cada vez que suena la campana, quien acaba de hablar debe sustituir ' +
        'de inmediato su última frase o acción por otra distinta. Se puede ' +
        'hacer sonar varias veces sobre la misma frase, forzando tres, ' +
        'cuatro o cinco alternativas; la escena continúa desde la versión ' +
        'que queda en pie cuando deja de sonar.\n\n' +
        'La escena termina con normalidad cuando la historia se resuelve. ' +
        'Para quien conduce: toca la campana en momentos fuertes y luego deja ' +
        'que el elenco corra con la opción más loca.',
    },
    tips: {
      en:
        'Do not save your best line for later — burn the obvious choice ' +
        'first and let the bell dig up the gold.',
      es:
        'No te guardes la mejor frase para luego: quema primero la opción ' +
        'obvia y deja que la campana desentierre el oro.',
    },
    example: {
      en:
        '"I brought you flowers." (ding) "I brought you soup." (ding) "I ' +
        'brought you the engine of your car, sorry."',
      es:
        '«Te he traído flores.» (¡ding!) «Te he traído sopa.» (¡ding!) «Te ' +
        'he traído el motor de tu coche, perdón.»',
    },
  },
  {
    id: 'restaurant',
    name: { en: 'The Restaurant', es: 'El restaurante' },
    tagline: {
      en: 'One waiter, impossible customers, and a kitchen on the brink.',
      es: 'Un camarero, clientes imposibles y una cocina al borde del colapso.',
    },
    categories: ['scene'],
    players: { en: '3–5', es: '3–5' },
    howToPlay: {
      en:
        'One player is the waiter of a restaurant suggested by the audience ' +
        '(the theme colors everything: a pirate restaurant, a restaurant on ' +
        'the Moon...). The rest are customers and kitchen staff.\n\n' +
        'Customers arrive in ones and twos, each with a strong character and ' +
        'an escalating demand. The waiter juggles tables, relays orders to an ' +
        'increasingly chaotic kitchen, and tries to keep everyone happy.\n\n' +
        'Let the problems compound — wrong dishes, feuding tables, a critic ' +
        'in the corner — until everything collapses or resolves in one big ' +
        'final moment, which ends the scene.',
      es:
        'Una persona hace de camarero en un restaurante sugerido por el ' +
        'público (el tema lo tiñe todo: un restaurante pirata, un ' +
        'restaurante en la Luna...). El resto son clientes y personal de cocina.\n\n' +
        'Los clientes van llegando de uno en uno o por parejas, cada cual ' +
        'con un personaje marcado y una exigencia que va a más. El camarero ' +
        'hace malabares entre mesas, pasa comandas a una cocina cada vez más ' +
        'caótica e intenta tener contento a todo el mundo.\n\n' +
        'Deja que los problemas se acumulen —platos equivocados, mesas ' +
        'enfrentadas, un crítico en la esquina— hasta que todo estalla o se ' +
        'resuelve en un gran momento final, que cierra la escena.',
    },
    tips: {
      en:
        'Waiter, stay the calm center of the storm — the comedy grows from ' +
        'your increasingly heroic attempts to hold it together.',
      es:
        'Camarero, sé el centro sereno de la tormenta: la comedia crece con ' +
        'tus intentos cada vez más heroicos de mantenerlo todo en pie.',
    },
  },
  {
    id: 'superheroes',
    name: { en: 'Superheroes', es: 'Superhéroes' },
    tagline: {
      en: 'Ridiculous heroes with ridiculous powers save the world together.',
      es: 'Héroes ridículos con poderes ridículos salvan el mundo juntos.',
    },
    categories: ['scene', 'narrative'],
    players: { en: '4–5', es: '4–5' },
    howToPlay: {
      en:
        'Ask the audience for a world crisis and a superhero name for the ' +
        'first player — the sillier the better ("Captain Mild Inconvenience"). ' +
        'That hero starts alone, discovering the crisis and playing their ' +
        'name literally as their power.\n\n' +
        'Needing help, they summon a colleague — and as each new hero ' +
        'arrives, the hero already on stage names them ("Thank goodness, ' +
        'it\'s... Passive-Aggressive Girl!"). The newcomer instantly adopts ' +
        'whatever they were just named.\n\n' +
        'Once everyone is on stage, the team solves the crisis using only ' +
        'their absurd powers. Then heroes leave one by one, with a short ' +
        'goodbye each, until the first hero closes the scene alone.',
      es:
        'Pide al público una crisis mundial y un nombre de superhéroe para ' +
        'la primera persona, cuanto más ridículo mejor («Capitán Molestia ' +
        'Leve»). Ese héroe empieza en solitario, descubre la crisis e ' +
        'interpreta su nombre al pie de la letra como superpoder.\n\n' +
        'Al necesitar ayuda, invoca a un colega; cada vez que llega un héroe ' +
        'nuevo, quien ya está en escena lo bautiza («¡Menos mal, es... la ' +
        'Chica Pasivo-Agresiva!»). El recién llegado asume al instante el ' +
        'nombre que le acaban de poner.\n\n' +
        'Con todo el equipo en escena, resuelven la crisis usando solo sus ' +
        'poderes absurdos. Después los héroes se despiden y salen de uno en ' +
        'uno, hasta que el primero cierra la escena en solitario.',
    },
    tips: {
      en:
        'Name arriving heroes based on what the scene needs — a power that ' +
        'can plausibly (and absurdly) help with the crisis.',
      es:
        'Bautiza a los héroes que llegan pensando en lo que la escena ' +
        'necesita: un poder que pueda ayudar con la crisis de forma absurda ' +
        'pero verosímil.',
    },
    example: {
      en:
        'Crisis: the Moon is drifting away. Team: Captain Velcro, ' +
        'Slightly-Louder Man and The Apologizer. Somehow, it works.',
      es:
        'Crisis: la Luna se está alejando. Equipo: Capitán Velcro, el Hombre ' +
        'Que Habla Un Poco Más Alto y la Pedigüeña de Perdones. Y funciona.',
    },
  },
  {
    id: 'story-story-die',
    name: { en: 'Story Story Die', es: 'Cuenta o muere' },
    tagline: {
      en: 'Narrators build one story; stumble and you die dramatically.',
      es: 'Varios narradores tejen una historia; quien tropieza, muere en escena.',
    },
    categories: ['narrative', 'verbal'],
    players: { en: '4+', es: '4+' },
    howToPlay: {
      en:
        'Four or more storytellers stand in a line. A host gets a title for ' +
        'a never-told story from the audience and points at one storyteller, ' +
        'who starts narrating.\n\n' +
        'The host switches the pointing finger at any moment — mid-sentence, ' +
        'even mid-word — and the new storyteller must continue seamlessly. ' +
        'Anyone who hesitates, repeats, breaks grammar or derails the story ' +
        'is challenged by the audience shouting "Die!" and performs a ' +
        'dramatic death chosen by the host or the crowd.\n\n' +
        'The dead leave the line and the story restarts or continues with the ' +
        'survivors. The last storyteller alive finishes the tale and wins.',
      es:
        'Cuatro o más narradores se colocan en fila. Quien conduce pide al ' +
        'público el título de una historia jamás contada y señala a un ' +
        'narrador, que empieza a contarla.\n\n' +
        'El dedo cambia de objetivo en cualquier momento —a media frase, ' +
        'incluso a media palabra— y el nuevo narrador debe continuar sin ' +
        'costuras. Quien duda, repite, rompe la gramática o descarrila la ' +
        'historia recibe el grito del público («¡Muere!») y ejecuta una ' +
        'muerte dramática elegida por quien conduce o por el público.\n\n' +
        'Los muertos salen de la fila y la historia se retoma con los ' +
        'supervivientes. El último narrador en pie remata el cuento y gana.',
    },
    tips: {
      en:
        'Keep sentences simple and keep the protagonist moving — flowery ' +
        'clauses are where storytellers go to die.',
      es:
        'Usa frases sencillas y haz avanzar al protagonista: las oraciones ' +
        'recargadas son el cementerio de los narradores.',
    },
  },
  {
    id: 'one-word-story',
    name: { en: 'One-Word Story', es: 'Historia palabra a palabra' },
    tagline: {
      en: 'The group tells a single story, one word per person at a time.',
      es: 'El grupo cuenta una sola historia, aportando una palabra por cabeza.',
    },
    categories: ['narrative', 'verbal', 'warmup'],
    players: { en: '3+', es: '3+' },
    howToPlay: {
      en:
        'Stand in a circle. Get a title or theme from the audience. Going ' +
        'around the circle, each person adds exactly one word to a shared ' +
        'story — no more, no less.\n\n' +
        'The goal is a story that sounds like a single narrator wrote it: ' +
        'grammatical sentences, a protagonist, things happening. Say the ' +
        'obvious next word rather than a clever one; punctuation can be ' +
        'spoken ("period") or simply implied by intonation.\n\n' +
        'End when the story reaches a natural close — the group usually ' +
        'feels the final sentence coming and lands "The. End." together.',
      es:
        'En círculo, se pide al público un título o un tema. Siguiendo el ' +
        'orden del círculo, cada persona añade exactamente una palabra a una ' +
        'historia común: ni una más, ni una menos.\n\n' +
        'El objetivo es que la historia suene escrita por un solo narrador: ' +
        'frases gramaticales, un protagonista, cosas que pasan. Di la ' +
        'palabra obvia en vez de la ingeniosa; la puntuación se puede decir ' +
        'en voz alta («punto») o marcarse con la entonación.\n\n' +
        'Se termina cuando la historia llega a un cierre natural: el grupo ' +
        'suele sentir venir la última frase y remata con un «Fin» conjunto.',
    },
    tips: {
      en:
        'Listen to the whole sentence, not just the previous word — your job ' +
        'is to serve where the sentence is going.',
      es:
        'Escucha la frase entera, no solo la palabra anterior: tu trabajo es ' +
        'servir a donde va la frase.',
    },
    example: {
      en: '"Once" / "upon" / "a" / "time" / "a" / "grumpy" / "lighthouse" / "fell" / "in" / "love".',
      es: '«Érase» / «una» / «vez» / «un» / «faro» / «gruñón» / «que» / «se» / «enamoró».',
    },
  },
  {
    id: 'gibberish-interpreter',
    name: { en: 'Gibberish Interpreter', es: 'Intérprete de idioma inventado' },
    tagline: {
      en: 'A foreign expert speaks pure gibberish; the interpreter "translates".',
      es: 'Un experto extranjero habla en idioma inventado y su intérprete lo «traduce».',
    },
    categories: ['verbal', 'scene'],
    players: { en: '2–3', es: '2–3' },
    howToPlay: {
      en:
        'One player is a visiting expert who only speaks gibberish — an ' +
        'invented language with committed emotion and gesture. Another player ' +
        'is their interpreter. Ask the audience for the expert\'s field or ' +
        'the occasion (a press conference works great, with a third player ' +
        'asking questions).\n\n' +
        'The expert delivers passionate bursts of gibberish; the interpreter ' +
        'translates into real language. The translation must honor the tone ' +
        'and length of what was said: a ten-second tirade cannot become "No".\n\n' +
        'Actually, it can — once, as a joke. Alternate speeches and ' +
        'translations, escalate the topic, and end the scene with a final ' +
        'declaration and its translation.',
      es:
        'Una persona interpreta a un experto extranjero que solo habla un ' +
        'idioma inventado, con emoción y gestos totalmente comprometidos. ' +
        'Otra hace de intérprete. Pide al público la especialidad del ' +
        'experto o la ocasión (una rueda de prensa funciona de maravilla, ' +
        'con una tercera persona haciendo preguntas).\n\n' +
        'El experto suelta parrafadas apasionadas en su idioma inventado y ' +
        'el intérprete las traduce al idioma real. La traducción debe ' +
        'respetar el tono y la duración de lo dicho: una perorata de diez ' +
        'segundos no puede convertirse en un «No».\n\n' +
        'Bueno, sí puede... una vez, como chiste. Se alternan discursos y ' +
        'traducciones, el tema va subiendo de intensidad y la escena se ' +
        'cierra con una declaración final y su traducción.',
    },
    tips: {
      en:
        'Gibberish speakers: vary your sounds and commit emotionally — the ' +
        'interpreter translates your music, not your syllables.',
      es:
        'Si hablas el idioma inventado, varía los sonidos y entrégate a la ' +
        'emoción: el intérprete traduce tu música, no tus sílabas.',
    },
    example: {
      en:
        'Expert (furious, 15 seconds of gibberish, slams table). Interpreter, ' +
        'calmly: "She is delighted to be here."',
      es:
        'Experto (furioso, quince segundos de idioma inventado, golpea la ' +
        'mesa). Intérprete, con calma: «Dice que está encantada de estar aquí».',
    },
  },
  {
    id: 'status-swap',
    name: { en: 'Status Swap', es: 'Cambio de estatus' },
    tagline: {
      en: 'Boss and underling gradually trade places without saying so.',
      es: 'Jefe y subordinado intercambian el poder poco a poco, sin decirlo.',
    },
    categories: ['scene'],
    players: { en: '2', es: '2' },
    howToPlay: {
      en:
        'Two players start a scene with a crystal-clear status gap: one has ' +
        'all the power (a duchess, a surgeon, a landlord), the other none (a ' +
        'servant, an intern, a tenant). Get the relationship or location from ' +
        'the audience.\n\n' +
        'Over the course of the scene, the statuses must fully swap — the ' +
        'low-status character gains power step by step while the high-status ' +
        'one loses it, through discoveries, mistakes, secrets or leverage ' +
        'found inside the story. The shift must be gradual and justified, ' +
        'never announced.\n\n' +
        'The scene ends when the reversal is complete and both players hold ' +
        'their new status for a clear final beat.',
      es:
        'Dos personas empiezan una escena con una diferencia de estatus ' +
        'clarísima: una tiene todo el poder (una duquesa, un cirujano, un ' +
        'casero) y la otra ninguno (un criado, un becario, una inquilina). ' +
        'La relación o el lugar se piden al público.\n\n' +
        'A lo largo de la escena, los estatus deben intercambiarse por ' +
        'completo: el personaje bajo va ganando poder paso a paso mientras ' +
        'el alto lo pierde, mediante descubrimientos, errores, secretos o ' +
        'ventajas que surgen dentro de la historia. El cambio ha de ser ' +
        'gradual y justificado, nunca anunciado.\n\n' +
        'La escena termina cuando la inversión es total y ambos sostienen su ' +
        'nuevo estatus en un último compás bien claro.',
    },
    tips: {
      en:
        'Play status with the body — posture, eye contact, who touches whom — ' +
        'and let the words follow.',
      es:
        'Juega el estatus con el cuerpo —postura, mirada, quién toca a ' +
        'quién— y deja que las palabras vengan después.',
    },
  },
  {
    id: 'space-jump',
    name: { en: 'Space Jump', es: 'Salto espacial' },
    tagline: {
      en: 'Scenes stack up one player at a time, then unwind in reverse.',
      es: 'Las escenas se apilan actor a actor y luego se deshacen en orden inverso.',
    },
    categories: ['scene', 'narrative'],
    players: { en: '4–5', es: '4–5' },
    howToPlay: {
      en:
        'Player 1 starts a solo scene from a suggestion. When the host calls ' +
        '"Space jump!", player 1 freezes and player 2 enters, justifying the ' +
        'frozen pose as the start of a brand-new two-person scene.\n\n' +
        'On each following "Space jump!" everyone freezes and one more player ' +
        'joins, starting a new scene that justifies the whole frozen picture: ' +
        'three players, then four, then five.\n\n' +
        'Then the game unwinds: on each call, the last player to enter exits, ' +
        'and the remaining cast snaps back to their previous scene exactly ' +
        'where it left off — ideally with a little progress on each return — ' +
        'until player 1 is alone again and closes the very first scene.',
      es:
        'La primera persona empieza una escena en solitario a partir de una ' +
        'sugerencia. Cuando quien conduce grita «¡Salto espacial!», se ' +
        'congela y entra la segunda, justificando la pose congelada como el ' +
        'arranque de una escena nueva de dos.\n\n' +
        'A cada nuevo «¡Salto espacial!» todos se congelan y entra una ' +
        'persona más, que inicia otra escena justificando la foto completa: ' +
        'tres actores, luego cuatro, luego cinco.\n\n' +
        'Después el juego se deshace: a cada aviso, sale quien entró en ' +
        'último lugar y el resto retoma su escena anterior justo donde se ' +
        'quedó —idealmente haciéndola avanzar un poco en cada regreso— hasta ' +
        'que la primera persona se queda sola y cierra la escena inicial.',
    },
    tips: {
      en:
        'Give each scene one loud, memorable anchor (a line, a task, a ' +
        'sound) so it is instantly recognizable on the way back down.',
      es:
        'Dale a cada escena un ancla sonora y memorable (una frase, una ' +
        'tarea, un sonido) para que se reconozca al instante en el camino de ' +
        'vuelta.',
    },
    example: {
      en:
        'Solo: astronaut losing signal. Duo: bakers kneading dough. When the ' +
        'duo returns later, the dough has (of course) doubled in size.',
      es:
        'Solo: astronauta perdiendo la señal. Dúo: panaderos amasando. ' +
        'Cuando el dúo vuelve más tarde, la masa (cómo no) ha doblado su ' +
        'tamaño.',
    },
  },
];
