/* ========================================================================
   PAGE — powerset (Level 2)
   ======================================================================== */
Pages.powerset = function () {
	const progress = AppState.get('progress.powerset');
	return `
    <div class="animate-stagger">
      ${Components.exerciseHeader('powerset', 2, 'atoi, printf, malloc, calloc, realloc, free', '*.c *.h')}

      ${Components.glassCard(`
        <div class="card-title">📄 Contrat exact</div>
        <div class="section-desc">
          Prend un entier <code>n</code> suivi d'un ensemble d'entiers. Affiche <strong>tous les sous-ensembles</strong> dont 
          la <strong>somme des éléments = n</strong>.
        </div>
        ${Components.codeBlock(`# Exemples :
./powerset 3 1 0 2 4 5 3 | cat -e
3$
0 3$
1 2$
1 0 2$

./powerset 7 3 8 2 | cat -e
# (rien — aucun sous-ensemble de somme 7)

./powerset 0 1 -1 | cat -e
1 -1$

# Pas de doublons, l'ordre dans un sous-ensemble = ordre d'apparition
# L'ordre des lignes n'est pas important`)}
        ${Components.highlightBox('warning', `
          <strong>Points importants :</strong><br>
          • L'ensemble vide est un sous-ensemble de tout ensemble (mais <code>sum(∅) = 0</code>, donc il apparaît seulement si n = 0... <strong>mais le sujet dit size > 0</strong>)<br>
          • L'ordre des éléments dans un sous-ensemble = <strong>ordre d'apparition</strong> dans l'input<br>
          • Pas de doublons (ex: "2 1" et "1 2" comptent comme un seul si même éléments)
        `)}
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🔒 Invariants</div>
        <ul style="list-style:disc; padding-left:20px; line-height:2;">
          <li>Le parcours est <strong>inclusion/exclusion</strong> : pour chaque élément, 2 choix → l'inclure ou non</li>
          <li>L'ordre dans le sous-ensemble = <strong>ordre d'apparition dans argv</strong></li>
          <li>On ne réordonne jamais les éléments</li>
          <li>Si la somme partielle dépasse déjà <code>n</code> (avec tous positifs), on peut <strong>pruner</strong>... mais attention aux négatifs !</li>
          <li>Le sous-ensemble doit avoir au moins 1 élément (size > 0 dans le code ref)</li>
          <li>Erreur <code>malloc</code> → exit avec code 1</li>
        </ul>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">💣 Cas limites</div>
        <div class="grid-2">
          ${Components.quickCard('n = 0 avec set non-vide', 'Chercher les sous-ensembles de somme 0. Ex: {1, -1} → "1 -1"', '0️⃣')}
          ${Components.quickCard('Nombres négatifs', 'La somme peut monter puis descendre. Pas de pruning naïf possible.', '➖')}
          ${Components.quickCard('Aucune solution', 'Sortie vide. Pas d\'erreur, juste rien à afficher.', '📭')}
          ${Components.quickCard('Un seul élément', 'Si cet élément = n → l\'afficher. Sinon rien.', '1️⃣')}
          ${Components.quickCard('Élément 0 dans le set', '{0, 3} avec n=3 → "3" ET "0 3" (le 0 ne change pas la somme).', '🔢')}
          ${Components.quickCard('Tous les éléments = n', '{5} avec n=5 → "5". Chaque élément seul est un sous-ensemble.', '🎯')}
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🐛 Erreurs fréquentes</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Symptôme</th><th>Cause probable</th><th>Test</th></tr></thead>
            <tbody>
              <tr><td>Ordre des éléments inversé</td><td>Le parcours ne respecte pas l'ordre d'apparition dans argv</td><td>"./powerset 3 1 2" → "1 2" pas "2 1"</td></tr>
              <tr><td>Sous-ensemble vide affiché</td><td>Condition <code>size > 0</code> manquante avant l'affichage</td><td>n=0 avec set vide</td></tr>
              <tr><td>Solutions manquantes avec 0</td><td>Le 0 est ignoré alors qu'il devrait être inclus</td><td>"./powerset 3 1 0 2" → doit inclure "1 0 2"</td></tr>
              <tr><td>Format de sortie incorrect</td><td>Espace avant le premier nombre ou après le dernier</td><td><code>cat -e</code> pour vérifier</td></tr>
            </tbody>
          </table>
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">⚙️ Complexité</div>
        <ul style="list-style:disc; padding-left:20px; line-height:2;">
          <li><strong>Temps :</strong> O(2^n) — chaque élément est inclus ou exclu</li>
          <li><strong>Espace :</strong> O(n) — profondeur de récursion + tableau résultat courant</li>
          <li><strong>n > 20 :</strong> 2^20 = 1M combinaisons → peut être lent. n > 25 → timeout probable.</li>
        </ul>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🗺️ Plan d'attaque</div>
        <ol style="padding-left:20px; line-height:2.2;">
          <li><strong>Parser les arguments</strong> — <code>av[1]</code> = target, <code>av[2..ac-1]</code> = ensemble</li>
          <li><strong>Allouer un tableau résultat</strong> — de taille max = nombre d'éléments</li>
          <li><strong>Récursion inclusion/exclusion</strong> — pour chaque index : (a) inclure l'élément → récursion ; (b) exclure → récursion</li>
          <li><strong>Base case</strong> — si index == fin du set : vérifier somme == target et size > 0 → afficher</li>
          <li><strong>Affichage</strong> — éléments séparés par des espaces, <code>\\n</code> à la fin</li>
        </ol>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">✅ Checklist "Ready to submit"</div>
        <ul class="checklist">
          ${[
			['ps_compiles', 'Compile sans warning'],
			['ps_basic', '"3 1 0 2 4 5 3" → 4 solutions correctes'],
			['ps_nosol', '"7 3 8 2" → sortie vide'],
			['ps_neg', '"0 1 -1" → "1 -1"'],
			['ps_zero', '"3 1 0 2" → inclut "1 0 2"'],
			['ps_order', 'Ordre des éléments = ordre d\'apparition'],
			['ps_format', 'Pas d\'espace trailing, \\n à la fin'],
			['ps_leaks', 'Pas de leak mémoire'],
		].map(([key, label]) =>
			Components.checklistItem(`ps-${key}`, label, progress?.checklist?.[key], 'powerset', key)
		).join('')}
        </ul>
        <button class="btn btn-primary btn-sm" style="margin-top:12px;"
                onclick="AppState.toggleExercise('powerset'); location.hash='#/dashboard'; App.navigate('#/dashboard');">
          ${progress?.completed ? '↩️ Marquer non terminé' : '✅ Marquer comme maîtrisé'}
        </button>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">📝 Mes notes — powerset</div>
        ${Components.textarea('psNotes', 'Notes...', AppState.getNote('powerset'))}
        <button class="btn btn-secondary btn-sm" style="margin-top:10px;"
                onclick="AppState.saveNote('powerset', document.getElementById('psNotes').value)">💾 Sauvegarder</button>
      `, { noHover: true })}
    </div>
  `;
};
