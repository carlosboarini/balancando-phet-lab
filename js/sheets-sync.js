// Envio de respostas para o Google Sheets (via Apps Script Web App) + backup CSV

(function () {
  const PREVIEW_SUBMISSIONS_KEY_PREFIX = 'phet_balancing_act_preview_log_v1_';

  function computeLocalGrading(screens, allAnswersById) {
    const scoreByScreen = {};
    let totalScore = 0;
    let totalQuestions = 0;
    for (let i = 0; i < screens.length; i++) {
      const scr = screens[i];
      totalQuestions += scr.questions.length;
      let hits = 0;
      for (let j = 0; j < scr.questions.length; j++) {
        const q = scr.questions[j];
        const marked = String(allAnswersById[q.id] || '').trim().toUpperCase();
        if (marked && marked === q.answer) {
          hits += 1;
        }
      }
      scoreByScreen[scr.phetTabName] = hits;
      totalScore += hits;
    }
    return {
      scoreByScreen: scoreByScreen,
      totalScore: totalScore,
      totalQuestions: totalQuestions,
      percentage: totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 1000) / 10 : 0
    };
  }

  async function submitResponses(params) {
    const cfg = window.GoogleLabAuth.getEffectiveConfig();
    const student = params.student;
    const screens = params.screens;
    const allAnswersById = params.allAnswersById;
    const targetScreen = params.targetScreen || null; // null quando envia todas (50)

    const answersPayload = [];
    const screensToPack = targetScreen ? [targetScreen] : screens;

    for (let i = 0; i < screensToPack.length; i++) {
      const scr = screensToPack[i];
      for (let j = 0; j < scr.questions.length; j++) {
        const q = scr.questions[j];
        const selected = String(allAnswersById[q.id] || '').trim().toUpperCase();
        if (selected) {
          answersPayload.push({
            id: q.id,
            screenId: scr.id,
            screenName: scr.phetTabName,
            number: q.number,
            selected: selected
          });
        }
      }
    }

    if (answersPayload.length === 0) {
      throw new Error('Marque pelo menos uma alternativa antes de enviar.');
    }

    const body = {
      action: targetScreen ? 'submit_screen' : 'submit_all',
      authMode: student.authMode || 'demo',
      idToken: student.idToken || '',
      student: {
        name: student.name,
        email: student.email,
        turma: student.turma || 'Não informada'
      },
      screenId: targetScreen ? targetScreen.id : 'all',
      screenName: targetScreen ? targetScreen.phetTabName : 'Todas',
      submittedAt: new Date().toISOString(),
      answers: answersPayload,
      allAnswersById: allAnswersById
    };

    // Se APPS_SCRIPT_URL ainda não estiver configurada, salva em modo prévia local
    if (!cfg.APPS_SCRIPT_URL) {
      const grading = computeLocalGrading(screens, allAnswersById);
      const storageKey = PREVIEW_SUBMISSIONS_KEY_PREFIX + (student.email || 'anon');
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          savedAt: body.submittedAt,
          student: body.student,
          savedRows: answersPayload.length,
          grading: grading,
          allAnswersById: allAnswersById
        })
      );
      return {
        ok: true,
        mode: 'local-preview',
        savedRows: answersPayload.length,
        scoreByScreen: grading.scoreByScreen,
        totalScore: grading.totalScore,
        percentage: grading.percentage
      };
    }

    // text/plain evita preflight OPTIONS bloqueado pelo Google Apps Script
    const response = await fetch(cfg.APPS_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      throw new Error('Erro HTTP ' + response.status + ' ao conectar ao Google Apps Script.');
    }

    const data = await response.json();
    if (!data || !data.ok) {
      throw new Error((data && data.error) || 'O Google Apps Script recusou o registro.');
    }

    return {
      ok: true,
      mode: 'google-sheets',
      savedRows: data.savedRows || answersPayload.length,
      scoreByScreen: data.scoreByScreen || {},
      totalScore: data.totalScore,
      percentage: data.percentage
    };
  }

  async function pingAppsScript(url) {
    const cleanUrl = String(url || '').trim();
    if (!cleanUrl) {
      throw new Error('Informe a URL /exec do Web App do Apps Script.');
    }
    const sep = cleanUrl.indexOf('?') === -1 ? '?' : '&';
    const resp = await fetch(cleanUrl + sep + 'action=ping', { method: 'GET' });
    if (!resp.ok) {
      throw new Error('HTTP ' + resp.status + ' ao testar a URL.');
    }
    const json = await resp.json();
    if (!json || !json.ok) {
      throw new Error('Resposta inesperada do Apps Script.');
    }
    return json;
  }

  function escapeCsvCell(val) {
    const s = String(val === undefined || val === null ? '' : val);
    if (/[;"\n\r]/.test(s)) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function exportResponsesCSV(student, screens, allAnswersById) {
    const rows = [
      ['Aluno', 'Email', 'Turma', 'Tela', 'Questao', 'ID', 'Tema', 'Resposta_Marcada', 'Gabarito_Oficial', 'Acertou']
    ];
    for (let i = 0; i < screens.length; i++) {
      const scr = screens[i];
      for (let j = 0; j < scr.questions.length; j++) {
        const q = scr.questions[j];
        const marked = String(allAnswersById[q.id] || '').trim().toUpperCase();
        const isHit = marked ? (marked === q.answer ? 'SIM' : 'NAO') : '';
        rows.push([
          student ? student.name : 'Visitante',
          student ? student.email : '',
          student ? student.turma || '' : '',
          scr.phetTabName,
          q.number,
          q.id,
          q.topic,
          marked || '-',
          q.answer,
          isHit || '-'
        ]);
      }
    }
    const csvContent = '\uFEFF' + rows.map((r) => r.map(escapeCsvCell).join(';')).join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const slug = (student && student.name ? student.name : 'aluno')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_|_$/g, '');
    const link = document.createElement('a');
    link.href = url;
    link.download = 'balancando_respostas_' + (slug || 'aluno') + '.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  window.SheetsSync = {
    submitResponses: submitResponses,
    pingAppsScript: pingAppsScript,
    exportResponsesCSV: exportResponsesCSV,
    computeLocalGrading: computeLocalGrading
  };
})();
