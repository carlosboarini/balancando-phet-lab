// Lógica principal da interface: roteiro das 3 telas, progresso e envio ao Sheets

(function () {
  const SCREENS = window.LAB_SCREENS || [];
  const TOTAL_QUESTIONS = SCREENS.reduce((acc, s) => acc + s.questions.length, 0);
  const UI_PREFS_KEY = 'phet_balancing_act_ui_prefs_v1';

  const state = {
    activeScreenId: SCREENS[0] ? SCREENS[0].id : 'intro',
    answers: {},
    submittedScreens: {},
    student: null,
    simSplit: 56,
    simSource: 'all'
  };

  let localAutoFallbackDone = false;

  // Elementos principais
  const elSimStage = document.getElementById('sim-stage');
  const elSplitResizer = document.getElementById('split-resizer');
  const elPhetIframe = document.getElementById('phet-iframe');
  const elSimLoadingOverlay = document.getElementById('sim-loading-overlay');
  const elSimFallbackOverlay = document.getElementById('sim-fallback-overlay');
  const elSimFallbackTitle = document.getElementById('sim-fallback-title');
  const elSimFallbackDesc = document.getElementById('sim-fallback-desc');
  const elSimSourceSelect = document.getElementById('sim-source-select');
  const elReloadSimBtn = document.getElementById('reload-sim-btn');
  const elPopoutSimBtn = document.getElementById('popout-sim-btn');
  const elExternalSimLink = document.getElementById('external-sim-link');
  const elFallbackTryAltBtn = document.getElementById('fallback-try-alt-btn');
  const elFallbackReloadBtn = document.getElementById('fallback-reload-btn');
  const elFallbackPopoutBtn = document.getElementById('fallback-popout-btn');
  const elFallbackDismissBtn = document.getElementById('fallback-dismiss-btn');
  const elSimTarget = document.getElementById('sim-target-screen');
  const elFullscreenBtn = document.getElementById('fullscreen-sim-btn');
  const elGlobalCount = document.getElementById('global-progress-count');
  const elGlobalFill = document.getElementById('global-progress-fill');
  const elGlobalProgress = document.querySelector('.global-progress');
  const elSimContextTip = document.querySelector('.sim-context-tip');

  const elLabWorkspace = document.querySelector('.lab-workspace');
  const elLabActivityContent = document.getElementById('lab-activity-content');
  const elAuthSignedOut = document.getElementById('auth-signed-out');
  const elAuthSignedIn = document.getElementById('auth-signed-in');
  const elDemoForm = document.getElementById('demo-login-form');
  const elDemoName = document.getElementById('demo-name-input');
  const elDemoEmail = document.getElementById('demo-email-input');
  const elStudentAvatar = document.getElementById('student-avatar');
  const elStudentNameDisplay = document.getElementById('student-name-display');
  const elStudentEmailDisplay = document.getElementById('student-email-display');
  const elAuthModeBadge = document.getElementById('auth-mode-badge');
  const elSignoutBtn = document.getElementById('signout-btn');

  const elScreenTabs = document.querySelector('.screen-tabs');
  const elScreenBriefing = document.getElementById('screen-briefing');
  const elQuestionsList = document.getElementById('questions-list');

  const elSubmitScreenStatus = document.getElementById('submit-screen-status');
  const elSheetsBadge = document.getElementById('sheets-connection-badge');
  const elSubmitScreenBtn = document.getElementById('submit-screen-btn');
  const elSubmitAllBtn = document.getElementById('submit-all-btn');
  const elNextScreenBtn = document.getElementById('next-screen-btn');
  const elExportCsvBtn = document.getElementById('export-csv-btn');

  const elToastContainer = document.getElementById('toast-container');

  function getProgressStorageKey(email) {
    const clean = String(email || 'visitante').trim().toLowerCase();
    return 'phet_balancing_act_progress_v1_' + clean;
  }

  function loadStudentProgress(email) {
    try {
      const raw = localStorage.getItem(getProgressStorageKey(email));
      if (!raw) {
        return { answers: {}, submittedScreens: {} };
      }
      const parsed = JSON.parse(raw);
      return {
        answers: (parsed && parsed.answers) || {},
        submittedScreens: (parsed && parsed.submittedScreens) || {}
      };
    } catch (e) {
      return { answers: {}, submittedScreens: {} };
    }
  }

  function saveStudentProgress() {
    const key = getProgressStorageKey(state.student ? state.student.email : 'visitante');
    localStorage.setItem(
      key,
      JSON.stringify({
        answers: state.answers,
        submittedScreens: state.submittedScreens,
        updatedAt: new Date().toISOString()
      })
    );
  }

  function clampSplit(val) {
    const num = Number(val);
    if (!Number.isFinite(num)) return 56;
    return Math.min(70, Math.max(38, Math.round(num)));
  }

  function loadUiPrefs() {
    try {
      const raw = localStorage.getItem(UI_PREFS_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.activeScreenId && SCREENS.some((s) => s.id === parsed.activeScreenId)) {
        state.activeScreenId = parsed.activeScreenId;
      }
      if (parsed.simSplit !== undefined) {
        state.simSplit = clampSplit(parsed.simSplit);
      }
      if (parsed.simSource && ['pt_br', 'all', 'local'].includes(parsed.simSource)) {
        state.simSource = parsed.simSource;
      }
    } catch (e) {
      // ignora erro de leitura
    }
  }

  function saveUiPrefs() {
    localStorage.setItem(
      UI_PREFS_KEY,
      JSON.stringify({
        activeScreenId: state.activeScreenId,
        simSplit: state.simSplit,
        simSource: state.simSource
      })
    );
  }

  function getSimulatorUrl(sourceKey) {
    const base = window.LAB_CONFIG || {};
    if (sourceKey === 'pt_br') {
      return base.SIMULATOR_FALLBACK_URL || 'https://phet.colorado.edu/sims/html/balancing-act/latest/balancing-act_pt_BR.html';
    }
    if (sourceKey === 'local') {
      return base.SIMULATOR_LOCAL_URL || 'simulador/balancing-act_pt_BR.html';
    }
    return base.SIMULATOR_URL || 'https://phet.colorado.edu/sims/html/balancing-act/latest/balancing-act_all.html?locale=pt_BR';
  }

  function showSimFallback(title, desc) {
    if (elSimLoadingOverlay) elSimLoadingOverlay.classList.add('hidden');
    if (elSimFallbackTitle && title) elSimFallbackTitle.textContent = title;
    if (elSimFallbackDesc && desc) elSimFallbackDesc.textContent = desc;
    if (elSimFallbackOverlay) elSimFallbackOverlay.classList.remove('hidden');
  }

  function loadSimulator(sourceKey, forceReload) {
    const chosen = ['all', 'pt_br', 'local'].includes(sourceKey) ? sourceKey : 'all';
    state.simSource = chosen;
    if (elSimSourceSelect) {
      elSimSourceSelect.value = chosen;
    }

    const baseUrl = getSimulatorUrl(chosen);
    if (elExternalSimLink) {
      elExternalSimLink.href = chosen === 'local' ? getSimulatorUrl('all') : baseUrl;
    }

    if (!elPhetIframe) return;

    if (elSimLoadingOverlay) elSimLoadingOverlay.classList.add('hidden');
    if (elSimFallbackOverlay) elSimFallbackOverlay.classList.add('hidden');

    let finalUrl = baseUrl;
    if (forceReload) {
      const sep = baseUrl.indexOf('?') === -1 ? '?' : '&';
      finalUrl = baseUrl + sep + '_r=' + Date.now();
    }

    elPhetIframe.src = finalUrl;
  }

  function openSimulatorPopout() {
    const url = state.simSource === 'pt_br' ? getSimulatorUrl('pt_br') : getSimulatorUrl('all');
    const win = window.open(url, 'phet_balancing_act_sim', 'width=1120,height=720,resizable=yes,scrollbars=no');
    if (!win) {
      showToast('O navegador bloqueou a janela pop-up; use o link "Abrir em nova aba ↗".', 'warning');
    }
  }

  function showToast(message, variant) {
    const toast = document.createElement('div');
    toast.className = 'toast' + (variant ? ' is-' + variant : '');
    toast.textContent = message;
    elToastContainer.appendChild(toast);
    setTimeout(function () {
      toast.remove();
    }, 4800);
  }

  function getActiveScreen() {
    return SCREENS.find((s) => s.id === state.activeScreenId) || SCREENS[0];
  }

  function countScreenAnswered(screen) {
    let count = 0;
    for (let i = 0; i < screen.questions.length; i++) {
      if (state.answers[screen.questions[i].id]) {
        count += 1;
      }
    }
    return count;
  }

  function countTotalAnswered() {
    let total = 0;
    for (let i = 0; i < SCREENS.length; i++) {
      total += countScreenAnswered(SCREENS[i]);
    }
    return total;
  }

  function applySimulatorUi() {
    const splitPct = clampSplit(state.simSplit);
    state.simSplit = splitPct;
    document.documentElement.style.setProperty('--sim-split', splitPct + '%');
    if (elSimSourceSelect) {
      elSimSourceSelect.value = state.simSource;
    }

    const splitBtns = document.querySelectorAll('.seg-btn[data-sim-split]');
    splitBtns.forEach(function (btn) {
      btn.classList.toggle('is-active', Number(btn.getAttribute('data-sim-split')) === splitPct);
    });

    const active = getActiveScreen();
    if (state.student) {
      elSimTarget.textContent = active.index + ' · ' + active.phetTabName;
      if (elSimContextTip) elSimContextTip.classList.remove('hidden');
    } else {
      elSimTarget.textContent = 'Aguardando login';
      if (elSimContextTip) elSimContextTip.classList.add('hidden');
    }
  }

  function renderAuthUi() {
    const session = state.student;

    if (session) {
      elAuthSignedOut.classList.add('hidden');
      elAuthSignedIn.classList.remove('hidden');
      if (elLabActivityContent) elLabActivityContent.classList.remove('hidden');
      if (elGlobalProgress) elGlobalProgress.classList.remove('hidden');
      if (elLabWorkspace) elLabWorkspace.classList.remove('is-locked');

      elStudentNameDisplay.textContent = session.name;
      elStudentEmailDisplay.textContent = session.email;

      if (session.authMode === 'google') {
        elAuthModeBadge.textContent = 'Conta Google';
        elAuthModeBadge.classList.remove('is-preview');
      } else {
        elAuthModeBadge.textContent = 'Identificado';
        elAuthModeBadge.classList.remove('is-preview');
      }

      if (session.picture) {
        elStudentAvatar.innerHTML = '';
        const img = document.createElement('img');
        img.src = session.picture;
        img.alt = session.name;
        img.referrerPolicy = 'no-referrer';
        elStudentAvatar.appendChild(img);
      } else {
        elStudentAvatar.textContent = (session.name || 'A').charAt(0).toUpperCase();
      }
    } else {
      elAuthSignedOut.classList.remove('hidden');
      elAuthSignedIn.classList.add('hidden');
      if (elLabActivityContent) elLabActivityContent.classList.add('hidden');
      if (elGlobalProgress) elGlobalProgress.classList.add('hidden');
      if (elLabWorkspace) elLabWorkspace.classList.add('is-locked');
    }
  }

  function renderConnectionBadge() {
    const cfg = window.GoogleLabAuth.getEffectiveConfig();
    if (cfg.APPS_SCRIPT_URL) {
      elSheetsBadge.textContent = 'Conectado ao Google Sheets';
      elSheetsBadge.classList.add('is-connected');
    } else {
      elSheetsBadge.textContent = 'Modo Prévia Local (Sheets em espera)';
      elSheetsBadge.classList.remove('is-connected');
    }
  }

  function renderTabs() {
    elScreenTabs.innerHTML = '';
    for (let i = 0; i < SCREENS.length; i++) {
      const scr = SCREENS[i];
      const answered = countScreenAnswered(scr);
      const isSubmitted = Boolean(state.submittedScreens[scr.id]);
      const isActive = scr.id === state.activeScreenId;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.setAttribute('aria-selected', String(isActive));
      btn.className = 'screen-tab-btn' + (isActive ? ' is-active' : '') + (isSubmitted ? ' is-submitted' : '');
      btn.dataset.screenId = scr.id;

      const topRow = document.createElement('div');
      topRow.className = 'tab-top-row';

      const numSpan = document.createElement('span');
      numSpan.className = 'tab-num';
      numSpan.textContent = 'TELA ' + scr.index;

      const countSpan = document.createElement('span');
      countSpan.className = 'tab-count';
      countSpan.textContent = (isSubmitted ? '✓ ' : '') + answered + '/10';

      topRow.appendChild(numSpan);
      topRow.appendChild(countSpan);

      const titleSpan = document.createElement('span');
      titleSpan.className = 'tab-title';
      titleSpan.textContent = scr.phetTabName;

      btn.appendChild(topRow);
      btn.appendChild(titleSpan);

      btn.addEventListener('click', function () {
        state.activeScreenId = scr.id;
        saveUiPrefs();
        renderWorkspace();
        elScreenTabs.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      elScreenTabs.appendChild(btn);
    }
  }

  function renderBriefing(screen) {
    const answered = countScreenAnswered(screen);
    elScreenBriefing.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'briefing-header';

    const titleWrap = document.createElement('div');
    const h2 = document.createElement('h2');
    h2.textContent = screen.title;
    const sub = document.createElement('p');
    sub.className = 'briefing-subtitle';
    sub.textContent = screen.subtitle;
    titleWrap.appendChild(h2);
    titleWrap.appendChild(sub);

    const pill = document.createElement('span');
    pill.className = 'briefing-progress-pill';
    pill.textContent = answered + ' / ' + screen.questions.length + ' respondidas';

    header.appendChild(titleWrap);
    header.appendChild(pill);

    const obj = document.createElement('p');
    obj.className = 'briefing-objective';
    obj.textContent = screen.objective;

    const strip = document.createElement('div');
    strip.className = 'briefing-controls-strip';
    const stripTitle = document.createElement('span');
    stripTitle.className = 'briefing-controls-title';
    stripTitle.textContent = 'Preparação recomendada na tela "' + screen.phetTabName + '"';
    const ul = document.createElement('ul');
    ul.className = 'briefing-controls-list';
    for (let i = 0; i < screen.recommendedControls.length; i++) {
      const li = document.createElement('li');
      li.textContent = screen.recommendedControls[i];
      ul.appendChild(li);
    }
    strip.appendChild(stripTitle);
    strip.appendChild(ul);

    elScreenBriefing.appendChild(header);
    elScreenBriefing.appendChild(obj);
    elScreenBriefing.appendChild(strip);
  }

  function renderQuestions(screen) {
    const cfg = window.GoogleLabAuth.getEffectiveConfig();
    const isSubmitted = Boolean(state.submittedScreens[screen.id]);
    const showFeedback = isSubmitted && cfg.SHOW_FEEDBACK_ON_SUBMIT;

    elQuestionsList.innerHTML = '';

    for (let i = 0; i < screen.questions.length; i++) {
      const q = screen.questions[i];
      const selected = state.answers[q.id] || '';
      const isCorrect = showFeedback && selected === q.answer;
      const isWrong = showFeedback && selected && selected !== q.answer;

      const card = document.createElement('article');
      card.className = 'question-card';
      card.id = 'question-' + q.id;
      if (isCorrect) card.classList.add('is-correct');
      else if (isWrong) card.classList.add('is-wrong');
      else if (selected) card.classList.add('is-answered');

      // Cabeçalho da questão
      const head = document.createElement('div');
      head.className = 'question-head';

      const idGroup = document.createElement('div');
      idGroup.className = 'question-id-group';

      const idBadge = document.createElement('span');
      idBadge.className = 'q-id-badge';
      idBadge.textContent = q.id;

      const numLabel = document.createElement('span');
      numLabel.className = 'q-number-label';
      numLabel.textContent = 'Questão ' + q.number + ' de 10';

      const topicLabel = document.createElement('span');
      topicLabel.className = 'q-topic-label';
      topicLabel.textContent = q.topic;

      idGroup.appendChild(idBadge);
      idGroup.appendChild(numLabel);
      idGroup.appendChild(topicLabel);

      const statusPill = document.createElement('span');
      statusPill.className = 'q-status-pill';
      if (isCorrect) {
        statusPill.classList.add('is-correct');
        statusPill.textContent = 'Correta';
      } else if (isWrong) {
        statusPill.classList.add('is-wrong');
        statusPill.textContent = 'Revisar';
      } else if (selected) {
        statusPill.classList.add('is-answered');
        statusPill.textContent = 'Marcada: ' + selected;
      } else {
        statusPill.textContent = 'Pendente';
      }

      head.appendChild(idGroup);
      head.appendChild(statusPill);
      card.appendChild(head);

      // Bloco de procedimento experimental
      const procBand = document.createElement('div');
      procBand.className = 'procedure-band';
      const procTitle = document.createElement('div');
      procTitle.className = 'procedure-title';
      procTitle.textContent = 'Procedimento no Simulador';
      const procOl = document.createElement('ol');
      procOl.className = 'procedure-steps';
      for (let s = 0; s < q.procedure.length; s++) {
        const li = document.createElement('li');
        li.textContent = q.procedure[s];
        procOl.appendChild(li);
      }
      procBand.appendChild(procTitle);
      procBand.appendChild(procOl);
      card.appendChild(procBand);

      // Dica de bancada opcional
      if (q.hint) {
        const details = document.createElement('details');
        details.className = 'bench-hint';
        const summary = document.createElement('summary');
        summary.textContent = 'Dica de bancada (clique para abrir)';
        const hintText = document.createElement('p');
        hintText.textContent = q.hint;
        details.appendChild(summary);
        details.appendChild(hintText);
        card.appendChild(details);
      }

      // Enunciado
      const stem = document.createElement('p');
      stem.className = 'question-stem';
      stem.textContent = q.question;
      card.appendChild(stem);

      // Alternativas A-E
      const fieldset = document.createElement('fieldset');
      fieldset.className = 'options-list';
      fieldset.setAttribute('aria-label', 'Alternativas da questão ' + q.id);

      const letters = ['A', 'B', 'C', 'D', 'E'];
      for (let l = 0; l < letters.length; l++) {
        const letter = letters[l];
        const label = document.createElement('label');
        label.className = 'option-row';
        if (selected === letter) label.classList.add('is-selected');
        if (showFeedback && letter === q.answer) label.classList.add('is-correct-answer');
        if (showFeedback && selected === letter && letter !== q.answer) label.classList.add('is-wrong-selected');

        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'q-' + q.id;
        input.value = letter;
        input.checked = selected === letter;
        input.addEventListener('change', function () {
          state.answers[q.id] = letter;
          // Se o aluno mudar a resposta depois de ter enviado, marca a tela para reenvio
          if (state.submittedScreens[screen.id]) {
            delete state.submittedScreens[screen.id];
          }
          saveStudentProgress();
          renderWorkspace();
        });

        const letterChip = document.createElement('span');
        letterChip.className = 'option-letter';
        letterChip.textContent = letter;

        const textSpan = document.createElement('span');
        textSpan.className = 'option-text';
        textSpan.textContent = q.options[letter];

        label.appendChild(input);
        label.appendChild(letterChip);
        label.appendChild(textSpan);
        fieldset.appendChild(label);
      }
      card.appendChild(fieldset);

      // Retorno experimental após envio
      if (showFeedback && selected) {
        const fb = document.createElement('div');
        fb.className = 'feedback-band ' + (isCorrect ? 'is-correct' : 'is-wrong');
        const prefix = isCorrect
          ? 'Correto! Gabarito ' + q.answer + '. '
          : 'Gabarito oficial: ' + q.answer + ' (você marcou ' + selected + '). ';
        const strong = document.createElement('strong');
        strong.textContent = prefix;
        fb.appendChild(strong);
        fb.appendChild(document.createTextNode(q.explanation));
        card.appendChild(fb);
      }

      elQuestionsList.appendChild(card);
    }
  }

  function renderProgressAndFooter() {
    const active = getActiveScreen();
    const screenAnswered = countScreenAnswered(active);
    const totalAnswered = countTotalAnswered();

    elGlobalCount.textContent = totalAnswered + ' / ' + TOTAL_QUESTIONS;
    elGlobalFill.style.width = (TOTAL_QUESTIONS > 0 ? Math.round((totalAnswered / TOTAL_QUESTIONS) * 100) : 0) + '%';

    elSubmitScreenStatus.textContent =
      screenAnswered + ' de ' + active.questions.length + ' respondidas em "' + active.phetTabName + '" · Total: ' + totalAnswered + '/' + TOTAL_QUESTIONS;

    const idx = SCREENS.findIndex((s) => s.id === active.id);
    if (idx >= SCREENS.length - 1) {
      elNextScreenBtn.textContent = 'Voltar para Tela 1';
    } else {
      elNextScreenBtn.textContent = 'Próxima: ' + SCREENS[idx + 1].phetTabName + ' →';
    }

    renderConnectionBadge();
  }

  function renderWorkspace() {
    applySimulatorUi();
    renderTabs();
    const active = getActiveScreen();
    renderBriefing(active);
    renderQuestions(active);
    renderProgressAndFooter();
  }

  async function handleSubmit(sendAll) {
    if (!state.student) {
      showToast('Identifique-se com sua Conta Google antes de enviar.', 'warning');
      document.getElementById('auth-panel').scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const active = getActiveScreen();
    state.student.turma = state.student.turma || '';

    const btn = sendAll ? elSubmitAllBtn : elSubmitScreenBtn;
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Enviando...';

    try {
      const result = await window.SheetsSync.submitResponses({
        student: state.student,
        screens: SCREENS,
        allAnswersById: state.answers,
        targetScreen: sendAll ? null : active
      });

      if (sendAll) {
        SCREENS.forEach(function (scr) {
          if (countScreenAnswered(scr) > 0) {
            state.submittedScreens[scr.id] = true;
          }
        });
      } else {
        state.submittedScreens[active.id] = true;
      }

      saveStudentProgress();
      renderWorkspace();

      if (result.mode === 'google-sheets') {
        showToast(
          'Enviado para o Google Sheets (' +
            result.savedRows +
            ' questões)! Acertos totais: ' +
            result.totalScore +
            '/' + TOTAL_QUESTIONS + '.',
          'success'
        );
      } else {
        showToast(
          'Salvo em Modo Prévia Local (' +
            result.savedRows +
            ' questões; acertos: ' +
            result.totalScore +
            '/' + TOTAL_QUESTIONS + '). Configure o Apps Script para gravar direto no Sheets.',
          'success'
        );
      }
    } catch (err) {
      showToast('Não foi possível enviar: ' + err.message, 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  }

  function bindEvents() {
    // Eventos do iframe do simulador
    if (elPhetIframe) {
      elPhetIframe.addEventListener('load', function () {
        if (state.simSource === 'local') {
          try {
            const doc = elPhetIframe.contentDocument;
            const title = (doc && doc.title) || '';
            const bodyText = (doc && doc.body && doc.body.innerText) || '';
            const looksLike404 =
              !doc ||
              !doc.body ||
              /error\s*response|404|not\s*found/i.test(title) ||
              /error\s*code:\s*404|file\s*not\s*found/i.test(bodyText);
            if (looksLike404) {
              if (!localAutoFallbackDone) {
                localAutoFallbackDone = true;
                showToast('Arquivo local não encontrado em simulador/; carregando PhET online.', 'warning');
                loadSimulator('all', false);
                saveUiPrefs();
                return;
              }
              showSimFallback(
                'Arquivo local ainda não foi adicionado',
                'Para usar o modo offline, baixe balancing-act_pt_BR.html do site da PhET e salve em simulador/balancing-act_pt_BR.html, ou volte para a versão online.'
              );
              return;
            }
          } catch (e) {
            // Se o navegador restringir contentDocument por sandbox, considera carregado
          }
        }
        if (elSimLoadingOverlay) elSimLoadingOverlay.classList.add('hidden');
        if (elSimFallbackOverlay) {
          elSimFallbackOverlay.classList.add('hidden');
        }
      });

      elPhetIframe.addEventListener('error', function () {
        showSimFallback(
          'Falha ao carregar o simulador incorporado',
          'Não foi possível carregar o simulador nesta janela. Teste o link alternativo, recarregue ou abra em janela separada.'
        );
      });
    }

    if (elSimSourceSelect) {
      elSimSourceSelect.addEventListener('change', function () {
        localAutoFallbackDone = elSimSourceSelect.value === 'local';
        state.simSource = elSimSourceSelect.value;
        saveUiPrefs();
        loadSimulator(state.simSource, false);
      });
    }

    if (elReloadSimBtn) {
      elReloadSimBtn.addEventListener('click', function () {
        loadSimulator(state.simSource, true);
      });
    }

    if (elPopoutSimBtn) {
      elPopoutSimBtn.addEventListener('click', openSimulatorPopout);
    }

    if (elFallbackTryAltBtn) {
      elFallbackTryAltBtn.addEventListener('click', function () {
        const nextSource = state.simSource === 'all' ? 'pt_br' : 'all';
        loadSimulator(nextSource, false);
        saveUiPrefs();
      });
    }

    if (elFallbackReloadBtn) {
      elFallbackReloadBtn.addEventListener('click', function () {
        loadSimulator(state.simSource, true);
      });
    }

    if (elFallbackPopoutBtn) {
      elFallbackPopoutBtn.addEventListener('click', openSimulatorPopout);
    }

    if (elFallbackDismissBtn) {
      elFallbackDismissBtn.addEventListener('click', function () {
        if (elSimFallbackOverlay) elSimFallbackOverlay.classList.add('hidden');
      });
    }

    // Proporção horizontal do simulador
    document.querySelectorAll('.seg-btn[data-sim-split]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.simSplit = clampSplit(btn.getAttribute('data-sim-split'));
        saveUiPrefs();
        applySimulatorUi();
      });
    });

    // Divisor arrastável entre simulador (esquerda) e questões (direita)
    if (elSplitResizer) {
      let draggingSplit = false;

      elSplitResizer.addEventListener('pointerdown', function (e) {
        if (window.innerWidth <= 960) return;
        draggingSplit = true;
        document.body.classList.add('is-resizing');
        if (elSplitResizer.setPointerCapture) {
          try {
            elSplitResizer.setPointerCapture(e.pointerId);
          } catch (err) {}
        }
        e.preventDefault();
      });

      window.addEventListener('pointermove', function (e) {
        if (!draggingSplit) return;
        const pct = clampSplit((e.clientX / window.innerWidth) * 100);
        state.simSplit = pct;
        applySimulatorUi();
      });

      const stopDrag = function () {
        if (!draggingSplit) return;
        draggingSplit = false;
        document.body.classList.remove('is-resizing');
        saveUiPrefs();
      };

      window.addEventListener('pointerup', stopDrag);
      window.addEventListener('pointercancel', stopDrag);

      elSplitResizer.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          state.simSplit = clampSplit(state.simSplit - 2);
          saveUiPrefs();
          applySimulatorUi();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          state.simSplit = clampSplit(state.simSplit + 2);
          saveUiPrefs();
          applySimulatorUi();
        }
      });
    }

    // Tela cheia no simulador
    elFullscreenBtn.addEventListener('click', function () {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(function () {});
        return;
      }
      if (elSimStage.requestFullscreen) {
        elSimStage.requestFullscreen().catch(function () {
          showToast('Seu navegador bloqueou a tela cheia; use "Abrir em nova aba" se preferir.', 'warning');
        });
      }
    });

    // Formulário de identificação
    elDemoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      try {
        window.GoogleLabAuth.signInPreview(elDemoName.value, elDemoEmail.value, '');
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    // Sair
    elSignoutBtn.addEventListener('click', function () {
      window.GoogleLabAuth.clearSession();
      state.student = null;
      const guestProgress = loadStudentProgress('visitante');
      state.answers = guestProgress.answers;
      state.submittedScreens = guestProgress.submittedScreens;
      renderAuthUi();
      renderWorkspace();
      window.GoogleLabAuth.refreshGoogleButton();
      showToast('Sessão encerrada. Entre com outra conta quando quiser.', 'warning');
    });

    // Botões de envio e navegação
    elSubmitScreenBtn.addEventListener('click', function () {
      handleSubmit(false);
    });
    elSubmitAllBtn.addEventListener('click', function () {
      handleSubmit(true);
    });
    elNextScreenBtn.addEventListener('click', function () {
      const idx = SCREENS.findIndex((s) => s.id === state.activeScreenId);
      const next = SCREENS[(idx + 1) % SCREENS.length];
      state.activeScreenId = next.id;
      saveUiPrefs();
      renderWorkspace();
      elScreenTabs.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    elExportCsvBtn.addEventListener('click', function () {
      window.SheetsSync.exportResponsesCSV(state.student, SCREENS, state.answers);
      showToast('Arquivo CSV exportado com suas marcações.', 'success');
    });
  }

  function onAuthChanged(session, errorMsg) {
    if (errorMsg) {
      showToast(errorMsg, 'error');
      return;
    }
    if (session) {
      const guestAnswers = Object.assign({}, state.answers);
      const saved = loadStudentProgress(session.email);
      // Se o aluno começou a marcar antes de logar e ainda não tinha histórico salvo, preserva
      if (Object.keys(saved.answers).length === 0 && Object.keys(guestAnswers).length > 0) {
        state.answers = guestAnswers;
      } else {
        state.answers = saved.answers;
      }
      state.submittedScreens = saved.submittedScreens;
      state.student = session;
      saveStudentProgress();
      renderAuthUi();
      renderWorkspace();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast('Bem-vindo(a), ' + session.name.split(' ')[0] + '!', 'success');
    }
  }

  function bootstrap() {
    loadUiPrefs();
    const initialSession = window.GoogleLabAuth.initAuth(onAuthChanged);
    state.student = initialSession;

    const loaded = loadStudentProgress(initialSession ? initialSession.email : 'visitante');
    state.answers = loaded.answers;
    state.submittedScreens = loaded.submittedScreens;

    bindEvents();
    renderAuthUi();
    renderWorkspace();
    loadSimulator(state.simSource, false);
  }

  document.addEventListener('DOMContentLoaded', bootstrap);
})();
