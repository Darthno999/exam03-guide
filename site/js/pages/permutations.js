/* ========================================================================
   PAGE — permutations (Level 2)
   ======================================================================== */
Pages.permutations = function () {
	const progress = AppState.get('progress.permutations');
	return `
    <div class="animate-stagger">
      ${Components.exerciseHeader('permutations', 2, 'puts, write (déduit du code ref)', '*.c *.h')}

      ${Components.glassCard(`
        <div class="card-title">📄 Contrat exact</div>
        ${Components.highlightBox('warning', '<strong>Sujet officiel non disponible.</strong> Contrat déduit du code de référence. À confirmer le jour de l\'exam.')}
        <div class="section-desc">
          Prend <strong>une chaîne</strong> en argument. Affiche <strong>toutes les permutations</strong> de cette chaîne, 
          une par ligne, en <strong>ordre lexicographique</strong>.
        </div>
        ${Components.codeBlock(`# Exemple probable :
./permutations abc
abc
acb
bac
bca
cab
cba`)}
        <div style="margin-top:12px;">
          <strong>Contraintes déduites :</strong>
          <ul style="list-style:disc; padding-left:20px; line-height:1.8;">
            <li>Exactement 1 argument sinon return 1</li>
            <li>Sortie : une permutation par ligne (via <code>puts</code>)</li>
            <li>Ordre lexicographique (tri initial de la chaîne)</li>
          </ul>
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🔒 Invariants</div>
        <ul style="list-style:disc; padding-left:20px; line-height:2;">
          <li>La chaîne est <strong>triée avant</strong> la première permutation (ordre lex croissant)</li>
          <li>L'algorithme <strong>next-permutation</strong> génère les permutations dans l'ordre lex</li>
          <li>On s'arrête quand il n'existe plus de permutation suivante (la chaîne est triée en décroissant)</li>
          <li>Nombre de permutations = <strong>n!</strong> (si tous les chars sont distincts)</li>
          <li>Si des chars sont identiques, certaines permutations sont "dupliquées" → next-permutation les skip naturellement</li>
        </ul>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">💣 Cas limites</div>
        <div class="grid-2">
          ${Components.quickCard('String vide', 'Aucune permutation à afficher (ou une ligne vide selon le sujet).', '📭')}
          ${Components.quickCard('Un seul caractère', 'Une seule permutation : le caractère lui-même.', '1️⃣')}
          ${Components.quickCard('Caractères identiques', '"aab" → 3 permutations (pas 6). next-permutation gère ça nativement.', '♻️')}
          ${Components.quickCard('String longue', '10 chars = 3.6M permutations. Complexité O(n! × n). Timeout possible.', '⏰')}
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🧠 L'algorithme next-permutation</div>
        <div class="section-desc">C'est un algo <strong>mécanique</strong>. Pas besoin de le "comprendre intuitivement", il faut le connaître <strong>par cœur</strong>.</div>
        <ol style="padding-left:20px; line-height:2.4;">
          <li><strong>Trouver le pivot</strong> — parcourir de droite à gauche, trouver le premier <code>i</code> tel que <code>s[i] < s[i+1]</code></li>
          <li><strong>Si pas de pivot</strong> — la chaîne est triée en décroissant → c'est la dernière permutation → <strong>stop</strong></li>
          <li><strong>Trouver le successeur</strong> — de droite à gauche, trouver le premier <code>j</code> tel que <code>s[j] > s[i]</code></li>
          <li><strong>Swap</strong> — échanger <code>s[i]</code> et <code>s[j]</code></li>
          <li><strong>Reverse</strong> — inverser tout le suffixe <code>s[i+1..n-1]</code></li>
        </ol>
        ${Components.highlightBox('info', 'Avant la première permutation : <strong>trier la chaîne</strong> en ordre croissant (bubble sort suffit pour un exam).')}
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🐛 Erreurs fréquentes</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Symptôme</th><th>Cause probable</th><th>Test</th></tr></thead>
            <tbody>
              <tr><td>Permutations pas dans l'ordre</td><td>Oubli du tri initial</td><td>"cba" → doit commencer par "abc"</td></tr>
              <tr><td>Doublons avec chars identiques</td><td>Utilisation de recursion swap au lieu de next-permutation</td><td>"aab" → 3 résultats, pas 6</td></tr>
              <tr><td>Dernière permutation manquante</td><td>Condition d'arrêt mal placée (on print avant ou après ?)</td><td>"ab" → doit afficher "ab" ET "ba"</td></tr>
              <tr><td>Off-by-one dans le reverse</td><td>Indices <code>i+1</code> et <code>len-1</code> mal gérés</td><td>"abcd" → vérifier toutes les 24 permutations</td></tr>
            </tbody>
          </table>
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">⚙️ Complexité</div>
        <ul style="list-style:disc; padding-left:20px; line-height:2;">
          <li><strong>Temps :</strong> O(n! × n) — n! permutations, chacune prend O(n) pour le reverse + print</li>
          <li><strong>Espace :</strong> O(n) — modification in-place de la chaîne</li>
          <li><strong>Avantage</strong> de next-permutation : pas de récursion → pas de stack overflow sur les longues chaînes</li>
        </ul>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🗺️ Plan d'attaque</div>
        <ol style="padding-left:20px; line-height:2.2;">
          <li><strong>Trier la chaîne</strong> — bubble sort in-place</li>
          <li><strong>Afficher la première permutation</strong> (la chaîne triée)</li>
          <li><strong>Boucle next-permutation</strong> — tant que ça retourne vrai, afficher</li>
          <li><strong>Implémenter next-permutation</strong> — pivot → successeur → swap → reverse</li>
        </ol>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">✅ Checklist "Ready to submit"</div>
        <ul class="checklist">
          ${[
			['perm_compiles', 'Compile sans warning'],
			['perm_basic', '"abc" → 6 permutations dans l\'ordre'],
			['perm_single', '"a" → une seule ligne'],
			['perm_dup', '"aab" → 3 permutations (pas de doublons)'],
			['perm_sorted', 'La première ligne est la chaîne triée'],
			['perm_noarg', 'Return 1 sans argument'],
		].map(([key, label]) =>
			Components.checklistItem(`perm-${key}`, label, progress?.checklist?.[key], 'permutations', key)
		).join('')}
        </ul>
        <button class="btn btn-primary btn-sm" style="margin-top:12px;"
                onclick="AppState.toggleExercise('permutations'); location.hash='#/dashboard'; App.navigate('#/dashboard');">
          ${progress?.completed ? '↩️ Marquer non terminé' : '✅ Marquer comme maîtrisé'}
        </button>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">📝 Mes notes — permutations</div>
        ${Components.textarea('permNotes', 'Notes...', AppState.getNote('permutations'))}
        <button class="btn btn-secondary btn-sm" style="margin-top:10px;"
                onclick="AppState.saveNote('permutations', document.getElementById('permNotes').value)">💾 Sauvegarder</button>
      `, { noHover: true })}
    </div>
  `;
};
