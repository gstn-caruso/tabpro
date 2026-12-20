export const features = [
  {
    icon: 'notation', chapter: 'editing',
    en: {
      title: 'Tabs & notation',
      summary: 'Write fret numbers and see the score update instantly.',
      detail: 'Capture a riff while it’s still in your head. Type the frets, click the fretboard or play a MIDI keyboard. Add a bend, slide or hammer-on to show exactly how the phrase should sound.',
      link: 'Write your first part'
    },
    es: {
      title: 'Tablatura y partitura',
      summary: 'Escribí los trastes y mirá las notas en el pentagrama.',
      detail: 'Anotá el riff antes de que se te escape. Escribí los trastes, hacé clic en el diapasón o tocá un teclado MIDI. Sumá un bend, un slide o un hammer-on para dejar claro cómo suena cada frase.',
      link: 'Escribí tu primera parte'
    }
  },
  {
    icon: 'mixer', chapter: 'mixer',
    en: {
      title: 'Multitrack mixer',
      summary: 'Layer guitars, bass and drums into a full arrangement.',
      detail: 'Turn a guitar part into a backing track. Set the tuning and instrument for each part, pan the guitars and bring up the bass. Mute the lead to take the solo yourself.',
      link: 'Mix your tracks'
    },
    es: {
      title: 'Mezcla multipista',
      summary: 'Combiná guitarra, bajo y batería en un solo arreglo.',
      detail: 'Convertí una idea de guitarra en una pista de acompañamiento. Elegí la afinación y el instrumento de cada pista, separá las guitarras en el estéreo y subí el bajo. Silenciá la primera guitarra y tocá el solo vos.',
      link: 'Mezclá tus pistas'
    }
  },
  {
    icon: 'trainer', chapter: 'playback',
    en: {
      title: 'Speed trainer',
      summary: 'Loop a tricky solo and build speed with each pass.',
      detail: 'Take two hard bars at 60 BPM. Add a count-in and a metronome, then let the trainer raise the tempo by 5 BPM per loop until you reach 90. The written tempo stays intact.',
      link: 'Set up a practice loop'
    },
    es: {
      title: 'Práctica progresiva',
      summary: 'Repetí un solo difícil y acelerá en cada vuelta.',
      detail: 'Empezá con dos compases a 60 BPM. Activá la cuenta regresiva y el metrónomo. El entrenador puede subir 5 BPM por vuelta hasta llegar a 90, sin cambiar el tempo escrito.',
      link: 'Configurá un bucle'
    }
  },
  {
    icon: 'files', chapter: 'files',
    en: {
      title: 'Guitar Pro support',
      summary: 'Open GP3, GP4 and GP5 files from your collection.',
      detail: 'Pick up an old song right where you left it. Save a working copy in .tabpro and send the band a PDF for rehearsal, a MIDI file for the studio or a WAV they can play anywhere.',
      link: 'See supported formats'
    },
    es: {
      title: 'Archivos Guitar Pro',
      summary: 'Abrí tus archivos GP3, GP4 y GP5 en tabpro.',
      detail: 'Retomá un tema que habías dejado a medias. Guardá una copia en .tabpro y pasale a la banda un PDF para ensayar, un MIDI para el estudio o un WAV para escuchar en el celu.',
      link: 'Ver formatos compatibles'
    }
  }
] as const

export const specs = [
  {
    chapter: 'notation',
    en: ['Writing music', 'Write two independent voices on a guitar track. Set time signatures, tie notes across beats and mark repeats. Shape bends and add vibrato, palm muting or harmonics.'],
    es: ['Escritura musical', 'Escribí dos voces independientes en una pista de guitarra. Definí el compás, ligá notas y marcá repeticiones. Dibujá la curva de un bend y agregá vibrato, palm mute o armónicos.']
  },
  {
    chapter: 'tools',
    en: ['Chords, scales & tuning', 'Compare fingerings for the same chord, listen to scales and find the ones that fit a passage. Tune each string with a reference tone or use your microphone.'],
    es: ['Acordes, escalas y afinación', 'Compará digitaciones del mismo acorde, escuchá escalas y buscá las que mejor encajan en un pasaje. Afiná cada cuerda con un tono de referencia o usá el micrófono.']
  },
  {
    chapter: 'playback',
    en: ['MIDI & playback', 'Choose a MIDI output or load an SF2 or DLS sound bank. Jump to any bar as you listen. Practice at half speed or set a start tempo, target and increment for each loop.'],
    es: ['MIDI y reproducción', 'Elegí una salida MIDI o cargá un banco de sonidos SF2 o DLS. Saltá a cualquier compás mientras escuchás. Practicá a mitad de velocidad o definí el tempo inicial, la meta y el incremento por vuelta.']
  },
  {
    chapter: 'mixer',
    en: ['Track controls', 'Solo or mute individual parts. Adjust volume, pan, reverb, chorus, phaser and tremolo. Switch instruments at the chorus or fade out over several beats.'],
    es: ['Controles de pista', 'Escuchá una pista sola o silenciala. Ajustá volumen, paneo, reverberación, chorus, phaser y trémolo. Cambiá de instrumento en el estribillo o bajá el volumen gradualmente.']
  },
  {
    chapter: 'files',
    en: ['Import & export', 'Read and write .tabpro, MIDI, MusicXML and ASCII tabs. Open Guitar Pro 3–5, PowerTab and TablEdit. Guitar Pro export is limited to GP4. Export audio as WAV.'],
    es: ['Importación y exportación', 'Leé y guardá archivos .tabpro, MIDI, MusicXML y tablaturas ASCII. Abrí Guitar Pro 3–5, PowerTab y TablEdit. La exportación a Guitar Pro es solo en GP4. Para audio, exportá a WAV.']
  },
  {
    chapter: 'printing',
    en: ['Print & PDF', 'Set page size and margins, add a title and page numbers, then preview the breaks. Print selected pages, export a complete PDF or save an image of the score.'],
    es: ['Impresión y PDF', 'Ajustá el papel y los márgenes, agregá el título y los números de página y revisá los saltos. Imprimí páginas sueltas, exportá un PDF completo o guardá una imagen de la partitura.']
  },
  {
    chapter: 'accessibility',
    en: ['Interface & accessibility', 'Work in English or Spanish. Choose a light or dark theme, increase contrast and resize the interface independently of the score. Navigate the editor with the keyboard.'],
    es: ['Interfaz y accesibilidad', 'Trabajá en español o inglés. Elegí el tema claro u oscuro, aumentá el contraste y ajustá el tamaño de la interfaz por separado del zoom de la partitura. Recorré el editor con el teclado.']
  },
  {
    chapter: 'installation',
    en: ['Platforms & packages', 'Windows x64 installer or portable ZIP, universal macOS DMG for Apple silicon and Intel, and a Debian / Ubuntu package. The standalone JAR runs with a Java 25 desktop runtime.'],
    es: ['Sistemas y descargas', 'Instalador o ZIP portátil para Windows x64, DMG universal para Mac con Apple silicon o Intel y paquete para Debian y Ubuntu. El JAR independiente funciona con Java 25 para escritorio.']
  }
] as const
