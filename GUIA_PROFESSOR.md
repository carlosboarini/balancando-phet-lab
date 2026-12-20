# Guia do Professor — Laboratório Investigativo PhET (Balançando)

Este pacote contém tudo o que você precisa para aplicar a atividade investigativa sobre **torque, equilíbrio de rotação e alavancas** com seus alunos do Ensino Médio, com registro automático identificado pela Conta Google diretamente na planilha do Google Sheets.

---

## 1. Planilha Google Sheets da Atividade (já criada)

- **Link direto da planilha:** [Balançando PhET — Registro de Respostas (Ensino Médio)](https://docs.google.com/spreadsheets/d/1CsnANxp5bjnuOKJjqybPtxoCwes9tnjaU145IyG-Ll4/edit)
- **ID da planilha:** `1CsnANxp5bjnuOKJjqybPtxoCwes9tnjaU145IyG-Ll4`

A planilha possui 3 abas prontas:
1. **`Respostas`**: registra cada questão enviada (`Carimbo_de_Data_Hora`, `Nome_do_Aluno`, `Email_Google`, `Turma`, `Tela`, `Num_Questao`, `ID_Questao`, `Resposta_Marcada`, `Gabarito`, `Acertou`, `Pontuacao_Tela`, `Modo_Envio`).
2. **`Resumo_por_Aluno`**: consolida automaticamente uma linha por aluno (`Email_Google`) com as notas parciais das 3 telas (`0–10`), `Total (0–30)` e `Aproveitamento (%)` com formatação condicional em verde (≥ 70%), âmbar (50–69,9%) e vermelho (< 50%).
3. **`Gabarito_Oficial`**: contém as 30 questões, gabaritos e explicações experimentais usadas pelo servidor para corrigir automaticamente os envios.

---

## 2. Ativar o Registro Automático no Google Sheets (Google Apps Script)

1. Abra a planilha acima e clique no menu **Extensões → Apps Script**.
2. Apague o conteúdo inicial e cole todo o código do arquivo [`google-apps-script/Code.gs`](google-apps-script/Code.gs).
3. Salve o projeto (`Ctrl+S`).
4. Clique em **Implantar → Nova implantação**:
   - **Tipo:** `App da Web`
   - **Executar como:** `Eu` (sua conta Google de professor — assim a planilha permanece privada!)
   - **Quem pode acessar:** `Qualquer pessoa`
5. Autorize as permissões solicitadas na primeira implantação e copie a **URL do App da Web** (terminada em `/exec`).
6. Cole essa URL em `APPS_SCRIPT_URL` dentro de [`js/config.js`](js/config.js) e publique no repositório.

---

## 3. Ativar o Botão Oficial "Entrar com o Google" (OAuth 2.0)

Para que o aluno entre com sua Conta Google real e o servidor valide o `id_token` contra a Google:

1. Acesse o [Google Cloud Console](https://console.cloud.google.com/) e crie um projeto (ex.: `Lab-Fisica-PhET`).
2. Vá em **APIs e serviços → Tela de consentimento OAuth**:
   - Escolha **Externo** (ou **Interno**, se usar Google Workspace escolar) e preencha nome do app e seu e-mail.
3. Vá em **APIs e serviços → Credenciais → Criar credenciais → ID do cliente OAuth**:
   - **Tipo de aplicativo:** `Aplicativo da Web`
   - **Origens JavaScript autorizadas:** adicione exatamente `https://carlosboarini.github.io` (sem barra no final).
4. Copie o **ID do cliente** (`...apps.googleusercontent.com`) e cole em `GOOGLE_CLIENT_ID` dentro de [`js/config.js`](js/config.js) (e, se desejar validação estrita no backend, também em `EXPECTED_GOOGLE_CLIENT_ID` no topo de `Code.gs`).

---

## 4. Endereço Público no GitHub Pages

- **Site para os alunos:** `https://carlosboarini.github.io/balancando-phet-lab/`
- **Repositório no GitHub:** `https://github.com/carlosboarini/balancando-phet-lab`

> **Nota de sala de aula:** Enquanto `GOOGLE_CLIENT_ID` e `APPS_SCRIPT_URL` não forem preenchidos em `js/config.js`, o site funciona em **Modo Prévia Local**, permitindo testar todas as 30 questões, validar o gabarito e baixar backup em `.csv`.

### Se o simulador não aparecer à esquerda na rede da escola
1. Na barra logo abaixo da área do simulador, use o seletor de origem para alternar entre **PhET Oficial (pt-BR)**, **PhET Alternativo (pt-BR direto)** e **Arquivo Local (`simulador/`)**, ou clique em **Janela separada**.
2. Para funcionamento 100% na mesma origem (sem depender de acesso externo a `phet.colorado.edu` em firewall escolar ou painéis de prévia restritos), baixe o arquivo HTML5 oficial da PhET em `https://phet.colorado.edu/sims/html/balancing-act/latest/balancing-act_pt_BR.html?download` e salve-o como `simulador/balancing-act_pt_BR.html` dentro da pasta do projeto.

---

## 5. Mapa Pedagógico das 3 Telas e Valores Oficiais do Simulador

| Tela PhET | Foco Investigativo | Objetos e Valores Verificados (PhET `balancing-act` 1.3 `pt_BR`) |
| :--- | :--- | :--- |
| **1. Introdução** | Simetria, proporcionalidade inversa ($m_1 d_1 = m_2 d_2$), equivalência entre `Réguas` e `Marcas`, superposição de torques, limite da prancha (`2 m`) e `Forças dos Objetos` | 2 extintores (`5 kg` cada) + 1 lixeira (`10 kg`). `Réguas`: `0,25 m` a `2 m` de cada lado (passo `0,25 m`); `Marcas`: `1` a `8` de cada lado (centro `0` bloqueado; 1 objeto por pino). |
| **2. Laboratório de Equilíbrio** | Produto constante $m \cdot d$, composição de múltiplas cargas (`Tijolos` e `Pessoas`), e determinação experimental dos 8 `Objetos Misteriosos` | `Tijolos`: `5`, `10`, `15`, `20 kg`. `Pessoas`: Menino (`20 kg`), Menina (`30 kg`), Mulher (`60 kg`), Homem (`80 kg`). **Objetos Misteriosos:** `A = 20 kg`, `B = 5 kg`, `C = 15 kg`, `D = 10 kg`, `E = 3 kg`, `F = 50 kg`, `G = 25 kg`, `H = 7,5 kg` (com `Forças dos Objetos`, exibem `?`). |
| **3. Jogo** | Estratégias de previsão de inclinação, dedução algébrica de massa desconhecida e equilíbrio composto em 4 níveis progressivos | 4 níveis (`Nível 1` a `Nível 4`), 6 desafios/nível, 3 formatos (`Equilibre-me!`, `Qual é a Massa?`, `O que acontecerá?`), até `2 pts` na 1ª tentativa e `1 pt` na 2ª (máximo `12 pts/nível`). |
