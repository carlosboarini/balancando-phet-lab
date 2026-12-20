// Gerenciamento de autenticação do aluno (Google Identity Services + Modo Prévia Local)

(function () {
  const TEACHER_CFG_STORAGE_KEY = 'phet_balancing_act_teacher_cfg_v1';
  const SESSION_STORAGE_KEY = 'phet_balancing_act_student_session_v1';
  const TURMA_STORAGE_KEY = 'phet_balancing_act_turma_v1';

  let onAuthChangeCallback = null;
  let gsiInitTimer = null;

  function getEffectiveConfig() {
    const base = window.LAB_CONFIG || {};
    let overrides = {};
    try {
      const raw = localStorage.getItem(TEACHER_CFG_STORAGE_KEY);
      if (raw) {
        overrides = JSON.parse(raw) || {};
      }
    } catch (e) {
      overrides = {};
    }
    return {
      SIMULATOR_URL: base.SIMULATOR_URL || 'https://phet.colorado.edu/sims/html/balancing-act/latest/balancing-act_all.html?locale=pt_BR',
      SPREADSHEET_ID: base.SPREADSHEET_ID || '',
      SPREADSHEET_URL: base.SPREADSHEET_URL || '',
      GOOGLE_CLIENT_ID: (overrides.GOOGLE_CLIENT_ID !== undefined ? overrides.GOOGLE_CLIENT_ID : base.GOOGLE_CLIENT_ID || '').trim(),
      APPS_SCRIPT_URL: (overrides.APPS_SCRIPT_URL !== undefined ? overrides.APPS_SCRIPT_URL : base.APPS_SCRIPT_URL || '').trim(),
      ALLOWED_DOMAIN: (overrides.ALLOWED_DOMAIN !== undefined ? overrides.ALLOWED_DOMAIN : base.ALLOWED_DOMAIN || '').trim(),
      SHOW_FEEDBACK_ON_SUBMIT:
        overrides.SHOW_FEEDBACK_ON_SUBMIT !== undefined
          ? Boolean(overrides.SHOW_FEEDBACK_ON_SUBMIT)
          : base.SHOW_FEEDBACK_ON_SUBMIT !== false
    };
  }

  function saveTeacherOverrides(overrides) {
    localStorage.setItem(TEACHER_CFG_STORAGE_KEY, JSON.stringify(overrides));
    refreshGoogleButton();
  }

  function clearTeacherOverrides() {
    localStorage.removeItem(TEACHER_CFG_STORAGE_KEY);
    refreshGoogleButton();
  }

  function decodeJwtPayload(token) {
    const parts = String(token || '').split('.');
    if (parts.length < 2) {
      throw new Error('Token JWT inválido.');
    }
    let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4 !== 0) {
      base64 += '=';
    }
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const jsonText = new TextDecoder('utf-8').decode(bytes);
    return JSON.parse(jsonText);
  }

  function getSavedSession() {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.email || !parsed.name) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function saveSession(session) {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    if (session && session.turma) {
      localStorage.setItem(TURMA_STORAGE_KEY, session.turma);
    }
  }

  function clearSession() {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    try {
      if (window.google && window.google.accounts && window.google.accounts.id) {
        window.google.accounts.id.disableAutoSelect();
      }
    } catch (e) {
      // ignora se biblioteca não estiver carregada
    }
  }

  function getSavedTurma() {
    return localStorage.getItem(TURMA_STORAGE_KEY) || '';
  }

  function saveTurma(turma) {
    localStorage.setItem(TURMA_STORAGE_KEY, String(turma || '').trim());
    const current = getSavedSession();
    if (current) {
      current.turma = String(turma || '').trim();
      saveSession(current);
    }
  }

  function handleGoogleCredentialResponse(response) {
    try {
      const cfg = getEffectiveConfig();
      const payload = decodeJwtPayload(response.credential);
      const email = String(payload.email || '').toLowerCase();
      if (!email) {
        throw new Error('Não foi possível ler o e-mail da conta Google.');
      }
      if (cfg.ALLOWED_DOMAIN) {
        const expectedSuffix = '@' + cfg.ALLOWED_DOMAIN.toLowerCase();
        if (!email.endsWith(expectedSuffix)) {
          if (typeof onAuthChangeCallback === 'function') {
            onAuthChangeCallback(null, 'Use uma conta Google do domínio institucional ' + expectedSuffix + '.');
          }
          return;
        }
      }
      const turmaInput = document.getElementById('turma-input');
      const turma = (turmaInput && turmaInput.value.trim()) || getSavedTurma() || '';
      const session = {
        authMode: 'google',
        name: payload.name || email,
        email: email,
        picture: payload.picture || '',
        turma: turma,
        idToken: response.credential,
        signedInAt: new Date().toISOString()
      };
      saveSession(session);
      if (typeof onAuthChangeCallback === 'function') {
        onAuthChangeCallback(session, null);
      }
    } catch (err) {
      if (typeof onAuthChangeCallback === 'function') {
        onAuthChangeCallback(null, 'Erro ao processar login Google: ' + err.message);
      }
    }
  }

  function signInPreview(name, email, turma) {
    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanTurma = String(turma || '').trim();
    if (!cleanName || !cleanEmail) {
      throw new Error('Preencha nome completo e e-mail para continuar.');
    }
    const session = {
      authMode: 'demo',
      name: cleanName,
      email: cleanEmail,
      picture: '',
      turma: cleanTurma,
      idToken: '',
      signedInAt: new Date().toISOString()
    };
    saveSession(session);
    if (typeof onAuthChangeCallback === 'function') {
      onAuthChangeCallback(session, null);
    }
    return session;
  }

  function renderGoogleButtonNow() {
    const cfg = getEffectiveConfig();
    const oauthArea = document.getElementById('google-oauth-area');
    const demoArea = document.getElementById('demo-auth-area');
    const btnContainer = document.getElementById('google-signin-button');
    const domainNote = document.getElementById('domain-restriction-note');

    if (!oauthArea || !demoArea || !btnContainer) return true;

    if (!cfg.GOOGLE_CLIENT_ID) {
      oauthArea.classList.add('hidden');
      demoArea.classList.remove('hidden');
      btnContainer.innerHTML = '';
      return true;
    }

    oauthArea.classList.remove('hidden');
    demoArea.classList.add('hidden');

    if (domainNote) {
      if (cfg.ALLOWED_DOMAIN) {
        domainNote.textContent = 'Restrito a contas @' + cfg.ALLOWED_DOMAIN;
        domainNote.classList.remove('hidden');
      } else {
        domainNote.classList.add('hidden');
      }
    }

    if (!(window.google && window.google.accounts && window.google.accounts.id)) {
      return false;
    }

    btnContainer.innerHTML = '';
    window.google.accounts.id.initialize({
      client_id: cfg.GOOGLE_CLIENT_ID,
      callback: handleGoogleCredentialResponse,
      auto_select: false,
      cancel_on_tap_outside: true
    });
    window.google.accounts.id.renderButton(btnContainer, {
      theme: 'outline',
      size: 'large',
      type: 'standard',
      text: 'signin_with',
      shape: 'rectangular',
      locale: 'pt-BR',
      width: 280
    });
    return true;
  }

  function refreshGoogleButton() {
    if (gsiInitTimer) {
      clearInterval(gsiInitTimer);
      gsiInitTimer = null;
    }
    const done = renderGoogleButtonNow();
    if (!done) {
      let attempts = 0;
      gsiInitTimer = setInterval(function () {
        attempts += 1;
        if (renderGoogleButtonNow() || attempts >= 25) {
          clearInterval(gsiInitTimer);
          gsiInitTimer = null;
        }
      }, 250);
    }
  }

  function initAuth(callback) {
    onAuthChangeCallback = callback;
    refreshGoogleButton();
    return getSavedSession();
  }

  window.GoogleLabAuth = {
    initAuth: initAuth,
    refreshGoogleButton: refreshGoogleButton,
    getEffectiveConfig: getEffectiveConfig,
    saveTeacherOverrides: saveTeacherOverrides,
    clearTeacherOverrides: clearTeacherOverrides,
    getSavedSession: getSavedSession,
    clearSession: clearSession,
    getSavedTurma: getSavedTurma,
    saveTurma: saveTurma,
    signInPreview: signInPreview
  };
})();
