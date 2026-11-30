

(() => {
  const startBtn = document.getElementById('startBtn');
  const welcome = document.querySelector('.welcome');
  const worlds = document.getElementById('worlds');
  const activity = document.getElementById('activity');

  // VOZ DE DRACO
  function speak(message) {
    if (!('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();

    const voice = new SpeechSynthesisUtterance(message);
    voice.lang = 'es-AR';
    voice.rate = 0.9;
    voice.pitch = 1.15;
    voice.volume = 1;

    window.speechSynthesis.speak(voice);
  }

  // COMENZAR
  startBtn.addEventListener('click', () => {
    welcome.hidden = true;
    worlds.hidden = false;
    speak('¡Hola, pequeño explorador! Soy Draco. ¡Vamos a jugar!');
  });

  // VOCALES
  const rounds = [
    { letter: 'A', word: 'ÁRBOL', emoji: '🌳' },
    { letter: 'E', word: 'ELEFANTE', emoji: '🐘' },
    { letter: 'I', word: 'ISLA', emoji: '🏝️' },
    { letter: 'O', word: 'OSO', emoji: '🐻' },
    { letter: 'U', word: 'UVA', emoji: '🍇' }
  ];

  let round = 0;
  let stars = 0;

  function addRepeatButton(message) {
    const button = document.createElement('button');
    button.className = 'action';
    button.textContent = '🔊 Escuchar otra vez';
    button.addEventListener('click', () => speak(message));
    activity.appendChild(button);
  }

  // MUNDOS
  document.querySelectorAll('.world').forEach(btn => {
    btn.addEventListener('click', () => {
      const w = btn.dataset.world;

      if (w === 'letters') {
        round = 0;
        stars = 0;
        showRound();
        return;
      }

      const messages = {
        syllables: '¡Pronto vas a poder unir sílabas para formar palabras!',
        words: '¡Estamos preparando el Castillo para construir palabras!',
        library: '¡La Biblioteca Encantada pronto tendrá cuentos interactivos!',
        creators: '¡Muy pronto vas a inventar tus propias historias!'
      };

      const titles = {
        syllables: 'Villa de las Sílabas',
        words: 'Castillo de las Palabras',
        library: 'Biblioteca Encantada',
        creators: 'Isla de los Creadores'
      };

      activity.innerHTML = `
        <h3>${titles[w]}</h3>
        <p>${messages[w]}</p>
        <button class="back" onclick="closeActivity()">Volver a los mundos</button>
      `;

      addRepeatButton(messages[w]);
      speak(messages[w]);
    });
  });

  // JUEGO DE VOCALES
  function showRound() {
    const r = rounds[round];

    const distractors = rounds
      .filter(x => x.letter !== r.letter)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);

    const options = [r, ...distractors]
      .sort(() => Math.random() - 0.5);

    const instruction =
      `¡Hola! Soy Draco. ¿Qué vocal escuchás al comienzo de ${r.word}?`;

    activity.innerHTML = `
      <h3>🐉 Draco te pregunta</h3>
      <p>¿Qué vocal escuchás al comienzo de <b>${r.word}</b> ${r.emoji}?</p>
      <div class="choices">
        ${options.map(o =>
          `<button class="choice" data-letter="${o.letter}">${o.letter}</button>`
        ).join('')}
      </div>
      <p class="feedback" id="feedback"></p>
      <p>⭐ Estrellas: ${stars}</p>
      <button class="back" onclick="closeActivity()">Volver a los mundos</button>
    `;

    addRepeatButton(instruction);
    speak(instruction);

    activity.querySelectorAll('.choice').forEach(button => {
      button.addEventListener('click', () => {
        const feedback = document.getElementById('feedback');

        if (button.dataset.letter === r.letter) {
          stars++;
          feedback.textContent = '¡Muy bien! ¡Encontraste la vocal! ✨';

          activity.querySelectorAll('.choice').forEach(x => {
            x.disabled = true;
          });

          speak('¡Muy bien! ¡Excelente trabajo! Ganaste una estrella.');

          setTimeout(() => {
            round++;

            if (round < rounds.length) {
              showRound();
            } else {
              activity.innerHTML = `
                <h3>¡Misión cumplida! 🎉</h3>
                <p>Ganaste ${stars} estrellas ayudando a Draco.</p>
                <button class="action" onclick="restartGame()">Jugar otra vez</button>
                <br>
                <button class="back" onclick="closeActivity()">Volver a los mundos</button>
              `;

              speak(`¡Misión cumplida! Ganaste ${stars} estrellas. ¡Estoy muy orgulloso de vos!`);
            }
          }, 1300);

        } else {
          feedback.textContent = '¡Casi! Probá otra vez. Draco te ayuda 💜';
          speak('¡Casi! No te preocupes. Escuchá otra vez y probá. ¡Vos podés!');
        }
      });
    });
  }

  // VOLVER Y REINICIAR
  window.closeActivity = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    activity.innerHTML = '';
  };

  window.restartGame = () => {
    round = 0;
    stars = 0;
    showRound();
  };

  // ACTUALIZAR LA APLICACIÓN
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(error => {
      console.log('Error de actualización:', error);
    });
  }
})();
