/* ========================================================================
   COMPONENTS — Reusable UI components
   ======================================================================== */
const Components = (() => {

	function glassCard(content, opts = {}) {
		const cls = ['glass-card', opts.class || '', opts.noHover ? 'no-hover' : ''].filter(Boolean).join(' ');
		return `<div class="${cls}" ${opts.id ? `id="${opts.id}"` : ''}>${content}</div>`;
	}

	function progressBar(percent, label = '') {
		return `
      ${label ? `<div class="progress-label"><span>${label}</span><span>${percent}%</span></div>` : ''}
      <div class="progress-bar"><div class="fill" style="width:${percent}%"></div></div>
    `;
	}

	function checklistItem(id, label, checked = false, exerciseKey = '', checkKey = '') {
		return `
      <li class="checklist-item ${checked ? 'done' : ''}">
        <input type="checkbox" id="${id}" ${checked ? 'checked' : ''} 
               data-exo="${exerciseKey}" data-key="${checkKey}"
               onchange="Components.onChecklistChange(this)">
        <label class="checklist-label" for="${id}">${label}</label>
      </li>
    `;
	}

	function onChecklistChange(el) {
		const exo = el.dataset.exo;
		const key = el.dataset.key;
		if (exo && key) {
			AppState.setChecklist(exo, key, el.checked);
		}
		const item = el.closest('.checklist-item');
		if (item) item.classList.toggle('done', el.checked);
	}

	function collapsible(title, content, open = false, icon = '') {
		return `
      <div class="collapsible ${open ? 'open' : ''}" onclick="Components.toggleCollapsible(this, event)">
        <div class="collapsible-header">
          <span>${icon ? icon + ' ' : ''}${title}</span>
          <span class="arrow">▼</span>
        </div>
        <div class="collapsible-body">${content}</div>
      </div>
    `;
	}

	function toggleCollapsible(el, e) {
		if (e.target.closest('.collapsible-body')) return;
		el.classList.toggle('open');
	}

	function highlightBox(type, content) {
		const icons = { warning: '⚠️', danger: '🚨', info: 'ℹ️', success: '✅' };
		return `<div class="highlight-box ${type}">${icons[type] || ''} ${content}</div>`;
	}

	function codeBlock(code) {
		return `<div class="code-block"><pre>${escapeHtml(code)}</pre></div>`;
	}

	function tag(text, color = 'purple') {
		return `<span class="tag tag-${color}">${text}</span>`;
	}

	function tabs(tabsData, activeIdx = 0, groupId = 'tabs') {
		const btns = tabsData.map((t, i) =>
			`<button class="tab ${i === activeIdx ? 'active' : ''}" 
              onclick="Components.switchTab('${groupId}', ${i})" data-tab-idx="${i}">${t.label}</button>`
		).join('');
		const panels = tabsData.map((t, i) =>
			`<div class="tab-panel" data-tab-group="${groupId}" data-tab-idx="${i}" 
            style="display:${i === activeIdx ? 'block' : 'none'}">${t.content}</div>`
		).join('');
		return `<div class="tabs" data-tab-group="${groupId}">${btns}</div>${panels}`;
	}

	function switchTab(groupId, idx) {
		document.querySelectorAll(`.tabs[data-tab-group="${groupId}"] .tab`).forEach((t, i) => {
			t.classList.toggle('active', i === idx);
		});
		document.querySelectorAll(`.tab-panel[data-tab-group="${groupId}"]`).forEach((p, i) => {
			p.style.display = i === idx ? 'block' : 'none';
		});
	}

	function textarea(id, placeholder = '', value = '') {
		return `<textarea class="textarea" id="${id}" placeholder="${placeholder}">${escapeHtml(value)}</textarea>`;
	}

	function quickCard(title, body, icon = '💡') {
		return `
      <div class="quick-card">
        <div class="quick-card-title">${icon} ${title}</div>
        <div class="quick-card-body">${body}</div>
      </div>
    `;
	}

	function exerciseHeader(name, level, funcsAllowed, files) {
		return `
      <div class="exercise-header">
        <span class="level-badge ${level === 1 ? 'l1' : 'l2'}">Level ${level}</span>
        <h2 style="font-size:1.4rem;font-weight:800">${name}</h2>
      </div>
      <div class="exercise-meta">
        ${tag(`Fichiers : ${files}`, 'blue')}
        ${tag(`Fonctions : ${funcsAllowed}`, 'purple')}
      </div>
    `;
	}

	function sectionTitle(icon, title) {
		return `<div class="section-title">${icon} ${title}</div>`;
	}

	function escapeHtml(str) {
		const div = document.createElement('div');
		div.textContent = str;
		return div.innerHTML;
	}

	function timerDisplay(seconds) {
		const m = Math.floor(seconds / 60).toString().padStart(2, '0');
		const s = (seconds % 60).toString().padStart(2, '0');
		return `${m}:${s}`;
	}

	return {
		glassCard, progressBar, checklistItem, onChecklistChange,
		collapsible, toggleCollapsible, highlightBox, codeBlock, tag, tabs, switchTab,
		textarea, quickCard, exerciseHeader, sectionTitle, escapeHtml, timerDisplay
	};
})();
