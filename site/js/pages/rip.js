/* ========================================================================
   PAGE — rip (Level 2)
   ======================================================================== */
Pages.rip = function () {
	const progress = AppState.get('progress.rip');
	return `
    <div class="animate-stagger">
      ${Components.exerciseHeader('rip', 2, 'puts, write', '*.c *.h')}

      ${Components.glassCard(`
        <div class="card-title">📄 Contrat exact</div>
        <div class="section-desc">
          Prend une chaîne contenant <strong>uniquement des parenthèses</strong> (et espaces).
          Si les parenthèses sont déséquilibrées, <strong>retirer le minimum</strong> de parenthèses pour que l'expression soit équilibrée.
          "Retirer" = <strong>remplacer par un espace</strong>. Afficher <strong>toutes les solutions</strong>.
        </div>
        ${Components.codeBlock(`# Exemples :
./rip '( ( )' | cat -e
_ ( ) $
( _ ) $

./rip '( ) ( ) ) ( )' | cat -e
( ) ( ) _ ( ) $
( ) ( _ ) ( ) $
( _ ( ) ) ( ) $

# Si déjà équilibré :
./rip '( ( ( ) ( ) ( ) ) ( ) )' | cat -e
( ( ( ) ( ) ( ) ) ( ) ) $`)}
        ${Components.highlightBox('warning', '<strong>Attention :</strong> L\'underscore <code>_</code> dans les exemples = espace. L\'ordre des solutions n\'est pas important.')}
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🔒 Invariants</div>
        <ul style="list-style:disc; padding-left:20px; line-height:2;">
          <li>Une expression est <strong>équilibrée</strong> si : à tout moment en parcourant de gauche à droite, le nombre de <code>(</code> ≥ nombre de <code>)</code>, et à la fin ils sont égaux</li>
          <li>On doit retirer le <strong>nombre minimum</strong> de parenthèses — ce nombre = nombre de <code>)</code> sans match + nombre de <code>(</code> sans match</li>
          <li>Le remplacement est par un <strong>espace</strong>, pas une suppression (la longueur de la string ne change pas)</li>
          <li>Pas de doublons dans les solutions</li>
        </ul>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">💣 Cas limites</div>
        <div class="grid-2">
          ${Components.quickCard('Déjà équilibré', '"( ( ) )" → une seule solution : la chaîne inchangée.', '✅')}
          ${Components.quickCard('Tout déséquilibré', '"( ( (" → tout remplacé par des espaces.', '💀')}
          ${Components.quickCard('String vide', 'Aucune solution ou une solution vide.', '📭')}
          ${Components.quickCard('Solutions multiples identiques', 'Si retirer la parenthèse 1 ou 3 donne le même résultat → <strong>une seule fois</strong>.', '♻️')}
          ${Components.quickCard('Seulement des )', '")" ou ") ) )" → toutes remplacées par des espaces.', '🔚')}
          ${Components.quickCard('Alternance', '"( ) ( ) ( )" → déjà équilibré.', '🔄')}
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🐛 Erreurs fréquentes</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Symptôme</th><th>Cause probable</th><th>Test</th></tr></thead>
            <tbody>
              <tr><td>Doublons dans les solutions</td><td>Pas de déduplication (deux parenthèses différentes donnent le même résultat)</td><td>"( ( )" — doit donner 2 solutions, pas plus</td></tr>
              <tr><td>Solutions invalides (toujours déséquilibré)</td><td>Fonction de validation incorrecte (ne vérifie pas le compteur intermédiaire)</td><td>"( ) )" — la solution doit être équilibrée</td></tr>
              <tr><td>Pas assez de solutions</td><td>Le backtracking ne teste pas toutes les combinaisons</td><td>"( ( ) ( ( ) (" — 5 solutions attendues</td></tr>
              <tr><td>Retrait de trop de parenthèses</td><td>Le nombre minimum n'est pas bien calculé</td><td>Compter manuellement les non-matchés</td></tr>
            </tbody>
          </table>
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">⚙️ Complexité</div>
        <ul style="list-style:disc; padding-left:20px; line-height:2;">
          <li><strong>Temps worst case :</strong> O(C(n, k) × n) où k = nombre à retirer, n = nombre de parenthèses</li>
          <li><strong>C'est combinatoire</strong> — mais k est petit en pratique (minimum de retraits)</li>
          <li><strong>Piège :</strong> La déduplication peut coûter cher. Comparer chaque solution avec les précédentes.</li>
        </ul>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🗺️ Plan d'attaque</div>
        <ol style="padding-left:20px; line-height:2.2;">
          <li><strong>Compter le minimum à retirer</strong> — parcourir la string, tracker les ( sans match et ) sans match</li>
          <li><strong>Backtracking</strong> — essayer de "retirer" (remplacer par espace) chaque parenthèse, avancer dans la string</li>
          <li><strong>Condition d'arrêt</strong> — quand on a retiré le bon nombre ET la string est équilibrée → <code>puts()</code></li>
          <li><strong>Déduplication</strong> — stocker les solutions déjà imprimées OU pruner le backtracking pour éviter les doublons</li>
        </ol>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">✅ Checklist "Ready to submit"</div>
        <ul class="checklist">
          ${[
			['rip_compiles', 'Compile sans warning'],
			['rip_basic', '"( ( )" → 2 solutions correctes'],
			['rip_balanced', '"( ( ) )" → la string inchangée'],
			['rip_all_open', '"( ( (" → toutes remplacées par espaces'],
			['rip_complex', '"( ) ( ) ) ( )" → 3 solutions'],
			['rip_nodup', 'Pas de doublons dans les solutions'],
			['rip_noarg', 'Return 1 sans argument'],
		].map(([key, label]) =>
			Components.checklistItem(`rip-${key}`, label, progress?.checklist?.[key], 'rip', key)
		).join('')}
        </ul>
        <button class="btn btn-primary btn-sm" style="margin-top:12px;"
                onclick="AppState.toggleExercise('rip'); location.hash='#/dashboard'; App.navigate('#/dashboard');">
          ${progress?.completed ? '↩️ Marquer non terminé' : '✅ Marquer comme maîtrisé'}
        </button>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">📝 Mes notes — rip</div>
        ${Components.textarea('ripNotes', 'Notes...', AppState.getNote('rip'))}
        <button class="btn btn-secondary btn-sm" style="margin-top:10px;"
                onclick="AppState.saveNote('rip', document.getElementById('ripNotes').value)">💾 Sauvegarder</button>
      `, { noHover: true })}
    </div>
  `;
};
