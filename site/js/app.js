/* ========================================================================
   APP — Hash Router + Initialization
   ======================================================================== */
const App = (() => {
	const routes = {
		'/dashboard': { title: 'Dashboard', render: Pages.dashboard },
		'/overview': { title: 'Vue d\'ensemble — Exam 03', render: Pages.overview },
		'/strategy': { title: 'Stratégie : Réussir vite', render: Pages.strategy },
		'/level1/gnl': { title: 'broken_GNL', render: Pages.gnl },
		'/level1/filter': { title: 'filter', render: Pages.filter },
		'/level2/permutations': { title: 'permutations', render: Pages.permutations },
		'/level2/rip': { title: 'rip', render: Pages.rip },
		'/level2/nqueens': { title: 'n_queens', render: Pages.nqueens },
		'/level2/powerset': { title: 'powerset', render: Pages.powerset },
		'/tests': { title: 'Tests & Cas limites', render: Pages.tests },
		'/review': { title: 'Revue de code', render: Pages.review },
		'/simulator': { title: 'Simulateur d\'Exam', render: Pages.simulator }
	};

	function navigate(hash) {
		const route = hash.replace('#', '') || '/dashboard';
		const page = routes[route] || routes['/dashboard'];

		document.getElementById('pageTitle').textContent = page.title;
		const content = document.getElementById('pageContent');
		content.classList.remove('animate-fade');
		void content.offsetWidth; // trigger reflow
		content.classList.add('animate-fade');
		content.innerHTML = page.render();

		// Update active nav link
		document.querySelectorAll('.nav-link').forEach(link => {
			link.classList.toggle('active', link.dataset.route === route);
		});

		// Close mobile sidebar
		document.getElementById('sidebar').classList.remove('open');
		document.getElementById('mobileOverlay').classList.remove('active');

		// Run page-specific init
		if (page.init) page.init();
	}

	function initTheme() {
		const theme = AppState.get('theme') || 'dark';
		document.documentElement.setAttribute('data-theme', theme);
	}

	function toggleTheme() {
		const current = document.documentElement.getAttribute('data-theme');
		const next = current === 'dark' ? 'light' : 'dark';
		document.documentElement.setAttribute('data-theme', next);
		AppState.set('theme', next);
	}

	function initExamMode() {
		if (AppState.get('examMode')) {
			document.body.classList.add('exam-mode');
		}
	}

	function toggleExamMode() {
		document.body.classList.toggle('exam-mode');
		AppState.set('examMode', document.body.classList.contains('exam-mode'));
	}

	function init() {
		initTheme();
		initExamMode();
		Search.init();

		// Router
		window.addEventListener('hashchange', () => navigate(location.hash));
		navigate(location.hash);

		// Theme toggle
		document.getElementById('themeToggle').addEventListener('click', toggleTheme);
		document.getElementById('themeToggle').addEventListener('keydown', e => {
			if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleTheme(); }
		});

		// Mobile hamburger
		const burger = document.getElementById('burger');
		const sidebar = document.getElementById('sidebar');
		const overlay = document.getElementById('mobileOverlay');
		burger.addEventListener('click', () => {
			sidebar.classList.toggle('open');
			overlay.classList.toggle('active');
		});
		overlay.addEventListener('click', () => {
			sidebar.classList.remove('open');
			overlay.classList.remove('active');
		});

		// Service Worker
		if ('serviceWorker' in navigator) {
			navigator.serviceWorker.register('./sw.js').catch(err =>
				console.warn('SW registration failed:', err)
			);
		}
	}

	// Expose for external use
	return { init, navigate, toggleExamMode };
})();

document.addEventListener('DOMContentLoaded', App.init);
