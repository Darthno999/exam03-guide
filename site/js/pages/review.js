/* ========================================================================
   PAGE — Revue de code (central)
   ======================================================================== */
Pages.review = function () {
	const exercises = [
		{ key: 'gnl', name: 'broken_GNL' },
		{ key: 'filter', name: 'filter' },
		{ key: 'permutations', name: 'permutations' },
		{ key: 'rip', name: 'rip' },
		{ key: 'nqueens', name: 'n_queens' },
		{ key: 'powerset', name: 'powerset' },
	];

	const tabsData = exercises.map(e => ({
		label: e.name,
		content: `
      <div class="grid-2" style="margin-bottom:16px;">
        <div>
          <label style="font-size:0.85rem;font-weight:600;display:block;margin-bottom:6px;">💻 Mon code :</label>
          ${Components.textarea(`review-code-${e.key}`, 'Colle ton code ici...', AppState.get(`reviewCode.${e.key}`) || '')}
          <button class="btn btn-secondary btn-sm" style="margin-top:8px;"
                  onclick="ReviewPage.saveCode('${e.key}')">💾 Sauvegarder le code</button>
        </div>
        <div>
          <label style="font-size:0.85rem;font-weight:600;display:block;margin-bottom:6px;">📋 Mes logs / output :</label>
          ${Components.textarea(`review-logs-${e.key}`, 'Colle tes logs ou output ici...', AppState.get(`reviewLogs.${e.key}`) || '')}
          <button class="btn btn-secondary btn-sm" style="margin-top:8px;"
                  onclick="ReviewPage.saveLogs('${e.key}')">💾 Sauvegarder les logs</button>
        </div>
      </div>

      ${Components.glassCard(`
        <div class="card-title">🔍 Grille de diagnostic (à remplir toi-même)</div>
        <div class="card-subtitle">
          Quand tu as collé ton code, analyse-le avec cette grille. Le site ne fait PAS de revue automatique — c'est TOI le coach.
        </div>
        <div class="section" style="margin-top:12px;">
          ${Components.collapsible('1. Ce que ton code fait vraiment', `
            <div class="section-desc">Résume fidèlement ce que fait ton code, sans ce que tu VEUX qu'il fasse.</div>
            ${Components.textarea(`review-diag1-${e.key}`, 'Mon code fait...', AppState.getNote(`diag1_${e.key}`))}
            <button class="btn btn-secondary btn-sm" style="margin-top:8px;"
                    onclick="AppState.saveNote('diag1_${e.key}', document.getElementById('review-diag1-${e.key}').value)">💾</button>
          `)}
          ${Components.collapsible('2. Points de rupture probables', `
            <div class="section-desc">Quels inputs pourraient casser ton code ? Hypothèses testables.</div>
            ${Components.textarea(`review-diag2-${e.key}`, 'Points de rupture...', AppState.getNote(`diag2_${e.key}`))}
            <button class="btn btn-secondary btn-sm" style="margin-top:8px;"
                    onclick="AppState.saveNote('diag2_${e.key}', document.getElementById('review-diag2-${e.key}').value)">💾</button>
          `)}
          ${Components.collapsible('3. Mémoire / UB / Complexité', `
            <div class="section-desc">Leaks ? Buffer overflow ? Accès hors tableau ? Complexité explosive ?</div>
            ${Components.textarea(`review-diag3-${e.key}`, 'Analyse mémoire/UB...', AppState.getNote(`diag3_${e.key}`))}
            <button class="btn btn-secondary btn-sm" style="margin-top:8px;"
                    onclick="AppState.saveNote('diag3_${e.key}', document.getElementById('review-diag3-${e.key}').value)">💾</button>
          `)}
          ${Components.collapsible('4. Corrections locales possibles (≤ 10 lignes)', `
            <div class="section-desc">Pas de refonte. Patches ciblés sur des lignes spécifiques.</div>
            ${Components.textarea(`review-diag4-${e.key}`, 'Corrections locales...', AppState.getNote(`diag4_${e.key}`))}
            <button class="btn btn-secondary btn-sm" style="margin-top:8px;"
                    onclick="AppState.saveNote('diag4_${e.key}', document.getElementById('review-diag4-${e.key}').value)">💾</button>
          `)}
          ${Components.collapsible('5. Tests à ajouter', `
            <div class="section-desc">Inputs/outputs attendus que tu n'as pas encore testés.</div>
            ${Components.textarea(`review-diag5-${e.key}`, 'Tests manquants...', AppState.getNote(`diag5_${e.key}`))}
            <button class="btn btn-secondary btn-sm" style="margin-top:8px;"
                    onclick="AppState.saveNote('diag5_${e.key}', document.getElementById('review-diag5-${e.key}').value)">💾</button>
          `)}
        </div>
      `, { noHover: true })}
    `
	}));

	return `
    <div class="animate-stagger">
      ${Components.glassCard(`
        <div class="card-title">🔍 Revue de MON code</div>
        <div class="card-subtitle">
          Colle ton code et tes logs pour chaque exercice. Utilise la grille de diagnostic en 5 blocs pour analyser toi-même.
          <strong>Aucune solution complète n'est fournie.</strong>
        </div>
        ${Components.highlightBox('info', `
          <strong>Mode d'emploi :</strong><br>
          1. Colle ton code + logs/output dans l'onglet correspondant<br>
          2. Remplis les 5 blocs de diagnostic<br>
          3. Sauvegarde (tout reste en localStorage)<br>
          4. Reviens-y entre les sessions
        `)}
      `, { noHover: true })}

      ${Components.tabs(tabsData, 0, 'reviewTabs')}
    </div>
  `;
};

const ReviewPage = (() => {
	function saveCode(key) {
		const el = document.getElementById(`review-code-${key}`);
		if (el) AppState.set(`reviewCode.${key}`, el.value);
	}
	function saveLogs(key) {
		const el = document.getElementById(`review-logs-${key}`);
		if (el) AppState.set(`reviewLogs.${key}`, el.value);
	}
	return { saveCode, saveLogs };
})();
