/* ========================================================================
   PAGE — Vue d'ensemble Exam Rank 03
   ======================================================================== */
Pages.overview = function () {
	return `
    <div class="animate-stagger">
      ${Components.glassCard(`
        <div class="card-title">📋 Exam Rank 03 — Règles de réussite</div>
        <div class="section-desc">
          L'exam tire <strong>1 exercice Level 1</strong> et <strong>1 exercice Level 2</strong> aléatoirement.
          Tu dois <strong>réussir les deux</strong> pour valider. Durée : <strong>3 heures</strong>.
        </div>
        <div class="grid-2" style="margin-top:12px;">
          <div>
            <div class="section-title">🔵 Level 1 (2 exos possibles)</div>
            <ul style="list-style:none;padding:0;">
              <li style="padding:6px 0;"><span class="tag tag-blue">L1</span> <strong>broken_GNL</strong> — Debug d'un get_next_line cassé</li>
              <li style="padding:6px 0;"><span class="tag tag-blue">L1</span> <strong>filter</strong> — Remplacement de pattern depuis stdin</li>
            </ul>
          </div>
          <div>
            <div class="section-title">🟣 Level 2 (4 exos possibles)</div>
            <ul style="list-style:none;padding:0;">
              <li style="padding:6px 0;"><span class="tag tag-purple">L2</span> <strong>permutations</strong> — Permutations lexicographiques</li>
              <li style="padding:6px 0;"><span class="tag tag-purple">L2</span> <strong>rip</strong> — Parenthèses déséquilibrées</li>
              <li style="padding:6px 0;"><span class="tag tag-purple">L2</span> <strong>n_queens</strong> — N-Queens</li>
              <li style="padding:6px 0;"><span class="tag tag-purple">L2</span> <strong>powerset</strong> — Sous-ensembles de somme n</li>
            </ul>
          </div>
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">✅ Contrôles systématiques avant submit</div>
        <div class="card-subtitle">Vérifie CHAQUE point avant de soumettre. Un oubli = échec.</div>
        <ul class="checklist">
          ${[
			'Compilation sans warning : <code>gcc -Wall -Wextra -Werror</code>',
			'Format de sortie exact : compare avec <code>cat -e</code> (pas d\'espace/\\n en trop)',
			'Gestion des erreurs : <code>malloc</code> retourne NULL → exit(1) ou message stderr',
			'Edge cases testés : entrée vide, un seul élément, valeur 0, négatifs',
			'Pas de leak mémoire : chaque <code>malloc</code> a un <code>free</code>',
			'Pas d\'UB : pas d\'accès hors tableau, pas de variable non initialisée',
			'Arguments : vérifier <code>ac</code> avant d\'accéder à <code>av[x]</code>',
			'Fonctions autorisées : ne pas utiliser de fonction interdite',
			'Nommage fichiers : respecter le nom demandé dans le sujet',
			'Tester avec les exemples du sujet : résultats identiques'
		].map((item, i) => Components.checklistItem(`ov-check-${i}`, item)).join('')}
        </ul>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">⚡ Réflexes d'exam</div>
        <div class="grid-2" style="margin-top:12px;">
          ${Components.quickCard('Première minute', '1. Lire le sujet EN ENTIER<br>2. Identifier I/O exact<br>3. Identifier les fonctions autorisées<br>4. Identifier les edge cases évidents', '🎯')}
          ${Components.quickCard('Avant de coder', '1. Écrire le prototype<br>2. Écrire 3 tests sur papier (normal + edge + error)<br>3. Plan d\'attaque en 3 étapes max', '📝')}
          ${Components.quickCard('Pendant le code', '1. Compiler toutes les 10 lignes<br>2. Tester un cas simple dès que ça compile<br>3. Ne pas optimiser trop tôt', '⌨️')}
          ${Components.quickCard('Avant submit', '1. Relire le sujet une dernière fois<br>2. <code>cat -e</code> sur la sortie<br>3. Tester les edge cases<br>4. Vérifier les leaks', '🚀')}
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🧠 Concepts clés à maîtriser</div>
        <div class="grid-3" style="margin-top:12px;">
          ${Components.quickCard('Backtracking', 'Explorer, tester, revenir en arrière. Savoir pruner les branches mortes. Utilisé dans : rip, n_queens, powerset.', '🔙')}
          ${Components.quickCard('Buffer statique', 'Variable <code>static</code> persistante entre appels. Gestion du reste de buffer. Utilisé dans : broken_GNL.', '📦')}
          ${Components.quickCard('Lecture stdin', '<code>read(0, buf, n)</code>. Gérer : EOF (0), erreur (-1), lecture partielle. Utilisé dans : filter.', '📥')}
          ${Components.quickCard('Permutations', 'Algo next-permutation : trouver le pivot, swap, reverse. Tri initial obligatoire. Complexité O(n! * n).', '🔀')}
          ${Components.quickCard('Récursion', 'Base case + appel récursif. Stack overflow si profondeur trop grande. Bien définir les paramètres.', '🔄')}
          ${Components.quickCard('Format de sortie', 'Pas d\'espace trailing. Pas de \\n en trop. Utiliser <code>write</code> ou <code>printf</code> selon le sujet.', '📐')}
        </div>
      `, { noHover: true })}
    </div>
  `;
};
