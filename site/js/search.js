/* ========================================================================
   SEARCH — Global search (Ctrl+K)
   ======================================================================== */
const Search = (() => {
	const index = [
		{ title: 'Dashboard', desc: 'Progression, timer, plan du jour', route: '/dashboard', icon: '📊', tags: ['accueil', 'progression', 'timer', 'pomodoro'] },
		{ title: 'Vue d\'ensemble', desc: 'Règles de réussite, contrôles systématiques', route: '/overview', icon: '📋', tags: ['regles', 'exam', 'controles'] },
		{ title: 'Stratégie', desc: 'Ordre de priorité, switch rules, routine 15 min', route: '/strategy', icon: '🎯', tags: ['priorite', 'switch', 'routine', 'abandonner'] },
		{ title: 'broken_GNL', desc: 'Level 1 — Debug get_next_line', route: '/level1/gnl', icon: '📝', tags: ['gnl', 'get_next_line', 'buffer', 'read', 'static', 'fd', 'debug'] },
		{ title: 'filter', desc: 'Level 1 — Remplacement pattern stdin', route: '/level1/filter', icon: '📝', tags: ['filter', 'stdin', 'pattern', 'sed', 'replace', 'malloc'] },
		{ title: 'permutations', desc: 'Level 2 — Permutations lexicographiques', route: '/level2/permutations', icon: '📝', tags: ['permutations', 'swap', 'lexicographique', 'next_permutation', 'tri'] },
		{ title: 'rip', desc: 'Level 2 — Parenthèses déséquilibrées', route: '/level2/rip', icon: '📝', tags: ['rip', 'parentheses', 'backtracking', 'equilibre', 'remove'] },
		{ title: 'n_queens', desc: 'Level 2 — N-Queens backtracking', route: '/level2/nqueens', icon: '📝', tags: ['nqueens', 'n_queens', 'backtracking', 'diagonale', 'reine', 'chess'] },
		{ title: 'powerset', desc: 'Level 2 — Sous-ensembles somme n', route: '/level2/powerset', icon: '📝', tags: ['powerset', 'sous-ensemble', 'somme', 'subset', 'sum', 'inclusion', 'exclusion'] },
		{ title: 'Tests & Edge cases', desc: 'Banque de scénarios, générateur de cas limites', route: '/tests', icon: '🧪', tags: ['tests', 'edge', 'limites', 'scenarios'] },
		{ title: 'Revue de code', desc: 'Coller du code, diagnostic structuré', route: '/review', icon: '🔍', tags: ['revue', 'code', 'diagnostic', 'bugs'] },
		{ title: 'Simulateur d\'exam', desc: 'Timer, checklist, journal de session', route: '/simulator', icon: '⏱️', tags: ['simulateur', 'exam', 'timer', 'session'] },
		// Quick cards / concepts
		{ title: 'Piège : doublons dans les solutions', desc: 'Vérifier unicité des combinaisons/permutations', route: '/tests', icon: '💡', tags: ['doublons', 'doublon', 'unique'] },
		{ title: 'Piège : EOF / read retourne 0', desc: 'Gestion fin de fichier et read', route: '/level1/gnl', icon: '💡', tags: ['eof', 'read', 'fin', 'fichier'] },
		{ title: 'Piège : boucle infinie backtracking', desc: 'Conditions d\'arrêt, pruning', route: '/strategy', icon: '💡', tags: ['boucle', 'infinie', 'backtracking', 'pruning', 'arret'] },
		{ title: 'Piège : format de sortie incorrect', desc: 'Espaces, retour à la ligne, pas de trailing space', route: '/overview', icon: '💡', tags: ['format', 'sortie', 'output', 'newline', 'espace', 'trailing'] },
		{ title: 'Piège : malloc non vérifié', desc: 'Toujours vérifier le retour de malloc', route: '/overview', icon: '💡', tags: ['malloc', 'null', 'check', 'memoire', 'free'] },
		{ title: 'Piège : variables statiques GNL', desc: 'Persistance entre appels, reset avec fd = -1', route: '/level1/gnl', icon: '💡', tags: ['static', 'persistance', 'variable', 'gnl'] },
	];

	function search(query) {
		if (!query || query.length < 2) return [];
		const q = query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
		return index.filter(item => {
			const fields = [item.title, item.desc, ...item.tags].join(' ').toLowerCase()
				.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
			return fields.includes(q);
		}).slice(0, 10);
	}

	function renderResults(results) {
		const container = document.getElementById('searchResults');
		if (!results.length) {
			container.innerHTML = '<div class="search-empty">Aucun résultat trouvé</div>';
			return;
		}
		container.innerHTML = results.map(r => `
      <div class="search-result-item" onclick="location.hash='#${r.route}';Search.close()">
        <span class="result-icon">${r.icon}</span>
        <div>
          <div class="result-title">${r.title}</div>
          <div class="result-desc">${r.desc}</div>
        </div>
      </div>
    `).join('');
	}

	function open() {
		const overlay = document.getElementById('searchOverlay');
		overlay.classList.add('active');
		const input = document.getElementById('searchInput');
		input.value = '';
		input.focus();
		renderResults([]);
	}

	function close() {
		document.getElementById('searchOverlay').classList.remove('active');
	}

	function init() {
		document.addEventListener('keydown', e => {
			if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
				e.preventDefault();
				open();
			}
			if (e.key === 'Escape') close();
		});

		document.getElementById('searchOverlay').addEventListener('click', e => {
			if (e.target.id === 'searchOverlay') close();
		});

		document.getElementById('searchInput').addEventListener('input', e => {
			renderResults(search(e.target.value));
		});

		document.getElementById('searchBtn').addEventListener('click', open);
	}

	return { init, open, close, search };
})();
