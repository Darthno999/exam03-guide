/* ========================================================================
   PAGE — n_queens (Level 2)
   ======================================================================== */
Pages.nqueens = function () {
	const progress = AppState.get('progress.nqueens');
	return `
    <div class="animate-stagger">
      ${Components.exerciseHeader('n_queens', 2, 'atoi, fprintf, write', '*.c *.h')}

      ${Components.glassCard(`
        <div class="card-title">📄 Contrat exact</div>
        <div class="section-desc">
          Prend un entier <code>n</code> en argument. Affiche <strong>toutes les solutions</strong> au problème des N-Queens.
          Pas de test avec des valeurs négatives. L'ordre des solutions n'est pas important.
        </div>
        ${Components.codeBlock(`# Format de sortie :
# <p1> <p2> <p3> ... \\n
# où pN = indice de ligne de la reine dans la colonne N (à partir de 0)

./n_queens 4 | cat -e
1 3 0 2$
2 0 3 1$

./n_queens 2 | cat -e
# (rien — pas de solution)

./n_queens 1 | cat -e
0$`)}
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🔒 Invariants</div>
        <ul style="list-style:disc; padding-left:20px; line-height:2;">
          <li>Chaque solution a <strong>exactement n reines</strong>, une par colonne</li>
          <li><strong>Aucune reine</strong> n'en menace une autre : pas sur la même ligne, pas sur la même diagonale</li>
          <li>Vérification diagonale : <code>|row1 - row2| == |col1 - col2|</code></li>
          <li>Pas besoin de vérifier la colonne (une par colonne par construction)</li>
          <li>Indices commencent à <strong>0</strong></li>
          <li>Séparateur : <strong>espace</strong> entre les nombres, <strong>\\n</strong> à la fin de chaque solution</li>
          <li><strong>Pas d'espace trailing</strong> (espace seulement ENTRE les nombres)</li>
        </ul>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">💣 Cas limites</div>
        <div class="grid-2">
          ${Components.quickCard('n = 1', 'Une seule solution : "0"', '1️⃣')}
          ${Components.quickCard('n = 2 ou n = 3', 'Aucune solution. Sortie vide.', '0️⃣')}
          ${Components.quickCard('n = 0', 'Argument invalide (≤ 0) → return 1 ou sortie vide.', '❌')}
          ${Components.quickCard('n grand (> 10)', 'Beaucoup de solutions. Complexité explose. Timeout possible si n > 14.', '⏰')}
          ${Components.quickCard('Pas d\'espace trailing', 'Espace ENTRE les nombres, pas après le dernier.', '📐')}
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🐛 Erreurs fréquentes</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Symptôme</th><th>Cause probable</th><th>Test</th></tr></thead>
            <tbody>
              <tr><td>Solutions manquantes</td><td>Vérification des diagonales incorrecte (oubli d'une direction)</td><td>n=4 → doit avoir exactement 2 solutions</td></tr>
              <tr><td>Solutions invalides</td><td>Deux reines sur la même ligne</td><td>Vérifier chaque solution manuellement</td></tr>
              <tr><td>Espace trailing</td><td>Print d'un espace après le dernier nombre</td><td>Comparer avec <code>cat -e</code> (pas d'espace avant le $)</td></tr>
              <tr><td>Segfault avec n grand</td><td>VLA <code>int positions[n]</code> sur la stack si n est énorme</td><td>n = 20 (mais timeout probable)</td></tr>
              <tr><td>Format de nombre > 9</td><td>Si n ≥ 10, il faut afficher "10", "11" etc., pas juste un char</td><td>n = 12</td></tr>
            </tbody>
          </table>
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">⚙️ Complexité</div>
        <ul style="list-style:disc; padding-left:20px; line-height:2;">
          <li><strong>Temps :</strong> O(n!) dans le pire cas (mais pruning réduit considérablement)</li>
          <li><strong>Espace :</strong> O(n) — tableau de positions + profondeur de récursion</li>
          <li><strong>Optimisation :</strong> Vérifier la validité <strong>à chaque placement</strong>, pas à la fin. Pruner tôt = gagner du temps.</li>
        </ul>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🗺️ Plan d'attaque</div>
        <ol style="padding-left:20px; line-height:2.2;">
          <li><strong>Parse n</strong> — <code>atoi(av[1])</code>, vérifier n > 0</li>
          <li><strong>Tableau positions[n]</strong> — <code>positions[col] = row</code></li>
          <li><strong>Récursion colonne par colonne</strong> — pour chaque colonne, essayer chaque ligne (0 à n-1)</li>
          <li><strong>Vérifier la validité</strong> — pour chaque placement, vérifier contre toutes les colonnes déjà remplies</li>
          <li><strong>Si col == n</strong> → solution trouvée, afficher le tableau positions</li>
        </ol>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">✅ Checklist "Ready to submit"</div>
        <ul class="checklist">
          ${[
			['nq_compiles', 'Compile sans warning'],
			['nq_n1', 'n=1 → "0"'],
			['nq_n4', 'n=4 → exactement 2 solutions'],
			['nq_n2', 'n=2 → aucune solution'],
			['nq_n7', 'n=7 → 40 solutions'],
			['nq_format', 'Pas d\'espace trailing, \\n à la fin'],
			['nq_noarg', 'Return 1 sans argument ou n ≤ 0'],
		].map(([key, label]) =>
			Components.checklistItem(`nq-${key}`, label, progress?.checklist?.[key], 'nqueens', key)
		).join('')}
        </ul>
        <button class="btn btn-primary btn-sm" style="margin-top:12px;"
                onclick="AppState.toggleExercise('nqueens'); location.hash='#/dashboard'; App.navigate('#/dashboard');">
          ${progress?.completed ? '↩️ Marquer non terminé' : '✅ Marquer comme maîtrisé'}
        </button>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">📝 Mes notes — n_queens</div>
        ${Components.textarea('nqNotes', 'Notes...', AppState.getNote('nqueens'))}
        <button class="btn btn-secondary btn-sm" style="margin-top:10px;"
                onclick="AppState.saveNote('nqueens', document.getElementById('nqNotes').value)">💾 Sauvegarder</button>
      `, { noHover: true })}
    </div>
  `;
};
