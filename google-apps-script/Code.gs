/**
 * Google Apps Script — Backend seguro para o Laboratório Investigativo PhET (Balançando)
 *
 * Como implantar:
 * 1. Abra a planilha Google Sheets criada para a atividade e clique em Extensões > Apps Script.
 * 2. Apague qualquer código existente, cole todo este arquivo e salve (Ctrl+S).
 * 3. Clique em Implantar > Nova implantação > Tipo: App da Web.
 *    - Executar como: Eu (sua conta de professor)
 *    - Quem pode acessar: Qualquer pessoa
 * 4. Copie a URL terminada em /exec e cole em js/config.js (campo APPS_SCRIPT_URL).
 */

const SPREADSHEET_ID = '1CsnANxp5bjnuOKJjqybPtxoCwes9tnjaU145IyG-Ll4';
// Opcional: preencha com o mesmo GOOGLE_CLIENT_ID do site para validar estritamente o campo "aud" do token.
const EXPECTED_GOOGLE_CLIENT_ID = '';
// Opcional: restrinja a um domínio institucional (ex.: 'escola.edu.br').
const ALLOWED_DOMAIN = '';

const SHEET_RESPONSES = 'Respostas';
const SHEET_SUMMARY = 'Resumo_por_Aluno';
const SHEET_KEY = 'Gabarito_Oficial';

const SCREEN_NAMES = ['Introdução', 'Laboratório de Equilíbrio', 'Jogo'];
const TOTAL_QUESTIONS = 30;

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'ping';
  if (action === 'ping') {
    return jsonResponse({
      ok: true,
      service: 'balancando-phet-lab',
      spreadsheetId: SPREADSHEET_ID,
      timestamp: new Date().toISOString()
    });
  }
  return jsonResponse({ ok: true, status: 'ready' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'Corpo da requisição vazio.' });
    }

    const payload = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

    // 1. Verificar identidade do aluno (Google ID Token quando autenticado com Google)
    const identity = resolveStudentIdentity_(payload);
    if (!identity.ok) {
      return jsonResponse({ ok: false, error: identity.error });
    }

    // 2. Carregar Gabarito Oficial da planilha para corrigir no servidor
    const keyMap = loadAnswerKey_(ss);

    // 3. Normalizar respostas recebidas
    const answers = Array.isArray(payload.answers) ? payload.answers : [];
    if (answers.length === 0) {
      return jsonResponse({ ok: false, error: 'Nenhuma resposta foi enviada.' });
    }

    const now = new Date();
    const responsesSheet = ss.getSheetByName(SHEET_RESPONSES);
    if (!responsesSheet) {
      throw new Error('Aba "' + SHEET_RESPONSES + '" não encontrada na planilha.');
    }

    // Calcular pontuação por tela neste envio
    const screenScoreMap = {};
    const gradedRows = [];

    for (let i = 0; i < answers.length; i++) {
      const item = answers[i] || {};
      const qId = String(item.id || '').trim();
      const selected = String(item.selected || '').trim().toUpperCase();
      const keyInfo = keyMap[qId] || { screen: item.screenName || '', num: item.number || '', answer: '' };
      const correctAnswer = keyInfo.answer || '';
      const isCorrect = Boolean(correctAnswer && selected === correctAnswer);
      const screenLabel = keyInfo.screen || String(item.screenName || '');

      if (!screenScoreMap[screenLabel]) {
        screenScoreMap[screenLabel] = 0;
      }
      if (isCorrect) {
        screenScoreMap[screenLabel] += 1;
      }

      gradedRows.push({
        qId: qId,
        screen: screenLabel,
        num: keyInfo.num || item.number || '',
        selected: selected,
        correctAnswer: correctAnswer,
        isCorrect: isCorrect
      });
    }

    // Gravar linhas detalhadas na aba Respostas
    const rowsToAppend = gradedRows.map(function (r) {
      return [
        now,
        identity.name,
        identity.email,
        identity.turma,
        r.screen,
        r.num,
        r.qId,
        r.selected,
        r.correctAnswer,
        r.isCorrect ? 'SIM' : 'NÃO',
        screenScoreMap[r.screen] || 0,
        identity.authMode === 'google' ? 'Google Login' : 'Modo Prévia'
      ];
    });

    if (rowsToAppend.length > 0) {
      const startRow = responsesSheet.getLastRow() + 1;
      responsesSheet.getRange(startRow, 1, rowsToAppend.length, 12).setValues(rowsToAppend);
    }

    // 4. Atualizar (upsert) aba consolidada Resumo_por_Aluno com base em todas as respostas do aluno
    const summaryResult = upsertStudentSummary_(
      ss,
      now,
      identity,
      payload.allAnswersById || payload.allAnswersByScreen,
      keyMap
    );

    return jsonResponse({
      ok: true,
      savedRows: rowsToAppend.length,
      student: {
        name: identity.name,
        email: identity.email,
        turma: identity.turma,
        authMode: identity.authMode
      },
      scoreByScreen: summaryResult.scoreByScreen,
      totalScore: summaryResult.totalScore,
      percentage: summaryResult.percentage
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : String(err)
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignored) {}
  }
}

function resolveStudentIdentity_(payload) {
  const student = payload.student || {};
  const authMode = payload.authMode === 'google' ? 'google' : 'demo';
  const turma = String(student.turma || '').trim();

  if (authMode === 'google') {
    const idToken = String(payload.idToken || '').trim();
    if (!idToken) {
      return { ok: false, error: 'Token de login do Google ausente.' };
    }
    const resp = UrlFetchApp.fetch(
      'https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(idToken),
      { muteHttpExceptions: true }
    );
    if (resp.getResponseCode() !== 200) {
      return { ok: false, error: 'Falha ao validar token do Google (' + resp.getResponseCode() + ').' };
    }
    const tokenInfo = JSON.parse(resp.getContentText());
    if (String(tokenInfo.email_verified) !== 'true') {
      return { ok: false, error: 'O e-mail da conta Google não está verificado.' };
    }
    if (EXPECTED_GOOGLE_CLIENT_ID && tokenInfo.aud !== EXPECTED_GOOGLE_CLIENT_ID) {
      return { ok: false, error: 'Token emitido para outro aplicativo (Client ID divergente).' };
    }
    const email = String(tokenInfo.email || '').toLowerCase();
    if (ALLOWED_DOMAIN && !email.endsWith('@' + ALLOWED_DOMAIN.toLowerCase())) {
      return { ok: false, error: 'Acesso restrito ao domínio @' + ALLOWED_DOMAIN + '.' };
    }
    return {
      ok: true,
      authMode: 'google',
      name: String(tokenInfo.name || student.name || email),
      email: email,
      turma: turma || 'Não informada'
    };
  }

  // Modo Prévia / Teste Local
  const name = String(student.name || '').trim();
  const email = String(student.email || '').trim().toLowerCase();
  if (!name || !email) {
    return { ok: false, error: 'Informe nome e e-mail do aluno antes de enviar.' };
  }
  return {
    ok: true,
    authMode: 'demo',
    name: name,
    email: email,
    turma: turma || 'Não informada'
  };
}

function loadAnswerKey_(ss) {
  const keySheet = ss.getSheetByName(SHEET_KEY);
  const map = {};
  if (!keySheet) return map;
  const lastRow = keySheet.getLastRow();
  if (lastRow < 2) return map;

  const values = keySheet.getRange(2, 1, lastRow - 1, 5).getValues();
  for (let i = 0; i < values.length; i++) {
    const row = values[i];
    const id = String(row[0] || '').trim();
    if (!id) continue;
    map[id] = {
      screen: String(row[1] || '').trim(),
      num: row[2],
      topic: String(row[3] || '').trim(),
      answer: String(row[4] || '').trim().toUpperCase()
    };
  }
  return map;
}

function upsertStudentSummary_(ss, now, identity, allAnswersById, keyMap) {
  const summarySheet = ss.getSheetByName(SHEET_SUMMARY);
  if (!summarySheet) {
    throw new Error('Aba "' + SHEET_SUMMARY + '" não encontrada na planilha.');
  }

  const scoreByScreen = {
    'Introdução': 0,
    'Laboratório de Equilíbrio': 0,
    'Jogo': 0
  };

  // Recalcular usando todas as respostas acumuladas enviadas pelo cliente (validadas contra Gabarito_Oficial)
  const answerObj = allAnswersById && typeof allAnswersById === 'object' ? allAnswersById : {};
  const ids = Object.keys(keyMap);
  for (let i = 0; i < ids.length; i++) {
    const qId = ids[i];
    const selected = String(answerObj[qId] || '').trim().toUpperCase();
    if (selected && selected === keyMap[qId].answer) {
      const scr = keyMap[qId].screen;
      if (Object.prototype.hasOwnProperty.call(scoreByScreen, scr)) {
        scoreByScreen[scr] += 1;
      }
    }
  }

  const totalScore =
    scoreByScreen['Introdução'] +
    scoreByScreen['Laboratório de Equilíbrio'] +
    scoreByScreen['Jogo'];
  const percentage = Math.round((totalScore / TOTAL_QUESTIONS) * 1000) / 10;

  const rowValues = [
    now,
    identity.name,
    identity.email,
    identity.turma,
    scoreByScreen['Introdução'],
    scoreByScreen['Laboratório de Equilíbrio'],
    scoreByScreen['Jogo'],
    totalScore,
    percentage,
    JSON.stringify(answerObj)
  ];

  const lastRow = summarySheet.getLastRow();
  let targetRow = -1;
  if (lastRow >= 2) {
    const existingEmails = summarySheet.getRange(2, 3, lastRow - 1, 1).getValues();
    for (let r = 0; r < existingEmails.length; r++) {
      if (String(existingEmails[r][0] || '').trim().toLowerCase() === identity.email) {
        targetRow = r + 2;
        break;
      }
    }
  }

  if (targetRow > 0) {
    summarySheet.getRange(targetRow, 1, 1, 10).setValues([rowValues]);
  } else {
    summarySheet.getRange(lastRow + 1, 1, 1, 10).setValues([rowValues]);
  }

  return { scoreByScreen: scoreByScreen, totalScore: totalScore, percentage: percentage };
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
