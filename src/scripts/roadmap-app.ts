import type { TopicNode, TopicStatus } from '../data/types';

interface RoadmapPayload {
  topics: TopicNode[];
}

const STORAGE_KEY = 'teleco2-roadmap-progress-v1';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function loadProgress(): Record<string, TopicStatus> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, TopicStatus>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveProgress(state: Record<string, TopicStatus>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

function statusBadgeSymbol(status: TopicStatus): string {
  if (status === 'done') return '✓';
  if (status === 'learning') return '•';
  if (status === 'skip') return '✕';
  return '›';
}

export function initRoadmapApp(): void {
  const dataEl = document.getElementById('teleco2-roadmap-data');
  if (!dataEl || !dataEl.textContent) return;

  const payload = JSON.parse(dataEl.textContent) as RoadmapPayload;
  const topics = payload.topics;
  const topicMap = new Map<string, TopicNode>(topics.map((t) => [t.id, t]));
  const topicIndexMap = new Map<string, number>(topics.map((t, idx) => [t.id, idx]));

  let progress = loadProgress();
  let activeTopicId: string | null = null;
  let activeTab: 'material' | 'quiz' = 'material';
  let quizAnswers = new Map<number, number>();

  const drawer = document.getElementById('study-drawer') as HTMLElement | null;
  const backdrop = document.getElementById('drawer-backdrop') as HTMLElement | null;
  const drawerBody = document.getElementById('drawer-body') as HTMLElement | null;
  const tabMaterialBtn = document.getElementById('tab-material') as HTMLButtonElement | null;
  const tabQuizBtn = document.getElementById('tab-quiz') as HTMLButtonElement | null;
  const prevBtn = document.getElementById('drawer-prev-btn') as HTMLButtonElement | null;
  const nextBtn = document.getElementById('drawer-next-btn') as HTMLButtonElement | null;
  const closeBtn = document.getElementById('drawer-close-btn') as HTMLButtonElement | null;
  const resetBtn = document.getElementById('reset-progress-btn') as HTMLButtonElement | null;
  const searchInput = document.getElementById('topic-search-input') as HTMLInputElement | null;
  const searchResults = document.getElementById('topic-search-results') as HTMLElement | null;

  function getStatus(topicId: string): TopicStatus {
    return progress[topicId] ?? 'none';
  }

  function setStatus(topicId: string, nextStatus: TopicStatus): void {
    const current = getStatus(topicId);
    const resolved: TopicStatus = current === nextStatus ? 'none' : nextStatus;
    if (resolved === 'none') {
      delete progress[topicId];
    } else {
      progress[topicId] = resolved;
    }
    saveProgress(progress);
    syncAllUI();
  }

  function syncAllUI(): void {
    // Update node cards and their popovers
    document.querySelectorAll<HTMLElement>('.node-wrapper[data-topic-id]').forEach((wrapper) => {
      const id = wrapper.dataset.topicId;
      if (!id) return;
      const status = getStatus(id);
      wrapper.dataset.status = status;

      const badge = wrapper.querySelector<HTMLElement>(`[data-badge-for="${id}"]`);
      if (badge) {
        badge.textContent = statusBadgeSymbol(status);
      }

      wrapper.querySelectorAll<HTMLButtonElement>('.popover-btn[data-status-action]').forEach((btn) => {
        btn.classList.toggle('is-selected', btn.dataset.statusAction === status);
      });
    });

    // Update global progress counters
    let doneCount = 0;
    let learningCount = 0;
    let skipCount = 0;
    for (const topic of topics) {
      const s = getStatus(topic.id);
      if (s === 'done') doneCount += 1;
      else if (s === 'learning') learningCount += 1;
      else if (s === 'skip') skipCount += 1;
    }

    const total = topics.length;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    const fillEl = document.getElementById('global-progress-fill');
    const textEl = document.getElementById('global-progress-text');
    const breakdownEl = document.getElementById('global-progress-breakdown');
    if (fillEl) fillEl.style.width = `${pct}%`;
    if (textEl) textEl.textContent = `${doneCount} / ${total} listos (${pct}%)`;
    if (breakdownEl) {
      breakdownEl.innerHTML = `<span>${learningCount} estudiando</span><span>·</span><span>${skipCount} omitidos</span>`;
    }

    // Update block counters
    const blockCounts: Record<string, { done: number; total: number }> = {
      all: { done: doneCount, total },
      'bloque-1': { done: 0, total: 0 },
      'bloque-2': { done: 0, total: 0 },
      'bloque-3': { done: 0, total: 0 },
    };
    for (const topic of topics) {
      const bucket = blockCounts[topic.bloqueId];
      if (bucket) {
        bucket.total += 1;
        if (getStatus(topic.id) === 'done') bucket.done += 1;
      }
    }
    document.querySelectorAll<HTMLElement>('[data-block-count]').forEach((pill) => {
      const key = pill.dataset.blockCount;
      if (key && blockCounts[key]) {
        pill.textContent = `${blockCounts[key].done}/${blockCounts[key].total}`;
      }
    });

    // Sync active drawer status buttons
    if (activeTopicId) {
      const activeStatus = getStatus(activeTopicId);
      document.querySelectorAll<HTMLButtonElement>('.drawer-status-btn[data-drawer-status]').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.drawerStatus === activeStatus);
      });
    }
  }

  function renderDrawerContent(): void {
    if (!activeTopicId || !drawerBody) return;
    const topic = topicMap.get(activeTopicId);
    if (!topic) return;

    if (tabMaterialBtn && tabQuizBtn) {
      tabMaterialBtn.classList.toggle('is-active', activeTab === 'material');
      tabMaterialBtn.setAttribute('aria-selected', String(activeTab === 'material'));
      tabQuizBtn.classList.toggle('is-active', activeTab === 'quiz');
      tabQuizBtn.setAttribute('aria-selected', String(activeTab === 'quiz'));
      tabQuizBtn.textContent = `Autoevaluación (${topic.quiz.length})`;
    }

    if (activeTab === 'material') {
      const keyPointsHtml = topic.keyPoints
        .map(
          (kp) =>
            `<li><strong>${escapeHtml(kp.term)}:</strong> ${escapeHtml(kp.detail)}</li>`
        )
        .join('');

      const formulasHtml = topic.formulas?.length
        ? `
          <section class="drawer-section">
            <h3 class="drawer-section-title">📐 Parámetros y reglas clave</h3>
            ${topic.formulas
              .map(
                (f) => `
                  <div class="formula-card">
                    <div class="formula-label">${escapeHtml(f.label)}</div>
                    <div class="formula-expr">${escapeHtml(f.expression)}</div>
                    ${f.note ? `<div class="formula-note">${escapeHtml(f.note)}</div>` : ''}
                  </div>
                `
              )
              .join('')}
          </section>
        `
        : '';

      const comparisonHtml = topic.comparison
        ? `
          <section class="drawer-section">
            <h3 class="drawer-section-title">⚖️ ${escapeHtml(topic.comparison.title ?? 'Cuadro comparativo')}</h3>
            <div class="comparison-table-wrap">
              <table class="comparison-table">
                <thead>
                  <tr>${topic.comparison.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${topic.comparison.rows
                    .map(
                      (row) =>
                        `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </section>
        `
        : '';

      const exampleHtml = topic.example
        ? `
          <section class="drawer-section">
            <h3 class="drawer-section-title">🧪 ${escapeHtml(topic.example.title)}</h3>
            <div class="example-box ${topic.example.isCode ? 'example-box--code' : ''}">${escapeHtml(
              topic.example.content
            )}</div>
          </section>
        `
        : '';

      const resourcesHtml = topic.resources
        .map(
          (res) => `
            <div class="resource-row">
              <span class="resource-badge resource-badge--${escapeHtml(res.kind)}">${escapeHtml(
            res.kind
          )}</span>
              <span>${escapeHtml(res.title)}</span>
            </div>
          `
        )
        .join('');

      drawerBody.innerHTML = `
        <div class="drawer-meta-pill">${escapeHtml(topic.ramaTitle)} · ${escapeHtml(topic.unidadLabel)}</div>
        <h2 class="drawer-title" id="drawer-topic-title">${escapeHtml(topic.title)}</h2>
        <p class="drawer-summary">${escapeHtml(topic.summary)}</p>

        <section class="drawer-section">
          <h3 class="drawer-section-title">📌 Conceptos clave</h3>
          <ul class="keypoints-list">${keyPointsHtml}</ul>
        </section>

        ${formulasHtml}
        ${comparisonHtml}
        ${exampleHtml}

        <div class="exam-tip-box">
          <h3 class="exam-tip-title">🎯 Clave de Examen / Defensa Oral</h3>
          <p class="exam-tip-text">${escapeHtml(topic.examTip)}</p>
        </div>

        <section class="drawer-section">
          <h3 class="drawer-section-title">📚 Fuentes del informe y RFCs</h3>
          <div class="resource-list">${resourcesHtml}</div>
        </section>
      `;
    } else {
      let correctCount = 0;
      topic.quiz.forEach((q, idx) => {
        if (quizAnswers.get(idx) === q.correctIndex) correctCount += 1;
      });

      const cardsHtml = topic.quiz
        .map((q, qIdx) => {
          const chosen = quizAnswers.get(qIdx);
          const answered = chosen !== undefined;
          const optionsHtml = q.options
            .map((opt, oIdx) => {
              let cls = 'quiz-option-btn';
              let prefix = '';
              if (answered) {
                if (oIdx === q.correctIndex) {
                  cls += ' is-correct';
                  prefix = '✓ ';
                } else if (oIdx === chosen) {
                  cls += ' is-wrong';
                  prefix = '✗ ';
                }
              }
              return `
                <button
                  type="button"
                  class="${cls}"
                  data-quiz-question="${qIdx}"
                  data-quiz-option="${oIdx}"
                  ${answered ? 'disabled' : ''}
                >
                  ${prefix}${escapeHtml(opt)}
                </button>
              `;
            })
            .join('');

          const explanationHtml = answered
            ? `<div class="quiz-explanation">${escapeHtml(q.explanation)}</div>`
            : '';

          return `
            <div class="quiz-card">
              <p class="quiz-question">${qIdx + 1}. ${escapeHtml(q.question)}</p>
              <div class="quiz-options">${optionsHtml}</div>
              ${explanationHtml}
            </div>
          `;
        })
        .join('');

      drawerBody.innerHTML = `
        <div class="drawer-meta-pill">${escapeHtml(topic.ramaTitle)} · ${escapeHtml(topic.unidadLabel)}</div>
        <h2 class="drawer-title" id="drawer-topic-title">Autoevaluación: ${escapeHtml(topic.title)}</h2>
        <div class="quiz-score-bar">
          <span>Respondidas: ${quizAnswers.size} / ${topic.quiz.length} · Correctas: ${correctCount}</span>
          <button type="button" class="btn-reset" id="quiz-retry-btn">Reintentar</button>
        </div>
        ${cardsHtml}
      `;
    }

    // Update prev/next buttons
    const idx = topicIndexMap.get(activeTopicId) ?? 0;
    if (prevBtn) {
      const prevTopic = idx > 0 ? topics[idx - 1] : null;
      prevBtn.disabled = !prevTopic;
      prevBtn.textContent = prevTopic ? `← ${prevTopic.shortLabel ?? prevTopic.title}` : '← Anterior';
    }
    if (nextBtn) {
      const nextTopic = idx < topics.length - 1 ? topics[idx + 1] : null;
      nextBtn.disabled = !nextTopic;
      nextBtn.textContent = nextTopic ? `${nextTopic.shortLabel ?? nextTopic.title} →` : 'Siguiente →';
    }

    drawerBody.scrollTop = 0;
    syncAllUI();
  }

  function openTopic(topicId: string, tab: 'material' | 'quiz' = 'material'): void {
    if (!topicMap.has(topicId) || !drawer || !backdrop) return;
    activeTopicId = topicId;
    activeTab = tab;
    quizAnswers = new Map();
    drawer.hidden = false;
    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
    });
    window.history.replaceState(null, '', `#tema=${encodeURIComponent(topicId)}`);
    renderDrawerContent();
  }

  function closeDrawer(): void {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    activeTopicId = null;
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    setTimeout(() => {
      if (!activeTopicId && drawer) drawer.hidden = true;
    }, 220);
  }

  // Event delegation for clicking nodes & quick status popovers
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;

    const statusBtn = target.closest<HTMLButtonElement>('.popover-btn[data-status-action]');
    if (statusBtn) {
      event.stopPropagation();
      const id = statusBtn.dataset.topicTarget;
      const action = statusBtn.dataset.statusAction as TopicStatus | undefined;
      if (id && action) setStatus(id, action);
      statusBtn.blur();
      return;
    }

    const openBtn = target.closest<HTMLElement>('[data-open-topic]');
    if (openBtn) {
      const id = openBtn.dataset.openTopic;
      if (id) openTopic(id, 'material');
      return;
    }

    const quizOpt = target.closest<HTMLButtonElement>('[data-quiz-question]');
    if (quizOpt) {
      const qIdx = Number(quizOpt.dataset.quizQuestion);
      const oIdx = Number(quizOpt.dataset.quizOption);
      if (!Number.isNaN(qIdx) && !Number.isNaN(oIdx)) {
        quizAnswers.set(qIdx, oIdx);
        renderDrawerContent();
      }
      return;
    }

    if (target.id === 'quiz-retry-btn') {
      quizAnswers = new Map();
      renderDrawerContent();
      return;
    }
  });

  // Drawer tabs & status controls
  tabMaterialBtn?.addEventListener('click', () => {
    activeTab = 'material';
    renderDrawerContent();
  });

  tabQuizBtn?.addEventListener('click', () => {
    activeTab = 'quiz';
    renderDrawerContent();
  });

  document.querySelectorAll<HTMLButtonElement>('.drawer-status-btn[data-drawer-status]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!activeTopicId) return;
      const nextStatus = btn.dataset.drawerStatus as TopicStatus | undefined;
      if (nextStatus) setStatus(activeTopicId, nextStatus);
    });
  });

  prevBtn?.addEventListener('click', () => {
    if (!activeTopicId) return;
    const idx = topicIndexMap.get(activeTopicId) ?? 0;
    if (idx > 0) openTopic(topics[idx - 1].id, 'material');
  });

  nextBtn?.addEventListener('click', () => {
    if (!activeTopicId) return;
    const idx = topicIndexMap.get(activeTopicId) ?? 0;
    if (idx < topics.length - 1) openTopic(topics[idx + 1].id, 'material');
  });

  closeBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (searchResults && !searchResults.hidden) {
        searchResults.hidden = true;
      } else if (activeTopicId) {
        closeDrawer();
      }
    }
  });

  // Block filters
  document.querySelectorAll<HTMLButtonElement>('.block-btn[data-block-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.blockFilter ?? 'all';
      document.querySelectorAll<HTMLButtonElement>('.block-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });

      document.querySelectorAll<HTMLElement>('.rama-row').forEach((row) => {
        const match = filter === 'all' || row.dataset.bloqueId === filter;
        row.classList.toggle('is-dimmed', !match);
      });

      if (filter !== 'all') {
        const firstMatch = document.querySelector<HTMLElement>(`.rama-row[data-bloque-id="${filter}"]`);
        firstMatch?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  // Search box
  function updateSearch(query: string): void {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      searchResults.hidden = true;
      searchResults.innerHTML = '';
      return;
    }

    const matches = topics
      .filter((t) => {
        const haystack = [
          t.title,
          t.shortLabel ?? '',
          t.ramaTitle,
          t.unidadLabel,
          t.summary,
          ...t.keyPoints.map((kp) => `${kp.term} ${kp.detail}`),
          ...(t.formulas ?? []).map((f) => `${f.label} ${f.expression} ${f.note ?? ''}`),
          ...t.resources.map((r) => `${r.kind} ${r.title}`),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      })
      .slice(0, 8);

    if (matches.length === 0) {
      searchResults.innerHTML = `<div class="search-result-item"><span class="search-result-meta">Sin coincidencias para "${escapeHtml(
        query
      )}"</span></div>`;
      searchResults.hidden = false;
      return;
    }

    searchResults.innerHTML = matches
      .map(
        (m) => `
        <button type="button" class="search-result-item" data-search-topic="${escapeHtml(m.id)}">
          <span class="search-result-title">${escapeHtml(m.title)}</span>
          <span class="search-result-meta">${escapeHtml(m.ramaTitle)} · ${escapeHtml(m.unidadLabel)}</span>
        </button>
      `
      )
      .join('');
    searchResults.hidden = false;
  }

  searchInput?.addEventListener('input', (e) => {
    updateSearch((e.target as HTMLInputElement).value);
  });

  searchResults?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-search-topic]');
    if (!btn) return;
    const id = btn.dataset.searchTopic;
    if (!id) return;
    searchResults.hidden = true;
    if (searchInput) searchInput.value = '';
    const nodeEl = document.querySelector<HTMLElement>(`.node-wrapper[data-topic-id="${id}"]`);
    nodeEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    openTopic(id, 'material');
  });

  document.addEventListener('click', (e) => {
    if (
      searchResults &&
      !searchResults.hidden &&
      !(e.target as HTMLElement).closest('.search-wrap')
    ) {
      searchResults.hidden = true;
    }
  });

  // Reset progress
  resetBtn?.addEventListener('click', () => {
    if (Object.keys(progress).length === 0) return;
    if (window.confirm('¿Querés reiniciar todo el progreso guardado en este navegador?')) {
      progress = {};
      saveProgress(progress);
      syncAllUI();
    }
  });

  // Dynamic SVG Connectors (spine + curved dotted branches)
  const canvas = document.getElementById('roadmap-canvas');
  const svg = document.getElementById('connector-layer') as SVGSVGElement | null;

  function drawConnectors(): void {
    if (!canvas || !svg) return;
    if (window.innerWidth <= 960) {
      svg.innerHTML = '';
      return;
    }

    const canvasRect = canvas.getBoundingClientRect();
    const width = canvas.scrollWidth;
    const height = canvas.scrollHeight;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.setAttribute('width', String(width));
    svg.setAttribute('height', String(height));

    const parts: string[] = [];
    const rows = Array.from(canvas.querySelectorAll<HTMLElement>('.rama-row'));
    const centerRects: DOMRect[] = [];

    for (const row of rows) {
      const centerNode = row.querySelector<HTMLElement>('.center-col .roadmap-node--center');
      if (!centerNode) continue;
      const cRect = centerNode.getBoundingClientRect();
      centerRects.push(cRect);

      const cxLeft = cRect.left - canvasRect.left;
      const cxRight = cRect.right - canvasRect.left;
      const cyMid = cRect.top + cRect.height / 2 - canvasRect.top;

      // Left branch connections
      row
        .querySelectorAll<HTMLElement>('.branch-col--left [data-connector-target]')
        .forEach((targetEl) => {
          const tRect = targetEl.getBoundingClientRect();
          const tx = tRect.right - canvasRect.left;
          const ty = tRect.top + tRect.height / 2 - canvasRect.top;
          const dx = Math.abs(cxLeft - tx) * 0.45;
          const d = `M ${cxLeft} ${cyMid} C ${cxLeft - dx} ${cyMid}, ${tx + dx} ${ty}, ${tx} ${ty}`;
          parts.push(
            `<path d="${d}" fill="none" stroke="#B81D4E" stroke-width="2.4" stroke-dasharray="4 5" stroke-linecap="round" />`
          );
        });

      // Right branch connections
      row
        .querySelectorAll<HTMLElement>('.branch-col--right [data-connector-target]')
        .forEach((targetEl) => {
          const tRect = targetEl.getBoundingClientRect();
          const tx = tRect.left - canvasRect.left;
          const ty = tRect.top + tRect.height / 2 - canvasRect.top;
          const dx = Math.abs(tx - cxRight) * 0.45;
          const d = `M ${cxRight} ${cyMid} C ${cxRight + dx} ${cyMid}, ${tx - dx} ${ty}, ${tx} ${ty}`;
          parts.push(
            `<path d="${d}" fill="none" stroke="#B81D4E" stroke-width="2.4" stroke-dasharray="4 5" stroke-linecap="round" />`
          );
        });
    }

    // Entry line into first central milestone
    if (centerRects.length > 0) {
      const first = centerRects[0];
      const fx = first.left + first.width / 2 - canvasRect.left;
      const fyTop = first.top - canvasRect.top;
      parts.unshift(
        `<line x1="${fx}" y1="0" x2="${fx}" y2="${fyTop}" stroke="#881230" stroke-width="3" />`
      );
    }

    // Solid vertical spine connecting consecutive central milestones
    for (let i = 0; i < centerRects.length - 1; i += 1) {
      const a = centerRects[i];
      const b = centerRects[i + 1];
      const x1 = a.left + a.width / 2 - canvasRect.left;
      const y1 = a.bottom - canvasRect.top;
      const x2 = b.left + b.width / 2 - canvasRect.left;
      const y2 = b.top - canvasRect.top;
      parts.unshift(
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#881230" stroke-width="3" />`
      );
    }

    svg.innerHTML = parts.join('');
  }

  // Initial sync & layout hooks
  syncAllUI();
  drawConnectors();

  // Flip quick-status popover below node when near sticky topbar
  document.querySelectorAll<HTMLElement>('.node-wrapper[data-topic-id]').forEach((wrapper) => {
    const updatePopoverPlacement = (): void => {
      wrapper.classList.toggle('popover-below', wrapper.getBoundingClientRect().top < 115);
    };
    wrapper.addEventListener('mouseenter', updatePopoverPlacement);
    wrapper.addEventListener('focusin', updatePopoverPlacement);
  });

  if (canvas && 'ResizeObserver' in window) {
    const observer = new ResizeObserver(() => drawConnectors());
    observer.observe(canvas);
  }
  window.addEventListener('resize', drawConnectors);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(drawConnectors);
  }

  // Restore topic if opened via URL hash
  const hash = window.location.hash;
  if (hash.startsWith('#tema=')) {
    const id = decodeURIComponent(hash.slice('#tema='.length));
    if (topicMap.has(id)) {
      openTopic(id, 'material');
    }
  }
}
