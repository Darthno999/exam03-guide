/* ========================================================================
   PAGE — Simulateur d'Exam
   ======================================================================== */
Pages.simulator = function () {
	const logs = AppState.get('examLog') || [];
	return `
    <div class="animate-stagger">
      ${Components.glassCard(`
        <div class="card-title">⏱️ Simulateur d'Exam — 3 heures</div>
        <div class="card-subtitle">Simule les conditions de l'exam. Timer, checklist, notes de session.</div>

        <div style="text-align:center;margin:20px 0;">
          <div class="timer-display" id="examTimerDisplay">03:00:00</div>
          <div class="timer-controls" style="margin-top:16px;">
            <button class="btn btn-primary" id="examStartBtn" onclick="Simulator.toggleTimer()">▶ Démarrer l'exam</button>
            <button class="btn btn-secondary" onclick="Simulator.resetTimer()">↺ Reset</button>
            <button class="btn btn-danger" onclick="Simulator.endExam()">⬛ Fin d'exam</button>
          </div>
        </div>
      `, { noHover: true })}

      <div class="grid-2">
        ${Components.glassCard(`
          <div class="card-title">✅ Checklist d'exam</div>
          <ul class="checklist">
            ${[
			'Lire les 2 sujets en entier',
			'Choisir quel exo commencer',
			'Écrire le prototype + 3 cas de test',
			'Plan d\'attaque en 3 étapes',
			'Squelette qui compile',
			'Cas de base qui passe',
			'Edge cases testés',
			'Pas de leak (valgrind)',
			'Pas de warning (-Wall -Wextra -Werror)',
			'Format de sortie vérifié (cat -e)',
			'Exo 1 soumis ✓',
			'Exo 2 soumis ✓',
		].map((item, i) => Components.checklistItem(`exam-check-${i}`, item)).join('')}
          </ul>
        `, { noHover: true })}

        ${Components.glassCard(`
          <div class="card-title">🚨 État d'urgence</div>
          <div class="card-subtitle">Si tu bloques, suis ce protocole :</div>
          <ol style="padding-left:20px; line-height:2.2;">
            <li><strong>STOP.</strong> Arrête de coder. Respire 30 secondes.</li>
            <li><strong>RELIS</strong> le sujet. Le bug est souvent dans la compréhension, pas dans le code.</li>
            <li><strong>ÉCRIS</strong> ce que ton code fait VRAIMENT (pas ce qu'il devrait faire).</li>
            <li><strong>COMPARE</strong> avec ce que le sujet demande. Le delta = le bug.</li>
            <li><strong>TEST MINIMAL</strong> : l'input le plus simple qui reproduit le problème.</li>
            <li><strong>Si > 1h bloqué</strong> : passe à l'autre exercice. Y reviens avec un œil frais.</li>
          </ol>
          ${Components.highlightBox('danger', '<strong>Ne réécris JAMAIS tout depuis zéro</strong> passé la première heure. Patch ce qui existe.')}
        `, { noHover: true })}
      </div>

      ${Components.glassCard(`
        <div class="card-title">📓 Journal de session</div>
        <div class="card-subtitle">Trace ce que tu fais pendant la simulation pour analyser après.</div>
        <div style="display:flex;gap:10px;margin-bottom:12px;">
          <input id="examLogInput" class="textarea" style="min-height:auto;padding:10px;flex:1;" placeholder="Qu'est-ce que tu viens de faire / tenter ?">
          <button class="btn btn-primary btn-sm" onclick="Simulator.addLog()">+ Ajouter</button>
        </div>
        <div id="examLogList">
          ${logs.length === 0 ? '<div style="color:var(--text-muted);font-size:0.85rem;">Aucune entrée pour le moment.</div>' : ''}
          ${logs.map((log, i) => `
            <div class="checklist-item" style="border-bottom:1px solid var(--glass-border); padding:8px 0;">
              <span style="font-size:0.72rem;color:var(--text-muted);min-width:60px;">${new Date(log.ts).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
              <span style="font-size:0.85rem;">${Components.escapeHtml(log.text)}</span>
            </div>
          `).reverse().join('')}
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">📝 Notes de session</div>
        ${Components.textarea('examNotes', 'Notes libres pendant l\'exam...', AppState.getNote('examSession'))}
        <button class="btn btn-secondary btn-sm" style="margin-top:10px;"
                onclick="AppState.saveNote('examSession', document.getElementById('examNotes').value)">💾 Sauvegarder</button>
      `, { noHover: true })}

      <div style="text-align:center;margin-top:20px;">
        <button class="btn btn-danger" onclick="if(confirm('Effacer tout le journal et les notes de cette session ?')){AppState.set('examLog',[]);AppState.saveNote('examSession','');location.hash='#/simulator';App.navigate('#/simulator');}">
          🗑️ Réinitialiser la session
        </button>
      </div>
    </div>
  `;
};

const Simulator = (() => {
	let interval = null;
	let totalSeconds = 3 * 60 * 60; // 3 hours
	let running = false;

	function updateDisplay() {
		const el = document.getElementById('examTimerDisplay');
		if (!el) return;
		const h = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
		const m = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
		const s = (totalSeconds % 60).toString().padStart(2, '0');
		el.textContent = `${h}:${m}:${s}`;

		// Color changes
		if (totalSeconds <= 1800) {
			el.style.background = 'linear-gradient(135deg, #ff5566, #ffaa44)';
			el.style.webkitBackgroundClip = 'text';
			el.style.backgroundClip = 'text';
		} else if (totalSeconds <= 3600) {
			el.style.background = 'linear-gradient(135deg, #ffaa44, #7c5cfc)';
			el.style.webkitBackgroundClip = 'text';
			el.style.backgroundClip = 'text';
		}
	}

	function toggleTimer() {
		running = !running;
		const btn = document.getElementById('examStartBtn');
		if (running) {
			if (btn) btn.innerHTML = '⏸ Pause';
			interval = setInterval(() => {
				totalSeconds--;
				updateDisplay();
				if (totalSeconds <= 0) {
					clearInterval(interval);
					running = false;
					if (btn) btn.innerHTML = '▶ Reprendre';
					alert('⏰ TEMPS ÉCOULÉ ! L\'exam est terminé.');
				}
			}, 1000);
		} else {
			clearInterval(interval);
			if (btn) btn.innerHTML = '▶ Reprendre';
		}
	}

	function resetTimer() {
		clearInterval(interval);
		running = false;
		totalSeconds = 3 * 60 * 60;
		updateDisplay();
		const btn = document.getElementById('examStartBtn');
		if (btn) btn.innerHTML = '▶ Démarrer l\'exam';
	}

	function endExam() {
		if (!confirm('Terminer l\'exam ? Le timer sera arrêté.')) return;
		clearInterval(interval);
		running = false;
		const btn = document.getElementById('examStartBtn');
		if (btn) btn.innerHTML = '▶ Démarrer l\'exam';
		addLogEntry('🏁 Exam terminé manuellement');
	}

	function addLog() {
		const input = document.getElementById('examLogInput');
		if (!input || !input.value.trim()) return;
		addLogEntry(input.value.trim());
		input.value = '';
		// Refresh page to show the new log
		App.navigate(location.hash);
	}

	function addLogEntry(text) {
		AppState.addExamLog({ text });
	}

	return { toggleTimer, resetTimer, endExam, addLog };
})();
