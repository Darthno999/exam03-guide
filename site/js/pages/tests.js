/* ========================================================================
   PAGE — Tests & Cas limites
   ======================================================================== */
Pages.tests = function () {
	return `
    <div class="animate-stagger">
      ${Components.glassCard(`
        <div class="card-title">🧪 Banque de tests par exercice</div>
        <div class="card-subtitle">Scénarios prêts à copier-coller dans ton terminal. Aucune solution fournie — vérifie toi-même.</div>
      `, { noHover: true })}

      ${Components.tabs([
		{ label: '📝 broken_GNL', content: renderGNLTests() },
		{ label: '📝 filter', content: renderFilterTests() },
		{ label: '🔀 permutations', content: renderPermTests() },
		{ label: '🔗 rip', content: renderRipTests() },
		{ label: '♛ n_queens', content: renderNQTests() },
		{ label: '📊 powerset', content: renderPSTests() },
	], 0, 'testsTab')}

      ${Components.glassCard(`
        <div class="card-title">🔧 Générateur de cas limites</div>
        <div class="card-subtitle">Génère des inputs pour tester tes programmes.</div>
        <div class="grid-2" style="margin-top:12px;">
          <div>
            <label style="font-size:0.85rem;font-weight:600;display:block;margin-bottom:6px;">Exercice :</label>
            <select id="genExercise" class="textarea" style="min-height:auto;padding:10px;">
              <option value="filter">filter</option>
              <option value="nqueens">n_queens</option>
              <option value="permutations">permutations</option>
              <option value="powerset">powerset</option>
              <option value="rip">rip</option>
            </select>
          </div>
          <div>
            <label style="font-size:0.85rem;font-weight:600;display:block;margin-bottom:6px;">Paramètre :</label>
            <input id="genParam" class="textarea" style="min-height:auto;padding:10px;" placeholder="ex: taille, n..." value="5">
          </div>
        </div>
        <button class="btn btn-primary btn-sm" style="margin-top:12px;" onclick="TestsPage.generate()">⚡ Générer</button>
        <div id="genOutput" style="margin-top:12px;"></div>
      `, { noHover: true })}
    </div>
  `;
};

function renderGNLTests() {
	return `
    <div class="section">
      <div class="section-desc">Crée ces fichiers de test, puis lance ton programme dessus.</div>
      <div class="grid-2">
        ${Components.quickCard('Fichier vide', '<code>touch empty.txt && ./a.out empty.txt</code><br>Attendu : aucune sortie', '📭')}
        ${Components.quickCard('1 ligne sans \\n', '<code>printf "hello" > no_nl.txt && ./a.out no_nl.txt</code><br>Attendu : "hello"', '🔚')}
        ${Components.quickCard('1 ligne avec \\n', '<code>echo "hello" > one.txt && ./a.out one.txt</code><br>Attendu : "hello\\n"', '📄')}
        ${Components.quickCard('3 lignes', '<code>printf "a\\nb\\nc\\n" > three.txt && ./a.out three.txt</code><br>Attendu : 3 appels, 3 lignes', '📃')}
        ${Components.quickCard('BUFFER_SIZE = 1', 'Compiler avec <code>-D BUFFER_SIZE=1</code><br>Tester sur les mêmes fichiers', '🔬')}
        ${Components.quickCard('BUFFER_SIZE = 10000', 'Compiler avec <code>-D BUFFER_SIZE=10000</code><br>Tester sur un fichier de 5 lignes', '📦')}
        ${Components.quickCard('Longue ligne', '<code>python3 -c "print(\'a\'*100000)" > long.txt && ./a.out long.txt</code>', '📏')}
        ${Components.quickCard('fd invalide', 'Passer fd = -1 dans le code ou un fichier inexistant', '❌')}
      </div>
    </div>
  `;
}

function renderFilterTests() {
	return `
    <div class="section">
      <div class="grid-2">
        ${Components.quickCard('Cas de base', '<code>echo "abcdefgaaaabcdefabc" | ./filter abc | cat -e</code><br>Attendu : <code>***defgaaa***def***$</code>', '✅')}
        ${Components.quickCard('Pattern absent', '<code>echo "hello world" | ./filter xyz | cat -e</code><br>Attendu : <code>hello world$</code>', '🔎')}
        ${Components.quickCard('Pattern = tout', '<code>echo "aaa" | ./filter aaa | cat -e</code><br>Attendu : <code>***$</code>', '⭐')}
        ${Components.quickCard('Pattern 1 char', '<code>echo "banana" | ./filter a | cat -e</code><br>Attendu : <code>b*n*n*$</code>', '🔤')}
        ${Components.quickCard('Entrée vide', '<code>echo -n "" | ./filter abc | cat -e</code><br>Attendu : (rien)', '📭')}
        ${Components.quickCard('Sans argument', '<code>./filter ; echo $?</code><br>Attendu : return 1', '❌')}
        ${Components.quickCard('Argument vide', '<code>./filter "" ; echo $?</code><br>Attendu : return 1', '❌')}
        ${Components.quickCard('Adjacent', '<code>echo "ababab" | ./filter ab | cat -e</code><br>Attendu : <code>******$</code>', '🔗')}
      </div>
    </div>
  `;
}

function renderPermTests() {
	return `
    <div class="section">
      <div class="grid-2">
        ${Components.quickCard('1 char', '<code>./permutations a | cat -e</code><br>Attendu : <code>a$</code>', '1️⃣')}
        ${Components.quickCard('2 chars', '<code>./permutations ba | cat -e</code><br>Attendu : <code>ab$</code> puis <code>ba$</code> (2 lignes)', '2️⃣')}
        ${Components.quickCard('3 chars', '<code>./permutations abc | wc -l</code><br>Attendu : 6', '3️⃣')}
        ${Components.quickCard('Doublons', '<code>./permutations aab | wc -l</code><br>Attendu : 3 (pas 6)', '♻️')}
        ${Components.quickCard('Déjà trié', '<code>./permutations abc</code><br>Première ligne = "abc"', '📏')}
        ${Components.quickCard('Inversé', '<code>./permutations cba</code><br>Première ligne = "abc" (tri initial)', '🔄')}
      </div>
    </div>
  `;
}

function renderRipTests() {
	return `
    <div class="section">
      <div class="grid-2">
        ${Components.quickCard('Déjà équilibré', "<code>./rip '( ( ) )' | cat -e</code><br>Attendu : la string inchangée", '✅')}
        ${Components.quickCard('1 en trop', "<code>./rip '( ( )' | cat -e</code><br>Attendu : 2 solutions", '2️⃣')}
        ${Components.quickCard('2 en trop', "<code>./rip '( ) ( ) ) ( )' | cat -e</code><br>Attendu : 3 solutions", '3️⃣')}
        ${Components.quickCard('Que des (', "<code>./rip '( ( (' | cat -e</code><br>Attendu : tout remplacé par espaces", '🔓')}
        ${Components.quickCard('Que des )', "<code>./rip ') ) )' | cat -e</code><br>Attendu : tout remplacé par espaces", '🔒')}
        ${Components.quickCard('Complexe', "<code>./rip '( ( ) ( ( ) (' | wc -l</code><br>Attendu : 5 solutions", '🧩')}
      </div>
    </div>
  `;
}

function renderNQTests() {
	return `
    <div class="section">
      <div class="grid-2">
        ${Components.quickCard('n=1', '<code>./n_queens 1 | cat -e</code><br>Attendu : <code>0$</code>', '1️⃣')}
        ${Components.quickCard('n=2', '<code>./n_queens 2 | wc -l</code><br>Attendu : 0', '0️⃣')}
        ${Components.quickCard('n=4', '<code>./n_queens 4 | wc -l</code><br>Attendu : 2', '4️⃣')}
        ${Components.quickCard('n=7', '<code>./n_queens 7 | wc -l</code><br>Attendu : 40', '7️⃣')}
        ${Components.quickCard('n=8', '<code>./n_queens 8 | wc -l</code><br>Attendu : 92', '8️⃣')}
        ${Components.quickCard('Pas d\'arg', '<code>./n_queens ; echo $?</code><br>Attendu : return 1', '❌')}
        ${Components.quickCard('n=0', '<code>./n_queens 0 ; echo $?</code><br>Attendu : return 1', '❌')}
        ${Components.quickCard('Format', '<code>./n_queens 4 | cat -e</code><br>Pas d\'espace avant le $', '📐')}
      </div>
    </div>
  `;
}

function renderPSTests() {
	return `
    <div class="section">
      <div class="grid-2">
        ${Components.quickCard('Cas de base', '<code>./powerset 3 1 0 2 4 5 3 | wc -l</code><br>Attendu : 4', '✅')}
        ${Components.quickCard('Aucune solution', '<code>./powerset 7 3 8 2 | wc -l</code><br>Attendu : 0', '📭')}
        ${Components.quickCard('Négatifs', '<code>./powerset 0 1 -1 | cat -e</code><br>Attendu : <code>1 -1$</code>', '➖')}
        ${Components.quickCard('Avec zéro', '<code>./powerset 3 1 0 2 | cat -e</code><br>Doit inclure "1 0 2"', '0️⃣')}
        ${Components.quickCard('Grand ensemble', '<code>./powerset 12 5 2 1 8 4 3 7 11 | wc -l</code><br>Attendu : 8', '📊')}
        ${Components.quickCard('Element unique = n', '<code>./powerset 5 5 | cat -e</code><br>Attendu : <code>5$</code>', '🎯')}
      </div>
    </div>
  `;
}

const TestsPage = (() => {
	function generate() {
		const exo = document.getElementById('genExercise').value;
		const param = parseInt(document.getElementById('genParam').value) || 5;
		const output = document.getElementById('genOutput');
		let result = '';

		switch (exo) {
			case 'filter':
				const patterns = ['abc', 'a', 'xyz', '', 'hello'];
				const inputs = ['abcabcabc', 'aaaa', 'nothing', '', 'helloworld'];
				result = patterns.map((p, i) =>
					`echo '${inputs[i]}' | ./filter ${p} | cat -e`
				).join('\\n');
				break;
			case 'nqueens':
				result = Array.from({ length: param }, (_, i) =>
					`./n_queens ${i + 1} | wc -l`
				).join('\\n');
				break;
			case 'permutations':
				const chars = 'abcdefghijklmnop'.slice(0, Math.min(param, 8));
				result = `./permutations ${chars} | wc -l\\n./permutations ${chars} | head -5\\n./permutations ${chars} | tail -5`;
				break;
			case 'powerset':
				const nums = Array.from({ length: param }, () => Math.floor(Math.random() * 10) - 2);
				const target = nums.reduce((a, b) => a + b, 0) / 2 | 0;
				result = `./powerset ${target} ${nums.join(' ')} | cat -e\\n./powerset ${target} ${nums.join(' ')} | wc -l`;
				break;
			case 'rip':
				const parens = Array.from({ length: param * 2 }, () => Math.random() > 0.5 ? '(' : ')');
				result = `./rip '${parens.join(' ')}' | cat -e\\n./rip '${parens.join(' ')}' | wc -l`;
				break;
		}

		output.innerHTML = Components.codeBlock(result.replace(/\\n/g, '\\n'));
	}

	return { generate };
})();
