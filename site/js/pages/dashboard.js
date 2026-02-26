/* ========================================================================
   PAGE — Dashboard
   ======================================================================== */
const Pages = window.Pages || {};

Pages.dashboard = function () {
	const pct = AppState.getProgressPercent();
	const done = AppState.getCompletedCount();
	const total = AppState.getTotalCount();
	const progress = AppState.get('progress');

	const exercises = [
		{ key: 'gnl', name: 'broken_GNL', level: 1, route: '/level1/gnl' },
		{ key: 'filter', name: 'filter', level: 1, route: '/level1/filter' },
		{ key: 'permutations', name: 'permutations', level: 2, route: '/level2/permutations' },
		{ key: 'rip', name: 'rip', level: 2, route: '/level2/rip' },
		{ key: 'nqueens', name: 'n_queens', level: 2, route: '/level2/nqueens' },
		{ key: 'powerset', name: 'powerset', level: 2, route: '/level2/powerset' },
	];

	const todoExercises = exercises.filter(e => !progress[e.key]?.completed);

	return `
    <div class="animate-stagger">
      <!-- Progression globale -->
      ${Components.glassCard(`
        <div class="card-title">📊 Progression globale</div>
        ${Components.progressBar(pct, `${done} / ${total} exercices maîtrisés`)}
        <div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="App.toggleExamMode()">⚡ Mode Exam</button>
          <button class="btn btn-secondary" onclick="location.hash='#/simulator'">⏱️ Simulateur</button>
          <button class="btn btn-secondary" onclick="location.hash='#/strategy'">🎯 Stratégie</button>
        </div>
      `, { noHover: true })}

      <!-- Grid principal -->
      <div class="grid-2" style="margin-top:20px;">
        <!-- Plan du jour -->
        ${Components.glassCard(`
          <div class="card-title">📅 Plan du jour</div>
          <div class="card-subtitle">Exercices à travailler en priorité</div>
          ${todoExercises.length === 0
			? Components.highlightBox('success', '<strong>Tous les exercices sont validés !</strong> Tu es prêt pour l\'exam.')
			: `<ul class="checklist">
                ${todoExercises.map(e => `
                  <li class="checklist-item">
                    <input type="checkbox" onchange="AppState.toggleExercise('${e.key}'); location.hash='#/dashboard'; App.navigate('#/dashboard');">
                    <label class="checklist-label">
                      <span class="tag tag-${e.level === 1 ? 'blue' : 'purple'}" style="margin-right:6px;">L${e.level}</span>
                      <a href="#${e.route}" style="color:inherit">${e.name}</a>
                    </label>
                  </li>
                `).join('')}
              </ul>`
		}
        `, { noHover: true })}

        <!-- Timer Pomodoro -->
        ${Components.glassCard(`
          <div class="card-title">⏱️ Timer Session</div>
          <div class="timer-display" id="timerDisplay">25:00</div>
          <div class="timer-controls">
            <button class="btn btn-primary btn-sm" id="timerStartBtn" onclick="Dashboard.toggleTimer()">▶ Start</button>
            <button class="btn btn-secondary btn-sm" onclick="Dashboard.resetTimer()">↺ Reset</button>
            <button class="btn btn-secondary btn-sm" onclick="Dashboard.setTimer(25)">25m</button>
            <button class="btn btn-secondary btn-sm" onclick="Dashboard.setTimer(45)">45m</button>
            <button class="btn btn-secondary btn-sm" onclick="Dashboard.setTimer(5)">5m</button>
          </div>
        `, { noHover: true })}
      </div>

      <!-- Progression par exercice -->
      <div style="margin-top:20px;">
        ${Components.glassCard(`
          <div class="card-title">🎓 Progression par exercice</div>
          <div class="grid-3" style="margin-top:12px;">
            ${exercises.map(e => `
              <div class="quick-card" style="cursor:pointer" onclick="location.hash='#${e.route}'">
                <div class="quick-card-title">
                  <span class="level-dot ${e.level === 1 ? 'l1' : 'l2'}"></span>
                  ${e.name}
                  ${progress[e.key]?.completed ? '<span style="margin-left:auto;color:var(--accent-secondary)">✓</span>' : ''}
                </div>
                <div class="quick-card-body" style="margin-top:8px;">
                  ${Components.progressBar(progress[e.key]?.completed ? 100 : 0)}
                </div>
              </div>
            `).join('')}
          </div>
        `, { noHover: true })}
      </div>

      <!-- Quick Cards debug -->
      <div style="margin-top:20px;">
        <div class="section-title">💡 Quick Cards — Debug express</div>
        <div class="grid-3">
          ${Components.quickCard('Si doublons', 'Vérifie ta condition de pruning. As-tu un <code>pos</code> / <code>start</code> qui avance ? Trie-tu l\'entrée ?', '🔄')}
          ${Components.quickCard('Si EOF cassé', 'Vérifie que <code>read()</code> retourne 0, pas -1. Buffer statique vidé ? Retour <code>NULL</code> si rien lu ?', '📄')}
          ${Components.quickCard('Si boucle infinie', 'Condition de sortie du backtracking : <code>pos >= len</code> ou <code>col == n</code>. Log la profondeur.', '♾️')}
          ${Components.quickCard('Si segfault', '<code>malloc</code> retourne <code>NULL</code> ? Index hors tableau ? <code>av[1]</code> sans argument ?', '💥')}
          ${Components.quickCard('Si format KO', 'Pas de trailing space/ newline en trop. <code>cat -e</code> pour voir les <code>$</code> de fin de ligne.', '📐')}
          ${Components.quickCard('Si leak mémoire', 'Chaque <code>malloc</code> a son <code>free</code>. Utilise <code>valgrind --leak-check=full</code>.', '🧹')}
        </div>
      </div>
    </div>
  `;
};

/* Timer logic */
const Dashboard = (() => {
	let interval = null;
	let seconds = 25 * 60;
	let running = false;

	function updateDisplay() {
		const el = document.getElementById('timerDisplay');
		if (el) el.textContent = Components.timerDisplay(seconds);
	}

	function toggleTimer() {
		running = !running;
		const btn = document.getElementById('timerStartBtn');
		if (running) {
			if (btn) btn.innerHTML = '⏸ Pause';
			interval = setInterval(() => {
				seconds--;
				updateDisplay();
				if (seconds <= 0) {
					clearInterval(interval);
					running = false;
					if (btn) btn.innerHTML = '▶ Start';
					alert('⏰ Timer terminé !');
				}
			}, 1000);
		} else {
			clearInterval(interval);
			if (btn) btn.innerHTML = '▶ Start';
		}
	}

	function resetTimer() {
		clearInterval(interval);
		running = false;
		seconds = 25 * 60;
		updateDisplay();
		const btn = document.getElementById('timerStartBtn');
		if (btn) btn.innerHTML = '▶ Start';
	}

	function setTimer(minutes) {
		clearInterval(interval);
		running = false;
		seconds = minutes * 60;
		updateDisplay();
		const btn = document.getElementById('timerStartBtn');
		if (btn) btn.innerHTML = '▶ Start';
	}

	return { toggleTimer, resetTimer, setTimer };
})();
