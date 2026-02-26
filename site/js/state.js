/* ========================================================================
   STATE — LocalStorage Persistence
   ======================================================================== */
const AppState = (() => {
	const STORAGE_KEY = 'exam03_coach_state';

	const defaults = {
		theme: 'dark',
		examMode: false,
		progress: {
			gnl: { completed: false, checklist: {} },
			filter: { completed: false, checklist: {} },
			permutations: { completed: false, checklist: {} },
			rip: { completed: false, checklist: {} },
			nqueens: { completed: false, checklist: {} },
			powerset: { completed: false, checklist: {} }
		},
		notes: {},
		snippets: {},
		examLog: [],
		timerState: { running: false, seconds: 0, mode: 'pomodoro' },
		reviewCode: {},
		reviewLogs: {}
	};

	function load() {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (!raw) return structuredClone(defaults);
			const saved = JSON.parse(raw);
			return deepMerge(structuredClone(defaults), saved);
		} catch {
			return structuredClone(defaults);
		}
	}

	function save(state) {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
		} catch (e) {
			console.warn('Impossible de sauvegarder l\'état:', e);
		}
	}

	function deepMerge(target, source) {
		for (const key in source) {
			if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
				if (!target[key]) target[key] = {};
				deepMerge(target[key], source[key]);
			} else {
				target[key] = source[key];
			}
		}
		return target;
	}

	let state = load();

	return {
		get: (path) => {
			const keys = path.split('.');
			let val = state;
			for (const k of keys) {
				if (val == null) return undefined;
				val = val[k];
			}
			return val;
		},
		set: (path, value) => {
			const keys = path.split('.');
			let obj = state;
			for (let i = 0; i < keys.length - 1; i++) {
				if (!obj[keys[i]]) obj[keys[i]] = {};
				obj = obj[keys[i]];
			}
			obj[keys[keys.length - 1]] = value;
			save(state);
		},
		getAll: () => state,
		reset: () => { state = structuredClone(defaults); save(state); },
		toggleExercise: (exo) => {
			state.progress[exo].completed = !state.progress[exo].completed;
			save(state);
		},
		setChecklist: (exo, key, val) => {
			if (!state.progress[exo].checklist) state.progress[exo].checklist = {};
			state.progress[exo].checklist[key] = val;
			save(state);
		},
		saveNote: (key, text) => { state.notes[key] = text; save(state); },
		getNote: (key) => state.notes[key] || '',
		saveSnippet: (key, code) => { state.snippets[key] = code; save(state); },
		getSnippet: (key) => state.snippets[key] || '',
		addExamLog: (entry) => {
			state.examLog.push({ ...entry, ts: Date.now() });
			save(state);
		},
		getProgressPercent: () => {
			const exos = Object.values(state.progress);
			const done = exos.filter(e => e.completed).length;
			return Math.round((done / exos.length) * 100);
		},
		getCompletedCount: () => Object.values(state.progress).filter(e => e.completed).length,
		getTotalCount: () => Object.keys(state.progress).length
	};
})();
