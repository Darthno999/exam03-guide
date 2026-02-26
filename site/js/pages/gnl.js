/* ========================================================================
   PAGE — broken_GNL (Level 1)
   ======================================================================== */
Pages.gnl = function () {
	const progress = AppState.get('progress.gnl');
	return `
    <div class="animate-stagger">
      ${Components.exerciseHeader('broken_GNL', 1, 'atoi, printf, read, write, malloc', 'get_next_line.c get_next_line.h')}

      ${Components.glassCard(`
        <div class="card-title">📄 Contrat exact</div>
        <div class="section-desc">
          On te donne un <code>get_next_line</code> <strong>qui a des bugs</strong>. Tu dois le <strong>débugger</strong>, pas le recoder.
          La fonction lit un fd ligne par ligne. Chaque appel renvoie la prochaine ligne (avec <code>\\n</code> inclus), ou <code>NULL</code> à la fin.
        </div>
        ${Components.highlightBox('warning', '<strong>Attention :</strong> Tu ne peux PAS réécrire la fonction. Tu dois trouver le(s) bug(s) et les corriger en modifiant le minimum de code.')}
        <div style="margin-top:12px;">
          <strong>Prototype :</strong>
          ${Components.codeBlock('char *get_next_line(int fd);')}
        </div>
        <div style="margin-top:8px;">
          <strong>Retour :</strong> La prochaine ligne lue (avec <code>\\n</code>), ou <code>NULL</code> si fin de fichier / erreur.
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🔒 Invariants</div>
        <ul style="list-style:disc; padding-left:20px; line-height:2;">
          <li>Le buffer statique <strong>persiste entre les appels</strong> — les données non consommées doivent rester</li>
          <li><code>read()</code> retourne : <strong>n > 0</strong> (bytes lus), <strong>0</strong> (EOF), <strong>-1</strong> (erreur)</li>
          <li>Chaque ligne retournée <strong>inclut le <code>\\n</code></strong> (sauf possiblement la dernière si le fichier ne finit pas par <code>\\n</code>)</li>
          <li>Le pointeur retourné est <strong>une copie malloc'd</strong> — l'appelant doit <code>free()</code></li>
          <li><code>BUFFER_SIZE</code> est défini à la compilation — peut être 1, 10, 10000...</li>
        </ul>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">💣 Cas limites</div>
        <div class="grid-2">
          ${Components.quickCard('Fichier vide', 'Premier <code>read()</code> retourne 0. Doit retourner <code>NULL</code> immédiatement.', '📭')}
          ${Components.quickCard('Ligne > BUFFER_SIZE', 'Plusieurs <code>read()</code> nécessaires pour une seule ligne. Le buffer statique doit accumuler.', '📏')}
          ${Components.quickCard('Pas de \\n final', 'Dernière ligne sans <code>\\n</code> : doit quand même être retournée.', '🏁')}
          ${Components.quickCard('BUFFER_SIZE = 1', 'Chaque <code>read()</code> ne lit qu\'un seul octet. Performance OK, logique doit fonctionner.', '🔬')}
          ${Components.quickCard('fd invalide', '<code>fd < 0</code> ou <code>read()</code> retourne -1. Doit retourner <code>NULL</code>.', '❌')}
          ${Components.quickCard('Lignes multiples dans 1 read', 'Un seul <code>read()</code> capture plusieurs <code>\\n</code>. Le reste doit être conservé en statique.', '📦')}
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🐛 Erreurs fréquentes</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Symptôme</th><th>Cause probable</th><th>Test de confirmation</th></tr></thead>
            <tbody>
              <tr>
                <td>Dernière ligne non retournée</td>
                <td>Condition <code>r <= 0</code> sans vérifier si des bytes ont été lus avant</td>
                <td>Fichier sans <code>\\n</code> final</td>
              </tr>
              <tr>
                <td>Caractères manquants / en trop</td>
                <td>Index <code>x</code> et <code>r</code> mal synchronisés après <code>read()</code></td>
                <td>Fichier de 3 lignes avec BUFFER_SIZE = 5</td>
              </tr>
              <tr>
                <td>Boucle infinie</td>
                <td><code>read()</code> retourne 0 mais boucle ne s'arrête pas (condition mal placée)</td>
                <td>Fichier vide ou très court</td>
              </tr>
              <tr>
                <td>Segfault au 2e appel</td>
                <td>Variables statiques non réinitialisées correctement entre les lignes</td>
                <td>Fichier de 2+ lignes</td>
              </tr>
              <tr>
                <td>Ligne tronquée avec gros BUFFER_SIZE</td>
                <td>Le buffer local <code>line[70000]</code> peut overflow si ligne très longue</td>
                <td>Ligne de 70001+ caractères</td>
              </tr>
            </tbody>
          </table>
        </div>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">⚙️ Complexité</div>
        <ul style="list-style:disc; padding-left:20px; line-height:2;">
          <li><strong>Temps :</strong> O(taille_fichier) — chaque octet est lu exactement une fois</li>
          <li><strong>Espace :</strong> O(BUFFER_SIZE + longueur_max_ligne)</li>
          <li><strong>Piège :</strong> Le buffer statique <code>char buff[BUFFER_SIZE]</code> sur la stack = si BUFFER_SIZE est énorme → stack overflow</li>
        </ul>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">🗺️ Plan d'attaque</div>
        ${Components.highlightBox('info', 'C\'est un exercice de <strong>debug</strong>, pas de coding. Ta stratégie doit être : comprendre → reproduire → isoler → patcher.')}
        <ol style="padding-left:20px; line-height:2.2; margin-top:10px;">
          <li><strong>Lire le code fourni</strong> — comprendre le flux : boucle principale, conditions de sortie, gestion du buffer statique</li>
          <li><strong>Identifier les variables clés</strong> — <code>x</code> (index dans buffer), <code>r</code> (résultat de read), <code>y</code> (index dans line)</li>
          <li><strong>Tracer manuellement</strong> — avec un fichier simple de 2 lignes et BUFFER_SIZE = 5, suivre chaque variable</li>
          <li><strong>Trouver les incohérences</strong> — là où le flux réel diverge du flux attendu = le bug</li>
          <li><strong>Patcher chirurgicalement</strong> — corriger le minimum de lignes</li>
        </ol>
      `, { noHover: true })}

      ${Components.glassCard(`
        <div class="card-title">✅ Checklist "Ready to submit"</div>
        <ul class="checklist">
          ${[
			['gnl_compiles', 'Compile sans warning avec -Wall -Wextra -Werror'],
			['gnl_basic', 'Fonctionne avec un fichier de 3 lignes normales'],
			['gnl_empty', 'Retourne NULL sur fichier vide'],
			['gnl_no_nl', 'Retourne la dernière ligne même sans \\n final'],
			['gnl_buf1', 'Fonctionne avec BUFFER_SIZE = 1'],
			['gnl_bufbig', 'Fonctionne avec BUFFER_SIZE = 10000'],
			['gnl_badfd', 'Retourne NULL si fd < 0'],
			['gnl_leaks', 'Pas de leak mémoire (valgrind)'],
		].map(([key, label]) =>
			Components.checklistItem(`gnl-${key}`, label, progress?.checklist?.[key], 'gnl', key)
		).join('')}
        </ul>
        <button class="btn btn-primary btn-sm" style="margin-top:12px;"
                onclick="AppState.toggleExercise('gnl'); location.hash='#/dashboard'; App.navigate('#/dashboard');">
          ${progress?.completed ? '↩️ Marquer non terminé' : '✅ Marquer comme maîtrisé'}
        </button>
      `, { noHover: true })}

      <!-- Notes perso -->
      ${Components.glassCard(`
        <div class="card-title">📝 Mes notes — broken_GNL</div>
        ${Components.textarea('gnlNotes', 'Notes, bugs trouvés, observations...', AppState.getNote('gnl'))}
        <button class="btn btn-secondary btn-sm" style="margin-top:10px;"
                onclick="AppState.saveNote('gnl', document.getElementById('gnlNotes').value)">💾 Sauvegarder</button>
      `, { noHover: true })}
    </div>
  `;
};
