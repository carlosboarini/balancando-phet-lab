// Configuração central do Laboratório Investigativo PhET — Balançando
// Preencha GOOGLE_CLIENT_ID e APPS_SCRIPT_URL diretamente aqui
// após implantar google-apps-script/Code.gs na planilha Google Sheets.

window.LAB_CONFIG = {
  SIMULATOR_URL: 'https://phet.colorado.edu/sims/html/balancing-act/latest/balancing-act_all.html?locale=pt_BR',
  SIMULATOR_FALLBACK_URL: 'https://phet.colorado.edu/sims/html/balancing-act/latest/balancing-act_pt_BR.html',
  SIMULATOR_LOCAL_URL: 'simulador/balancing-act_pt_BR.html',
  SPREADSHEET_ID: '1CsnANxp5bjnuOKJjqybPtxoCwes9tnjaU145IyG-Ll4',
  SPREADSHEET_URL: 'https://docs.google.com/spreadsheets/d/1CsnANxp5bjnuOKJjqybPtxoCwes9tnjaU145IyG-Ll4/edit',

  // Cole aqui o Client ID OAuth 2.0 (Aplicativo da Web) gerado no Google Cloud Console:
  GOOGLE_CLIENT_ID: '',

  // Cole aqui a URL /exec publicada após implantar google-apps-script/Code.gs como App da Web:
  APPS_SCRIPT_URL: '',

  // Opcional: restrinja o login a um domínio escolar específico (ex.: 'escola.edu.br'). Deixe vazio para aceitar qualquer conta Google.
  ALLOWED_DOMAIN: '',

  // Se true, mostra o gabarito comentado logo após o aluno enviar a tela.
  SHOW_FEEDBACK_ON_SUBMIT: true
};
