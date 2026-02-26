/* ========================================================================
   PAGE — filter (Level 1)
   ======================================================================== */
Pages.filter = function () {
	const progress = AppState.get('progress.filter');
	return `
    <div class="animate-stagger">
      ${Components.exerciseHeader('filter', 1, 'read, strlen, malloc, calloc, realloc, free, printf, perror', '*.c')}

      ${Components.glassCard(`
        <div class="card-title">📄 Contrat exact</div>
        <div class="section-desc">
          Prend <strong>un seul argument</strong> <code>s</code>. Lit <strong>stdin en entier</strong>, puis écrit tout sur stdout 
          en remplaçant chaque occurrence de <code>s</code> par des <code>*</code> (même longueur que <code>s</code>).
        </div>
        ${Components.codeBlock(`# Équivalent à :
sed 's/bonjour/*******/g'

# Exemple :
echo 'abcdefgaaaabcdefabc' | ./filter abc | cat -e
***defgaaa***def***`)}
        <div style="margin-top:12px;">
          <strong>Gestion d'erreurs :</strong>
          <ul style="list-style:disc; padding-left:20px; line-height:1.8;">
            <li>Erreur <code>read</code> ou <code>malloc</code> → écrire <code>"Error: "</code> + message sur <strong>stderr</strong> + return <strong>1</strong></li>
            <li>Sans argument / argument vide / plusieurs arguments → return <strong>1</strong></li>
          </ul>
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🔒 Invariants</div>
        <ul style="list-style:disc; padding-left:20px; line-height:2;">
          <li>Le remplacement est <strong>non-chevauchant</strong> : après un match, on avance de <code>strlen(s)</code></li>
          <li>On remplace par <strong>exactement</strong> <code>strlen(s)</code> étoiles <code>*</code></li>
          <li>La lecture se fait sur <strong>stdin</strong> (fd 0), pas sur un fichier</li>
          <li>La sortie va sur <strong>stdout</strong></li>
          <li>Erreurs sur <strong>stderr</strong></li>
        </ul>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">💣 Cas limites</div>
        <div class="grid-2">
          ${Components.quickCard('Pattern = un seul char', '<code>./filter a</code> sur "banana" → "b*n*n*". Chaque occurrence individuelle.', '🔤')}
          ${Components.quickCard('Pattern pas trouvé', 'Sortie identique à l\'entrée. Aucun remplacement.', '🔎')}
          ${Components.quickCard('Pattern = toute l\'entrée', 'Tout est remplacé par des étoiles.', '⭐')}
          ${Components.quickCard('Entrée vide', 'Rien à lire → rien à écrire. Sortie vide.', '📭')}
          ${Components.quickCard('Occurrences adjacentes', '<code>./filter ab</code> sur "ababab" → "******". 3 remplacements consécutifs.', '🔗')}
          ${Components.quickCard('Pattern en fin de string', '<code>./filter xyz</code> sur "abcxyz" → "abc***". Pas d\'oubli en fin de buffer.', '🏁')}
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🐛 Erreurs fréquentes</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Symptôme</th><th>Cause probable</th><th>Test</th></tr></thead>
            <tbody>
              <tr>
                <td>Match partiel en fin de buffer</td>
                <td>Comparaison avec <code>strncmp</code> sans vérifier qu'il reste assez de chars</td>
                <td>"abcxy" avec pattern "xyz"</td>
              </tr>
              <tr>
                <td>Segfault sans argument</td>
                <td>Accès à <code>av[1]</code> sans vérifier <code>ac</code></td>
                <td><code>./filter</code> (sans arg)</td>
              </tr>
              <tr>
                <td>Remplacement chevauchant</td>
                <td>On avance de 1 au lieu de <code>strlen(s)</code> après un match</td>
                <td>"aaaa" avec pattern "aa" → doit donner "****" pas "***a"</td>
              </tr>
              <tr>
                <td>"Error: " non affiché</td>
                <td>Le message d'erreur doit être sur <strong>stderr</strong> (fd 2), pas stdout</td>
                <td>Provoquer une erreur et vérifier les fd</td>
              </tr>
            </tbody>
          </table>
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">⚙️ Complexité</div>
        <ul style="list-style:disc; padding-left:20px; line-height:2;">
          <li><strong>Temps :</strong> O(n × m) où n = taille entrée, m = longueur du pattern (comparaison à chaque position)</li>
          <li><strong>Espace :</strong> O(n) pour stocker l'entrée lue depuis stdin</li>
          <li><strong>Piège :</strong> Lire stdin en entier (boucle <code>read</code> jusqu'à retour 0/erreur), allouer assez de mémoire</li>
        </ul>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🗺️ Plan d'attaque</div>
        <ol style="padding-left:20px; line-height:2.2;">
          <li><strong>Vérifier les arguments</strong> — <code>ac != 2</code> ou <code>av[1][0] == '\\0'</code> → return 1</li>
          <li><strong>Lire stdin en entier</strong> — boucle <code>read(0, &c, 1)</code> ou buffer plus grand, accumuler dans un buffer dynamique</li>
          <li><strong>Parcourir le buffer</strong> — à chaque position, comparer avec le pattern (type <code>strncmp</code>)</li>
          <li><strong>Si match</strong> → écrire <code>strlen(s)</code> étoiles, avancer de <code>strlen(s)</code></li>
          <li><strong>Sinon</strong> → écrire le caractère courant, avancer de 1</li>
        </ol>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">✅ Checklist "Ready to submit"</div>
        <ul class="checklist">
          ${[
			['filter_compiles', 'Compile sans warning'],
			['filter_basic', 'Remplacement de base fonctionne'],
			['filter_noarg', 'Return 1 sans argument'],
			['filter_emptyarg', 'Return 1 avec argument vide'],
			['filter_multiarg', 'Return 1 avec plus d\'un argument'],
			['filter_notfound', 'Pattern absent → sortie inchangée'],
			['filter_adjacent', 'Occurrences adjacentes correctement remplacées'],
			['filter_stderr', 'Erreurs sur stderr, pas stdout'],
			['filter_leaks', 'Pas de leak mémoire'],
		].map(([key, label]) =>
			Components.checklistItem(`filter-${key}`, label, progress?.checklist?.[key], 'filter', key)
		).join('')}
        </ul>
        <button class="btn btn-primary btn-sm" style="margin-top:12px;"
                onclick="AppState.toggleExercise('filter'); location.hash='#/dashboard'; App.navigate('#/dashboard');">
          ${progress?.completed ? '↩️ Marquer non terminé' : '✅ Marquer comme maîtrisé'}
        </button>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">📝 Mes notes — filter</div>
        ${Components.textarea('filterNotes', 'Notes, bugs trouvés, observations...', AppState.getNote('filter'))}
        <button class="btn btn-secondary btn-sm" style="margin-top:10px;"
                onclick="AppState.saveNote('filter', document.getElementById('filterNotes').value)">💾 Sauvegarder</button>
      `, { noHover: true })}
    </div>
  `;
};
