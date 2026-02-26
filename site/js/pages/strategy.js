/* ========================================================================
   PAGE — Stratégie "Réussir vite"
   ======================================================================== */
Pages.strategy = function () {
	return `
    <div class="animate-stagger">
      ${Components.glassCard(`
        <div class="card-title">🎯 Ordre de priorité des exercices</div>
        <div class="section-desc">Classe les exercices du plus rentable au plus risqué. Adapte selon tes forces.</div>
        <div class="table-wrap" style="margin-top:12px;">
          <table>
            <thead>
              <tr>
                <th>Priorité</th><th>Exercice</th><th>Level</th><th>Difficulté</th><th>Pourquoi</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1</strong></td><td>filter</td><td><span class="tag tag-blue">L1</span></td>
                <td><span class="tag tag-green">Facile</span></td>
                <td>Logique simple, comparable à ft_strnstr + remplacement. Rapide à coder.</td>
              </tr>
              <tr>
                <td><strong>2</strong></td><td>broken_GNL</td><td><span class="tag tag-blue">L1</span></td>
                <td><span class="tag tag-orange">Moyen</span></td>
                <td>Tu connais déjà GNL. Debug = trouver le bug, pas recoder.</td>
              </tr>
              <tr>
                <td><strong>3</strong></td><td>n_queens</td><td><span class="tag tag-purple">L2</span></td>
                <td><span class="tag tag-orange">Moyen</span></td>
                <td>Pattern de backtracking classique, bien documenté.</td>
              </tr>
              <tr>
                <td><strong>4</strong></td><td>permutations</td><td><span class="tag tag-purple">L2</span></td>
                <td><span class="tag tag-orange">Moyen</span></td>
                <td>Algo mécanique (next-permutation), mais il faut le connaître par cœur.</td>
              </tr>
              <tr>
                <td><strong>5</strong></td><td>powerset</td><td><span class="tag tag-purple">L2</span></td>
                <td><span class="tag tag-orange">Moyen</span></td>
                <td>Backtracking inclusion/exclusion. Attention à l'ordre des éléments.</td>
              </tr>
              <tr>
                <td><strong>6</strong></td><td>rip</td><td><span class="tag tag-purple">L2</span></td>
                <td><span class="tag tag-red">Difficile</span></td>
                <td>Backtracking + validation parenthèses + doublons. Le plus piégeux.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🔄 Switch Rules — Quand changer de stratégie</div>
        <div class="section-desc">Règles strictes pour ne pas perdre de temps sur un exercice bloqué.</div>
        <div class="grid-2" style="margin-top:12px;">
          ${Components.highlightBox('warning', `
            <strong>Règle des 30 minutes</strong><br>
            Si après 30 min tu n'as pas un code qui compile ET passe le cas de base → arrête tout, relis le sujet, recommence de zéro sur une feuille.
          `)}
          ${Components.highlightBox('danger', `
            <strong>Règle des 60 minutes</strong><br>
            Si après 1h tu n'as pas passé TOUS les cas de base → passe à l'autre exercice. Tu y reviens avec un œil frais après.
          `)}
          ${Components.highlightBox('info', `
            <strong>Règle du "presque bon"</strong><br>
            Si ton code passe 80% des tests mais pas les edge cases → <strong>c'est normal</strong>. Focus sur les edge cases un par un. Ne réécris pas tout.
          `)}
          ${Components.highlightBox('success', `
            <strong>Règle de l'urgence</strong><br>
            Il reste 30 min et tu n'as qu'un exo validé → tout le temps restant sur l'exo le plus avancé. Un seul exo validé = échec de toute façon.
          `)}
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🚀 Routine 15 min de démarrage propre</div>
        <div class="card-subtitle">Les 15 premières minutes décident de tout. Pas de code avant la minute 10.</div>
        <ul class="checklist">
          ${[
			'<strong>Min 0-3</strong> : Lire les 2 sujets EN ENTIER. Ne rien coder.',
			'<strong>Min 3-5</strong> : Choisir par quel exo commencer (le plus confortable).',
			'<strong>Min 5-8</strong> : Écrire sur papier : prototype + 3 cas de test (base, edge, error).',
			'<strong>Min 8-10</strong> : Plan d\'attaque en 3 étapes max. PAS de détails d\'implémentation.',
			'<strong>Min 10-12</strong> : Créer les fichiers. Écrire le <code>main</code> + parsing d\'arguments.',
			'<strong>Min 12-15</strong> : Compiler. Tester que le squelette compile et gère les erreurs basiques.',
		].map((item, i) => Components.checklistItem(`strat-check-${i}`, item)).join('')}
        </ul>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🧠 Mindset exam</div>
        <div class="grid-2" style="margin-top:12px;">
          ${Components.quickCard('Tu bloques ?', '1. Respire 30s<br>2. Relis le sujet<br>3. Écris CE que ton code fait (pas ce qu\'il devrait)<br>4. Compare avec le sujet<br>5. Le delta = le bug', '🧘')}
          ${Components.quickCard('Tu paniques ?', '1. Timer : il te reste combien ?<br>2. Priorise : quel exo est le plus avancé ?<br>3. Un exo correct > deux exos cassés<br>4. Soumets ce qui marche, même partiel', '😰')}
        </div>
      `, { noHover: true })}

      <!-- Notes personnelles -->
      ${Components.glassCard(`
        <div class="card-title">📝 Mes notes de stratégie</div>
        ${Components.textarea('strategyNotes', 'Écris tes notes de stratégie ici...', AppState.getNote('strategy'))}
        <button class="btn btn-secondary btn-sm" style="margin-top:10px;" 
                onclick="AppState.saveNote('strategy', document.getElementById('strategyNotes').value)">
          💾 Sauvegarder
        </button>
      `, { noHover: true })}
    </div>
  `;
};
